# 11.2　几种稳压器应用概览

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 11 章的 11.2 节 “A Quick Look at a Few Regulator Applications”，书内第 702–703 页（PDF 第 731–732 页）。

讨论稳压器在电源中的用途以前，值得先看看它们在其他应用中的用法。下面给出几个例子。

![图 11.6：汽车电池稳压、恒流源和 12 V 电池充电器](images/figure_11_6.png)

_图 11.6。Car battery voltage regulation：汽车电池电压稳压，将 12 V 汽车电池电压转换成器件所需的 5、6、9 V 等，xx = 05、06、09 等；Current regulator：恒流调节器，为灯泡、LED 等提供稳定偏置；12V battery recharger：12 V 电池充电器，输入为 +12 至 +20 V，图中 LM317 后串接一只标为“22W”的电阻。恒流电路内的关系为_

$$
I_L=\frac{V_{\mathrm{reg}}}{R_1},\qquad V_{\mathrm{reg}}=xx\,\mathrm{V}.
$$

恒流调节器常用作 LED 的电源，尤其适合较大功率的 LED。

> 译注：右图串联电阻的“22W”标注含义不清，不能据此确定其阻值和功率额定值。右侧是原书给出的简化充电电路，并未包含电池类型所需的完整充电管理、终止和保护功能；不能仅按“12 V 电池”这一标称值确定其适用性。
