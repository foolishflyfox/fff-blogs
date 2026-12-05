# 14.3　ISE 与 Elbert V2

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 14 章的 14.3 节 “ISE and the Elbert V2”，包含 14.3.1，书内第 900–901 页（PDF 第 929–930 页）。安装说明及厂商资料按原书出版时的情况保留。

如今有不少 FPGA 厂商，但其中最大的两家是 Xilinx（Xilinx.com）和 Altera（altera.com）；两者合计占据可编程逻辑市场近 90% 的份额，其中 Xilinx 的份额更大。

所有 FPGA 厂商都有专门用于自家硬件的设计工具。本章将采用 Xilinx 的 Spartan-3A FPGA 芯片，以及名为 ISE 的 Xilinx 设计工具。

> 译注：原文此处把 Spartan 写作 Sparta，正文已订正。市场份额及厂商名称沿用原书的历史叙述。

为了实际体验 FPGA，可以选用 FPGA 开发板。这类开发板把 FPGA、配置 ROM，以及 LED、开关、音频和视频接口等一组选配的输入／输出设备组合起来。本章选择的是 Elbert V2 开发板：它容易买到、价格低廉，并自带用于编程的 USB 接口。

## 14.3.1　安装 ISE

坦率地说，FPGA 厂商的设计工具都是庞大臃肿的家伙。ISE 的下载包有 7 GB——没错，是吉字节！从很多方面看，获取和安装设计工具，才是 FPGA 入门最困难的部分。完成这一步后，其他事情似乎就相对简单了。

获取 ISE 的第一步，是用浏览器访问 Xilinx.com，按照 Developer Zone（开发者专区）→ ISE Design Suite（ISE 设计套件）→ Downloads（下载）的链接找到 ISE 下载页。在下载区域向下滚动，找到 ISE Design Suite；本书使用的是 14.7 版。不要因为版本更新就去下载 Vivado Design Suite。它只适用于较新的 Xilinx FPGA，不支持 Elbert 2 上的 Spartan-3A。

该工具有 Windows 和 Linux 版本。本书仅介绍在 Windows 中安装并开始使用的过程。

点击 Download（下载）按钮后，会先出现一份冗长复杂、必须填写的调查表，接着又出现另一份冗长复杂的注册表。坚持填完，下载最终就会开始；随后你可以先去做几小时别的事情，等待下载完成。

安装后，必须点击相应链接，申请免费的 ISE Web 许可证密钥。密钥会作为附件发到你的电子邮箱；保存该文件，再在 ISE 的 Help（帮助）菜单中选择 Manage License（管理许可证），打开许可证管理器并添加许可证。
