# 14.9　模块化设计

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 14 章的 14.9 节 “Modular Design”，包含 14.9.1–14.9.3，书内第 920–928 页（PDF 第 949–957 页）。保留原书图号和程序逻辑；原文问题另加译注。代码中弯引号统一还原为 ASCII 引号，`elseif` 排印错误还原为 `else if`。

为 FPGA 设计复杂系统时，完全可以把全部 Verilog 代码都放在同一个模块中。不过，把设计分开，首先能让别人更容易理解你的工作：他们可以先假定各组成模块确实完成了预定功能，从整体上了解这些模块如何协作，再深入研究每个模块的细节。

把设计拆成多个模块，也让复用变得容易得多：可以把某项目中的模块拿到另一个项目中使用，或者交给别人用于他们的项目。

含有多个模块的项目，总有一个顶层模块。它把所有子模块组合起来，也会关联实现约束文件，把 FPGA 的 I/O 引脚映射到设计中的信号。

## 14.9.1　计数器／译码器示例

本例将在 Verilog 版计数器模块的基础上，加入七段 LED 译码器模块，使计数值能在 Elbert 2 的一位七段数码管上以十进制显示。

原书提示参见 13.3.2 节，了解七段译码。基本思想是把四位二进制输入译码成七个段控制位，在数码管上显示十进制 0 到 9。

> 译注：原书交叉引用“13.3.2”有误，本书第 13 章没有该节。七段显示及译码的相关内容见第 12 章，尤其是 12.10.1。

图 14.28 给出了本项目中要定义的三个模块之间的关系。

![图 14.28：计数器和译码器模块](images/figure_14_28.png)

_图 14.28。计数器／译码器模块。顶层 counter_decoder 的输入为 CLK，输出为 SEG；内部 decoder 的输入为 D、输出为 SEG，counter 的输入为 CLK、CLR，输出为 Q。Implementation constraints file：实现约束文件，关联到顶层模块。_

这里，顶层模块使用一个计数器模块和一个译码器模块，将二者组合成新模块 `counter_decoder`。

先从计数器模块开始，因为我们已经在 `ripple_counter_verilog` 项目中实现过它。在 File 菜单中选择 Add Copy of Source，找到另一个项目中的 `ripple_counter.v`，将其添加到本项目。它应当如下所示：

```verilog
module ripple_counter(
    input CLK,
    input CLR,
    output reg [3:0] Q
    );

always @(posedge CLK, posedge CLR)
begin
    if (CLR)
        Q <= 0;
    else if (CLK)
        Q <= Q + 1;
end
endmodule
```

接下来，新建名为 `decoder_7_seg.v` 的 Verilog 源文件。它应有一个四位总线输入 D，用四个位表示数字 0 到 9；另有一个八位总线输出 SEG，分别对应数码管的七个段，再加一位小数点。模块应如下所示：

```verilog
module decoder_7_seg(
    input [3:0] D,
    output reg [7:0] SEG
    );

always @(D)
begin
    case (D)
        0: SEG <= 8'b00000011;
        1: SEG <= 8'b10011111;
        2: SEG <= 8'b00100101;
        3: SEG <= 8'b00001101;
        4: SEG <= 8'b10011001;
        5: SEG <= 8'b01001001;
        6: SEG <= 8'b01000001;
        7: SEG <= 8'b00011111;
        8: SEG <= 8'b00000001;
        9: SEG <= 8'b00001001;
        default: SEG <= 8'b11111111;
    endcase
end
endmodule
```

这次，`always` 块的敏感列表只有输入数据 D。

熟悉 C 和 Java 的程序员，会发现 `case` 语句类似于 `switch`：它是把大量 `if` 语句串在一起的一种简写。`case` 接收一个参数，这里是 D。如果 D 的值为 0，就把 SEG 的位模式设为 `8'b00000011`；如果 D 为 1，就设为第二行的位模式，依此类推。注意，段控制位是反相的：0 表示该段点亮。Elbert V2 的硬件就是这样连接的。

译码器模块与计数器模块都由名为 `counter_decoder` 的顶层模块使用。新建 Verilog 源文件 `counter_decoder.v`，设置一个输入 CLK，以及连接到数码管各段 LED 的八位总线输出 SEG。编辑生成的代码，使模块如下所示：

```verilog
module counter_decoder(
    input CLK,
    output [7:0] SEG
);
wire [3:0] data;
wire clear = 0;

decoder_7_seg decoder(.D (data), .SEG (SEG));
ripple_counter counter(.Q (data), .CLK (CLK),
                       .CLR (clear));
endmodule
```

这个模块十分简短，因为大部分工作都在它使用的两个模块中完成。

为了把计数器的数据输出连接到七段译码器的数据输入，定义了一条名为 `data` 的连线总线。原文把这两个端口都称为 D。尽管计数器有一个 CLR（清零）输入，但 `counter_decoder` 模块不打算使用它，因此又定义了一条连线 `clear`，将其值设为 0。

> 译注：计数器的数据输出在实际代码中叫 Q，译码器的数据输入才叫 D；这里原文的端口名称有误。另需注意，把 CLR 固定为 0 只是禁用清零，不能代替初始化。在未定义初值的四态 RTL 仿真中，Q 会保持未知值，必须先复位或另行规定初始状态。

接下来，将两个子模块“实例化”，并连接它们的输入与输出。

可以把模块名想成一种逻辑门的名称，例如与门。实例化一个与门，就相当于在原理图中添加一个与门。同一张原理图中可以添加，也就是实例化，多个与门。本例先实例化 `decoder_7_seg` 模块，再实例化 `ripple_counter` 模块。

看看以 `decoder_7_seg` 开头的那一行：实例化模块的语法是先写模块名称 `decoder_7_seg`，再写实例名称 `decoder`。因此，如果设计需要多个 `decoder_7_seg`，可以把各实例命名为 `decoder_1`、`decoder_2`，等等。

实例名后面是圆括号中的端口连接部分，用于把实例的输入、输出与其所在模块中的信号关联起来，这里所在的模块就是 `counter_decoder`。软件程序员可以把它理解为类似“具名参数”的机制。因此，`.D (data)` 表示把译码器的 D 输入连接到 `counter_decoder` 内名为 `data` 的连线总线。同样，`.SEG (SEG)` 把译码器的 SEG 输出连接到 `counter_decoder` 的 SEG 输出，后者又将连接到 Elbert V2 上数码管的各段 LED。

`ripple_counter` 实例以相同方式创建：将它的 Q 输出接到 `data`，直接传入 CLK 信号，并把它的 CLR 输入接到 `clear`。

构建本例之前，需要告诉 ISE 哪个模块是顶层模块。顶层模块旁会出现一个由小方块组成、看起来像三角形的图标，如图 14.29 所示。

![图 14.29：层次视图中的顶层模块标记](images/figure_14_29.png)

_图 14.29。层次视图指示顶层模块。Hierarchy：层次结构；counter_decoder 为顶层，其下的 decoder 和 counter 分别是译码器与计数器实例，counter_decoder.ucf 为约束文件。_

要把某模块设为顶层，在 Hierarchy View（层次视图）中右键点击它，选择 Set as Top Module（设为顶层模块）。

还需要一个实现约束文件，将 Elbert V2 的 SW1 关联到 CLK，并把数码管各段与 SEG 总线关联。

七段数码管的相关引脚分配如图 14.30 所示，需要创建的约束文件列在下面。

![图 14.30：Elbert V2 的七段数码管](images/figure_14_30.png)

_图 14.30。Elbert V2 的七段数码管。a–g：七个发光段；dp：小数点；7 SEGMENT DISPLAY：七段显示器。a、b、c、d、e、f、g、dp 分别连接 P117、P116、P115、P113、P112、P111、P110、P114；三位数码管的位选控制分别连接 P120、P121、P124，通过 PNP 晶体管驱动公共阳极。_

```text
NET "CLK" CLOCK_DEDICATED_ROUTE = FALSE;
# 按钮
NET "CLK" LOC = P80;   # SW1
NET "CLK" PULLUP;

# 七段数码管
NET "SEG[7]" LOC = P117;
NET "SEG[6]" LOC = P116;
NET "SEG[5]" LOC = P115;
NET "SEG[4]" LOC = P113;
NET "SEG[3]" LOC = P112;
NET "SEG[2]" LOC = P111;
NET "SEG[1]" LOC = P110;
NET "SEG[0]" LOC = P114;
```

构建项目并安装到 Elbert 后，按 SW1，应该能看到三位数码管同步计数。三位同时显示，是因为尚未控制各位的公共阳极；下一个示例将解决这个问题。

> 译注：此处沿用的四位二进制计数器按 0–15 循环，并不是模 10 计数器。译码器只为 0–9 定义数字段码，因此计到 10–15 时会通过 `default` 熄灭各段，随后回到 0。原文所说“三位同步计数”还假设未驱动的位选控制使显示位处于导通状态；实际应用应明确定义位选状态。

## 14.9.2　多路复用七段显示计数器示例

本例让 Elbert V2 的三位七段数码管从 0 向上计数到 999，显示的三位数每秒增加一次。

Elbert V2 的三位七段 LED 显示器采用多路复用方式。回看图 14.30，可以看到三个 PNP 晶体管分别使能三位显示器的阳极；三位显示器各段的阴极连接，由八个 FPGA 输出引脚控制，其中一个用于小数点。多路复用 LED 显示器的背景知识，可参见第 12 章“多路复用 LED 显示器”一节。

要让每位显示不同的数字，需要利用视觉暂留：先打开一位、关闭其他位，把段码设成该位要显示的数字；接着关闭这一位，打开下一位，重新设置段码，如此循环。

本例将复用前面建立的七段译码器模块，并创建两个新模块。项目名为 `seconds_counter`，其中使用的模块文件如下：

- `second_counter.v`：顶层模块。
- `multiplexed_7_seg_display.v`：多路复用显示驱动逻辑。
- `decoder_7_segment.v`：十进制数字到七段段码的译码器。

> 译注：本段原文交替使用 `segment_decoder`、`decoder_7_segment` 和 `decoder_7_seg` 指称前面的译码器，文件名也有类似差异。实际代码实例化的是 `decoder_7_seg`，须与 14.9.1 的模块声明一致。项目名 `seconds_counter` 为复数，下面顶层模块声明则是单数 `second_counter`；引用时应分别按实际名称使用。

从最底层模块说起，七段译码器与 14.9.1 节介绍的完全相同。

`multiplexed_7_seg_display` 模块使用这个译码器：

```verilog
module multiplexed_7_seg_display(
    input CLK,
    input [3:0] units, tens, hundreds,
    output [7:0] SEG,
    output reg [2:0] DIGIT
    );

reg [3:0] digit_data;
reg [2:0] digit_posn;
reg [23:0] prescaler;

decoder_7_seg decoder(.SEG (SEG), .D (digit_data));

always @(posedge CLK)
begin
    prescaler <= prescaler + 1;
    if (prescaler == 12000) // 1 kHz
    begin
        prescaler <= 0;
        digit_posn <= digit_posn + 1;
        if (digit_posn == 0)
        begin
            digit_data <= units;
            DIGIT <= 3'b110;
        end
        if (digit_posn == 2'd1)
        begin
            digit_data <= tens;
            DIGIT <= 3'b101;
        end
        if (digit_posn == 2'd2)
        begin
            digit_data <= hundreds;
            DIGIT <= 3'b011;
        end
        if (digit_posn == 2'd3)
        begin
            digit_posn <= 0;
            DIGIT <= 3'b111;
        end
    end
end
endmodule
```

该模块有一个时钟输入 CLK，用来控制从一位切换到另一位。CLK 将连接到 Elbert V2 在 P129 引脚提供的 12 MHz 时钟。

另有三个四位输入 `units`、`tens` 和 `hundreds`，分别保存要显示的个位、十位和百位。注意，它们可以直接依次写在同一个 `input` 声明后，不必为每个输入重复写总线位宽。

模块的两个输出分别是段驱动引脚 SEG 和位驱动引脚 DIGIT。

为了完成多路复用，需要三个寄存器：

- `digit_data`：连接到七段译码器的数据输入。
- `digit_posn`：数字位置，在刷新周期中从 0 到 2 循环，表示三位数码管中哪一位有效。
- `prescaler`：预分频计数器，用来把 12 MHz 时钟分频为 100 Hz 的刷新时钟信号。

> 译注：上面两项说明与代码不完全一致。代码的 `digit_posn` 实际经历 0、1、2、3 四个状态，状态 3 将 `DIGIT` 设为 `111`，插入一次全灭间隔，再返回 0。代码检查旧的 `prescaler` 是否等于 12000，并在该时刻清零，因此在已知初态下，每 12001 个时钟执行一次刷新步骤，频率为 $12\,000\,000/12001\approx999.917\ \mathrm{Hz}$，接近代码注释的 1 kHz，而非正文的 100 Hz。完整四步扫描的重复频率约为 250 Hz。

下面这行创建了七段译码器的一个实例：

```verilog
decoder_7_seg decoder(.SEG (SEG), .D (digit_data));
```

它将译码器的段信号 SEG 直接连接到本模块的 SEG 引脚，并把 `digit_data` 寄存器接到译码器的 D 输入。

`always` 块对时钟上升沿敏感，用 `if` 实现对 12 MHz 时钟的预分频：只有预分频计数器达到十进制 12000 时，才真正执行显示更新。这时先清零预分频计数器，再刷新下一位数码管。

刷新时，首先让 `digit_posn` 加一，再用一系列 `if` 语句，根据数字位置将 `digit_data` 设为 `units`、`tens` 或 `hundreds`。同时设置 DIGIT 控制引脚，选通当前显示位。注意，位控制是低电平有效的。

> 译注：这些赋值使用非阻塞赋值 `<=`，所以同一次 `always` 执行中的 `if` 判断读取的是更新前的 `digit_posn`，并非刚加一后的值。代码没有复位或初值；在四态 RTL 仿真中，`prescaler` 等寄存器若起始为 X，就不会自行开始正常计数。实际设计应明确初始化或复位。此外，位选与段码切换若要避免重影，通常还需安排段码稳定与位选开启的时序。

顶层模块 `second_counter` 有一个输入 CLK，使用与 `multiplexed_7_seg_display` 相同的 12 MHz 时钟。两个输出 SEG 和 DIGIT 将连接到 FPGA 引脚，驱动 Elbert V2 多路复用显示器的段和位。

```verilog
module second_counter(
    input CLK,
    output [7:0] SEG,
    output [2:0] DIGIT
    );

reg [3:0] units, tens, hundreds;
reg [23:0] prescaler;

multiplexed_7_seg_display display(.CLK (CLK),
    .units (units), .tens (tens), .hundreds (hundreds),
    .SEG (SEG), .DIGIT (DIGIT));

always @(posedge CLK)
begin
    prescaler <= prescaler + 1;
    if (prescaler == 24'd12000000)
    begin
        prescaler <= 0;
        units <= units + 1;
        if (units == 9)
        begin
            units <= 0;
            tens <= tens + 1;
        end
        if (tens == 9)
        begin
            tens <= 0;
            hundreds <= hundreds + 1;
        end
        if (hundreds == 9)
        begin
            hundreds <= 0;
        end
    end
end
endmodule
```

该模块使用三个寄存器保存个位、十位和百位，另用一个预分频计数器，把 12 MHz 时钟分频为 1 Hz。

`always` 块对 CLK 的上升沿敏感，把时钟按十进制 12,000,000 分频，推动个位、十位和百位寄存器变化。当个位寄存器达到 9 时，就让十位寄存器加一，再把个位清为 0。

> 译注：上述代码按原书保留，但进位逻辑有实质错误。十位达到 9 时，后面的独立 `if (tens == 9)` 会在下一次秒更新时立即将十位清零，而不等个位完成 9→0 的进位。例如初始状态已正确设置时，089→090 后会直接变成 101，跳过 091–100。百位的独立判断也有同类问题。正确做法是把十位更新嵌套在个位满 9 的分支中，再把百位更新嵌套在十位满 9 的分支中。原书秒分频器同样多计一个周期；精确一秒应比较 `24'd11999999`，并定义初始值或复位。下面仅列出修正后的秒更新逻辑，替换原 `always` 块；其工作前提是四个寄存器已被复位或初始化为 0：

```verilog
// 译注：修正后的分频和十进制进位逻辑。
// 使用前须将 prescaler、units、tens、hundreds 复位或初始化为 0。
always @(posedge CLK)
begin
    if (prescaler == 24'd11999999)
    begin
        prescaler <= 0;
        if (units == 9)
        begin
            units <= 0;
            if (tens == 9)
            begin
                tens <= 0;
                if (hundreds == 9)
                    hundreds <= 0;
                else
                    hundreds <= hundreds + 1;
            end
            else
                tens <= tens + 1;
        end
        else
            units <= units + 1;
    end
    else
        prescaler <= prescaler + 1;
end
```

如果想尝试本例并安装到 Elbert V2，可从本书下载资源中加载 `seconds_counter` 项目，构建并部署。

## 14.9.3　参数化模块

某些模块，比如前面创建的 `ripple_counter`，很适合参数化。也就是说，不必让它始终保持同样的大小，而可以在实例化时指定大小。

作为使用参数的例子，可以修改前面的 `ripple_counter` 模块。修改后的代码如下：

```verilog
module ripple_counter #(parameter SIZE = 4) (
    input CLK,
    input CLR,
    output reg [SIZE-1:0] Q
    );

always @(posedge CLK, posedge CLR)
begin
    if (CLR)
        Q <= 0;
    else if (CLK)
        Q <= Q + 1;
end
endmodule
```

原书以粗体标出了新增的大小参数。在参数名 SIZE 后指定默认值，这样即使实例化模块时没有提供参数，模块也仍然有确定的大小。

随后可以在模块内任何地方使用这个参数。本例把输出寄存器 Q 的最高有效位编号设为 `SIZE-1`。

实例化参数化模块时，可以这样指定参数：

```verilog
ripple_counter #(4) counter(.Q (data), .CLK (CLK), .CLR (clear));
```
