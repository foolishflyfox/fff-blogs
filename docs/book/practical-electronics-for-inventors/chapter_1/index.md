# 第 1 章　电子学导论

> 译自 *Practical Electronics for Inventors, 4th Edition*（《发明家实用电子学》第 4 版）第 1 章 “Introduction to Electronics”，书内第 1–3 页（PDF 第 30–32 页；其后的 PDF 第 33 页为空白页）。保留原书图号；插图保留英文标注，中文对照附于章末。

初学者学习电子学时，最常遇到的困境，或许就是弄不清自己究竟需要学些什么。哪些主题值得学习？大体上又应该按什么顺序来学？要回答这些问题，图 1.1 所示的流程图是一个很好的起点。这张图概括了设计实用电子装置所涉及的基本要素，也展示了本书将要介绍的内容。本章将对这些基本要素作简要介绍。

图中首先是理论。这部分需要学习电压、电流、电阻、电容、电感，以及帮助我们预测电路中电压和电流的大小与方向的各种定律和定理。在学习基础理论的过程中，你还将认识电阻器、电容器、电感器和变压器等基本无源元件。

接下来是由分立元件构成的无源电路，包括限流网络、分压器、滤波电路、衰减器等。这些简单电路单独看起来也许并不怎么有趣，但它们却是构成复杂电路不可或缺的部分。

学过无源元件及其电路之后，就可以继续学习由半导体材料制成的分立有源器件。这些器件主要包括二极管（只允许电流单向通过的闸门）和晶体管（由电信号控制的开关或放大器）。

掌握了分立有源器件之后，就可以学习由分立有源元件和无源元件构成的电路，例如整流器（将交流转换为直流的电路）、放大器、振荡器、调制器、混频器和稳压器。到这里，事情就开始变得有趣了。

在整个电子学学习过程中，你会接触到各种输入／输出（I/O）器件，也称为换能器。输入器件（传感器）把声音、光、压力等物理信号转换为电路可以使用的电信号。这类器件包括麦克风、光敏晶体管、开关、键盘、热敏电阻、应变片、发电机和天线。输出器件则把电信号转换为物理信号，包括灯、LED 和 LCD 显示器、扬声器、蜂鸣器、电动机（直流电动机、伺服电动机和步进电动机）、电磁执行器以及天线。这些 I/O 器件使人与电路能够相互交流。

![图 1.1：电子学的基本要素，包括理论、元件、电路、输入与输出器件、电源、测试仪器、电路制作及其应用](images/figure_1_1.png)

*图 1.1　电子学的基本要素。图内英文标注的中文对照见章末。*

为了方便电路设计人员，制造商开发了集成电路（IC）：把前面提到的那类分立电路集成到一小片硅芯片上。芯片通常装在塑料封装内，通过内部的细导线与外部金属引脚相连。放大器、稳压器等 IC 被称为模拟器件，也就是说，它们接收和产生的信号，其电压可以有不同的大小。（这与只使用两种电压电平的数字 IC 不同。）对任何从事实用电路设计的人来说，熟悉 IC 都是必不可少的。

接下来是数字电子学。数字电路只使用两种电压状态：高电平（例如 5 V）或低电平（例如 0 V）。之所以只采用两种电压状态，是为了便于处理和存储数据，包括数字、符号以及控制信息。要把信息编码成数字电路可以使用的信号，就需要将比特（即 1 和 0，分别对应高、低电平）组合成具有特定含义的“字”。这些“字”在某个具体电路中代表什么，由设计者决定。与模拟电子学不同，数字电子学使用一套全新的元件，而其中的核心元件都采用集成电路的形式。

数字电子学中使用了大量专用 IC。有些用于对输入信息进行逻辑运算，有些用于计数，还有些用于存储信息，以便日后读取。数字 IC 包括逻辑门、触发器、移位寄存器、计数器、存储器、处理器等。正是数字电路赋予了电子装置“大脑”。为了让数字电路与模拟电路相互配合，需要专门的模数（A/D）转换电路，把模拟信号转换为由 1 和 0 组成的序列。同样，数模转换电路则用来把由 1 和 0 组成的序列转换为模拟信号。

了解数字电子学的基本原理之后，我们就可以探索微控制器的世界了。微控制器是一种可编程的数字电子器件，能够通过 I/O 引脚读取传感器的数值并控制输出器件；这些功能都集中在一块 IC 上，由一小段程序控制。

贯穿上述所有内容的，还有电子学的实践部分。这包括学习阅读电路原理图，使用面包板搭建电路原型，使用万用表、示波器和逻辑探头测试原型，必要时修改原型，以及利用各种工具和专用电路板制作最终的电路。

下一章，我们将从头开始，学习电子学的理论基础。

---

## 图 1.1 英文标注中文对照（译者附表）

以下对照按原图的区域整理，用于配合阅读原图。

| 图中英文 | 中文 |
| --- | --- |
| Basic Elements of Electronics | 电子学的基本要素 |
| Theory; Electronics; Laws, rules, etc. | 理论；电子学；定律、规则等 |
| Power Sources | 电源 |
| Battery; DC power supply; AC outlet; Solar cell | 电池；直流电源；交流电源插座；太阳能电池 |
| DC; AC; V; t | 直流；交流；电压；时间 |
| Discrete Passive Components | 分立无源元件 |
| Resistors; Capacitors; Transformers; Inductors; Crystals | 电阻器；电容器；变压器；电感器；晶体谐振器 |
| Basic Passive Circuits | 基本无源电路 |
| Current & Voltage dividers, alternators; RC delay circuits, filters, etc. | 分流器与分压器、交流发电机〔见下方译注〕；RC 延时电路、滤波器等 |
| Semiconductor technology | 半导体技术 |
| Discrete Active Components | 分立有源元件 |
| Diodes; Transistors; Thyristors | 二极管；晶体管；晶闸管 |
| Discrete Circuits | 分立元件电路 |
| Half-wave rectifiers; Full-wave rectifiers | 半波整流器；全波整流器 |
| Amplifiers; Oscillators; Drivers | 放大器；振荡器；驱动器 |
| mixers, modulators, voltage multipliers, regulators, etc. | 混频器、调制器、倍压器、稳压器等 |
| in; +V | 输入；正电源电压 |
| Integrated Circuits; Analog ICs; Digital ICs; miniaturized | 集成电路；模拟 IC；数字 IC；小型化 |
| Input Devices | 输入器件 |
| Switch; Keyboard; Mic | 开关；键盘；麦克风 |
| Phototransistor; Thermistor; Strain gauge | 光敏晶体管；热敏电阻；应变片 |
| Generator; Receiving antenna | 发电机；接收天线 |
| Output Devices | 输出器件 |
| Speaker; Buzzer; Solenoid | 扬声器；蜂鸣器；电磁执行器 |
| DC motor; Stopper; RC servo | 直流电动机；步进电动机〔原图误作 Stopper，见下方译注〕；遥控模型伺服机构（舵机） |
| LED display; LCD; Lamp; Phototube | LED 显示器；液晶显示器；灯；光电管 |
| Transmitting antenna | 发射天线 |
| Digital Circuits; “Smart circuits” | 数字电路；“智能电路” |
| Logic gates; AND; NOT; XOR | 逻辑门；与；非；异或 |
| Flip-flops; DRAM | 触发器；动态随机存取存储器 |
| counters, timers, processors, shift registers, etc. | 计数器、定时器、处理器、移位寄存器等 |
| Analog; Digital | 模拟；数字 |
| Input/output devices; Analog circuits; Logic circuits | 输入／输出器件；模拟电路；逻辑电路 |
| Analog signal; Digital signal; Analog/digital conversion | 模拟信号；数字信号；模拟／数字转换 |
| Test Equipment | 测试仪器 |
| Oscilloscope; Multimeters; Logic probes | 示波器；万用表；逻辑探头 |
| Function generator; Frequency counter | 函数信号发生器；频率计 |
| Circuit Construction | 电路制作 |
| Prototype; Solder; Iron; PC board; Enclosure | 电路原型；焊锡；电烙铁；印制电路板；外壳 |
| … ALL GO INTO | ……这些共同构成 |
| Computers; Robots; “In-the-ear” thermometer | 计算机；机器人；耳温计 |
| Sensors; Data loggers; Mystery gadgets | 传感器；数据记录仪；神奇的小装置 |

> 译注：原图在 “Basic Passive Circuits” 区域写的是 *alternators*（交流发电机），结合本章正文中的 *attenuators*（衰减器）及该区域内容判断，此处疑为 *attenuators* 的误植。原图输出器件区域的 *Stopper* 结合电机示意图及正文中的 *stepper* 判断，应为 *Stepper*（步进电动机）的误植。图片保留原样，以上说明为译者注。
