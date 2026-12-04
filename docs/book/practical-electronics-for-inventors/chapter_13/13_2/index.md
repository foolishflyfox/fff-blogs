# 13.2　微控制器示例

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 13 章的 13.2 节 “Example Microcontrollers”，包含 13.2.1–13.2.4、表 13.1 和全部程序示例，书内第 844–863 页（PDF 第 873–892 页）。保留原书图表号；原文问题另加译注。

微控制器有许多不同的系列。其中两个很受欢迎的系列分别由 Atmel 和 Microchip 制造。本节将详细介绍这两家制造商的微控制器。

## 13.2.1　ATtiny85 微控制器

Atmel ATtiny85 是一只 8 引脚集成电路，有表面贴装和通孔双列直插（DIL）封装。该器件只需极少的外部元件就能工作。图 13.2 展示了这个小封装内部的组成。

![图 13.2：ATtiny 的内部框图](images/figure_13_2.png)

_图 13.2。ATtiny 框图。8-BIT DATABUS：8 位数据总线；PROGRAM COUNTER：程序计数器；PROGRAM FLASH：程序闪存；INSTRUCTION REGISTER／DECODER：指令寄存器／译码器；GENERAL PURPOSE REGISTERS：通用寄存器；ALU：算术逻辑单元；STATUS REGISTER：状态寄存器；PROGRAMMING LOGIC：编程逻辑；STACK POINTER：堆栈指针；WATCHDOG TIMER：看门狗定时器；MCU CONTROL／STATUS REGISTER：微控制器控制／状态寄存器；TIMER/COUNTER：定时器／计数器；INTERRUPT UNIT：中断单元；UNIVERSAL SERIAL INTERFACE：通用串行接口；TIMING AND CONTROL：时序与控制；CALIBRATED INTERNAL OSCILLATOR：经校准的内部振荡器；DATA EEPROM：数据 EEPROM；ADC/ANALOG COMPARATOR：ADC／模拟比较器；DATA REGISTER／DATA DIR. REG. PORT B：B 端口数据／数据方向寄存器；PORT B DRIVERS：B 端口驱动器；CONTROL LINES：控制线；RESET：复位；VCC、GND：电源与地。X、Y、Z 为寄存器组中的指针寄存器。_

ATtiny85 有三种不同的存储器：

- 8 kB 闪存，用于保存程序指令。
- 256 字节 SRAM，用于保存执行指令时的数据。
- 512 字节 EEPROM，用于保存断电后仍需保留的非易失性数据。

> 译注：原文把 ATtiny85 的 SRAM 容量写成 256 字节；该型号实际为 512 字节，256 字节对应 ATtiny45；容量和 ADC 通道数可核对 [Microchip ATtiny85 产品资料](https://www.microchip.com/en-us/product/ATTINY85)。

看门狗定时器允许微控制器进入功耗极低的睡眠模式，并在经过一定时间后唤醒它。

器件既可使用精度较低的内部振荡器，也可牺牲两个原本用于输入或输出的引脚，改用外部晶体振荡器。

两个定时器可用于产生内部中断，即周期性触发某段代码的执行。也可以由引脚电平变化触发外部中断。

原文称所有 I/O 引脚都可以配合内部 ADC 使用；ATtiny 还具有通用串行接口，能够与包括 USB、集成电路间总线（I²C）和串行接口在内的多种串行总线通信。13.5 节将进一步介绍这些串行协议。

> 译注：ATtiny85 的 ADC 输入通道为 ADC0–ADC3，并非全部 I/O 引脚都能作为 ADC 输入。USI 硬件主要支持双线和三线同步串行通信，没有原生 USB 控制器；USB 或异步串口若以软件实现，不能视为 USI 自带的功能。

### 尽量减少外部元件

图 13.3 说明，使用 ATtiny 制作装置所需的元件可以少到什么程度。电位器接到一个作为模拟输入使用的引脚上，例如可以用它控制 LED 闪烁的快慢。

![图 13.3：ATtiny85 LED 闪烁器](images/figure_13_3.png)

_图 13.3。ATtiny85 LED 闪烁器。3 V 电源；RESET（引脚 1）经 R1（1 kΩ）上拉；PB3（引脚 2）接 10 kΩ 电位器滑动端；PB4（引脚 3）经 270 Ω 电阻驱动 LED；VCC、GND 分别为引脚 8、4；电源间接 100 nF 去耦电容。_

R1 可以由 RESET 引脚到 VCC 的直接连线代替；不过，在这里使用电阻，便能通过拉低 RESET 强制复位，而编程过程中正需要这样做。

在时钟频率不超过 10 MHz 时，芯片可由 2.7–5.5 V 电源供电，因此适合采用一只 3 V 锂电池或两节 AA 电池。时钟频率可以在编程时设定，也能在 ATtiny 运行过程中由程序修改。控制时钟频率的主要原因是降低功耗。在 1 MHz 下，原文给出的消耗电流可低至 300 µA；在等待看门狗定时器中断的掉电模式下，原文给出的消耗电流仅为 0.1 µA。

> 译注：这些低功耗数值不能脱离供电电压、温度和外设设置使用；尤其是看门狗保持运行时，其自身也消耗电流，不能直接把关闭看门狗等条件下的最低掉电电流当作看门狗唤醒模式的功耗。

你可能想问：用 555 定时器就能完成的东西，为什么还要用微控制器？为什么不呢？微控制器比 555 贵一些，但也只要约 1 美元，而且所需元件还可以略少。更重要的是灵活性大得多。采用相同的硬件，可以实现一些巧妙的功能，例如电位器旋到最逆时针位置时，让 LED 完全熄灭。此外，还有三个未使用的 I/O 引脚可以另作他用。

代价是，使用微控制器必须编程。不过，如果你确实打算开发一种最终成为产品的装置，其中很可能本来就会用到微控制器。

### 用 AVR Studio 为 ATtiny 编程

ATtiny 的制造商 Atmel 提供了一套名为 AVR Studio 的集成开发环境（IDE，见图 13.4），可以减轻微处理器编程的一些负担。

![图 13.4：AVR Studio 中的闪烁程序](images/figure_13_4.png)

_图 13.4。AVR Studio 与 Blink（闪烁）程序。编辑器、工程和编译输出窗口用于编写、组织和构建程序。图中主要代码如下。_

```c
#include <avr/io.h>

int main(void)
{
  while (1)
  {
    // 将 B 端口的引脚全部设为输出
    DDRB = 0xff;
    _delay_ms(500);
    // 将 B 端口各引脚全部置高
    PORTB = 0xff;
    // 将 B 端口各引脚全部置低
    PORTB = 0x00;
    _delay_ms(500);
  }
}
```

> 译注：图中代码未包含声明 `_delay_ms` 所需的 `<util/delay.h>`，也没有在 `PORTB = 0xff` 与紧随其后的置低操作之间延时；照图执行不能得到预期的等长亮灭。应补充相应头文件、正确设置时钟频率，并在置高后加入延时。

ATtiny 通常使用 C 语言编程，在性能和可读性之间取得良好折中。这里所说的可读性，是指除了作者以外的人也能读懂程序。

标准的 AVR Studio 工作方式功能强大、灵活，但所需编写的 C 代码层次较低，远不如 BASIC Stamp 的语言容易上手。

### 用 Arduino 为 ATtiny 编程

许多人使用 Arduino 库来简化代码编写。它包含各种实用函数，与 BASIC Stamp 语言中的命令颇为相似。Arduino 库源于 Wiring 项目，后者是适用于 AVR 微控制器的实用库，主要与 Arduino 开发板一起使用（见 13.4 节）。不过，Arduino IDE（与 AVR Studio 不同）也可用于为 AVR 8 位系列中的大多数处理器编程，包括 ATtiny85。

图 13.5 展示了 Arduino IDE 中控制前述硬件的程序，原文在此引用图 13.4。

> 译注：所控制的 LED 闪烁器硬件实际见图 13.3，图 13.4 是 AVR Studio 的程序界面。图 13.5 的程序读取电位器，以读数控制 LED 点亮和熄灭的延时；ATtiny 的 Arduino 引脚映射须结合所用核心核对。

![图 13.5：使用 Arduino IDE 为 ATtiny 编程](images/figure_13_5.png)

_图 13.5。用于 ATtiny 的 Arduino IDE。图中程序的主要操作是 `analogRead(potPin)`（读取电位器），`digitalWrite(ledPin, HIGH/LOW)`（点亮／熄灭 LED），以及 `delay(potReading / 2)`（按读数的一半延时）。图中程序重排如下。_

```cpp
const int ledPin = 4;
const int potPin = 3;

void setup()
{
  pinMode(ledPin, OUTPUT);
  pinMode(potPin, INPUT);
}

void loop()
{
  int potReading = analogRead(potPin); // 0–1023
  digitalWrite(ledPin, HIGH);
  delay(potReading / 2);
  digitalWrite(ledPin, LOW);
  delay(potReading / 2);
}
```

Arduino IDE 是开源软件，可在 Mac、Linux 和 Windows 系统上运行。要用于 ATtiny 微控制器，必须额外安装一些配置文件和库文件。这套说明由 MIT 开发，安装和下载详情见原书网址：<http://hlt.media.mit.edu/?p=1695>。

这里使用 ATtiny 而非完整 Arduino 开发板的优点，是成本较低（一只 ATtiny 不超过 1 美元），功耗也较低。13.4 节将介绍 Arduino。

无论使用 AVR Studio 还是 Arduino，都需要连接到计算机 USB 端口的 USB 编程器硬件。这些编程器采用在线系统编程（ICSP）技术，通过一个与 ATtiny 引脚相连的 6 针接头进行编程。这也解释了为何用电阻将 RESET 引脚上拉：该引脚也是编程器所使用的引脚之一。开发时常把这个接头设计到电路 PCB 上，以便方便地修改固件。

### 其他 ATtiny 微控制器

如果需要更多 I/O 引脚，或者愿意减少存储容量来降低成本，可以考虑 ATtiny 系列的其他型号。Atmel 网站提供了其全部微控制器的比较表，原书网址为 <http://www.atmel.com/products/microcontrollers/avr/tinyAVR.aspx?tab=parameters>。

## 13.2.2　PIC16Cx 微控制器

简要了解 ATtiny85 后，下面看看竞争对手 Microchip 的器件。与 ATtiny 系列一样，这些也是 8 位微控制器。

图 13.6 给出了 Microchip 的 PIC16Cx 系列。如内部体系结构图所示，两种微控制器都在片内集成 CPU、EPROM、RAM 和 I/O 电路。其体系结构基于寄存器文件的概念，程序与数据各自使用独立的总线和存储器，即哈佛结构。这样便能并行进行操作：在“预取”一条指令的同时，当前指令正在数据总线上执行。

![图 13.6：PIC16C56 与 PIC16C57 的引脚和内部结构](images/figure_13_6.png)

_图 13.6。Microchip PIC16C56／PIC16C57 微控制器。左侧为 IC pinouts（集成电路引脚）；右侧为 PIC16C5x 系列内部结构。Program memory：程序存储器；Program counter：程序计数器；Instruction register／decoder：指令寄存器／译码器；Stack：堆栈；File registers：文件寄存器；W reg：工作寄存器；ALU：算术逻辑单元；Status：状态寄存器；Oscillator：振荡器；Watchdog timer：看门狗定时器；I/O ports：I/O 端口；RTCC：实时时钟／计数器；RA、RB、RC：A、B、C 端口引脚。_

PIC16C56 的程序存储器（EPROM）可存放 1024 个字，PIC16C57 可存放 2048 个字。8 位 ALU 配有一个临时工作寄存器，在工作寄存器与任意文件寄存器保存的数据之间执行算术和布尔运算。ALU 和寄存器文件构成最多含 80 个可寻址 8 位寄存器的系统，I/O 端口经 8 位数据总线连接。32 字节 RAM 可直接寻址，其余字节通过存储体切换访问。

为了使位数据移动，也就是产生时钟，PIC 控制器需要在 OSC1 和 OSC2 引脚上连接晶体或陶瓷谐振器。20 MHz 时钟下，PIC 微控制器可达到每秒 500 万条指令（5 MIPS）。内部还包含看门狗定时器，采用无需外部元件的片内自由运行 RC 振荡器。主时钟停止后，它仍继续运行，因此不论控制器正在工作还是睡眠，都可独立产生复位。

这些芯片也有若干 I/O 引脚，可连接光传感器、扬声器、LED 或其他逻辑电路等外部设备。PIC16C56 提供 12 个 I/O 引脚，原文把它们列为 A 端口（RA3–RA0）、B 端口（RB7–RB0）和 C 端口（RC7–RC0）。PIC16C57 比 PIC16C56 多 8 个 I/O 引脚。

> 译注：这里的端口列举有误。PIC16C56 的 12 个 I/O 为 A 端口 4 位和 B 端口 8 位；额外的 C 端口 8 位属于 PIC16C57，后者共 20 个 I/O。

### 为 PIC 微控制器编程

微控制器使用一组机器码指令（1 和 0），完成加法、比较、采样和通过 I/O 端口输出数据等任务。这些机器码通常通过连接 PC 的编程器写入板上的 ROM（EPROM、EEPROM 或闪存）。不过，实际编程时并不直接写机器码，而是在 PC 上的编辑器中使用高级语言。可以使用常见的 C 语言，也可以使用制造商为充分利用其微控制器功能而定制的语言。若追求极致性能，还可使用汇编语言，同时减少存储占用和程序体积，但代价是降低代码可读性。

借助制造商提供的手册和软件，你可以学习如何编写语句，让微控制器执行指定任务。先在编辑器中输入语句，再用编译／运行选项检查语法错误。认为程序准备就绪后，保存程序，并运行编译器将其翻译为机器语言。如果程序有错，编译器可能拒绝转换。这时必须返回文本编辑器修正错误，再继续下一步。

消除错误并成功编译后，还要用第三种软件把程序装入微控制器。这可能需要将微控制器从电路中取下，放入连接主机 PC 的专用编程器，也可以采用上一节介绍的 ICSP。

另一种方式是使用解释器而非编译器。解释器是一种驻留在微控制器 ROM 中、而非主机 PC 上的高级语言翻译程序。这通常意味着还需要外部 ROM（EPROM、EEPROM 或闪存）来存放实际程序。按原文的描述，解释器接收 PC 发来的高级语言代码，当场解释，并把翻译后的代码（机器码）放入外部 ROM，供微控制器使用。

> 译注：解释执行通常是在运行时逐条处理源程序或中间代码，并非先把整段程序转为机器码存入外部 ROM。下面 BASIC Stamp 的具体情况是：外部 EEPROM 保存标记化程序，片内解释器读取标记并执行。

解释器会占用宝贵的片内存储空间，看起来可能有些浪费；从外部存储器读取程序指令还会显著降低运行速度。不过，解释器也有重要优点：片内可以即时翻译，在主机程序与微控制器之间建立直接、交互式的关系。这样可以逐步编写程序，立即尝试小段代码，下载到微控制器后检验它们是否工作。编写源代码的主机程序往往还提供调试功能：微控制器运行程序时，主机屏幕会显示结果，例如某个 I/O 引脚的逻辑状态，帮助找出程序或接线中可能的错误。因此，可以分别完善发声、步进电动机控制等具体任务。

在解释执行（接下来介绍的 BASIC Stamp）与编译后的机器码（AVR Studio）之间，还有一种折中方式：采用装有引导加载程序的微控制器，例如 Arduino。原文先称引导程序装在 EEPROM 中，接着解释其做法是在微控制器闪存中一次性安装一个小程序。每次复位后，引导程序先运行，快速检查串口上是否有编程命令；若有，就将串行数据写入器件闪存，然后运行。这便省去了专用编程硬件。

> 译注：这里的 EEPROM 与随后“闪存”的表述不一致；经典 AVR Arduino 的引导加载程序位于程序闪存的引导区。引导加载程序负责装载已编译的程序，本身并非解释执行与本机代码之间的一种语言执行方式。

### 用 BASIC Stamp 为 PIC 编程

BASIC Stamp 本质上是一种内置解释器软件的微控制器模块，还包括 EEPROM、稳压器和陶瓷振荡器等辅助电路。它容易编程，功能较强，价格相对便宜，整套入门套件约 80 美元，因此很适合初学者。它在发明家和电子爱好者中也很流行，网上有大量有用的资料、应用笔记和经过完整测试的项目。

最早的 Stamp 由 Parallax 公司于 1993 年推出，因外形像邮票而得名。早期版本为 REV D，后续改进产生了 BASIC Stamp I（BSI），然后是 BASIC Stamp II（BSII）。

BSI 和 BSII 都在微控制器的 EPROM 中内置了专门定制的 BASIC 解释器固件，两者均使用 PIC 微控制器。实际运行的程序保存在板载 EEPROM 中。一接上电池，Stamp 就运行存储器里的 BASIC 程序。需要重新编程时，只需暂时将其接到运行简单主机程序的 PC，输入新程序、按一下键，就能装入 Stamp。I/O 引脚可接检测开关、LED 显示器、LCD、伺服电机和步进电动机等数字设备。

这里着重介绍 BSII。入门需要编程软件、编程电缆、手册、BASIC Stamp 模块，以及可选的合适载板。BSII 入门套件包含这些东西，比逐件购买便宜。BASIC Stamp 系列的更多信息见原书网址 <http://www.parallax.com/tabid/436/Default.aspx>。

**说明：** 要全面理解 BASIC Stamp 编程的各种细节，必须阅读用户手册。不过，仅阅读手册未必是最佳学习方法，尤其对初学者而言，很容易迷失在技术术语中。Scott Edwards 的 _Programming and Customizing the Basic Stamp Computer_（McGraw-Hill，2001）是一个适合进一步学习的资料来源；它面向初学者，易于阅读。

### BASIC Stamp II

BSII 是一个采用 24 引脚 DIL 封装的模块（见图 13.7）。它的大脑为 PIC16C57 微控制器，其内部一次可编程 EPROM（OTP-EPROM）已经永久写入 PBASIC2 指令集。给 BSII 编程时，是让 PIC16C57 把称为 **token（标记）**的符号保存在外部 EEPROM 中。程序运行时，PIC16C57 从存储器取出标记，将其解释为 PBASIC2 指令并执行。PIC16C57 的内部程序执行速率为 5 MIPS；不过，每条 PBASIC2 指令要执行许多机器指令，因此较慢，原文称约为 3–4 MIPS。

> 译注：这里的“3–4 MIPS”与“较慢”及下文“约每秒 4000 条指令”矛盾；应为约每秒 3000–4000 条 PBASIC 指令，而非每秒数百万条。

![图 13.7：BASIC Stamp II 模块、电路及载板](images/figure_13_7.png)

_图 13.7。左侧为 BASIC Stamp II（BS2-IC Rev. C）完整电路；右上为 PC 到 BS2-IC 的连接与 24 引脚定义；右下为 BS2-IC 载板。Voltage regulator：稳压器；EEPROM：程序存储器；resonator：谐振器；reset circuit：复位电路；I/O header：I/O 排针；IC socket：芯片插座；battery clips：电池夹；serial port：串口；prototyping area：原型实验区。VIN、VDD、VSS 分别为输入电源、稳压电源和地；SIN、SOUT、ATN 分别为串行输入、串行输出和注意／复位信号；P0–P15 为通用 I/O。_

BSII 有 16 个可供程序通用的 I/O 引脚 P0–P15。这些引脚可与 TTL 到 CMOS 的各种现代 5 V 逻辑器件连接，严格来说，其特性类似 74HCT 系列。引脚作为输入还是输出，由程序设定。设为输出时，可向 LED、伺服电机等发送信号；设为输入时，可接收开关、光传感器等外部设备的信号。每个 I/O 引脚可拉出 20 mA、灌入 25 mA。P0–P7 与 P8–P15 分为两组，每组总拉出电流为 40 mA、总灌入电流为 50 mA。

#### 2048 字节 EEPROM

BSII 中 PIC 的内部 OTP-EPROM 已在工厂永久写入 Parallax 固件，使之成为 PBASIC2 解释器芯片。Stamp PIC 的内部程序存储器保存了整个 PBASIC 语言解释器，不能再用于保存用户的 PBASIC2 程序。用户主程序必须保存在 EEPROM 中；这种存储器断电不丢失数据，也容易重新编程。主机创建的 PBASIC2 程序装入 BSII 的 EEPROM 时，从最高地址 2047 向低地址存放。多数程序用不完全部 EEPROM，因此 PBASIC2 允许在未使用的低地址部分保存数据。程序从上向下存，数据从下向上存。若两者重叠，Stamp 主机软件会检测到并显示错误消息。

#### 复位电路

BSII 带有复位电路。刚接通电源时，或者电池电量不足导致供电波动时，电源电压可能低于所需的 5 V。在这种欠压情况下，PIC 可能行为异常。因此设计中加入了复位芯片，强制 PIC 复位到程序起点，并保持复位，直到电源电压回到允许范围。

#### 电源

BSII 内部设有 5 V 稳压器，以免直接使用不稳定的电源。稳压器接受略高于 5 V 至 15 V 的输入，并将其稳为 5 V，最多提供 50 mA。稳压后的 5 V 从 VDD 输出，可以为电路其他部分供电，但所需电流不得超过 50 mA。

> 译注：外部负载可用的电流还须扣除模块自身消耗，并考虑输入电压和稳压器散热；不能把 50 mA 全部当作外设可用电流。

#### 将 BSII 接到主机 PC

给 Stamp 编程，必须把它接到运行主机软件的 PC 上，以编写、编辑、下载和调试 PBASIC2 程序。PC 通过 RS-232（COM 端口）接口与 BSII 通信，相关引脚为 SIN、SOUT 和 ATM，分别表示串行输入、串行输出和注意信号。

编程时，主机程序使 ATM 产生高电平脉冲，复位 PIC；随后通过 SIN 向 PIC 发送信号，表示要下载新程序。图 13.7 给出了 PC 与 BSII 的接法。这套连接可使 PC 复位 BSII 以进行编程、下载程序，并接收 BSII 的调试数据。DB9 插座的第 6、7 脚之间还有一对连接，供主机软件识别 BSII 所接的端口。

> 译注：原文此处将注意信号写为 ATM，图中及通常的引脚名称为 ATN（attention）。

通常使用专用 BSII 载板进行编程。载板带有原型实验区、I/O 排针、BSII 芯片插座、9 V 电池夹和 RS-232 串口连接器，如图 13.7 所示。载板、编程电缆和软件可作为入门套件购买。

### PBASIC 语言

虽然 BASIC Stamp 的名字含有 BASIC，但不能使用 Visual BASIC 为它编程。它没有图形用户界面、硬盘或大量 RAM。必须使用 Parallax 专为发挥 BASIC Stamp 全部功能设计的 PBASIC。

PBASIC 是许多人熟悉的 BASIC 语言的一种混合形式：既包含普通 BASIC 控制结构的简化版本，也有用于高效控制 I/O 引脚的专用命令。它容易掌握，包含 GOTO、FOR…NEXT、IF…THEN 等熟悉的指令，也有稍后介绍的 PULSOUT、DEBUG、BUTTON 等 Stamp 专用指令。

先在 Microsoft Windows PC 上，或者在通过虚拟化软件运行 Windows 的 Linux 或 Mac 系统上，使用 BSII 编辑器编写程序。完成应用代码后，将 Stamp 接到计算机串口或 USB 转串口适配器，为 Stamp 供电，再下载代码。下载成功后，立即从第一行开始执行新程序。

Stamp 能存放的程序大小有限。BSII 有 2048 字节程序空间，约够 500–600 行 PBASIC 代码。解释器芯片（PIC）要求存储器容量固定，因而程序存储器不能扩展。不过，数据存储器可以扩展：将 EEPROM 或其他存储器接到 Stamp 的 I/O 引脚，即可增加数据存储空间，但 PBASIC 程序必须提供与这些外部存储器通信的代码。进行监测和数据记录的 Stamp 应用，例如野外环境测量仪器，常需要额外数据存储器。

与其他高级语言一样，PBASIC 需要定义变量和常量，使用地址标号、数学与二进制运算符，以及分支、循环、数值处理、数字 I/O、串行 I/O、模拟 I/O、声音 I/O、EEPROM 访问、时间和功率控制等指令。下面简要介绍 PBASIC2 的语言要素。

**注释。** 可以在程序中添加注释，说明正在做什么。注释以单引号 `'` 开头，一直延续到行末。

**变量。** 变量是程序用于保存和读取数值的存储位置，其数值范围有限。在 PBASIC2 中使用前，必须先声明。常用 `VAR` 指令：

```text
symbol VAR size
```

`symbol` 是名称，必须以字母开头，可含字母、数字和下划线，且不能与 PBASIC 关键字或程序中的标号相同。`size` 指定存储位数。PBASIC2 提供四种大小：bit（1 位）、nib（4 位）、byte（8 位）和 word（16 位）。例如：

```text
' 声明变量
sense_in VAR bit     ' 取值为 0 或 1
speed    VAR nib     ' 取值范围 0–15
length   VAR byte    ' 取值范围 0–255
n        VAR word    ' 取值范围 0–65535
```

**常量。** 常量是在程序开始处赋值、以后保持不变的数值，可在程序中替代相应数字。用 `CON` 指令定义：

```text
beeps CON 5          ' 蜂鸣次数
```

PBASIC2 默认数字采用十进制，但也可以用前缀表示二进制和十六进制。二进制数字前加 `%`，例如 `%01110111`；十六进制前加 `$`，例如 `$EF`。引号中的文字会自动转换成相应的 ASCII 码，例如 `"A"` 对应 65。

**地址标号。** 编辑器用地址标号指向程序内的地址（位置），不同于某些 BASIC 版本使用的行号。标号可由字母、数字和下划线组合，但首字符不能为数字，也不能与 PBASIC 指令、变量等保留名称相同。可以命令程序跳到标号，执行其后指令。标号以冒号结束，例如 `loop:`。

**数学运算符。** PBASIC2 使用一元和二元两类运算符。一元运算符优先于二元运算符，总是先执行。例如表达式 `10 - SQR 16`，BSII 先求 16 的平方根，再从 10 中减去结果。

| 一元运算符 | 说明 |
| --- | --- |
| `ABS` | 返回绝对值 |
| `SQR` | 返回平方根 |
| `DCD` | $2^n$ 译码 |
| `NCD` | 对 16 位数值进行优先编码 |
| `SIN` | 返回二进制补码表示的正弦值 |
| `COS` | 返回二进制补码表示的余弦值 |

| 二元运算符 | 说明 |
| --- | --- |
| `+`、`-` | 加、减 |
| `/`、`//` | 除法、除法余数 |
| `*` | 乘法 |
| `**` | 乘积的高 16 位 |
| `*/` | 乘以一个由 8 位整数部分和 8 位小数部分组成的数 |
| `MIN`、`MAX` | 分别将数值限制在指定下限以上、指定上限以下 |
| `DIG` | 返回数值中指定位置的十进制数字 |
| `<<`、`>>` | 将各位左移、右移指定位数 |
| `REV` | 反转指定位数的顺序 |
| `&` | 两个数值按位与 |
| `\|` | 两个数值按位或 |
| `^` | 两个数值按位异或 |

表 13.1 列出了 BSII 使用的 PBASIC 指令。语法中的花括号表示可选项，方括号属于相应指令的参数形式。

_表 13.1　PBASIC 指令（合并原书续表）。_

| 类别／指令 | 说明 |
| --- | --- |
| **分支** | |
| `IF condition THEN addressLabel` | 判断条件；若为真，则跳到 `addressLabel`。比较关系：`=`、`<>`（不等于）、`>`、`<`、`>=`、`<=`。 |
| `BRANCH offset, [address0, address1, ... addressN]` | 若偏移量在范围内，跳到对应地址。 |
| `GOTO addressLabel` | 跳到指定标号。 |
| `GOSUB addressLabel` | 保存下一条指令地址，再跳到指定标号执行子程序，准备在子程序结束后返回调用处。 |
| `RETURN` | 从子程序返回。 |
| **循环** | |
| `FOR variable = start TO end {STEP stepVal} ... NEXT` | 重复执行 FOR 与 NEXT 之间的程序，按步长递增或递减变量，直到其值越过终值。 |
| **数值处理** | |
| `LOOKUP index, [value0, value1, ... valueN], resultVariable` | 按索引查表，将对应值保存到变量。索引超出表中最大索引时，变量不变。列表最多 256 个值。 |
| `LOOKDOWN value, {comparisonOp,} [value0, value1, ... valueN], resultVariable` | 按比较运算符指定的关系，将数值与列表比较；把第一个满足条件的项目索引存入结果变量。无匹配则结果变量不变。 |
| `RANDOM variable` | 打乱 byte 或 word 变量中的各位，生成伪随机数。 |
| **数字 I/O** | |
| `INPUT pin`、`OUTPUT pin` | 将指定引脚设为输入、输出。 |
| `REVERSE pin` | 将输出引脚变为输入，将输入引脚变为输出。 |
| `LOW pin`、`HIGH pin` | 使指定引脚输出低、高电平。 |
| `TOGGLE pin` | 翻转引脚状态。 |
| `PULSIN pin, state, resultVariable` | 测量脉冲宽度，单位为 2 µs。 |
| `PULSOUT pin, time` | 暂时翻转引脚电平，输出持续 `time × 2 µs` 的定时脉冲。 |
| `BUTTON pin, downstate, delay, rate, bytevariable, targetstate, address` | 对按钮消抖、执行自动重复；按钮处于目标状态时跳到指定地址。按钮电路可以低电平或高电平有效。 |
| `SHIFTIN dpin, cpin, mode, [result{\bits}{,result{\bits}...}]` | 从同步串行器件移入数据。 |
| `SHIFTOUT dpin, cpin, mode, [data{\bits}{,data{\bits}...}]` | 向同步串行器件移出数据。 |
| `COUNT pin, period, variable` | 在 `period` 毫秒内统计指定引脚的周期数（0–1–0 或 1–0–1），存入变量。 |
| `XOUT mpin, zpin, [house\keyOrCommand{\cycles}{,house\keyOrCommand{\cycles}...}]` | 产生 X-10 电力线控制码。 |
| **串行 I/O** | |
| `SERIN rpin{\fpin}, baudmode, {plabel,}{timeout,tlabel,}[inputData]` | 接收异步串行传输。 |
| `SEROUT tpin, baudmode, {pace,}[outputData]` | 串行发送数据，可选字节间隔与流量控制。 |
| **模拟 I/O** | |
| `PWM pin, duty, cycles` | 输出快速脉宽调制，之后将引脚恢复为输入；配合电阻、电容可输出 0–5 V 模拟电压，见 13.5 节。 |
| `RCTIME pin, state, resultVariable` | 测量 RC 充放电时间，可测电位器位置或电容传感中的电容量，见第 6 章。 |
| **声音** | |
| `FREQOUT pin, duration, freq1{,freq2}` | 在指定时间内产生一个或两个指定频率的正弦音。 |
| `DTMFOUT pin, {ontime,offtime,}{,tone...}` | 产生双音多频（DTMF，即电话按键音）。 |
| **EEPROM 访问** | |
| `DATA` | 在下载 PBASIC 程序前向 EEPROM 存入数据。 |
| `READ location, variable` | 读取 EEPROM 指定位置，存入变量。 |
| `WRITE address, byte` | 向 EEPROM 指定地址写入一个字节。 |
| **时间** | |
| `PAUSE milliseconds` | 暂停程序，不做操作，范围为 0–65535 ms。 |
| **功率控制** | |
| `NAP period` | 短时间睡眠；不驱动负载时，电流降至约 50 µA。持续时间为 $2^{\mathrm{period}}\times18\ \mathrm{ms}$。 |
| `SLEEP seconds` | 睡眠 1–65535 秒，原文称功耗“减少约 50 µA”。 |
| `END` | 睡眠直到电源重新接通或 PC 连接，电流约 50 µA。 |
| **程序调试** | |
| `DEBUG outputData{,outputData...}` | 在 PC 的 BSII 主机程序中显示变量和消息；输出项可为文本字符串、变量、常量、表达式、格式修饰符和控制字符。 |

> 译注：表中 `SLEEP` 的 50 µA 应理解为睡眠电流约降至该数量级，而非只减少 50 µA。原表 `SERIN` 的 `plabe`、`tlabe` 是标号名称的排印残缺，此处补为 `plabel`、`tlabel`；`DTMFOUT` 原表的音调列表写法也不完整，完整使用时须按该指令语法提供方括号音调列表。

### 调试

BASIC Stamp 编辑器有两项方便的 PBASIC 调试功能：语法检查和 `DEBUG` 命令。

一旦尝试下载到 BASIC Stamp，编辑器就会自动检查语法。出现任何语法错误，下载都会中止，编辑器会显示错误消息，并指出源代码中的错误位置。

`DEBUG` 与语法检查不同，它是写在程序中的一条指令，用于寻找逻辑错误——Stamp 不会认为有错，却违背设计者意图的情况。它类似 BASIC 的 `PRINT`，可在程序运行时打印指定变量的当前状态。如果代码中有 `DEBUG`，下载完成后编辑器会打开专门窗口显示结果。

### 用 BSII 制作机器人

为了说明用 BSII 制作有趣装置有多容易，下面看一个机器人应用。主要目标是避免机器人撞到物体。它四处移动，接近物体时停下、后退，再朝另一个方向走。组成如下：

- BSII 充当大脑。
- 两只连接车轮的伺服电机充当双腿。
- 一对红外发射器和传感器充当眼睛。
- 一只压电扬声器充当声音器官。

图 13.8 展示了完成的机器人和各个组成部分。

![图 13.8：避障机器人的元件和接线](images/figure_13_8.png)

_图 13.8。用于制作避障机器人的元件及连接。Left／Right servo (modified)：改装后的左／右伺服电机；IR sensor：红外传感器；IR LEDs：红外发光二极管；Piezo transducer：压电换能器；Robot shown assembled：组装后的机器人。BSII 的 P0、P1 控制右、左伺服电机，P3 控制红外发射电路，P5、P6 读取右、左红外接收器，P7 驱动压电器件；555 及周边电阻、电容提供红外载波。_

#### 伺服电机

机器人的方向由左右两只伺服电机控制，它们经过改装，可连续旋转完整的 360°（改装方法见第 15 章）。控制伺服电机，需要以约 20 ms 的间隔产生宽度 1000–2000 µs 的脉冲。以本例的一只伺服电机为例，脉宽 1500 µs 时处于中点，不转动；缩短为 1300 µs 时顺时针转动；加长为 1700 µs 时逆时针转动。

BSII 使用 `PULSOUT pin, time1` 和 `PAUSE time2` 产生控制脉冲。`pin` 为与控制线相连的 BSII 引脚；`time1` 指定高电平脉冲持续时间，但参数值实际等于以微秒计的持续时间的一半。例如，`PULSOUT 1, 1000` 表示引脚 1 输出 2000 µs，即 2 ms 的高电平脉冲。`PAUSE` 的参数以毫秒为单位，例如 `PAUSE 20` 表示暂停 20 ms。图 13.9 给出了控制所需的波形，示例代码如下：

```text
PULSOUT 1, 750       ' 引脚 1 的脉宽为 1500 µs
PAUSE 20            ' 暂停 20 ms
PULSOUT 1, 650       ' 引脚 1 的脉宽为 1300 µs
PAUSE 20            ' 暂停 20 ms
PULSOUT 1, 850       ' 引脚 1 的脉宽为 1700 µs
PAUSE 20            ' 暂停 20 ms
```

![图 13.9：伺服电机的控制脉冲与运动方向](images/figure_13_9.png)

_图 13.9。Output waveform：输出波形；Servo action：伺服电机动作。脉宽依次为 1500 µs（不转）、1300 µs（图中标为逆时针）和 1700 µs（图中标为顺时针），重复间隔约 10–20 ms。_

> 译注：图 13.9 的转向标注与正文相反；实际方向取决于伺服电机及其安装方式，应以实际校准为准。

这些脉宽必须重复输出，才能对电机产生实际作用。可以把片段扩展为循环，让每种脉宽持续一秒或更长。为使伺服电机保持位置，脉冲序列需约每 20 ms 重复一次。

> 译注：改装成连续旋转的伺服电机在此控制的是速度和方向；“保持位置”的说法适用于普通位置伺服电机。代码中 20 ms 是脉冲后的暂停，完整周期还包括脉宽和指令开销。

#### 红外发射器和接收器

避障系统包括左右两组红外（IR）LED 发射器与红外检测模块。555 定时器使红外 LED 高频闪烁，本例为 38 kHz、50% 占空比。采用这一频率是为了避开家中其他红外光源（主要是白炽灯）的干扰，并与图示红外传感器匹配。可用于该机器人的发射器和传感器有许多种，它们的最佳工作频率可能不同。BASIC Stamp 也可产生这些脉冲，不过为了简化程序，这里选用外部硬件。

LED 发出的红外光遇到机器人前方物体后反射，返回红外检测模块。模块接收到光子时，与其相连的 BSII I/O 引脚变低。原文指出，BSII 每秒只能执行约 4000 条指令，而检测模块脉冲数为每秒 38000，因此 BSII 实际接收的脉冲会少一些，约为 10 或 20 个。

> 译注：38 kHz 是红外载波频率；常用遥控接收模块输出的是经解调的检测信号，并不逐个输出 38 kHz 载波脉冲。不能仅凭解释器每秒执行指令数推得“接收 10 或 20 个脉冲”。接收器对连续载波的响应还取决于具体模块的自动增益控制等特性。

#### 压电扬声器

压电扬声器接在 BSII 的一个 I/O 端上，用不同声音表示前进和后退。使用 `FREQOUT pin, time, frequency` 提供发声所需的正弦波。例如 `FREQOUT 7, 1000, 440` 在引脚 7 上产生持续 1000 ms 的 440 Hz 信号。

#### 程序

下面是控制机器人的程序，先用 PBASIC2 主机软件编写，再下载到 BSII 中运行。为便于与原书比对，保留其控制流程和变量名称；恢复了排版中粘连的关键字间空格，注释译成中文。

```text
' 避障机器人程序
' 定义变量和常量
n           VAR word       ' 变化的计数变量
right_IR    VAR in5        ' 引脚 5：右红外检测器输入
left_IR     VAR in6        ' 引脚 6：左红外检测器输入
right_servo CON 0          ' 右伺服电机引脚
left_servo  CON 1          ' 左伺服电机引脚
IR_out      CON 3          ' 红外输出引脚
delay       CON 10         ' 程序使用的延时常量
speed       CON 100        ' 伺服电机速度
turn_speed  CON 50         ' 机器人转弯速度

' 主程序
HIGH IR_out                              ' 引脚 3 置高
PAUSE 50                                 ' 暂停 50 ms
sense:                                   ' 红外检测入口
IF left_IR = 0 AND right_IR = 0 THEN backup ' 前方有物体，后退
IF left_IR = 0 THEN turn_right            ' 左侧有物体，右转
IF right_IR = 0 THEN turn_left            ' 右侧有物体，左转

' 声音例程
forward_sound:
FREQOUT 7, 1000, 440                      ' 引脚 7：440 Hz，1000 ms
back_sound:
FREQOUT 7, 1000, 880                      ' 引脚 7：880 Hz，1000 ms

' 运动例程
forward:
GOSUB forward_sound                      ' 调用前进声音子程序
DEBUG "forward"                          ' 调试窗口显示 forward
PAUSE 50                                 ' 暂停 50 ms
FOR n = 1 TO delay*2                      ' 从 1 循环到 20
  PULSOUT left_servo, 750-speed           ' 左轮驱动前进
  PULSOUT right_servo, 750+speed          ' 右轮驱动前进
  PAUSE 20                               ' 伺服控制的间隔
NEXT
GOTO sense                               ' 回到检测

backup:
GOSUB backup_sound                       ' 调用后退声音子程序
DEBUG "backward"                         ' 显示 backward
PAUSE 50                                 ' 暂停 50 ms
FOR n = 1 TO delay*3                      ' 原注释称循环到 60
  PULSOUT left_servo, 750+speed           ' 左轮驱动后退
  PULSOUT right_servo, 750-speed          ' 右轮驱动后退
  PAUSE 20
NEXT

turn_left:
DEBUG "left"                             ' 显示 left
PAUSE 50
FOR x = 1 TO delay*1                      ' 原书此处印作 ×
  PULSOUT left_servo, 750-turn_speed      ' 左轮配合左转
  PULSOUT right_servo, 750-turn_speed     ' 右轮配合左转
  PAUSE 20
NEXT
GOTO sense

turn_right:
DEBUG "right"                            ' 显示 right
PAUSE 50
FOR x = 1 TO delay*1
  PULSOUT left_servo, 750+turn_speed      ' 左轮配合右转
  PULSOUT right_servo, 750+turn_speed     ' 右轮配合右转
  PAUSE 20
NEXT
GOTO sense
```

> 译注：原书程序存在多处实质问题，不能直接作为可运行代码使用：声音例程缺少 `RETURN`，主流程还会直接落入声音例程；`GOSUB backup_sound` 与标号 `back_sound:` 不一致；转弯循环使用未声明的 `x`（左转处还印作乘号 `×`）；`delay*3` 在 `delay=10` 时为 30，原注释的 60 有误。修正时应明确无障碍情况下进入 `forward`，使两个声音例程各自以 `RETURN` 返回，统一后退声音标号，并将转弯计数变量统一为已声明的 `n`。后退后继续执行左转是原书现有流程，是否保留应按预期避障行为确定。

**说明：** 由于制造公差，1500 µs 脉冲可能不能使电机停止。因此可能需要在 `PULSOUT` 的数值上加减一个小的修正量。

### 考虑批量生产

回顾一下，BASIC Stamp 电路的主要组成是 PIC（含 CPU 和保存 PBASIC 解释器的 ROM）、外部 EEPROM（保存程序）和谐振器。大批量生产时，如果能够去掉外部存储器和解释器，直接把编译后的 PBASIC 代码下载到 PIC 中，就可节省空间和成本。原书称 BASIC Stamp 编辑器软件提供了通过 Parallax PIC16Cxx 编程器将 PBASIC 代码直接编入 PIC 的功能。

从 Stamp 入手的主要好处，是容易微调代码、逐段测试并立即看出结果，这对原型制作很重要。原书认为，直接使用 PIC 做原型更难排错，因为必须一次编译整个程序，不能测试代码片段。

> 译注：上述关于编译工具的功能须与所用软件及其支持的目标芯片区分，不能据此假定任意 PBASIC 程序都能由普通 Stamp 编辑器转成裸 PIC 可执行文件。编译型开发也可以通过小型测试程序、调试器和分步执行验证局部代码，“不能测试片段”并非 PIC 的固有限制。

## 13.2.3　32 位微控制器

前面介绍的微控制器采用 8 位数据总线、数十兆赫的时钟和几千字节的存储器。熟悉 20 世纪八九十年代微处理器家用计算机的人，会觉得这些规格很眼熟。与采用 32 位处理器、吉赫级时钟和数百兆字节 RAM 的现代智能手机相比，这些微控制器的性能似乎很差。不过，关键在于它们的用途。“不要杀鸡用牛刀”在这里再合适不过。

Atmel、Microchip 和大多数其他微控制器制造商也生产高性能器件：采用 32 位数据总线，存储和处理性能超过十年前的大多数台式计算机。它们适合高性能应用。如果确实需要这种性能，值得考虑采用你已熟悉其 8 位器件的同一制造商的产品，因为它们通常使用相同或相似的软件工具，编程方式也大体相同，只是价格更高、速度更快。

## 13.2.4　数字信号处理

如果微控制器具有 ADC 输入和 DAC 输出，就可以将音频信号（例如音乐）数字化，对数据进行处理，再经 DAC 输出。例如，可以制作图示均衡器，或将声音提高一个八度的动态变声器。这称为**数字信号处理（DSP）**。

标准 8 位微控制器也可以完成简单、质量较低的 DSP，不过其 ADC 往往太慢；傅里叶变换等音频算法必须实时运行，因此快速 CPU 的帮助很大。

Microchip 等制造商推出了专门面向 DSP 的标准微控制器系列变种。例如 Microchip 的 dsPIC 常用于低成本 DSP 应用，原文给出的配置为 16 位内部数据总线、40 MHz 时钟和 2 kB RAM。

**说明：** DSP 是一个复杂领域，有许多专门书籍。Richard G. Lyons 的 _Understanding Digital Signal Processing_（Pearson，1996）就是其中之一。
