# 8.13　带迟滞的比较器

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 8 章的 8.13 节 “Comparators with Hysteresis”，包含 8.13.1–8.13.2 及两道设计例题，书内第 654–655 页（PDF 第 683–684 页）。保留原书图号；原文笔误另加译注。

图 8.29 的两种比较器都有一个基本问题：当缓慢变化的信号接近参考电压时，输出可能“抖动”，在高、低状态间来回切换。许多应用不希望有如此敏感的响应，而希望有一小段“缓冲区”，忽略细微的信号变化。

给比较器加入正反馈可以产生迟滞，相当于设置两个不同阈值或触发点，从而提供这个缓冲区。下面两个例子说明其具体工作方式。

## 8.13.1　带迟滞的反相比较器

图 8.30 的反相比较器通过 $R_3$ 引入正反馈，产生两个阈值。原因是输出为高（$+15\,\mathrm{V}$）与输出为低（$0\,\mathrm{V}$）时，反馈电流不同，使同相端参考电压也不同。

把输出高时的参考电压记为 $V_{\mathrm{ref1}}$，输出低时的参考电压记为 $V_{\mathrm{ref2}}$。原书接着假设输出为高，即晶体管截止，并写道：“$V_{\mathrm{in}}>V_{\mathrm{ref1}}$，为使输出切换为高，$V_{\mathrm{in}}$ 必须大于 $V_{\mathrm{ref1}}$。”这里的 $V_{\mathrm{ref1}}$ 就是输出晶体管截止、输出为 $+15\,\mathrm{V}$ 时，同相端出现的参考电压。

> 译注：上句“切换为高”是原文笔误，应为“切换为低”；输出已经为高时，输入升高并超过上阈值，才使输出变低。原文后续分析也是按这个方向进行的。

![图 8.30：带迟滞的反相比较器及两种输出状态的等效电阻网络](images/figure_8_30.png)

_图 8.30。输出高时反馈电阻接正电位，输出低时反馈电阻近似接地；上阈值约 6 V，下阈值约 5 V。HIGH／LOW：高／低；Off／On：输出晶体管截止／导通。_

用主图下方左侧的基本电阻网络求上阈值：

$$
\begin{aligned}
V_{\mathrm{ref1}}
&=\frac{(+V_S)R_2}{(R_1\parallel R_3)+R_2}\\
&=\frac{(+V_S)R_2(R_1+R_3)}{R_1R_2+R_1R_3+R_2R_3}.
\end{aligned}
$$

当输出原本为高，而 $V_{\mathrm{in}}>V_{\mathrm{ref1}}$ 时，晶体管导通，输出突然变低。此时参考电压变为 $V_{\mathrm{ref2}}$，用右侧等效网络得

$$
\begin{aligned}
V_{\mathrm{ref2}}
&=\frac{(+V_S)(R_2\parallel R_3)}{R_1+(R_2\parallel R_3)}\\
&=\frac{(+V_S)R_2R_3}{R_1R_2+R_1R_3+R_2R_3}.
\end{aligned}
$$

当输入下降到 $V_{\mathrm{ref2}}$ 或更低时，输出又突然变高。两个参考电压之差称为迟滞电压 $\Delta V_{\mathrm{ref}}$：

$$
\Delta V_{\mathrm{ref}}=V_{\mathrm{ref1}}-V_{\mathrm{ref2}}
=\frac{(+V_S)R_1R_2}{R_1R_2+R_1R_3+R_2R_3}.
$$

### 设计例题

希望设计一个比较器，$V_{\mathrm{ref1}}=+6\,\mathrm{V}$、$V_{\mathrm{ref2}}=+5\,\mathrm{V}$、$+V_C=+15\,\mathrm{V}$，驱动 $100\,\mathrm{k\Omega}$ 负载。

首先选上拉电阻。经验规则为

$$
R_{\mathrm{pull\text{-}up}}<R_{\mathrm{load}},
\qquad R_3>R_{\mathrm{pull\text{-}up}}.
$$

为什么？$R_3$ 和 $R_{\mathrm{load}}$ 越小，上拉电阻的负载越重，输出最高电压就越低，从而降低 $V_{\mathrm{ref1}}$、缩小迟滞。取 $R_{\mathrm{pull\text{-}up}}=3\,\mathrm{k\Omega}$，$R_3=1\,\mathrm{M\Omega}$。组合上面的关系得到图中的实用公式：

$$
\begin{aligned}
\text{（1）}\quad n&=\frac{\Delta V_{\mathrm{ref}}}{V_{\mathrm{ref2}}},\\
\text{（2）}\quad R_1&=nR_3,\\
\text{（3）}\quad R_2&=\frac{R_1\parallel R_3}{(+V_S/V_{\mathrm{ref1}})-1}.
\end{aligned}
$$

由（1）得 $n=(6-5)/5=0.20$；由（2）得 $R_1=0.20\times1\,\mathrm{M\Omega}=200\,\mathrm{k\Omega}$；由（3）得

$$
R_2=\frac{166\,\mathrm{k\Omega}}{15\,\mathrm{V}/6\,\mathrm{V}-1}
\approx111\,\mathrm{k\Omega}.
$$

这些就是图中的数值。

> 译注：原文最后一步误说“求 $R_3$”，实际求的是 $R_2$。公式把高输出近似为 $+V_S$，低输出近似为零，并假定上拉电源 $+V_C$ 与 $+V_S$ 相同；实际负载和饱和压降会使阈值有所偏移。本例 $200\,\mathrm{k\Omega}\parallel1\,\mathrm{M\Omega}=166.7\,\mathrm{k\Omega}$，原书取 166 kΩ 为近似。

## 8.13.2　带迟滞的同相比较器

与反相比较器不同，同相比较器只需两个电阻就能形成迟滞。若要用分压器设定参考电压，还需额外电阻，但这些电阻不直接形成迟滞电压。

另外，输入信号施加的端子，也是正反馈引起阈值移动的位置。输出在高电平 $+V_C$ 与低电平 $0\,\mathrm{V}$ 之间变化时，同相端的电压会相对于参考电压发生移动。

![图 8.31：带迟滞的同相比较器及等效网络](images/figure_8_31.png)

_图 8.31。参考电压约 6.7 V，输入升至 8 V 时输出变高，降至 6 V 时输出变低，迟滞约为 2 V。_

假设 $V_{\mathrm{in}}$ 足够低，使输出为低。要使输出变高，输入必须升到触发电压 $V_{\mathrm{in1}}$。由左侧等效电阻网络可求得

$$
V_{\mathrm{in1}}=V_{\mathrm{ref}}\frac{R_1+R_2}{R_2}.
$$

输出一旦变高，同相端就比 $V_{\mathrm{ref}}$ 高出

$$
\Delta V_+=V_{\mathrm{in}}+\frac{(V_{CC}-V_{\mathrm{in1}})R_1}{R_1+R_2}.
$$

原书说，为使输出恢复低电平，$V_{\mathrm{in}}$ 必须降到 $\Delta V_+$ 以下。用输入端电压来表示，实际需要降到**下触发点** $V_{\mathrm{in2}}$ 以下：

$$
V_{\mathrm{in2}}=\frac{V_{\mathrm{ref}}(R_1+R_2)-V_{CC}R_1}{R_2}.
$$

因此迟滞为

$$
\Delta V_{\mathrm{in}}=V_{\mathrm{in1}}-V_{\mathrm{in2}}
=V_{CC}\frac{R_1}{R_2}.
$$

> 译注：原式左端称为“高出参考电压的量”，右端却混用了 $V_{\mathrm{in}}$ 与 $V_{\mathrm{in1}}$。在刚切换的瞬间，同相端的实际电压应为 $(V_{\mathrm{in1}}R_2+V_{CC}R_1)/(R_1+R_2)$，高出参考电压的量还需再减去 $V_{\mathrm{ref}}$。原文又将 $\Delta V_+$ 当作输入切换电平，二者并不相同。输出切回低电平的正确条件是 $V_{\mathrm{in}}<V_{\mathrm{in2}}$。本节 $V_{CC}$ 与图中的 $+V_C$ 均指输出上拉电压。

### 设计例题

要求：$V_{\mathrm{in1}}=8\,\mathrm{V}$，$V_{\mathrm{in2}}=6\,\mathrm{V}$，已知 $+V_C=10\,\mathrm{V}$，负载为 $100\,\mathrm{k\Omega}$。问：$V_{\mathrm{ref}}$、$R_{\mathrm{pull\text{-}up}}$、$R_2$、$R_1$ 应取多少？

首先，选 $R_{\mathrm{pull\text{-}up}}<R_{\mathrm{load}}$，$R_2>R_{\mathrm{pull\text{-}up}}$，减小负载影响。取上拉电阻 $1\,\mathrm{k\Omega}$、$R_2=1\,\mathrm{M\Omega}$，然后计算：

$$
\frac{R_1}{R_2}=\frac{\Delta V_{\mathrm{in}}}{V_C}
=\frac{8\,\mathrm{V}-6\,\mathrm{V}}{10\,\mathrm{V}}=0.20,
$$

$$
R_1=0.20R_2=200\,\mathrm{k\Omega},
\qquad
V_{\mathrm{ref}}=\frac{V_{\mathrm{in1}}}{1+R_1/R_2}
=\frac{8\,\mathrm{V}}{1+0.20}\approx6.7\,\mathrm{V}.
$$

> 译注：原书计算行把迟滞分子的减法和参考电压分母的符号排错；这里按前面正确公式重排。$6.7\,\mathrm{V}$ 是舍入值，精确到本例理想设定应为 $6.666\ldots\,\mathrm{V}$。
