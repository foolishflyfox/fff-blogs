# 13.3　评估板与开发板

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 13 章的 13.3 节 “Evaluation/Development Boards”，书内第 863 页（PDF 第 892 页），包含表 13.2。

微控制器制造商非常希望自己的产品能进入你的产品，因此大多数都提供价格低廉的开发板与评估板。这些板卡通常是一块 PCB，上面装有微控制器、晶体振荡器和稳压器等辅助元件，以及供你添加自有元件的原型实验区。一般可以通过 USB 或者 RS-232 串口编程。若用后者，你得找到一台很老的 PC，更可能的做法是使用 USB 转串口适配器。开发板通常也配套使用制造商推荐的软件开发工具，不过，除非购买专业版本，否则这些工具有时会存在某些限制。

除了微控制器制造商自己的板卡，也有第三方提供板卡。这些板卡能让原型制作比从零开始容易得多，因此在开发过程中很有用。

表 13.2 列出写作时一些很受欢迎的开发板。

_表 13.2　常见微控制器评估板。_

| 制造商 | 板卡名称 | 微处理器 | 原书网址 | 说明 |
| --- | --- | --- | --- | --- |
| Atmel | AVR Butterfly | ATmega169 | <http://www.atmel.com/tools/AVRBUTTERFLY.aspx> | 包含 LCD 屏；串行编程器 |
| Freescale（Motorola） | DEMO908JL16 | MC68HC08JL16 系列 | <http://www.freescale.com/files/microcontrollers/doc/user_guide/DEMO908JL16UM.pdf> | USB 编程 |
| Microchip | PICkit 1 Flash Starter Kit | PIC12F675 | <http://www.microchip.com/stellent/idcplg?IdcService=SS_GET_PAGE&nodeId=1406&dDocName=en010053> | 包含 USB 编程硬件 |
| Microchip | MPLAB Starter Kit for dsPIC | dsPIC33FJ256GP506 | <http://www.microchip.com/stellent/idcplg?IdcService=SS_GET_PAGE&nodeId=1406&dDocName=en534506> | USB；面向音频应用，包含放大器 |
| Arduino | Arduino Uno | ATmega328 | <http://www.arduino.cc> | 见 13.4 节 |
