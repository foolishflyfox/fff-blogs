# 8.16　电压电平指示器

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 8 章的 8.16 节 “Voltage-Level Indicator”，书内第 657 页（PDF 第 686 页）。保留原书图号。

构成电压电平指示器的一种简单办法，是让多个比较器共用一个输入信号，再分别提供不同的参考电压或触发电压，如图 8.34 所示。

![图 8.34：LED 电压电平显示器](images/figure_8_34.png)

_图 8.34。$R_1$ 为 $100\,\mathrm{k\Omega}$ 电位器，$R_2$–$R_5$ 各为 $1\,\mathrm{k\Omega}$，各 LED 支路的限流电阻也为 $1\,\mathrm{k\Omega}$。LED voltage-level display：LED 电压电平显示器。_

由于分压网络的作用，从下往上，各比较器的参考电压依次增高。随着输入电压升高，最下面的比较器输出先被拉到地，使对应发光二极管点亮；然后上面的各比较器及 LED 依次响应。电位器可以按比例同时调节所有参考电压。
