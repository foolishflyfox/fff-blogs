# 14.8　用 Verilog 描述 FPGA 设计

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 14 章的 14.8 节 “Describing Your FPGA Design in Verilog”，包含 14.8.1–14.8.2，书内第 916–920 页（PDF 第 945–949 页）。保留原书图号和代码逻辑；原文问题另加译注。代码排印中的弯引号与明显粘连已还原，详见相应译注。

本节将介绍如何使用 ISE，用 Verilog 而非原理图编辑器，重新实现前面的数据选择器和纹波计数器设计。接着还会研究更复杂的设计；在这些设计中，HDL 的模块化和简洁性开始显现优势。

## 14.8.1　用 Verilog 实现数据选择器

与其孤立地看 Verilog 代码，不如将它与如何在 ISE 中使用 Verilog 一起学习。

第一步是创建新项目。这次出现新建项目向导时（图 14.23），将项目命名为 `data_selector_verilog`，把底部的顶层源文件类型下拉列表改为 HDL，点击 Next，再在摘要页点击 Finish。

![图 14.23：新建项目向导](images/figure_14_23.png)

_图 14.23。新建项目向导。Name：项目名称，填 data_selector_verilog；Top-level source type：顶层源文件类型，选 HDL。_

现在需要为 Verilog 版数据选择器创建新的源文件。在项目上点击右键，选择 New Source，打开图 14.24 所示的新建源文件向导。

![图 14.24：创建 Verilog 源文件](images/figure_14_24.png)

_图 14.24。创建新的 Verilog 源文件。源文件类型选 Verilog Module（Verilog 模块），文件名填 data_selector。_

将源文件类型设为 Verilog Module，命名为 `data_selector`，然后点击 Next。这一步允许定义模块的输入和输出，见图 14.25。

![图 14.25：定义 Verilog 源文件的输入和输出](images/figure_14_25.png)

_图 14.25。为新的 Verilog 源文件定义输入和输出。Port Name：端口名称；Direction：方向；Bus：总线；MSB：最高有效位编号；LSB：最低有效位编号。A、B、SEL 为 input（输入），Q 为 output（输出）。_

在向导窗口中定义三个输入 A、B、SEL，以及一个输出 Q。点击 Next，再在摘要页后点击 Finish。向导将根据输入的信息，生成 Verilog 模块的模板文件，如图 14.26 所示。

![图 14.26：生成的模块代码](images/figure_14_26.png)

_图 14.26。向导生成的模块代码。编辑区域中有 module 与 endmodule 包围的模块声明，以及 A、B、SEL、Q 四个端口。_

目前，这个模块实际上还不做任何事情。稍后会在里面加入实现功能的 Verilog 代码。

先分析向导生成的内容。代码如下：

```verilog
module data_selector(
    input A,
    input B,
    input SEL,
    output Q
    );
endmodule
```

> 译注：原书代码将 `output Q` 排成了 `outputQ`，这里补回必要的空格。

模块以 `module` 关键字开头，后面是模块名称。圆括号中列出模块的输入和输出；`endmodule` 标志模块定义结束。

把文本修改成下面这样。原书以粗体标出了新增部分，这里对应的是输出声明中的 `reg`，以及整个 `always` 代码块。

```verilog
module data_selector(
    input A,
    input B,
    input SEL,
    output reg Q
    );

always @(A or B or SEL)
begin
    if (SEL)
        Q = A;
    else
        Q = B;
end
endmodule
```

第一项修改是在 Q 的输出定义中加入 `reg`。原文说，这表示 Q 是一个寄存器，因此可以修改它。

另一项新增内容是 `always` 块。紧跟在 `always` 后、位于 `@` 后面的，是“敏感列表”。它指定了 `always` 块响应哪些信号，各信号用 `or` 分隔。当这些信号发生变化时，`begin` 和 `end` 之间的代码就会起作用。很容易把这里的代码当成普通编程语言，而忘了它是一种硬件描述语言。

> 译注：这里 `reg` 表示 Q 可以在过程块中赋值，并不要求产生保存状态的硬件寄存器。本例覆盖了 SEL 的两个分支，而且敏感列表包含所有输入，因此描述的是组合选择逻辑。

如果 SEL 为 1，Q 就被赋为 A 的当前状态；否则，Q 被设为 B 输入的值。这正是选择器要完成的功能。

Verilog 部分就这么多。不过，要在 Elbert V2 上实际尝试，还需要实现约束文件。此前为原理图版项目创建的约束文件可以直接使用。在项目名上点击右键，选择 Add Copy of Source（添加源文件副本），就能从另一个项目复制 `data_selector_elbert.ucf`。

构建项目，再像原理图项目那样安装到 Elbert 上。两个项目的工作方式应完全相同。

> 译注：这段代码与图 14.14 一致，均为 `SEL=1` 选择 A、`SEL=0` 选择 B；图 14.6 的文字标签恰好写反，详见 14.6.1 的译注。

## 14.8.2　用 Verilog 实现纹波计数器

纹波计数器原理图项目也可以用 Verilog 实现。这次创建新项目时——可以命名为 `ripple_counter_verilog`——按图 14.27 添加输入和输出。

![图 14.27：定义计数器的输入和输出](images/figure_14_27.png)

_图 14.27。定义纹波计数器的输入和输出。CLK、CLR 是单比特输入；Q 是总线输出，勾选 Bus，MSB 设为 3，LSB 设为 0。_

勾选 Bus 复选框，把输出 Q 定义为总线。在 MSB 列填写最高有效位的编号，本例为 3；在 LSB 列填写 0。

完成向导后，生成代码的开头如下：

```verilog
module ripple_counter(
    input CLK,
    input CLR,
    output [3:0] Q
    );
```

现在要加入计数逻辑，将代码改为：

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

> 译注：原书将 `else if` 排作 `elseif`；Verilog 没有 `elseif` 关键字，这里已补回空格。该代码使用共同的 CLK 使整个 Q 向量加一，描述的是带异步高电平清零的同步二进制计数器，并非图 14.22 那种逐级以输出驱动下一级时钟的纹波结构。模块名按原书保留。

原书用粗体表示新增代码。`always` 块的敏感列表包含 CLK 或 CLR 的上升沿。任一信号出现上升沿时，`begin` 和 `end` 之间的代码就会起作用。它表达的含义很简单：如果 CLR 变高，计数值 Q 清为 0；如果 CLK 为高，则 Q 加 1。

注意，这里数值常量 0 和 1 在任何进制中都一样，因此没有指定进制和位数。

接着，需要为项目添加下面这样的实现约束文件：

```text
# 4 位纹波计数器在 Elbert V2 上实现的用户约束文件
NET "CLK" CLOCK_DEDICATED_ROUTE = FALSE;

# 按钮 1 连接到引脚 80
NET "CLK" LOC = P80;   # SW1
NET "CLR" LOC = P79;   # SW2

# 需要启用内部上拉电阻
NET "CLK" PULLUP;
NET "CLR" PULLUP;

# LED
NET "Q[0]" LOC = P55;   # LED1
NET "Q[1]" LOC = P54;   # LED2
NET "Q[2]" LOC = P51;   # LED3
NET "Q[3]" LOC = P50;   # LED4
```

这与原理图版计数器的约束文件很相似。不过，这里用方括号表示 Q 总线中的具体位，将每个位连接到相应 LED。

生成二进制文件并安装到 Elbert V2 开发板后，它的外在行为应与原理图版本相同。
