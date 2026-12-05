# 14.4　Elbert 2 开发板

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 14 章的 14.4 节 “The Elbert 2 Board”，包含 14.4.1，书内第 901–903 页（PDF 第 930–932 页）。保留原书图号；价格、规格及安装步骤按原书出版时的资料保留。

图 14.4 展示了 Elbert 2 开发板。

![图 14.4：Elbert 2–Spartan 3A FPGA 开发板](images/figure_14_4.png)

_图 14.4。Elbert 2–Spartan 3A FPGA 开发板。_

这类开发板可以直接向 Numato Labs（[numato.com](http://numato.com)）购买，也可以通过 Amazon.com 和其他渠道购买。在本书写作时，整块开发板的价格仅为 29.95 美元。除此之外，只需再准备一根 USB 转 mini-USB 连接线。

开发板具有以下配置：

- TQG144 封装的 Spartan XC3S50A FPGA。
- 用于保存配置的 16 MB SPI 闪存。
- 用于板载闪存编程的 USB 2.0 接口。
- 八只 LED。
- 六只按钮。
- 八位 DIP 拨码开关。
- VGA 连接器。
- 立体声插孔。
- microSD 卡适配器。
- 三位七段数码管。
- 39 路可由用户定义用途的 I/O。
- 板载稳压器。

> 译注：原书把配置闪存容量写作 16 MB，此处按原文保留。MB（兆字节）与 Mb（兆位）相差八倍，实际容量应按所用板卡及闪存器件资料核对，不能将两种单位混用。

## 14.4.1　安装 Elbert 软件

Elbert 开发板提供一个用于编程的实用软件。它只负责最后一步：将 ISE 生成的二进制文件复制到 Elbert V2 的闪存中。Windows 用户还需要安装 USB 驱动程序。要让计算机能够使用 Elbert，请访问 numato.com 上的 Elbert V2 产品页，点击 Downloads（下载）选项卡。

需要下载以下内容：

- Configuration tool（配置工具）：用于对开发板编程。
- Numato Lab USB CDC driver（USB CDC 驱动程序）。
- User manual（用户手册）。

在 Windows 中安装 USB 驱动时，将 Elbert V2 开发板插入计算机，系统应启动“发现新硬件向导”。让向导在解压后的 `numatocdc` 文件夹中查找驱动，随后应能完成安装并识别新硬件。

此后，Elbert V2 将连接到 PC 的某个虚拟 COM 端口。要确定是哪个端口，可打开 Windows 设备管理器；它应出现在 Ports（端口）一栏中，如图 14.5 所示。

![图 14.5：查找 Elbert V2 的端口](images/figure_14_5.png)

_图 14.5。查找 Elbert V2 的端口。Device Manager：设备管理器；Ports (COM & LPT)：端口（COM 和 LPT）；Numato Lab Elbert V2 Spartan 3A Development Board：Numato Lab Elbert V2 Spartan-3A 开发板。设备名末尾括号中的 COM 编号，就是配置工具要使用的端口号。_
