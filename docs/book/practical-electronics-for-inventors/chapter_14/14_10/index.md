# 14.10　仿真

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 14 章的 14.10 节 “Simulation”，书内第 928–931 页（PDF 第 957–960 页）。保留原书图号及测试代码；原文问题另加译注。

Elbert 2 这样的开发板可以让你利用开关和 LED 向 FPGA 施加输入、观察其行为，从而测试设计。也可以利用 Elbert 的 GPIO 引脚，配合逻辑分析仪测试设计。

不过，ISE 自带仿真器，允许你编写 Verilog 测试平台，在完全不接触实际硬件之前，就对模块施加测试，确认它是否按预期工作。

例如，可以在前面创建的 Verilog 纹波计数器项目中加入一个测试平台。

重新打开计数器项目，再添加一个新源文件。不过这次，在新建源文件向导中将源文件类型选为 Verilog Test Fixture（Verilog 测试平台），命名为 `counter_tester`，如图 14.31 所示。

> 译注：原文此处称项目为 `ripple_counter_project`；前面实际使用的项目名是 `ripple_counter_verilog`。应打开保存了 `ripple_counter` 模块的那个 Verilog 项目。

![图 14.31：创建测试平台](images/figure_14_31.png)

_图 14.31。创建新的测试平台。选择 Verilog Test Fixture，文件名填 counter_tester。_

把 `counter_tester.v` 的内容改为：

```verilog
module counter_tester;
// 输入
reg CLK;
reg CLR;

// 输出
wire [3:0] Q;

// 实例化被测单元（UUT）
ripple_counter uut (
    .CLK(CLK),
    .CLR(CLR),
    .Q(Q)
);

initial
begin
    // 初始化输入
    CLK = 0;
    CLR = 0;

    // 等待 100 ns，让全局复位完成
    #100;
end

always
begin
    #10
    CLK = !CLK;
end

always
begin
    #320
    CLR = 1;
    #1
    CLR = 0;
end
endmodule
```

> 译注：原书将实例化语句排成 `ripple_counteruut (`，这里已还原为 `ripple_counter uut (`。此外，代码片段没有显示时间单位声明；要让下文的 `#10`、`#100` 等延时确实以纳秒计，应在文件开头保留或补上 `` `timescale 1ns / 1ps ``，或在仿真环境中明确设置等效的时间单位。

新建源文件向导已经替我们生成了许多代码，其中包括创建待测模块实例的代码；这个实例被命名为 `uut`，即 unit under test（被测单元）。

原书以粗体标出了新增部分。

`initial` 块只运行一次。原文说它在 FPGA 复位时执行，将 CLK 和 CLR 都设为低电平。`#100` 这一行让测试代码延时 100 ns，等待所有状态稳定。

随后有两个 `always` 块。第一个驱动 CLK：先延时 10 ns，再把 CLK 反相。

第二个用慢得多的时序驱动 CLR：先延时 320 ns，再在 CLR 引脚产生一个宽度为 1 ns 的脉冲。

> 译注：这里的 `initial` 在测试平台仿真开始时执行，不是实际 FPGA 复位事件。三个过程从仿真开始就并行运行，所以 `initial` 中的 `#100` 不会让另外两个 `always` 等待 100 ns 后才启动。CLK 每 10 ns 翻转一次，周期为 20 ns；CLR 每轮过程包含 320 ns 等待和 1 ns 高脉冲，因此脉冲重复周期为 321 ns。将 CLR 初始设为 0 并没有主动清零这个高电平有效的计数器；Q 可能保持未知，直到第一次 CLR 高脉冲才确定为 0。若希望从一开始观察有效计数，应先施加复位脉冲。

要运行测试平台，点击层次视图中的 Simulation（仿真）单选按钮，见图 14.32。

![图 14.32：运行测试平台](images/figure_14_32.png)

_图 14.32。运行测试平台。Simulation：仿真；Behavioral：行为级；Simulate Behavioral Model：仿真行为模型；Behavioral Check Syntax：行为级语法检查。counter_tester 下包含 uut，即 ripple_counter 的被测实例。_

注意，在层次视图中选中 `counter_tester` 后，Processes 区域会出现 Simulate Behavioral Model（仿真行为模型）过程。在它上面点击右键并运行，就会打开 ISim 模块，显示仿真结果，如图 14.33 所示。

![图 14.33：计数器仿真结果](images/figure_14_33.png)

_图 14.33。计数器的仿真结果。Name：信号名称；Value：数值。波形区域展示 CLK、CLR、总线 Q 及展开后的各位随时间的变化。_

要查看细节，需要点击 Name（名称）列中的 `Q[3:0]`，展开总线中的各条信号线。还需要点击缩小图标大约十次，调到合适的时间尺度，再用仿真区域底部的水平滚动条，移动到感兴趣的结果区段。
