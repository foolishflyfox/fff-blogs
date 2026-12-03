# 2.28　交流电路中的功率（视在功率、有功功率、无功功率）

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 2 章的 2.28 节 “Power in AC Circuits (Apparent Power, Real Power, Reactive Power)”，包含 2.28.1 和例 4–7，书内第 176–185 页（PDF 第 205–214 页）。保留原书图号、公式编号及计算中的舍入值；插图保留英文标注，图内说明译为中文。原文的功率相量运算、单位及个别算例存在错误，在相关位置另加译注。

在包含电阻、电感和电容的复杂电路中，怎样确定电路使用的是哪一种功率？最好的出发点是一般功率关系式 $P=I_{\mathrm{RMS}}V_{\mathrm{RMS}}$。不过，暂且把 $P$ 换成 $VA$，并将 $VA$ 称为**视在功率**：

$$
VA=I_{\mathrm{RMS}}V_{\mathrm{RMS}}
\tag{2.74}
$$

对于图 2.167 中的 RL 串联电路，视在功率为：

$$
VA=(0.107\,\mathrm{A})(12\,\mathrm{V})=1.284\,\mathrm{VA}.
$$

这里的视在功率 $VA$，就是用上述一般交流功率表达式算出的量。使用 $VA$ 而不用 $P$，只是一种记号约定，用来提醒我们：算出的功率并不完全是有功功率，因此不能像有功功率那样用瓦特表示。视在功率的单位是伏安，缩写为 VA，恰好与本书表示视在功率的变量所用的字母相同。这与电压变量和伏特单位的字母相似是一个道理，不过变量通常用斜体，与单位加以区别。

实质上，视在功率同时反映电阻造成的功率损耗和无功功率。无功功率不对应功率损耗，而与储能有关：电感以磁场形式储能，电容以电场形式储能。在交流周期的后续阶段，当电感的磁场衰减，或者电容放电、电场消失时，这些能量又会返回电路。只有电路为纯电阻性时，才能把视在功率对应的数值视为以瓦特计的有功功率。

> 译注：现代记法通常以 $S$ 表示视在功率、$P$ 表示有功功率、$Q$ 表示无功功率，单位分别为 VA、W、var。即使纯电阻负载满足 $S=P$，两者的名称和单位仍可区分。本节沿用原书的 $VA$、$P_R$、$VAR$ 记号。式（2.74）表示视在功率，不能在任意交流电路中直接当作平均有功功率公式。本节讨论的功率三角形及 $PF=\cos\phi$ 针对正弦稳态。

那么，怎样区分视在功率中哪些对应有功功率，哪些对应无功功率呢？有功功率与电阻性材料发热造成的功率损耗有关，因此，可以把交流欧姆定律代入一般功率表达式，定义有功功率：

$$
P_R=I_{\mathrm{RMS}}^2R
\tag{2.75}
$$

在图 2.167 的 RL 串联电路中：

$$
P_R=(0.107\,\mathrm{A})^2(50\,\Omega)=0.572\,\mathrm{W}.
$$

注意，有功功率始终以瓦特为单位。

接下来，为了描述电路中电容和电感所对应的功率，引入**无功功率**这一概念。它的单位是乏，即无功伏安（volt-ampere reactive，VAR）。在功率公式中用一般电抗 $X$ 代替电阻（或阻抗），即可写成：

$$
VAR=I_{\mathrm{RMS}}^2X
\tag{2.76}
$$

无功功率不应使用瓦特作为单位。事实上，它也被称为“不做功的功率”（wattless power）；原书在后续计算中以伏安（VA）标示它。

> 译注：无功功率的规范单位是 var（乏），以下保留原书算式中的 VA 标注。若采用带符号的电抗 $X$，则感性电抗为正、容性电抗为负，相应的 $Q=I_{\mathrm{RMS}}^2X$ 也有正负。原书在若干算例中列出的是各元件无功功率的大小，合并时需考虑符号。

对于图 2.167 的 RL 串联电路，无功功率为：

$$
VAR=(0.107\,\mathrm{A})^2(100\,\Omega)=1.145\,\mathrm{VA}.
$$

你也许会想：很好，现在只要把有功功率与无功功率相加，就能得到视在功率。用图 2.167 的 RL 电路试一试：

$$
0.572+1.145=1.717.
$$

但前面算出的视在功率是 1.284 VA，并不是 1.717 VA。哪里出了问题？问题在于，对于涉及电抗的量，不能忽略相位而直接进行普通的算术相加，就像前面叠加电压时遇到的情况一样。

原书接着对 RL 串联电路作如下“考虑相位”的计算：

$$
\begin{aligned}
VAR&=I_{\mathrm{RMS}}^2X_L\\
&=(0.107\,\mathrm{A}\angle-63.4^\circ)^2(100\,\Omega\angle90^\circ)\\
&=1.145\,\mathrm{VA}\angle-36.8^\circ\\
&=0.917\,\mathrm{VA}-j0.686\,\mathrm{VA},\\[4pt]
P_R&=I_{\mathrm{RMS}}^2R\\
&=(0.107\,\mathrm{A}\angle-63.4^\circ)^2(50\,\Omega\angle0^\circ)\\
&=0.573\,\mathrm{W}\angle-126.8^\circ\\
&=-0.343\,\mathrm{W}-j0.459\,\mathrm{W}.
\end{aligned}
$$

将两者相加，原书得到：

$$
VA=VAR+P_R
=0.574\,\mathrm{VA}-j1.145\,\mathrm{VA}
=1.281\,\mathrm{VA}\angle-63.4^\circ.
$$

> 译注：上述相量功率推导有误，不能把电流相量直接平方后当作有功、无功功率。有功功率和无功功率是实数量；正确的复功率定义为 $\underline S=\underline V\underline I^{*}=|\underline I|^2Z=P+jQ$，其中星号表示复共轭。本例应为 $P\approx0.572\,\mathrm{W}$、$Q\approx+1.145\,\mathrm{var}$，因此 $\underline S\approx0.572+j1.145\,\mathrm{VA}$，其相角约为 $+63.4^\circ$，模约为 1.28 VA。原文使用 $\underline I^2Z$，碰巧仍得到近似正确的模，但其相角和“有功功率”的复数表达式并不正确。

为了避免这样的计算，可以利用以下关系：

$$
VA=\sqrt{P_R^2+VAR^2}
\tag{2.77}
$$

![图 2.169：有功功率、无功功率与视在功率构成的功率三角形](images/figure_2_169.png)

_图 2.169。横轴为有功功率 $P_R$，竖直方向为无功功率 $VAR$，斜边对应视在功率 $VA$；$\phi$ 为功率三角形的相角。_

这里不必再单独处理相角，图 2.169 所示复平面上的勾股定理已经把相位关系考虑在内。再次使用 RL 串联电路的数值，代入式（2.77），便得到有功、视在和无功功率之间的关系：

$$
1.284\approx\sqrt{(0.572)^2+(1.145)^2}.
$$

> 译注：右端约为 1.280；与原书列出的 1.284 的小差别来自中间值的舍入，并非严格相等。

## 2.28.1　功率因数

另一种描述电路中视在功率与无功功率关系的方式，是使用**功率因数**。电路的功率因数等于消耗的有功功率与视在功率之比：

$$
PF=\frac{P_{\mathrm{consumed}}}{P_{\mathrm{apparent}}}
=\frac{P_R}{VA}
\tag{2.78}
$$

在图 2.167 的例子中：

$$
PF=\frac{0.572\,\mathrm{W}}{1.284\,\mathrm{VA}}=0.45.
$$

功率因数常用百分数表示，本例为 45%。它还有一个等价的定义：

$$
PF=\cos\phi
\tag{2.79}
$$

其中，$\phi$ 是电压与电流之间的相角。在图 2.167 中，相角为 $-63.4^\circ$，所以：

$$
PF=\cos(-63.4^\circ)=0.45.
$$

这与前面的计算结果一致。

纯电阻电路的功率因数为 100%，即 1；纯电抗电路的功率因数为 0。

由于这里把功率因数写成正数，所以还需要在数值后加上“超前”（leading）或“滞后”（lagging），以说明电压和电流的相位关系。只给出功率因数的数值并不总是足够。例如，许多直流转交流逆变器可以安全驱动某一种净电抗很大的负载，但对相反性质的电抗，只能容许较小的数值。

因此，图 2.167 中的功率因数最终应写为 **0.45，滞后**。

> 译注：按通常用法，“滞后”指负载电流滞后于电压，对应感性负载；“超前”指负载电流超前于电压，对应容性负载。原文在说明中写成“电压相对于电流”，容易误解。本节例题把电流相对于电压的角度作为 $\phi$；而常用复功率约定取 $\phi=\arg\underline V-\arg\underline I$，两者符号相反，但余弦相同。

在交流设备中，元件不仅需要承受有功功率，还要承受无功功率。例如，连接到纯电抗负载的变压器，仍必须能够提供负载所需的电压，并承受所需的电流。流过变压器绕组的电流，会在绕组电阻中产生 $I^2R$ 损耗，导致绕组发热。

最后，还有一个用来描述无功功率所占比例的术语，称为**无功因数**（reactive factor），定义为：

$$
RF=\frac{P_{\mathrm{reactive}}}{P_{\mathrm{apparent}}}
=\frac{VAR}{VA}=\sin\phi
\tag{2.80}
$$

对于图 2.167，原书写为：

$$
RF=\frac{1.145\,\mathrm{VA}}{1.284\,\mathrm{VA}}
=\sin(-63.4^\circ)=-0.89.
$$

> 译注：这一等式的符号不一致。左侧正数之比约为 $+0.89$，而 $\sin(-63.4^\circ)\approx-0.89$。按 $Q>0$ 表示感性无功功率的常用约定，应取 $\phi=+63.4^\circ$，于是 $RF=Q/S\approx+0.89$。

### 例 4：LC 串联电路

图 2.170 的 LC 串联电路由有效值为 10 V、频率为 127,323 Hz 的交流源驱动，$L=100\,\mu\mathrm{H}$，$C=62.5\,\mathrm{nF}$。求 $I_S$、$I_R$、$I_L$、$V_L$、$V_C$，以及视在功率、有功功率、无功功率和功率因数。

> 译注：本例没有电阻支路，原文题目中的 $I_R$ 应为 $I_C$。以下延续上一节和原书的写法，$X_L$、$X_C$ 有时表示包含 $j$ 的元件阻抗；在 $I^2X$ 的无功功率计算中则使用电抗大小。

![图 2.170：LC 串联电路的电抗、等效阻抗、电流及元件电压](images/figure_2_170.png)

_图 2.170。Series Impedance (LC Circuit)——串联阻抗（LC 电路）；Inductive and Capacitive Reactances——感抗与容抗；Equivalent Impedance and Current——等效阻抗与电流；Voltage Across L and C——电感、电容两端的电压。图中电感电压标为 13.34 V，而正文使用 13.36 V，属于舍入差异。_

先计算感抗和容抗：

$$
\begin{aligned}
X_L&=j\omega L
=j\bigl(2\pi\times127{,}323\,\mathrm{Hz}\times100\times10^{-6}\,\mathrm{H}\bigr)
=j80\,\Omega,\\
X_C&=-j\frac1{\omega C}
=-j\frac1{2\pi\times127{,}323\,\mathrm{Hz}\times62.5\times10^{-9}\,\mathrm{F}}
=-j20\,\Omega.
\end{aligned}
$$

由于电感与电容串联，只需将直角坐标形式的复数相加：

$$
Z=X_L+X_C=j80\,\Omega+(-j20\,\Omega)=j60\,\Omega.
$$

写成极坐标形式，就是 $60\,\Omega\angle90^\circ$。相角为 $90^\circ$，也就是结果为正虚数，说明总阻抗呈感性。不要被“虚部”这个词误导：这种阻抗确实会影响电路；即使它不是电阻，也仍提供大小为 $60\,\Omega$ 的阻抗。

现在可用交流欧姆定律求电流：

$$
I_S=\frac{V_S}{Z}
=\frac{10\,\mathrm{V}\angle0^\circ}{60\,\Omega\angle90^\circ}
=0.167\,\mathrm{A}\angle-90^\circ.
$$

这里采用极坐标形式的 $60\,\Omega\angle90^\circ$，以便做除法。结果中的 $-90^\circ$ 表示电源电流（总电流）滞后于电源电压 $90^\circ$。由于这是串联电路，$I_S=I_L=I_C$。

电感和电容两端的电压，可以用交流欧姆定律或交流分压公式求出：

$$
\begin{aligned}
V_L&=I_SX_L
=(0.167\,\mathrm{A}\angle-90^\circ)(80\,\Omega\angle90^\circ)\\
&=13.36\,\mathrm{V}\angle0^\circ,\\
V_C&=I_SX_C
=(0.167\,\mathrm{A}\angle-90^\circ)(20\,\Omega\angle-90^\circ)\\
&=3.34\,\mathrm{V}\angle-180^\circ.
\end{aligned}
$$

注意，电感两端的电压大于电源电压；电容放电时，会向电感提供电流。

![图 2.170（续）：LC 串联电路的正弦波形](images/figure_2_170_continued.png)

_图 2.170（续）。Sinusoidal Waveforms within Series LC Circuit——LC 串联电路中的正弦波形；Amplitude——幅度；time——时间；$I_S$ lags $V_S$ by $90^\circ$——电源电流滞后于电源电压 $90^\circ$。_

为了把这些相量“快照”转换成连续的时间函数，需要先将各有效值乘以 1.414，换算为峰值，再在相角中加入 $\omega t$，改写成三角形式，并取出实际的实数波形。这样原本会得到余弦函数，不过为了表达方便，原书统一选用正弦函数；这不会改变实际的相对相位关系。相应的波形及方程为：

$$
\begin{aligned}
V_S(t)&=14.1\,\mathrm{V}\sin(\omega t),\\
V_L(t)&=18.90\,\mathrm{V}\sin(\omega t),\\
V_C(t)&=4.72\,\mathrm{V}\sin(\omega t-180^\circ),\\
I_S(t)&=0.236\,\mathrm{A}\sin(\omega t-90^\circ).
\end{aligned}
$$

这些函数中的电压、电流均使用峰值，即有效值乘以 1.414。

> 译注：原文将峰值称为 “true value”，并说转换后“删去虚部”。更准确的表述是：采用有效值余弦相量时，$v(t)=\sqrt2\operatorname{Re}\{\underline V e^{j\omega t}\}$；若统一改用正弦参考，各波形必须一起转换，不能在保持绝对时间参考不变时任意把余弦换成正弦。下列各例也采用统一的正弦参考。

总阻抗对应的视在功率为：

$$
VA=I_{\mathrm{RMS}}V_{\mathrm{RMS}}
=(0.167\,\mathrm{A})(10\,\mathrm{V})=1.67\,\mathrm{VA}.
$$

电路消耗的有功功率为：

$$
P_R=I_{\mathrm{RMS}}^2R=(0.167\,\mathrm{A})^2(0\,\Omega)=0\,\mathrm{W}.
$$

电路只有无功功率，电感和电容各自对应的大小为：

$$
\begin{aligned}
VAR_L&=I_{\mathrm{RMS}}^2X_L=(0.167\,\mathrm{A})^2(80\,\Omega)=2.23\,\mathrm{VA},\\
VAR_C&=I_{\mathrm{RMS}}^2X_C=(0.167\,\mathrm{A})^2(20\,\Omega)=0.56\,\mathrm{VA}.
\end{aligned}
$$

功率因数为：

$$
PF=\frac{P_R}{VA}=\cos\phi=\cos(-90^\circ)=0\quad\text{（滞后）}.
$$

功率因数为 0，意味着电路为纯电抗性。

> 译注：采用带符号的无功功率时，$Q_L\approx+2.23\,\mathrm{var}$，$Q_C\approx-0.56\,\mathrm{var}$，净无功功率约为 $+1.67\,\mathrm{var}$。

### 例 5：LC 并联电路

图 2.171 的 LC 并联电路由有效值为 10 V、频率为 2893.7 Hz 的交流源驱动，$L=2.2\,\mathrm{mH}$，$C=5.5\,\mu\mathrm{F}$。求 $I_S$、$I_L$、$I_C$、$V_L$、$V_C$，以及视在功率、有功功率、无功功率和功率因数。

![图 2.171：LC 并联电路的阻抗、电流及正弦波形](images/figure_2_171.png)

_图 2.171。Parallel Impedance (LC Circuit)——并联阻抗（LC 电路）；Inductive and Capacitive Reactances——感抗与容抗；Equivalent Impedance and Current——等效阻抗与电流；Current Through L and C——流过电感、电容的电流；Sinusoidal Waveforms within Parallel LC Circuit——LC 并联电路中的正弦波形；$I_S$ leads $V_S$ by $90^\circ$——电源电流超前于电源电压 $90^\circ$；Amplitude——幅度；time——时间。_

先求感抗和容抗：

$$
\begin{aligned}
X_L&=j\omega L
=j\bigl(2\pi\times2893.7\,\mathrm{Hz}\times2.2\times10^{-3}\,\mathrm{H}\bigr)
=j40\,\Omega,\\
X_C&=-j\frac1{\omega C}
=-j\frac1{2\pi\times2893.7\,\mathrm{Hz}\times5.5\times10^{-6}\,\mathrm{F}}
=-j10\,\Omega.
\end{aligned}
$$

由于电感和电容并联，可以使用两个元件的并联公式，对复数进行乘法和加法：

$$
Z=\frac{X_LX_C}{X_L+X_C}
=\frac{(j40)(-j10)}{j40+(-j10)}
=\frac{400}{j30}
=-j13.33\,\Omega.
$$

这里用到两个技巧：$j\times j=-1$，$1/j=-j$。

用极坐标形式表示，结果为 $13.33\,\Omega\angle-90^\circ$。相角为 $-90^\circ$，即结果为负虚数，说明总阻抗呈容性。不要被虚部误导：虽然它不是电阻，但仍提供大小约为 $13.3\,\Omega$ 的阻抗。

用交流欧姆定律求总电流：

$$
I_S=\frac{V_S}{Z}
=\frac{10\,\mathrm{V}\angle0^\circ}{13.33\,\Omega\angle-90^\circ}
=0.750\,\mathrm{A}\angle90^\circ.
$$

这里使用极坐标形式，使除法更容易。结果中的 $+90^\circ$ 表示总电流超前于电源电压 $90^\circ$。由于这是并联电路，$V_S=V_L=V_C$。

各元件的电流，可以用交流欧姆定律或分流关系求出：

$$
\begin{aligned}
I_L&=\frac{V_L}{X_L}
=\frac{10\,\mathrm{V}\angle0^\circ}{40\,\Omega\angle90^\circ}
=0.25\,\mathrm{A}\angle-90^\circ,\\
I_C&=\frac{V_C}{X_C}
=\frac{10\,\mathrm{V}\angle0^\circ}{10\,\Omega\angle-90^\circ}
=1.0\,\mathrm{A}\angle90^\circ.
\end{aligned}
$$

注意，电容电流大于电源电流；电感衰减的磁场向电容提供电流。

把这些相量“快照”转换为连续时间函数时，将所有有效值乘以 1.414 换算为峰值，在相角中加上 $\omega t$，再转成三角形式，取出实际波形。与上一例一样，统一采用正弦函数，结果见图 2.171：

$$
\begin{aligned}
V_S(t)=V_L(t)=V_C(t)&=14.1\,\mathrm{V}\sin(\omega t),\\
I_S(t)&=1.061\,\mathrm{A}\sin(\omega t+90^\circ),\\
I_L(t)&=0.354\,\mathrm{A}\sin(\omega t-90^\circ),\\
I_C(t)&=1.414\,\mathrm{A}\sin(\omega t+90^\circ).
\end{aligned}
$$

这些函数中的电压和电流均使用峰值，即有效值乘以 1.414。

视在功率为：

$$
VA=I_{\mathrm{RMS}}V_{\mathrm{RMS}}
=(0.750\,\mathrm{A})(10\,\mathrm{V})=7.50\,\mathrm{VA}.
$$

电路只有无功功率，电感和电容各自对应的大小为：

$$
\begin{aligned}
VAR_L&=I_L^2X_L=(0.25\,\mathrm{A})^2(40\,\Omega)=2.50\,\mathrm{VA},\\
VAR_C&=I_C^2X_C=(1.00\,\mathrm{A})^2(10\,\Omega)=10.00\,\mathrm{VA}.
\end{aligned}
$$

功率因数为：

$$
PF=\frac{P_R}{VA}=\cos\phi=\cos(+90^\circ)=0\quad\text{（超前）}.
$$

同样，功率因数为 0，意味着电路为纯电抗性。

> 译注：本例有功功率为 $0\,\mathrm{W}$；带符号的无功功率分别为 $Q_L=+2.50\,\mathrm{var}$、$Q_C=-10.00\,\mathrm{var}$，净值为 $-7.50\,\mathrm{var}$。

### 例 6：LCR 串联电路

图 2.172 的 LCR 串联电路由有效值为 1.00 V、频率为 1000 Hz 的交流源驱动，$L=25\,\mathrm{mH}$，$C=1\,\mu\mathrm{F}$，$R=1.0\,\Omega$。求总阻抗 $Z$、$V_L$、$V_C$、$V_R$ 和 $I_S$，以及视在功率、有功功率、无功功率和功率因数。

![图 2.172：LCR 串联电路的电阻、电抗、等效阻抗及电流](images/figure_2_172.png)

_图 2.172。Series Impedance (LC Circuit)——串联阻抗（LC 电路；原图标题漏写 R，实际为 LCR 电路）；Resistance, Inductive and Capacitive Reactance——电阻、感抗与容抗；Equivalent Impedance and Current——等效阻抗与电流。_

先求电感和电容的电抗：

$$
\begin{aligned}
X_L&=j\omega L
=j\bigl(2\pi\times1000\,\mathrm{Hz}\times25\times10^{-3}\,\mathrm{H}\bigr)
=j157.1\,\Omega,\\
X_C&=-j\frac1{\omega C}
=-j\frac1{2\pi\times1000\,\mathrm{Hz}\times1\times10^{-6}\,\mathrm{F}}
=-j159.2\,\Omega.
\end{aligned}
$$

由于 $L$、$C$、$R$ 串联，总阻抗为：

$$
\begin{aligned}
Z&=R+X_L+X_C\\
&=1\,\Omega+j157.1\,\Omega-j159.2\,\Omega\\
&=1\,\Omega-j2.1\,\Omega.
\end{aligned}
$$

极坐标形式为 $2.33\,\Omega\angle-64.5^\circ$。相角为 $-64.5^\circ$，即虚部为负，说明总阻抗呈容性。不要被虚部误导：即使阻抗并非完全由电阻构成，它仍提供大小为 $2.33\,\Omega$ 的阻抗。

总电流可由交流欧姆定律求得：

$$
I_S=\frac{V_S}{Z}
=\frac{1.00\,\mathrm{V}\angle0^\circ}{2.33\,\Omega\angle-64.5^\circ}
=0.429\,\mathrm{A}\angle64.5^\circ.
$$

这里使用极坐标形式使除法更容易。结果中的 $+64.5^\circ$ 表示总电流超前于电源电压 $64.5^\circ$。由于这是串联电路，$I_S=I_L=I_C=I_R$。

各元件两端的电压可由交流欧姆定律求得：

$$
\begin{aligned}
V_L&=I_SX_L
=(0.429\,\mathrm{A}\angle64.5^\circ)(157.1\,\Omega\angle90^\circ)\\
&=67.40\,\mathrm{V}\angle154.5^\circ,\\
V_C&=I_SX_C
=(0.429\,\mathrm{A}\angle64.5^\circ)(159.2\,\Omega\angle-90^\circ)\\
&=68.30\,\mathrm{V}\angle-25.5^\circ,\\
V_R&=I_SR
=(0.429\,\mathrm{A}\angle64.5^\circ)(1\,\Omega\angle0^\circ)\\
&=0.429\,\mathrm{V}\angle64.5^\circ.
\end{aligned}
$$

![图 2.172（续）：各元件电压及 LCR 串联电路的正弦波形](images/figure_2_172_continued.png)

_图 2.172（续）。Voltage across R, L, and C——电阻、电感、电容两端的电压；Sinusoidal Waveforms within Series RLC Circuit——RLC 串联电路中的正弦波形；$I_S$ leads $V_S$ by $64.5^\circ$——电源电流超前于电源电压 $64.5^\circ$；waveforms not to scale——波形未按比例绘制；Amplitude——幅度；time——时间。_

注意，在这里的相位关系下，电感与电容两端的电压远大于电源电压：电容放电时向电感提供电流，电感磁场衰减时则向电容提供电流。

把这些相量“快照”转换成连续时间函数时，将有效值乘以 1.414 换算为峰值，在相角中加入 $\omega t$，再转换成三角形式并取出实际波形。统一采用正弦参考，可得到图 2.172 中的波形与方程：

$$
\begin{aligned}
V_S(t)&=1.41\,\mathrm{V}\sin(\omega t),\\
V_L(t)&=95.32\,\mathrm{V}\sin(\omega t+154.5^\circ),\\
V_C(t)&=96.60\,\mathrm{V}\sin(\omega t-25.5^\circ),\\
V_R(t)&=0.61\,\mathrm{V}\sin(\omega t+64.5^\circ),\\
I_S(t)&=0.607\,\mathrm{A}\sin(\omega t+64.5^\circ).
\end{aligned}
$$

这些函数中的电压和电流均使用峰值，即有效值乘以 1.414。

视在功率为：

$$
VA=I_{\mathrm{RMS}}V_{\mathrm{RMS}}
=(0.429\,\mathrm{A})(1.00\,\mathrm{V})=0.429\,\mathrm{VA}.
$$

有功功率，也就是电阻消耗的功率，为：

$$
P_R=I_S^2R=(0.429\,\mathrm{A})^2(1\,\Omega)=0.18\,\mathrm{W}.
$$

电感和电容的无功功率大小为：

$$
\begin{aligned}
VAR_L&=I_L^2X_L=(0.429\,\mathrm{A})^2(157.1\,\Omega)=28.91\,\mathrm{VA},\\
VAR_C&=I_C^2X_C=(0.429\,\mathrm{A})^2(159.2\,\Omega)=29.30\,\mathrm{VA}.
\end{aligned}
$$

功率因数为：

$$
PF=\frac{P_R}{VA}=\cos\phi=\cos(64.5^\circ)=0.43\quad\text{（超前）}.
$$

> 译注：原书按中间舍入值继续计算，以上数值照录。净无功功率应将感性与容性部分相减，约为 $28.91-29.30=-0.39\,\mathrm{var}$。本例两项电抗接近，先将电抗舍入再相减，会使总阻抗及电流的误差放大；直接使用给定 $L$、$C$、$f$ 计算，约得 $Z=1-j2.0753\,\Omega$、$I_S=0.4341\,\mathrm{A}\angle64.27^\circ$，$PF\approx0.434$。

从上一例可以看出，电感和电容各自对应的无功伏安数可能大得惊人。在使用实际元件时，这些数值很重要。虽然无功功率不计入总有功损耗，但这并不意味着电抗元件不必承受相应的电压和电流。

电感和变压器等理想上具有电抗性质的元件，通常会标明伏安额定值，作为避免过热的安全界限。这里仍需要考虑电感或变压器内部的电阻。

### 例 7：LCR 并联电路

图 2.173 的 LCR 并联电路由有效值为 12.0 V、频率为 600 Hz 的交流源驱动，$L=1.061\,\mathrm{mH}$，$C=66.3\,\mu\mathrm{F}$，$R=10\,\Omega$。求 $Z_{\mathrm{tot}}$、$V_L$、$V_C$、$V_R$ 和 $I_S$，以及视在功率、有功功率、无功功率和功率因数。

![图 2.173：LCR 并联电路及其等效阻抗、电流](images/figure_2_173.png)

_图 2.173。Parallel Impedance (LCR Circuit)——并联阻抗（LCR 电路）；Inductive and Capacitive Reactance and Resistance——感抗、容抗与电阻；Equivalent Impedance and Current——等效阻抗与电流。_

先求电感和电容的电抗：

$$
\begin{aligned}
X_L&=j\omega L
=j\bigl(2\pi\times600\,\mathrm{Hz}\times1.061\times10^{-3}\,\mathrm{H}\bigr)
=j4.0\,\Omega,\\
X_C&=-j\frac1{\omega C}
=-j\frac1{2\pi\times600\,\mathrm{Hz}\times66.3\times10^{-6}\,\mathrm{F}}
=-j4.0\,\Omega.
\end{aligned}
$$

由于各元件并联，可以使用并联阻抗公式，对复数进行运算：

$$
Z_{\mathrm{tot}}
=\frac1{\dfrac1{j4\,\Omega}+\dfrac1{-j4\,\Omega}+\dfrac1{10\,\Omega}}
=10\,\Omega.
$$

总阻抗中竟然没有电抗部分，这很有意思，也让计算大为简化。在讨论其中的原因之前，先把其余量求出来。

总电流为：

$$
I_S=\frac{V_S}{Z}
=\frac{12.0\,\mathrm{V}\angle0^\circ}{10\,\Omega\angle0^\circ}
=1.20\,\mathrm{A}\angle0^\circ.
$$

由于相角为零，电源电流与电源电压同相。又因为这是并联电路，$V_S=V_L=V_C=V_R$。

用交流欧姆定律求各元件的电流：

$$
\begin{aligned}
I_L&=\frac{V_S}{X_L}
=\frac{12.0\,\mathrm{V}\angle0^\circ}{4\,\Omega\angle90^\circ}
=3.00\,\mathrm{A}\angle-90^\circ,\\
I_C&=\frac{V_S}{X_C}
=\frac{12.0\,\mathrm{V}\angle0^\circ}{4\,\Omega\angle-90^\circ}
=3.00\,\mathrm{A}\angle90^\circ,\\
I_R&=\frac{V_S}{R}
=\frac{12.0\,\mathrm{V}\angle0^\circ}{10\,\Omega\angle0^\circ}
=1.20\,\mathrm{A}\angle0^\circ.
\end{aligned}
$$

把电压与电流转换回实际的正弦形式，就得到图 2.173 中的波形。

![图 2.173（续）：各支路电流及 LCR 并联电路的正弦波形](images/figure_2_173_continued.png)

_图 2.173（续）。Current Through L, C, and R——流过电感、电容和电阻的电流；Sinusoidal Waveforms within Parallel LC Circuit——并联 LC 部分的正弦波形（图中同时画出电阻及电源电流）；$I_S$ and $V_S$ are in phase——电源电流与电源电压同相；Amplitude——幅度；time——时间。图中两处 4.80 VA 的支路标注有误，见下文译注。_

$$
\begin{aligned}
V_S(t)=V_L(t)=V_C(t)=V_R(t)&=16.9\,\mathrm{V}\sin(\omega t),\\
I_S(t)&=1.70\,\mathrm{A}\sin(\omega t),\\
I_L(t)&=4.24\,\mathrm{A}\sin(\omega t-90^\circ),\\
I_C(t)&=4.24\,\mathrm{A}\sin(\omega t+90^\circ),\\
I_R(t)&=1.70\,\mathrm{A}\sin(\omega t).
\end{aligned}
$$

这些函数中的电压和电流均使用峰值，即有效值乘以 1.414。

视在功率为：

$$
VA=I_{\mathrm{RMS}}V_{\mathrm{RMS}}
=(1.20\,\mathrm{A})(12\,\mathrm{V})=14.4\,\mathrm{VA}.
$$

有功功率，也就是电阻消耗的功率，为：

$$
P_R=I_S^2R=(1.20\,\mathrm{A})^2(10\,\Omega)=14.4\,\mathrm{W}.
$$

原书给出的电感和电容无功功率为：

$$
\begin{aligned}
VAR_L&=I_L^2X_L=(1.20\,\mathrm{A})^2(4\,\Omega)=4.8\,\mathrm{VA},\\
VAR_C&=I_C^2X_C=(1.20\,\mathrm{A})^2(4\,\Omega)=4.8\,\mathrm{VA}.
\end{aligned}
$$

> 译注：这里误将电源电流 1.20 A 代入了电感、电容支路的功率公式。两支路电流各为 3.00 A，因此正确结果为 $Q_L=(3.00\,\mathrm{A})^2(4\,\Omega)=+36.0\,\mathrm{var}$，$Q_C=-(3.00\,\mathrm{A})^2(4\,\Omega)=-36.0\,\mathrm{var}$，净无功功率为零。图中的两个 4.80 VA 标注也应相应改为各支路无功功率的大小 36.0 var。有功功率一般应写作 $I_R^2R$；本例恰有 $I_S=I_R$。此外，给定的元件值经过舍入，严格代入时两支路电抗只是近似相等；原书按均为 $4.0\,\Omega$ 的理想化数值计算。

功率因数为：

$$
PF=\frac{P_R}{VA}=\cos\phi=\cos0^\circ=1.
$$

功率因数为 1，说明从电源端看，电路呈纯电阻性。为什么会这样？这里出现了一种特殊情况：有一股环流被“限制”在 LC 部分内部。这只会在一个特殊频率下出现，该频率称为**谐振频率**。接下来将讨论谐振电路。

> 译注：“从电源端看呈纯电阻性”不意味着各支路都没有无功功率；本例电感和电容支路的无功功率大小相等、符号相反，在输入端相互抵消。
