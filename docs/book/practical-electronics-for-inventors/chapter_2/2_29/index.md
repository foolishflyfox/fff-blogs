# 2.29　戴维南定理的交流形式

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 2 章的 2.29 节 “Thevenin’s Theorem in AC Form”，包含本节完整算例，书内第 186–187 页（PDF 第 215–216 页）。保留原书图号及计算中的舍入值；插图保留英文标注，图内说明译为中文。原文的个别算式、波形标签及功率说明另加译注。

![图 2.174：复杂交流网络的戴维南等效电路](images/figure_2_174.png)

_图 2.174。左侧为包含电阻、电容和电感的复杂网络；右侧为“交流戴维南等效电路”：电压源 $V_{\mathrm{THEV}}$ 与等效阻抗 $Z_{\mathrm{THEV}}$ 串联。D、E 是任意选定的两个端子。_

与其他直流电路定理一样，戴维南定理也可以作相应修改，用于交流线性电路的分析。修改后的交流形式表述如下：任何由电阻、电容和电感组成的复杂网络，都可以用一个正弦电源与一个等效阻抗串联来表示。例如，如果你想求出一个复杂线性正弦电路中两点之间的电压，或者某个特定元件中的电流及其两端的电压，可以先移去该元件，求出戴维南电压 $V_{\mathrm{THEV}}(t)$；再将正弦电源短路，求出戴维南阻抗 $Z_{\mathrm{THEV}}(t)$，然后构成戴维南等效电路。图 2.174 给出了一个包含电阻、电容和电感的复杂电路的戴维南等效电路。下面的例子将补充说明具体细节。

> 译注：这里讨论给定频率下的正弦稳态。求等效阻抗时，应将独立电压源短路、独立电流源开路；受控源需保留。原文笼统地说把“正弦电源”短路，仅适用于这里的独立电压源。等效阻抗是该频率下的复数量，通常写作 $Z_{\mathrm{THEV}}$ 或 $Z_{\mathrm{THEV}}(j\omega)$，不写作时间函数 $Z_{\mathrm{THEV}}(t)$。

**例：** 假设你想求图 2.175 电路中流过电阻的电流。

![图 2.175：戴维南定理的交流算例](images/figure_2_175.png)

_图 2.175。“交流戴维南算例”：电源 $V_S=10\,\mathrm{VAC}$，频率 $f=1000\,\mathrm{Hz}$；电感 $L=200\,\mathrm{mH}$，电容 $C=20\,\mathrm{nF}$，负载电阻 $R_{\mathrm{load}}=3300\,\Omega$。_

**解：** 首先移去电阻，露出两个端子，将其余电路看作一个黑箱。接着用交流分压公式计算开路电压，也就是戴维南电压 $V_{\mathrm{THEV}}$。不过，在此之前，先求电容和电感的电抗：

$$
\begin{aligned}
X_L&=j\omega L
=j(2\pi\times1000\,\mathrm{Hz}\times200\times10^{-3}\,\mathrm{H})\\
&=j1257\,\Omega,\\[4pt]
X_C&=-j\frac{1}{\omega C}
=-j\frac{1}{2\pi\times1000\,\mathrm{Hz}\times20\times10^{-9}\,\mathrm{F}}\\
&=-j7958\,\Omega.
\end{aligned}
$$

> 译注：本节沿用原书记号，以 $X_L$、$X_C$ 表示包含 $j$ 的电感、电容阻抗；通常电抗 $X$ 本身为实数，阻抗写作 $jX$。下文的电压、电流相量采用有效值。

使用交流分压公式：

$$
\begin{aligned}
V_{\mathrm{THEV}}=V_C
&=\left(\frac{X_C}{X_C+X_L}\right)V_S\\
&=\left(\frac{-j7958\,\Omega}{-j7958\,\Omega+j1257\,\Omega}\right)
\times10\,\mathrm{VAC}\\
&=\left(\frac{7958\,\Omega\angle-90^\circ}{6701\,\Omega\angle-90^\circ}\right)
\times10\,\mathrm{VAC}\\
&=11.88\,\mathrm{VAC}\angle0^\circ.
\end{aligned}
$$

为了求出 $Z_{\mathrm{THEV}}$，用导线将电源短路，然后求电感与电容并联后的阻抗：

$$
\begin{aligned}
Z_{\mathrm{THEV}}
&=\frac{X_C X_L}{X_C+X_L}\\
&=\frac{-j7958\,\Omega\times j1257\,\Omega}
{-j7958\,\Omega+j1257\,\Omega}\\
&=\frac{(7958\,\Omega\angle-90^\circ)(1257\,\Omega\angle90^\circ)}
{6701\,\Omega\angle-90^\circ}\\
&=\frac{10003206\,\Omega^2\angle0^\circ}{6702\,\Omega\angle-90^\circ}\\
&=1493\,\Omega\angle90^\circ=j(1493\,\Omega).
\end{aligned}
$$

> 译注：原书上述第二行的分母将电感项误写成 $-j1257\,\Omega$，这里已改为 $+j1257\,\Omega$，与前后步骤一致。原书下一步又将分母的 6701 写成 6702，上式保留这一排印差异；它不影响此处约为 $j1493\,\Omega$ 的结果。

接下来，把负载电阻重新接到戴维南等效电路上，通过串联的 $V_{\mathrm{THEV}}$ 与 $R$ 求电流：

$$
\begin{aligned}
Z_{\mathrm{TOTAL}}&=R+Z_{\mathrm{THEV}}
=3300\,\Omega+j1493\,\Omega\\
&=3622\,\Omega\angle24.3^\circ.
\end{aligned}
$$

利用交流欧姆定律，就可以求出电流：

$$
I_R=\frac{V_{\mathrm{THEV}}}{Z_{\mathrm{TOTAL}}}
=\frac{11.88\,\mathrm{VAC}\angle0^\circ}{3622\,\Omega\angle24.3^\circ}
=3.28\,\mathrm{mA}\angle-24.3^\circ.
$$

不要被这个复数表达式迷惑：电阻电流的大小确实是 3.28 mA，只不过它比电源电压滞后 $24.3^\circ$。

![图 2.175 续：求戴维南电压和阻抗、接回负载及电压电流波形](images/figure_2_175_continued.png)

_图 2.175（续）。上部依次为“求 $V_{\mathrm{THEV}}$”“求 $Z_{\mathrm{THEV}}$”以及接回负载 $R_{\mathrm{load}}$ 后的等效电路；负载电流为 $I_R$。下部标题为“电源电压与电阻电流的正弦波形”，纵轴为幅度（Amplitude），横轴为时间（time）。图中相角 $\phi=-24.3^\circ$，并标明“$I_S$ 比 $V_S$ 滞后 $24.3^\circ$”。_

原图给出的时间函数为：

$$
\begin{aligned}
V_S(t)=V_C(t)&=14.1\,\mathrm{V}\sin(\omega t),\\
I_R(t)=I_S(t)&=4.64\,\mathrm{mA}\sin(\omega t-24.3^\circ).
\end{aligned}
$$

图下注明：这些函数中的电压和电流峰值，是将相应有效值乘以 1.414 得到的。

要把这些相量“快照”变成实际的时间函数，就在每个相角表达式中加上 $\omega t$，并将有效值换成相应的瞬时值表达式，见图 2.175 的波形和公式。

> 译注：原图混淆了原电路与等效电路中的量。原电源确有 $v_S(t)\approx14.1\,\mathrm{V}\sin(\omega t)$，但有载时电容电压就是负载电压，$V_C=I_RR\approx10.82\,\mathrm{V}\angle-24.3^\circ$，故 $v_C(t)\approx15.3\,\mathrm{V}\sin(\omega t-24.3^\circ)$，不能与 $v_S(t)$ 画等号。戴维南等效电源的时间函数应为 $v_{\mathrm{THEV}}(t)\approx16.8\,\mathrm{V}\sin(\omega t)$。原图给出的 $i_R(t)$ 正确；$I_R=I_S$ 仅适用于接回负载后的戴维南等效电路，原电路的电源电流还包含电容支路电流。本例 $\omega=2\pi\times1000\,\mathrm{rad/s}$。

视在功率、有功（真实）功率、无功功率和功率因数分别为：

$$
\begin{aligned}
VA&=I_S^2\times Z_{\mathrm{TOTAL}}
=(0.00328\,\mathrm{A})^2(3622\,\Omega)
=0.039\,\mathrm{VA},\\[4pt]
P_R&=I_R^2\times R
=(0.00328\,\mathrm{A})^2(3300\,\Omega)
=0.035\,\mathrm{W},\\[4pt]
VAR&=I_R^2\times Z_{\mathrm{THEV}}
=(0.00328\,\mathrm{A})^2(1493\,\Omega)
=0.016\,\mathrm{VA},\\[4pt]
PF&=\frac{P_R}{VA}=\cos(\phi)=\cos(-24.3^\circ)
=0.91\quad\text{（滞后）}.
\end{aligned}
$$

> 译注：这些功率结果针对接回负载后的**戴维南等效电路整体**。视在功率应写为 $S=|I_R|^2|Z_{\mathrm{TOTAL}}|$；无功功率应写为 $Q=|I_R|^2\operatorname{Im}Z_{\mathrm{THEV}}\approx+0.016\,\mathrm{var}$，单位是乏（var），原书标作 VA。等效电源所见的功率因数约为 0.91（滞后），并不等于原电路电源所见的功率因数。戴维南等效保持端口电压和负载电流，并不保持网络内部的功率；本例原电路的电源电流约为 $3.55\,\mathrm{mA}\angle-1.81^\circ$，因此原电源所见的功率因数约为 0.9995（滞后）。电阻消耗的有功功率约为 0.035 W，在两种电路表示中相同。
