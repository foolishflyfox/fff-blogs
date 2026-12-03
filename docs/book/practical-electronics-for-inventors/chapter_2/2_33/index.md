# 2.33　双端口网络与滤波器

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 2 章的 2.33 节 “Two-Port Networks and Filters”，包含 2.33.1–2.33.2、全部算例及图 2.189–2.199，书内第 210–223 页（PDF 第 239–252 页）。保留原书图号和公式编号；插图保留英文标注，图内说明译为中文。原文的公式错误和近似条件另加译注。

## 2.33.1　滤波器

将电阻、电容和电感以特定方式组合，就可以设计出允许某些频率的信号通过、同时抑制其他频率的网络。本节讨论四种基本滤波器：低通、高通、带通和陷波滤波器。

### 低通滤波器

图 2.189 所示的简单 RC 电路是一种低通滤波器：允许低频通过，抑制高频。

**例：** 为了了解这个网络的工作方式，先求传递函数。首先使用分压公式，将 $V_{\mathrm{out}}$ 表示为 $V_{\mathrm{in}}$ 的函数，并假定没有负载，即输出开路或 $R_L=\infty$：

$$
V_{\mathrm{out}}=\frac{1/(j\omega C)}{R+1/(j\omega C)}V_{\mathrm{in}}
=\frac{1}{1+j\omega RC}V_{\mathrm{in}}.
$$

整理后得到传递函数的几种写法：

$$
\begin{aligned}
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
&=\frac{1}{1+j\omega RC}\\
&=\frac{1}{1+j\tau\omega},\qquad\tau=RC,\\
&=\frac{1}{1+j\omega/\omega_C},\qquad\omega_C=\frac{1}{RC}.
\end{aligned}
$$

$H$ 的幅值和相位为：

$$
|H|=\left|\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}\right|
=\frac{1}{\sqrt{1+\tau^2\omega^2}},
\qquad
\arg(H)=\phi=-\tan^{-1}\left(\frac{\omega}{\omega_C}\right).
$$

![图 2.189：RC 低通滤波器及其分压等效表示](images/figure_2_189.png)

_图 2.189。上、下两图是同一个电路，下图改画为熟悉的分压器形式（Same circuit, but familiar voltage divider appearance），电容阻抗为 $-j/(\omega C)$。输出为 $V_{\mathrm{out}}=[1/(j\omega C)]/[R+1/(j\omega C)]\,V_{\mathrm{in}}$。_

![图 2.189：RC 低通滤波器的幅频响应](images/figure_2_189_response.png)

_图 2.189（幅频曲线）。纵轴为衰减比 $V_{\mathrm{out}}/V_{\mathrm{in}}$（Attenuation），横轴为频率（Frequency，Hz）。_

这里 $\tau$ 称为**时间常数**，$\omega_C$ 称为电路的**截止角频率**，与通常的截止频率之间有 $\omega_C=2\pi f_C$ 的关系。截止频率是输出电压衰减至输入的 $1/\sqrt2$ 时的频率，对应半功率。本例中：

$$
f_C=\frac{\omega_C}{2\pi}=\frac{1}{2\pi RC}
=\frac{1}{2\pi(50\,\Omega)(0.1\times10^{-6}\,\mathrm{F})}
=31{,}831\,\mathrm{Hz}.
$$

直观地看，输入电压频率很低时，容抗很高，电容吸取的电流很小，因此输出幅值接近输入幅值。输入频率升高后，容抗降低，电容吸取的电流增大，进而使输出电压下降。图 2.189 给出衰减随频率的变化，其中一幅采用分贝表示衰减。

电容会产生相位滞后，如图 2.189 的相频曲线所示。频率很低时，输出电压跟随输入，两者相位近似相同。频率升高时，输出开始滞后于输入；在截止频率处，输出电压滞后 $45^\circ$；频率趋于无穷大时，相位滞后趋近 $90^\circ$。

![图 2.189 续：RC 低通滤波器的分贝响应与相频响应](images/figure_2_189_continued.png)

_图 2.189（续）。上图纵轴为衰减（dB），标出 $-3\,\mathrm{dB}$ 点；下图纵轴为相位（Phase，度）。横轴均为频率（Hz），截止频率为 31,831 Hz。_

图 2.190 给出一种 RL 低通滤波器，它使用感抗作为随频率变化的元件，代替 RC 滤波器中的容抗。

![图 2.190：RL 低通滤波器](images/figure_2_190.png)

_图 2.190。输入经 $L=160\,\mathrm{mH}$ 串联电感接至输出，输出端并接 $R=500\,\Omega$。_

![图 2.190 续：RL 低通滤波器的幅频和相频响应](images/figure_2_190_continued.png)

_图 2.190（续）。上图为衰减（dB）与频率（Hz）的关系，标出 $-3\,\mathrm{dB}$ 点；下图为相位（度）与频率的关系。截止频率为 497 Hz。_

输入阻抗可由定义 $Z_{\mathrm{in}}=V_{\mathrm{in}}/I_{\mathrm{in}}$ 求出；输出阻抗可将源置零后求出，见图 2.191：

$$
\begin{aligned}
Z_{\mathrm{in}}&=R+\frac{1}{j\omega C},&Z_{\mathrm{in,min}}&=R,\\
Z_{\mathrm{out}}&=R\parallel\frac{1}{j\omega C},&Z_{\mathrm{out,max}}&=R.
\end{aligned}
$$

> 译注：这一组含 $C$ 的阻抗公式和图 2.191 对应前面的 **RC** 低通电路；原书在排版上将其放在 RL 电路图之后。阻抗的“最小、最大”在这里比较的是模。求输出阻抗时移去外部负载，输入理想电压源短路。

![图 2.191：RC 低通滤波器的输入与输出阻抗](images/figure_2_191.png)

_图 2.191。左侧“输入阻抗”（Input Impedance）为 $R+1/(j\omega C)$；右侧“输出阻抗”（Output Impedance）在“将源短路”（short source）后为 $R\parallel1/(j\omega C)$。_

现在，如果在输出端接一个有限的负载电阻 $R_L$，会怎样？应用分压关系并整理电压传递函数，原书写为：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{[1/(j\omega C)]\parallel R_L}{R+\{[1/(j\omega C)]\parallel R_L\}}
=\frac{R'}{1+j\omega R'C},
\qquad R'=R\parallel R_L.
$$

它与未接负载的 RC 滤波器传递函数类似，只是电阻 $R$ 被 $R'$ 代替。因此：

$$
\omega_C=\frac{1}{R'C}=\frac{1}{(R\parallel R_L)C},
\qquad
H=\frac{R'/R}{1+j\omega/\omega_C}.
$$

> 译注：前一式最后一项漏除了 $R$，其量纲也不正确；应为 $H=(R'/R)/(1+j\omega R'C)$，与后一式一致。图 2.192 中同样漏了这一因子。

可以看到，负载使滤波器增益减小为 $K=R'/R<1$，同时由于 $R'=R\parallel R_L<R$，截止频率向高频移动。

![图 2.192：接负载后的 RC 低通电路及分压表示](images/figure_2_192.png)

_图 2.192。输出端并接负载 $R_L$；下图是同一电路的分压器画法。图中输出公式应与上面的纠错译注一并阅读。_

接入负载电阻后，输入、输出阻抗为：

$$
\begin{aligned}
Z_{\mathrm{in}}&=R+\left(\frac{1}{j\omega C}\parallel R_L\right),
&Z_{\mathrm{in,min}}&=R,\\
Z_{\mathrm{out}}&=R\parallel\frac{1}{j\omega C},
&Z_{\mathrm{out,max}}&=R.
\end{aligned}
$$

![图 2.193：有载 RC 低通电路的输入与输出阻抗](images/figure_2_193.png)

_图 2.193。输入阻抗包含负载的影响；求输出阻抗时将源短路，并从移去负载后的输出端向内看。_

只要 $R_L\gg|Z_{\mathrm{out}}|$，或满足较强的条件 $R_L\gg Z_{\mathrm{out,max}}=R$，也就是良好电压耦合的条件，就有 $R'\approx R$，接负载后的 RC 滤波器与无载滤波器几乎相同。滤波器增益趋近 1，截止频率的偏移消失，输入、输出电阻也恢复到原来的情况。

**例：** 对无载 RL 电路，利用分压公式将 $V_{\mathrm{out}}$ 写成 $V_{\mathrm{in}}$ 的函数，以求传递函数或衰减：

$$
\begin{aligned}
V_{\mathrm{out}}&=\frac{R}{R+j\omega L}V_{\mathrm{in}}
=\frac{1}{1+j\omega L/R}V_{\mathrm{in}},\\
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
&=\frac{1}{1+j\omega L/R}
=\frac{1}{1+j\omega/\omega_C},\qquad\omega_C=\frac{R}{L}.
\end{aligned}
$$

幅值和相位为：

$$
|H|=\left|\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}\right|
=\frac{1}{\sqrt{1+(\omega L/R)^2}},
$$

$$
\arg(H)=\phi=\tan^{-1}\left(\frac{\omega L}{R}\right)
=\tan^{-1}\left(\frac{\omega}{\omega_C}\right).
$$

> 译注：原书上述相位式漏了负号，应为 $\phi=-\tan^{-1}(\omega L/R)$，与图 2.190 及后面的“输出滞后”描述一致。

这里 $\omega_C$ 为截止角频率，与通常的截止频率有 $\omega_C=2\pi f_C$ 的关系。在截止频率处，输出电压衰减到 $1/\sqrt2$，对应半功率。本例为：

$$
f_C=\frac{\omega_C}{2\pi}=\frac{R}{2\pi L}
=\frac{500\,\Omega}{2\pi(160\times10^{-3}\,\mathrm{H})}=497\,\mathrm{Hz}.
$$

直观地看，输入频率很低时，电感很容易让电流通过并到达输出端。频率升高后，感抗增大，输出信号的衰减随之增大。图 2.190 给出衰减随频率变化的曲线，其中一幅使用分贝表示衰减。

电感会产生相位滞后，如图 2.190 的相频曲线所示。频率很低时，输出跟随输入，两者相位近似相同。频率升高后，输出开始滞后；在截止频率处滞后 $45^\circ$；频率趋于无穷大时，滞后趋近 $90^\circ$。

由输入阻抗定义：

$$
Z_{\mathrm{in}}=\frac{V_{\mathrm{in}}}{I_{\mathrm{in}}}=j\omega L+R.
$$

其值依赖频率 $\omega$。为了实现良好的电压耦合，滤波器的输入阻抗应远大于前一级电路的输出阻抗。输入阻抗的最小值是一个重要参数；当电感阻抗为零，即 $\omega\to0$ 时，达到最小值：

$$
Z_{\mathrm{in,min}}=R.
$$

将源短路，求输出端子间的等效阻抗，可得：

$$
Z_{\mathrm{out}}=j\omega L\parallel R.
$$

这里忽略源电阻。输出阻抗同样依赖频率。为了实现良好的电压耦合，滤波器的输出阻抗应远小于后一级的输入阻抗。输出阻抗的最大值也是重要参数；当电感阻抗趋于无穷大，即 $\omega\to\infty$ 时：

$$
Z_{\mathrm{out,max}}=R.
$$

RL 低通滤波器接上负载电阻 $R_L$ 后，电压传递函数变为：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{1}{1+j\omega/\omega_C},\qquad\omega_C=\frac{R\parallel R_L}{L}.
$$

输入阻抗变为：

$$
Z_{\mathrm{in}}=j\omega L+(R\parallel R_L),
\qquad Z_{\mathrm{in,min}}=R\parallel R_L.
$$

输出阻抗为：

$$
Z_{\mathrm{out}}=j\omega L\parallel R,
\qquad Z_{\mathrm{out,max}}=R.
$$

> 译注：原书有载输入阻抗式误写为 $Z_{\mathrm{in}}=j\omega L=R\parallel R_L$，此处已将第二个等号改为加号。

负载会使截止频率降低，但不影响滤波器的通带增益。同样，只要 $R_L\gg|Z_{\mathrm{out}}|$，或 $R_L\gg Z_{\mathrm{out,max}}=R$，截止频率的偏移便可以忽略，电路看起来就与无载滤波器相同。

### 高通滤波器

**例：** 为了了解这个网络的工作方式，利用分压公式，将传递函数写成 $V_{\mathrm{out}}$ 与 $V_{\mathrm{in}}$ 的比值：

$$
\begin{aligned}
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
&=\frac{R}{R+1/(j\omega C)}
=\frac{1}{1-j/(\omega RC)}
=\frac{j\omega\tau}{1+j\omega\tau},\qquad\tau=RC,\\
H&=\frac{j\omega/\omega_C}{1+j\omega/\omega_C}
=\frac{1}{1-j\omega_C/\omega},\qquad\omega_C=\frac{1}{RC}.
\end{aligned}
$$

$H$ 的幅值和相位为：

$$
|H|=\left|\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}\right|
=\frac{\tau\omega}{\sqrt{1+\tau^2\omega^2}},
\qquad
\arg(H)=\phi=\tan^{-1}\left(\frac{\omega_C}{\omega}\right).
$$

这里 $\tau$ 为时间常数，$\omega_C$ 为截止角频率，与截止频率满足 $\omega_C=2\pi f_C$。截止频率处输出电压衰减至 $1/\sqrt2$，对应半功率。本例中：

$$
f_C=\frac{\omega_C}{2\pi}=\frac{1}{2\pi RC}
=\frac{1}{2\pi(10{,}000\,\Omega)(0.1\times10^{-6}\,\mathrm{F})}=159\,\mathrm{Hz}.
$$

直观地看，输入频率很低时，容抗很高，几乎没有信号传到输出端。随着频率升高，容抗降低，输出信号的衰减也变得很小。图 2.194 给出衰减随频率变化的曲线，其中一幅用分贝表示。

相位方面，频率很低时，输出超前输入 $90^\circ$；升至截止频率时超前 $45^\circ$；频率趋于无穷大时，相位趋于零，此时电容相当于短路。

![图 2.194：RC 高通滤波器及其响应](images/figure_2_194.png)

_图 2.194。“RC 高通滤波电路”（RC High-Pass Filter Circuit）：$C=0.1\,\mu\mathrm{F}$，$R=10\,\mathrm{k\Omega}$。三幅曲线依次为输出输入电压比、分贝衰减和相位（度）随频率（Hz）的变化；截止频率为 159 Hz，标出 $-3\,\mathrm{dB}$ 点。_

与低通滤波器类似，可以求出输入、输出阻抗：

$$
\begin{aligned}
Z_{\mathrm{in}}&=R+\frac{1}{j\omega C},&Z_{\mathrm{in,min}}&=R,\\
Z_{\mathrm{out}}&=R\parallel\frac{1}{j\omega C},&Z_{\mathrm{out,max}}&=R.
\end{aligned}
$$

接上负载电阻后，电压传递函数为：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{R\parallel R_L}{(R\parallel R_L)+1/(j\omega C)}
=\frac{1}{1-j/(\omega R'C)},\qquad R'=R\parallel R_L.
$$

它与无载 RC 高通的传递函数类似，只是将 $R$ 换成了 $R'$：

$$
\omega_C=\frac{1}{R'C}=\frac{1}{(R\parallel R_L)C},
\qquad H=\frac{1}{1-j\omega_C/\omega}.
$$

由于 $R'=R\parallel R_L<R$，负载使截止频率向高频移动。

输入、输出阻抗为：

$$
\begin{aligned}
Z_{\mathrm{in}}&=\frac{1}{j\omega C}+(R\parallel R_L),&Z_{\mathrm{in,min}}&=R\parallel R_L,\\
Z_{\mathrm{out}}&=R\parallel\frac{1}{j\omega C},&Z_{\mathrm{out,max}}&=R.
\end{aligned}
$$

只要 $R_L\gg|Z_{\mathrm{out}}|$，或 $R_L\gg Z_{\mathrm{out,max}}=R$，满足良好电压耦合条件，就有 $R'\approx R$，有载 RC 滤波器与无载时近似相同；截止频率的偏移消失，输入、输出电阻也恢复到原来的情况。

### RL 高通滤波器

图 2.195 使用感抗作为随频率变化的元件，代替 RC 高通滤波器中的容抗。

**例：** 再次利用分压公式，求 RL 电路的传递函数或衰减：

$$
\begin{aligned}
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
&=\frac{j\omega L}{R+j\omega L}
=\frac{\omega L\angle90^\circ}{\sqrt{R^2+(\omega L)^2}\angle\tan^{-1}(\omega L/R)},\\
H&=\frac{1}{1-j\omega_C/\omega},\qquad\omega_C=\frac{R}{L}.
\end{aligned}
$$

$H$ 的幅值和相位为：

$$
|H|=\left|\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}\right|
=\frac{\omega L}{\sqrt{R^2+\omega^2L^2}}
=\frac{\omega/\omega_C}{\sqrt{1+(\omega/\omega_C)^2}},
$$

$$
\arg(H)=\phi=90^\circ-\tan^{-1}\left(\frac{\omega L}{R}\right).
$$

这里 $\omega_C$ 为截止角频率，$\omega_C=2\pi f_C$。在截止频率处，输出电压衰减至 $1/\sqrt2$，对应半功率。本例中：

$$
f_C=\frac{\omega_C}{2\pi}=\frac{R}{2\pi L}
=\frac{1600\,\Omega}{2\pi(25\times10^{-3}\,\mathrm{H})}=10{,}186\,\mathrm{Hz}.
$$

直观地看，输入频率很低时，感抗很小，大部分电流被分流到地，输出信号受到很强的衰减。频率升高时，感抗增大，流向地的电流减小，衰减也减小。图 2.195 给出衰减随频率变化的曲线，其中一幅以分贝表示衰减。

频率很低时，输出相位超前输入 $90^\circ$；频率升至截止点时超前 $45^\circ$；频率趋于无穷大时，相位趋于零，此时电感相当于开路。

![图 2.195：RL 高通滤波器及其幅频和相频响应](images/figure_2_195.png)

_图 2.195。输入端串接 $R=1600\,\Omega$，输出端并接 $L=25\,\mathrm{mH}$。曲线纵轴分别为衰减（dB）与相位（度），横轴为频率（Hz）。_

输入、输出阻抗为：

$$
\begin{aligned}
Z_{\mathrm{in}}&=R+j\omega L,&Z_{\mathrm{in,min}}&=R,\\
Z_{\mathrm{out}}&=R\parallel j\omega L,&Z_{\mathrm{out,max}}&=R.
\end{aligned}
$$

对于接有负载电阻的 RL 高通滤波器，按 RC 高通的类似方法计算，以 $R'$ 代换相应电阻，得到：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{R'/R}{1-j\omega_C/\omega},
\qquad\omega_C=\frac{R'}{L},\qquad R'=R\parallel R_L.
$$

输入、输出阻抗为：

$$
\begin{aligned}
Z_{\mathrm{in}}&=R+(j\omega L\parallel R_L),&Z_{\mathrm{in,min}}&=R,\\
Z_{\mathrm{out}}&=R\parallel j\omega L,&Z_{\mathrm{out,max}}&=R.
\end{aligned}
$$

负载会使增益降至 $K=R'/R<1$，同时使截止频率降低。只要 $R_L\gg|Z_{\mathrm{out}}|$，或 $R_L\gg Z_{\mathrm{out,max}}=R$，便有 $R'\approx R$，有载滤波器与无载滤波器近似相同。

> 译注：原书这句话误写为“有载 RC 滤波器”，此处根据上下文改为 RL 滤波器。以上各滤波器的截止点均相对于各自的通带增益；通带增益低于 1 时，不应再把截止点理解为绝对的 $|V_{\mathrm{out}}/V_{\mathrm{in}}|=1/\sqrt2$。

### 带通滤波器

图 2.196 的 RLC 带通滤波器允许较窄的一段频率通过，同时衰减或抑制其他频率。

**例：** 为求无载 RLC 电路的传递函数或衰减，写出输入与输出电压：

$$
V_{\mathrm{in}}=\left(j\omega L-j\frac{1}{\omega C}+R\right)I,
\qquad V_{\mathrm{out}}=RI.
$$

传递函数为：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{R}{R+j[\omega L-1/(\omega C)]}.
$$

这对应输出无载的情况。更实际一些，在输出端接上负载电阻，就必须将 $R$ 换成 $R$ 与 $R_{\mathrm{LOAD}}$ 的并联值 $R_T$：

$$
R_T=\frac{RR_{\mathrm{LOAD}}}{R+R_{\mathrm{LOAD}}}
=\frac{500(60)}{500+60}=54\,\Omega.
$$

代入无载传递函数，并求其模：

$$
|H|=\left|\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}\right|
=\frac{R_T}{\sqrt{R_T^2+[\omega L-1/(\omega C)]^2}}.
$$

代入全部元件数值，并令 $\omega=2\pi f$，得到：

$$
|H|=\frac{54}{\sqrt{54^2+[0.314f-1/(7.54\times10^{-7}f)]^2}}.
$$

图 2.196 的衰减频率曲线就是由此式绘制的，另给出负载为 $4\,\Omega$、$100\,\Omega$ 和无穷大时的三条曲线。

![图 2.196：串联及并联带通滤波器](images/figure_2_196.png)

_图 2.196。上方“带通滤波器”（Bandpass Filter）中，$L=50\,\mathrm{mH}$，$C=120\,\mathrm{nF}$，$R=60\,\Omega$，$R_{\mathrm{LOAD}}=500\,\Omega$。曲线纵轴为输出输入电压比，横轴为频率，标出半功率点（Half-Power，$-3\,\mathrm{dB}$）、$Q=12$、$\mathrm{BW}=172\,\mathrm{Hz}$、$f_0=2055\,\mathrm{Hz}$、$f_1=1969\,\mathrm{Hz}$、$f_2=2141\,\mathrm{Hz}$，并比较不同负载。下方为“并联带通滤波器”（Parallel Bandpass Filter）：串接 $R_1$，输出端并接电容和含 $R_{\mathrm{coil}}$ 的电感 $L_{\mathrm{coil}}$ 支路。_

图 2.196 原图说明：下方的并联带通滤波器具有与前一个带通滤波器相似的特性。但与前者不同，接近调谐电路的谐振频率时，LC（含 RL 线圈）部分的阻抗增大，不让电流从负载处分流；在谐振点两侧，阻抗减小，电流被分流离开负载。

谐振频率、Q、带宽以及上下截止频率为：

$$
\begin{aligned}
f_0&=\frac{1}{2\pi\sqrt{LC}}
=\frac{1}{2\pi\sqrt{(50\times10^{-3})(120\times10^{-9})}}=2055\,\mathrm{Hz},\\
Q&=\frac{X_{L,0}}{R_T}=\frac{2\pi f_0L}{R_T}
=\frac{2\pi(2055)(50\times10^{-3})}{54}=12,\\
\mathrm{BW}&=\frac{f_0}{Q}=\frac{2055}{12}=172\,\mathrm{Hz},\\
f_1&=f_0-\mathrm{BW}/2=2055-172/2=1969\,\mathrm{Hz},\\
f_2&=f_0+\mathrm{BW}/2=2055+172/2=2141\,\mathrm{Hz}.
\end{aligned}
$$

> 译注：$f_{1,2}=f_0\mp\mathrm{BW}/2$ 是高 Q 时的近似。理想串联 RLC 的准确半功率频率为 $f_{1,2}=\sqrt{f_0^2+(\mathrm{BW}/2)^2}\mp\mathrm{BW}/2$，满足 $f_1f_2=f_0^2$。

### 陷波滤波器

图 2.197 的陷波滤波器允许宽范围的频率通过，同时衰减（抑制）一段窄频带。

**例：** 为求无载 RLC 电路的传递函数或衰减，写出输入、输出电压：

$$
\begin{aligned}
V_{\mathrm{in}}&=\left(R_1+R_{\mathrm{coil}}+j\omega L-j\frac{1}{\omega C}\right)I,\\
V_{\mathrm{out}}&=\left(R_{\mathrm{coil}}+j\omega L-j\frac{1}{\omega C}\right)I.
\end{aligned}
$$

传递函数为：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{R_{\mathrm{coil}}+j[\omega L-1/(\omega C)]}
{(R_1+R_{\mathrm{coil}})+j[\omega L-1/(\omega C)]}.
$$

这对应输出无载。更实际一些，在输出端接上负载；但本例负载电阻很大，可以认为负载电流小到可忽略，因此无须把负载写入表达式。

原书给出的传递函数幅值为：

$$
|H|=\left|\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}\right|
=\frac{\sqrt{R_{\mathrm{coil}}^2+[\omega L-1/(\omega C)]^2}}
{\sqrt{(R_1+R_{\mathrm{coil}})^2+j[\omega L-1/(\omega C)]^2}}.
$$

> 译注：幅值式分母根号内不应保留 $j$，正确分母为 $\sqrt{(R_1+R_{\mathrm{coil}})^2+[\omega L-1/(\omega C)]^2}$。

代入元件数值，令 $\omega=2\pi f$，得到：

$$
|H|=\frac{\sqrt{4+(0.94f-3.38\times10^8/f)^2}}
{\sqrt{1.00\times10^6+(0.94f-3.38\times10^8/f)^2}}.
$$

此式对应的衰减频率曲线见图 2.197。

![图 2.197：陷波滤波器及其响应](images/figure_2_197.png)

_图 2.197。“陷波滤波器”（Notch Filter）：$R_1=1000\,\Omega$，$R_{\mathrm{coil}}=2\,\Omega$，$L_{\mathrm{coil}}=150\,\mathrm{mH}$，$C=470\,\mathrm{pF}$，$R_{\mathrm{LOAD}}=1\,\mathrm{M\Omega}$。曲线纵轴为输出输入电压比，横轴为频率，标有半功率点、$Q=18$、$f_0=18{,}960\,\mathrm{Hz}$、$f_1=18{,}430\,\mathrm{Hz}$、$f_2=19{,}490\,\mathrm{Hz}$。_

> 译注：原图把带宽标成 172 Hz，是上一算例遗留的错误；本例正文算得带宽约为 1053 Hz。

谐振频率、Q、带宽和上下截止频率为：

$$
\begin{aligned}
f_0&=\frac{1}{2\pi\sqrt{LC}}
=\frac{1}{2\pi\sqrt{(150\times10^{-3})(470\times10^{-12})}}=18{,}960\,\mathrm{Hz},\\
Q&=\frac{X_{L,0}}{R_T}=\frac{2\pi f_0L}{R_1}
=\frac{2\pi(18{,}960)(150\times10^{-3})}{1000}=18,\\
\mathrm{BW}&=\frac{f_0}{Q}=\frac{18{,}960}{18}=1053\,\mathrm{Hz},\\
f_1&=f_0-\mathrm{BW}/2=18{,}960-1053/2=18{,}430\,\mathrm{Hz},\\
f_2&=f_0+\mathrm{BW}/2=18{,}960+1053/2=19{,}490\,\mathrm{Hz}.
\end{aligned}
$$

> 译注：本例把 $R_{\mathrm{coil}}=2\,\Omega$ 相对于 $R_1=1000\,\Omega$ 的影响忽略，并对 Q 作了舍入，故上述为近似结果。最低输出不是严格为零，而约为 $2/(1000+2)\approx0.002$；上下截止频率仍使用了高 Q 对称近似。

![图 2.197 续：并联谐振网络构成的陷波滤波器](images/figure_2_197_continued.png)

_图 2.197（续）。“并联陷波滤波器”（Parallel Notch Filter）：将 $L_{\mathrm{coil}}$、$R_{\mathrm{coil}}$ 串联支路与电容并联，作为输入至输出之间的串联网络；输出端并接 $R$。_

原图说明：这种陷波滤波器与前一种具有相似的阻带特性，但接近调谐电路的谐振频率时，LC（含 RL 线圈）部分的阻抗增大，使电流无法送到负载；在谐振点两侧，阻抗下降，电流能够流向负载。

## 2.33.2　衰减器

人们经常希望以不依赖频率的比例衰减正弦电压。可以采用分压器，因为理想电阻分压器的输出与频率无关。图 2.198 在信号源和负载之间插入一个简单的分压衰减网络，使信号在到达负载之前幅值减小。通过这个例子，还可以进一步理解输入、输出阻抗。

**例：** 在（a）中，源的输出阻抗等于其内阻：

$$
Z_{\mathrm{out}}=R_S.
$$

在（b）中，衰减网络的输入、输出阻抗为：

$$
Z_{\mathrm{in}}=R_1+R_2,\qquad Z_{\mathrm{out}}=R_2.
$$

令同一电流流过 $R_2$，可得到传递函数：

$$
H=\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}}
=\frac{IZ_{\mathrm{out}}}{IZ_{\mathrm{in}}}
=\frac{Z_{\mathrm{out}}}{Z_{\mathrm{in}}}
=\frac{R_2}{R_1+R_2}.
$$

重新排列即可看出，这就是一个分压器。

> 译注：这里原书把未接源时从输出端看见的 $R_2$，称为衰减器输出阻抗，并借它表示分压关系。通常定义端口输出阻抗时，要把输入理想电压源置零，此时衰减器的输出阻抗为 $R_1\parallel R_2$；若包含实际源内阻，则为下文的 $R_2\parallel(R_1+R_S)$。因此，不能把一般传递函数都写成端口输出阻抗与输入阻抗之比。

在（c）中，负载输入阻抗为：

$$
Z_{\mathrm{in}}=R_L.
$$

![图 2.198：信号源、衰减器和负载的输入输出阻抗](images/figure_2_198.png)

_图 2.198。“输入和输出阻抗算例”（Example of Input and Output Impedances）。（A）源（Source）；（B）衰减器（Attenuator）；（C）负载（Load）；（D）衰减器与负载合起来的输入阻抗；（E）衰减器与源合起来的输出阻抗。_

但把电路组合起来后，有意义的输入、输出阻抗就发生了变化。如（d）所示，从源的角度看，它见到的是衰减器和负载合起来的输入阻抗，即 $R_1$ 串联 $R_2$ 与 $R_L$ 的并联组合：

$$
Z_{\mathrm{in}}=R_1+\frac{R_2R_L}{R_2+R_L}=400\,\Omega.
$$

从负载角度看，如（e）所示，衰减器与源合起来的输出阻抗，是 $R_2$ 与 $R_1+R_S$ 并联：

$$
\begin{aligned}
Z_{\mathrm{OUT}}=Z_{\mathrm{THEV}}
&=\frac{R_2(R_1+R_S)}{R_2+(R_1+R_S)}\\
&=\frac{3300\,\Omega(100\,\Omega+1\,\Omega)}{3300\,\Omega+(100\,\Omega+1\,\Omega)}
=98\,\Omega.
\end{aligned}
$$

负载本身的输入阻抗仍是 $R_L$。

这个输出阻抗等于戴维南等效阻抗 $Z_{\mathrm{THEV}}$，如（f）所示。代入 $R_1=100\,\Omega$、$R_2=3300\,\Omega$、$R_S=1\,\Omega$ 和 $V_S=10\,\mathrm{VAC}$，就得到（f）的等效电路。如果令 $R_L=330\,\Omega$，利用戴维南电路可得：

$$
V_L=\frac{R_L}{Z_{\mathrm{THEV}}+R_L}V_{\mathrm{THEV}}
=\frac{330\,\Omega}{98\,\Omega+330\,\Omega}(9.7\,\mathrm{VAC})
=7.48\,\mathrm{VAC}.
$$

![图 2.198 续：衰减器与信号源的戴维南等效电路](images/figure_2_198_continued.png)

_图 2.198（续）。（F）戴维南等效电路（Thevenin Equivalent Circuit）。将源短路（Short source）可求得 $Z_{\mathrm{THEV}}=98\,\Omega$；开路等效电压 $V_{\mathrm{THEV}}=\{R_2/[R_2+(R_S+R_1)]\}V_S=9.7\,\mathrm{VAC}$。接入 $330\,\Omega$ 负载后，$V_L=7.48\,\mathrm{VAC}$。_

### 补偿衰减器

刚才看到，分压器可以以不依赖频率的方式衰减信号。但实际电路总有杂散电容，频率升高到一定程度后，分压器就会表现为低通或高通滤波器。图 2.199 的**补偿衰减器**能够克服这个问题。

![图 2.199：基本衰减器与补偿衰减器](images/figure_2_199.png)

_图 2.199。左侧为“基本衰减器”（Basic Attenuator），由串联 $R_1$ 和并接输出的 $R_2$ 构成。右侧为“补偿衰减器”（Compensated Attenuator），在 $R_1$ 两端并联 $C_1$，在 $R_2$ 两端并联 $C_2$。_

低频时，它表现为普通电阻分压器；高频时，容抗起主导作用，表现为电容分压器。只要满足：

$$
R_1C_1=R_2C_2,
\tag{2.91}
$$

衰减比就与频率无关。

实际中，通常将其中一个电容做成可调，以便调整衰减器来补偿杂散电容。

这种补偿衰减器常用于示波器输入端，提高输入电阻、降低输入电容，使示波器更接近理想电压表。不过，它也会降低示波器对输入电压的灵敏度。
