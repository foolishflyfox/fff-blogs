# 13.4　Arduino

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 13 章的 13.4 节 “Arduino”，包含 13.4.1–13.4.7、表 13.3–13.8 和机器人程序，书内第 864–873 页（PDF 第 893–902 页）。保留原书图表号；原文问题另加译注。

Arduino 是用于微控制器原型制作的开源硬件平台，既包含微控制器开发板，也包含 IDE。IDE 简单易用，可运行于 Mac、Linux 和 Windows 计算机。

Arduino 板是开始使用微控制器技术的热门选择，原因包括：

- 价格低，约 30 美元。
- 设计开源。
- IDE 易用且跨平台。
- 有可插接的 shield（扩展板）硬件。

## 13.4.1　Arduino 概览

最受欢迎的 Arduino 板是 Arduino Uno（见图 13.10）。它采用 Atmel 的 ATmega328 微控制器，与 ATtiny 类似；ATtiny 也可以用 Arduino IDE 编程。

ATmega328 有 32 kB 程序闪存、2 kB RAM 和 1 kB EEPROM。除常见的定时器和中断能力外，还带有硬件串行接口，即 UART。

图 13.10 右下角较大的 28 引脚芯片就是微控制器。其下方有 6 个模拟引脚，也可用作数字 I/O；旁边是一组电源连接端。

Arduino 可以由直流输入插座（7–12 V 直流）或 USB 供电，并根据接入的电源自动切换。

![图 13.10：Arduino Uno 开发板](images/figure_13_10.png)

_图 13.10。Arduino Uno 开发板。Reset Button：复位按钮；USB Interface IC：USB 接口芯片；I²C Interface：I²C 接口；Digital I/O Pins：数字 I/O 引脚；UART Tx/Rx：串口发送／接收；ICSP Header：ICSP 编程排针；ATmega328 Microcontroller：ATmega328 微控制器；Analog Inputs：模拟输入；Power：电源端子；DC Input：直流输入；Voltage Regulator：稳压器；USB Socket：USB 插座。_

板上侧的连接器提供 I²C 接口。在 Uno 中，它实际复用了模拟引脚 A4 和 A5；这里再引出一组，是为了兼容将来可能采用独立 I²C 接口的板卡。还有一排数字 I/O 引脚，其中一些标有 PWM（脉宽调制）能力。D0 和 D1 同时兼作 UART 的 Rx、Tx 引脚。

## 13.4.2　Arduino IDE

Arduino IDE 提供简单易用的编辑器，可在其中输入程序，再通过 USB 上传到 Arduino 板（见图 13.11）。除编辑区之外，还提供以下功能：

- 彩色语法高亮。
- 显示已完成程序存储占用的状态区。
- Arduino 库文档链接。
- 可通过 Arduino USB 端口双向通信的串行监视器。

![图 13.11：Arduino IDE](images/figure_13_11.png)

_图 13.11。Arduino 集成开发环境，显示程序编辑区、工具栏和编译状态区。_

包括 Uno 在内的大多数 Arduino 板都有用于编程的 USB 接口。写好程序后——Arduino 称程序为 **sketch**——选择板卡类型，再点击 Upload（上传）按钮。程序就会编译并写入微控制器闪存。

## 13.4.3　Arduino 开发板型号

除 Uno 外，还有许多适合不同用途的 Arduino 板。编程方式相同，但尺寸、成本和可用 I/O 引脚数不同。

Arduino 新型号推出得很频繁。作为开源项目，不同制造商常会在基础型号上加入各自的功能。表 13.3 列出一些最常用的官方型号。

_表 13.3　Arduino 开发板的种类。_

| 型号 | 特性 | 说明 |
| --- | --- | --- |
| Uno R3 | 原书写作时最新的 Uno 版本 | 与最初的 Uno 几乎相同，但增加了 I²C 和电源状态排母。 |
| Uno | 14 个数字引脚、6 个模拟或数字 I/O；32 kB 闪存、2 kB SRAM、1 kB EEPROM | 最流行、适合入门的通用板；新的 USB 接口使其无需 USB 驱动程序。 |
| Leonardo | I/O 和存储规格与 Uno 相同 | 成本低于 Uno；微控制器为不可拆卸的 SMD 器件，具有可编程 USB 功能。 |
| Duemilanove | 与 Uno 相同，或使用 ATmega168 的型号中，各类存储容量均为 Uno 的一半 | Uno 的前身；采用 FTDI USB 接口，在 Windows 上需要安装驱动。 |
| LilyPad | 14 个数字引脚、6 个模拟或数字 I/O；16 kB 闪存、1 kB SRAM、512 字节 EEPROM；8 MHz | 用导电线缝入衣物，并连接其他 LilyPad 器件，如 LED、加速度计；需要另购 USB 转串口适配器，SparkFun 编号 DEV-09716。 |
| Mega 2560 | 54 个数字引脚、16 个模拟或数字 I/O、4 个 UART；256 kB 闪存、8 kB SRAM、4 kB EEPROM | 适合需要大量 I/O 的场合；可以安装 Uno 式扩展板，但偶有兼容性问题。 |
| Mini | 原文称 I/O 和存储规格与 Uno 相同 | 比 Uno 小得多；编程需 USB 转串口适配器。 |
| Nano | 原文称 I/O 和存储规格与 Uno 相同 | 比 Uno 小得多，可直接插入面包板；内置用于编程的 Mini USB 插座。 |
| Fio | 规格类似 Arduino，但工作于 8 MHz；带 XBee 无线插座 | 面向移动无线应用，包含锂聚合物电池充电芯片。 |
| Ethernet | I/O 和存储规格与 Uno 相同 | 内置以太网的 Uno。 |

> 译注：表中是原书的概括，各板的精确引脚数和 USB 要求不能完全等同。经典 Leonardo、Mini、Nano 的模拟输入配置与 Uno 存在差别；“无需驱动”也受操作系统和 USB 实现影响。

除表 13.3 的板卡外，其他制造商也提供仅有少量差别、基本复制官方设计功能的板卡。更有趣的是专用 Arduino 板，其中一些列于表 13.4。

_表 13.4　非官方 Arduino 变种。_

| 型号 | 特性 | 说明 | 原书网址 |
| --- | --- | --- | --- |
| DFRobot-ShopRover | 内置电机驱动器 | 面向机器人 | <http://www.dfrobot.com/> |
| Electric Sheep | 内置 USB 主机接口的 Arduino Mega | 常用于连接支持 Open Accessory 标准的 Android 手机 | <http://www.sparkfun.com/products/10745> |
| EtherTen | 内置以太网的 Arduino Uno | — | <http://www.freetronics.com/> |
| Lightuino | LED 驱动器 | 70 路恒流 LED 通道 | <http://www.toastedcircuits.com> |
| USBDroid | 内置 USB 主机接口的 Arduino Uno | — | <http://www.freetronics.com/> |
| Teensyduino | 规格类似 Leonardo | 小型、适合面包板、带 USB 功能的器件 | <http://www.pjrc.com/teensy/teensyduino.html> |

> 译注：原表将 Teensyduino 列作板卡；严格来说，Teensy 是硬件板系列，Teensyduino 是使其与 Arduino 开发环境配合使用的软件支持。

## 13.4.4　扩展板

Arduino 的成功在很大程度上归功于种类丰富的插接式扩展板。扩展板插入主板的排母，为基本 Arduino 板增加有用的功能（见图 13.12）。多数扩展板还将这些连接继续引到另一排排母上，因此能在最下方 Arduino 的上面堆叠多块扩展板。带显示器的扩展板一般不会这样继续引出。堆叠时也须确认没有不兼容情况，例如两块扩展板使用同一引脚。有些扩展板提供跳线，使引脚分配有一定灵活性，以绕开此问题。

几乎你希望 Arduino 完成的任何任务，都有相应扩展板，从继电器控制到 LED 显示和音频文件播放都有。大多以 Uno 为设计目标，但通常也兼容 Mega。

![图 13.12：装在 Arduino 上的以太网扩展板](images/figure_13_12.png)

_图 13.12。Arduino 以太网扩展板插装在 Arduino 主板上。_

<http://shieldlist.org/> 提供了近乎百科全书式的清单，包含扩展板引脚使用等实用技术细节。表 13.5 列出作者喜欢的一些扩展板。

_表 13.5　常见 Arduino 扩展板。_

| 扩展板 | 说明 | 原书网址 |
| --- | --- | --- |
| 电机：Ardumoto shield | 双 H 桥双向电机控制，每通道最大 2 A | <http://www.sparkfun.com/products/9815> |
| 以太网 | 以太网与 SD 卡扩展板 | <http://arduino.cc/en/Main/ArduinoEthernetShield> |
| 继电器 | 控制四只继电器，触点接到螺钉端子 | <http://www.robotshop.com/seeedstudio-arduino-relay-shield.html> |
| LCD | 16×2 字符 LCD 扩展板，带方向按键 | <http://www.freetronics.com/products/lcd-keypad-shield> |

## 13.4.5　Arduino C 语言库

你可能听人提起“Arduino 语言”，不过 Arduino 实际使用的是已有多年历史的 C 编程语言，并提供一组核心函数，供程序或 sketch 使用。

> 译注：Arduino sketch 实际按 C++ 编译，兼容大量 C 语法；原书在 13.4.6 节也指出 Servo 示例使用了 C++ 对象。

Arduino 库包含大量命令，表 13.6 选列了一些最常用的命令。

_表 13.6　Arduino 库函数（合并原书续表）。_

| 类别／命令 | 示例 | 说明 |
| --- | --- | --- |
| **数字 I/O** | | |
| `pinMode` | `pinMode(8, OUTPUT);` | 把引脚 8 设为输出；也可设为 `INPUT`。 |
| `digitalWrite` | `digitalWrite(8, HIGH);` | 将引脚 8 置高；用 `LOW` 则置低。 |
| `digitalRead` | `int i; i = digitalRead(8);` | 根据引脚 8 电压，将 i 设为 HIGH 或 LOW。 |
| `pulseIn` | `i = pulseIn(8, HIGH);` | 返回引脚 8 下一个高脉冲的持续时间，单位为 µs。 |
| `tone` | `tone(8, 440, 1000);` | 使引脚 8 以 440 Hz 振荡 1000 ms。 |
| `noTone` | 原书为 `noTone();` | 提前终止正在播放的音调。 |
| **模拟 I/O** | | |
| `analogRead` | `int r; r = analogRead(0);` | r 为 0–1023。0 V 时为 0，模拟引脚 0 达 5 V 时为 1023（低压板相应为 3.3 V）。 |
| `analogWrite` | `analogWrite(9, 127);` | 输出 PWM，见 13.5 节。占空比参数为 0–255，255 表示 100%；在 Uno 上须使用标有 PWM 的引脚 3、5、6、9、10、11。 |
| **时间命令** | | |
| `millis` | `unsigned long l; l = millis();` | Arduino 的 long 为 32 位。返回上次复位以来的毫秒数，约 50 天后回绕。 |
| `micros` | 原书为 `long l; l = micros();` | 与 millis 相似，但单位为 µs，约 70 分钟后回绕。 |
| `delay` | `delay(1000);` | 延时 1000 ms，即 1 s。 |
| `delayMicroseconds` | 原书为 `delayMicroseconds(100000);` | 原书称延时 100000 µs，同时指出最小延时 3 µs、最大约 16 ms。 |
| **中断** | | |
| `attachInterrupt` | `attachInterrupt(1, myFunction, RISING);` | 将 myFunction 与中断 1 的上升沿关联；Uno 对应 D3。 |
| `detachInterrupt` | `detachInterrupt(1);` | 禁用中断 1。 |

> 译注：原表有几处使用问题。`noTone` 需要引脚参数，例如 `noTone(8);`；`micros()` 返回 `unsigned long`，应使用无符号变量保存；经典 AVR 上 `delayMicroseconds` 的参数和可用范围不能容纳示例中的 100000 µs，可改用 `delay(100)`。`analogRead` 满量程取决于所选参考电压；这里的 5 V／3.3 V 假设使用对应电源作为参考。`pulseIn` 原书末尾遗漏的分号已补齐。`noTone` 的调用方式见 [Arduino 官方文档](https://docs.arduino.cc/language-reference/en/functions/advanced-io/noTone)。

Arduino 核心，包括表 13.6 的全部命令，会自动包含在每个 sketch 中。不过，随 IDE 附带的其他库只有在显式使用时才会加入。使用 `include` 后跟库名称，例如：

```cpp
#include <Servo.h>
```

这会包含下一节示例项目使用的 Servo 库。IDE 所附库列于表 13.7。

_表 13.7　标准 Arduino 库（合并原书续表）。_

| 库 | 说明 |
| --- | --- |
| EEPROM | 从 sketch 中读写 EEPROM。 |
| Ethernet | 使用以太网板或扩展板进行 TCP/IP 通信，包含 DNS、DHCP、HTTP 和 UDP。 |
| Fermata（原书拼写） | 通过串行命令设置引脚开关、读取模拟值等的协议。 |
| LiquidCrystal | 连接基于 HD44780 芯片的事实标准字符 LCD 模块，即多数字符 LCD。 |
| SD | 读写 SD 卡；有把 SD 卡插座与以太网或实时时钟接口集成在一起的扩展板。 |
| Servo | 同时控制多只伺服电机，见 13.4.6 节。 |
| SoftwareSerial | 用任意两个引脚收发数据；原书所述 Arduino 有一个硬件串口 UART。 |
| SPI | 串行外设接口总线库。 |
| Stepper | 控制步进电动机。 |
| Wire | I²C 库。 |

> 译注：原表的 “Fermata” 应为 **Firmata**。SoftwareSerial 可用引脚受芯片与实现限制，“任意两个”并非所有板卡上均成立。

除官方库之外，Arduino 是开放系统，任何人都能编写库并贡献给社区，其中许多非常实用。表 13.8 列出一些例子。要了解更多 Arduino 信息，应先访问官方网站 <http://www.arduino.cc>。

_表 13.8　社区贡献的 Arduino 库。_

| 库 | 来源（原书网址） | 说明 |
| --- | --- | --- |
| Android Accessory | <http://developer.android.com/guide/topics/usb/accessory.html> | Android 手机与 Arduino 之间的串行通信。 |
| Bounce | <http://www.arduino.cc/playground/Code/Bounce> | 开关的软件消抖。 |
| Dallas Temperature Control | <http://milesburton.com/index.php?title=Dallas_Temperature_Control_Library> | 并不是简单地喊一声“热！”，而是与 DS18B20 系列温度传感器连接的库，见第 6 章。 |
| Handbag | <http://rancidbacon.com/p/android-arduino-handbag/> | 与 Android 设备通信的另一种机制。 |
| IRRemote | <https://github.com/shirriff/Arduino-IRremote> | 利用红外 LED 发射器与红外接收器收发遥控命令。 |
| Keypad | <http://arduino.cc/playground/Code/Keypad> | 解码矩阵键盘的按键。 |
| OneWire | <http://arduino.cc/playground/Learning/OneWire> | 1-Wire 接口库。 |
| RTC library | <http://jeelabs.org/2010/02/05/new-date-time-rtc-library/> | 连接各种实时时钟（RTC）芯片。 |
| Si4703_Breakout | <http://www.doctormonk.com/2011/09/sparkfun-si4703-fm-receiver-breakout.html> | 方便控制 Si4703 收音机接收芯片。 |
| USB Host Shield | <http://www.circuitsathome.com> | 使用键盘等 USB 设备，也用于 Android 配件。 |
| VirtualWire | <http://www.open.com.au/mikem/arduino/VirtualWire.pdf> | 通过 433 MHz FM 无线链路在两块 Arduino 之间进行串行通信。 |
| xbee | <http://code.google.com/p/xbee-arduino/> | 与 XBee 数据模块通信。 |

## 13.4.6　Arduino 项目示例

现在重做 BASIC Stamp 的示例项目，外部电子电路相同，但改由 Arduino 控制。所需代码如下。保留原书数值与逻辑，恢复排版粘连的空格，并翻译注释。

```cpp
#include <Servo.h>

const int rightIRPin = 3;
const int leftIRPin = 4;
const int rightServoPin = 8;
const int leftServoPin = 9;
const int irOutPin = 10;
const int buzzerPin = 11;

int speed = 60;       // 伺服速度：相对于 180 的角度偏移
int turnSpeed = 30;

Servo leftServo;
Servo rightServo;

void setup()
{
  pinMode(rightIRPin, INPUT);
  pinMode(leftIRPin, INPUT);
  pinMode(irOutPin, OUTPUT);
  pinMode(buzzerPin, OUTPUT);
  digitalWrite(irOutPin, HIGH);
  leftServo.attach(leftServoPin);
  rightServo.attach(rightServoPin);
}

void loop()
{
  if (digitalRead(leftIRPin) == LOW && digitalRead(rightIRPin) == LOW)
  {
    backup();
  }
  else if (digitalRead(leftIRPin) == LOW)
  {
    turnRight();
  }
  else if (digitalRead(rightIRPin) == LOW)
  {
    turnLeft();
  }
  else
  {
    forward();
  }
}

void forward()
{
  tone(buzzerPin, 440, 1000);   // 播放 440 Hz，持续 1 s
  leftServo.write(180 - speed);
  rightServo.write(180 + speed);
}

void backup()
{
  tone(buzzerPin, 880, 1000);   // 原注释称播放 440 Hz，持续 1 s
  leftServo.write(180 + speed);
  rightServo.write(180 - speed);
}

void turnLeft()
{
  leftServo.write(180 - turnSpeed);
  rightServo.write(180 - turnSpeed);
}

void turnRight()
{
  leftServo.write(180 + turnSpeed);
  rightServo.write(180 + turnSpeed);
}
```

> 译注：原程序把连续旋转伺服电机的停止中点写成 `180`，这是错误的。Servo 的角度接口通常以约 `90` 表示中点；超过 180 的角度会被限制到端点，因而不能用 `180 ± speed` 实现围绕中点的双向控制。应根据实际电机校准中点，例如使用 `90 ± speed`，或用 `writeMicroseconds(1500 ± offset)` 按微秒校准。后退声音实际为 880 Hz，原注释的 440 Hz 有误。这里未设置后退／转向保持时间，且循环可能反复启动音调；要实现期望的完整避障动作，还需设计动作时序。

它与 BASIC Stamp 版本有许多明显相似之处。不过，Arduino 所用的 C 语言使程序更有结构，熟练程序员大概会更愿意使用 C 而非 BASIC。

如上一节所述，Arduino 平台的特点之一是可纳入大量官方和用户提供的库。程序第一行包含控制伺服电机的库。严格来说，这里使用的是 C 的面向对象扩展 C++。要控制一只伺服电机，先创建一个实例，本例实际创建两个：

```cpp
Servo leftServo;
Servo rightServo;
```

再把它们分别关联到指定引脚：

```cpp
leftServo.attach(leftServoPin);
rightServo.attach(rightServoPin);
```

此后，只需用 `write` 命令给出以度为单位的角度，例如原书写为：

```cpp
leftServo.write(180 - speed);
```

不必操心脉冲宽度，库会自动处理。上述中点错误见译注。

## 13.4.7　将 Arduino 电路移出开发板

Arduino Uno 虽方便易用，归根结底仍是一只微控制器加上必要的辅助元件：提供稳压电源，并允许通过 USB 编程。要制作产品时，如果只做一件，大概直接使用整块 Arduino，再为下一个项目买一块即可。但若要生产一批，通常会去掉 Arduino 板，只把已经编程的微控制器用于自己的项目。

所谓移出开发板，通常意味着自行设计微控制器 PCB，只保留项目所需的 Uno 功能，再加上此前由扩展板提供的额外元件，或原来接在面包板上的其他电路。

ATmega328 不像 ATtiny 那样容易直接使用内部振荡器，因为 IDE 的默认配置预期使用外部时钟，即晶体或陶瓷谐振器。一般也需要稳压芯片，为微控制器提供稳定电压。

图 13.13 的原理图及图 13.14 的对应 PCB 均由 Eagle CAD 绘制。

![图 13.13：脱离 Arduino 开发板的项目原理图](images/figure_13_13.png)

_图 13.13。用 Eagle CAD 绘制的独立 Arduino 项目原理图，显示微控制器、时钟、电源及外部连接。_

![图 13.14：独立 Arduino 项目的 PCB 布局](images/figure_13_14.png)

_图 13.14。对应图 13.13 的 PCB 布局。_
