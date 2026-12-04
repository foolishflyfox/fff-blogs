# 9.6　无源带通滤波器设计

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 9 章的9.6 节 “Passive Bandpass Filter Design”，书内第 672–674 页（PDF 第 701–703 页）。保留原书图号；原文错误另加译注。

带通滤波器分为窄带、宽带两种。区分依据是上、下两个 −3 dB 频率的比值。如果 $f_2/f_1>1.5$，归为宽带；小于 1.5，归为窄带。下面会看到，两者的设计过程不同。

> 译注：原文在本节首段将上限写作 $f_1$、下限写作 $f_2$，与后文及全章惯例相反。这里统一为下限 $f_1$、上限 $f_2$。1.5 是本章采用的实用分类界限。

## 宽带设计

基本方法是把一个低通滤波器和一个高通滤波器组合起来。假设要设计带通滤波器：−3 dB 点为 $f_1=1000\,\mathrm{Hz}$、$f_2=3000\,\mathrm{Hz}$，在 300 Hz 处至少衰减 45 dB，在 9000 Hz 处衰减超过 25 dB。仍设源、负载阻抗均为 $50\,\Omega$，采用巴特沃思响应。

图 9.11 的草图表示所需响应。由于 $f_2/f_1=3>1.5$，确实属于宽带。注意它像是把低通与高通响应放到了同一张图上。分解后得到：

| 部分 | −3 dB 频率 | 阻带要求 |
| --- | --- | --- |
| 低通 | 3000 Hz | 9000 Hz 处 −25 dB |
| 高通 | 1000 Hz | 300 Hz 处 −45 dB |

使用上面两例的方法和这些指标，分别制作低通、高通滤波器，然后级联。恰好需要的就是前两个例题中的滤波器，最终级联网络见图 9.11 下部。

![图 9.11：无源宽带带通滤波器的响应分解与级联网络](images/figure_9_11.png)

_图 9.11。Bandpass Response Curve：带通响应曲线；low-filter／high-filter response：低通／高通部分响应；low-pass／high-pass：低通／高通部分。低通元件为 5.3 mH 和两只 1.06 μF 电容；高通元件为 5.1、1.6、5.1 μF 电容和两只 4.9 mH 电感。_

> 译注：图中低频阻带点标为 400 Hz，与题设的 300 Hz 不符；右侧重复标作 $L_2$ 的电感应为高通部分的 $L_4$。更重要的是，无源滤波器直接级联会相互加载，单节按 50 Ω 电阻端接计算的响应不能简单相乘；图示方法应作近似方案理解，须按完整级联网络复核，或使用合适的缓冲、匹配设计。

## 窄带设计

窄带滤波器（$f_2/f_1<1.5$）不能简单照宽带方法把低通、高通级联，需要另一种稍复杂的处理。先把带通的 −3 dB 带宽 $\Delta f_{\mathrm{BW}}=f_2-f_1$ 对应到低通的 −3 dB 频率，同时把带通的阻带带宽对应到低通的阻带频率，然后建立归一化低通电路。

接下来，采用特殊的频率缩放得到带通电路，并像以前一样作阻抗缩放。这时不再将元件值除以低通缩放中的 $\omega=2\pi f_{3\mathrm{dB}}$，而是除以 $2\pi\Delta f_{\mathrm{BW}}$。随后，在每个电容两端并联一个附加电感，在每个电感上串联一个附加电容，使各支路都在带通中心频率 $f_0$ 谐振，形成 LC 谐振节。附加元件由 LC 谐振关系确定，详见第 2 章：

$$
f_0=\frac{1}{2\pi\sqrt{LC}}.
$$

### 窄带带通滤波器例题

假设所需 −3 dB 点为 $f_1=900\,\mathrm{Hz}$、$f_2=1100\,\mathrm{Hz}$，在 800、1200 Hz 处均至少衰减 20 dB，源、负载阻抗均为 $50\,\Omega$，采用巴特沃思设计。

由于 $f_2/f_1\approx1.2<1.5$，需要窄带滤波器。先将带通指标归一化，求几何中心频率：

$$
f_0=\sqrt{f_1f_2}=\sqrt{(900)(1100)}\,\mathrm{Hz}\approx995\,\mathrm{Hz}.
$$

然后利用 $f_af_b=f_0^2$，计算与两个指定阻带频率分别几何对称的频率：

$$
\begin{aligned}
f_a&=800\,\mathrm{Hz},& f_b&=\frac{(995\,\mathrm{Hz})^2}{800\,\mathrm{Hz}}\approx1237\,\mathrm{Hz},&f_b-f_a&\approx437\,\mathrm{Hz},\\
f_b&=1200\,\mathrm{Hz},& f_a&=\frac{(995\,\mathrm{Hz})^2}{1200\,\mathrm{Hz}}\approx825\,\mathrm{Hz},&f_b-f_a&\approx375\,\mathrm{Hz}.
\end{aligned}
$$

这一步可能有些绕：为使频率关于 $f_0$ 呈几何对称，每个指定阻带频率都产生一对频率。选频率间距较小的一对，因为它提出更严格的要求，即 375 Hz。于是陡峭系数为

$$
A_s=\frac{\text{阻带带宽}}{\text{−3 dB 带宽}}
=\frac{375\,\mathrm{Hz}}{200\,\mathrm{Hz}}\approx1.88.
$$

接着选一个在 $1.88\,\mathrm{rad/s}$ 处至少达到 −20 dB 的巴特沃思低通响应。原文说，按图 9.6，$n=3$ 可以满足。然后根据表 9.1，以 π 型建立三阶归一化低通电路。

![图 9.12：窄带带通指标对应的低通响应与归一化原型](images/figure_9_12.png)

_图 9.12。Low-pass bandpass relationship：低通与带通的对应关系；Normalized low-pass response／filter：归一化低通响应／滤波器。200 Hz 通带带宽、375 Hz 阻带带宽，分别对应归一化频率 1、1.88；几何中心频率为 995 Hz。_

> 译注：原图将目标阻带衰减画为 −15 dB，与题设 −20 dB 不一致。三阶巴特沃思在 $A_s=1.875$ 处只有约 16.48 dB 衰减，不满足题设；至少需要四阶。以下仍完整保留原书的三阶示范计算，因此所得电路不能作为满足原题全部指标的设计。

再把归一化低通电路缩放至 $50\,\Omega$ 阻抗、−3 dB 频率等于所需带通带宽 $\Delta f_{\mathrm{BW}}=200\,\mathrm{Hz}$。注意这里频率缩放的不同之处：

$$
\begin{aligned}
C_{1(\mathrm{actual})}
&=\frac{C_{1(\mathrm{table})}}{2\pi\Delta f_{\mathrm{BW}}R_L}
=\frac{1}{2\pi(200)(50)}\,\mathrm{F}=15.92\,\mu\mathrm{F},\\
C_{3(\mathrm{actual})}
&=\frac{C_{3(\mathrm{table})}}{2\pi\Delta f_{\mathrm{BW}}R_L}
=15.92\,\mu\mathrm{F},\\
L_{2(\mathrm{actual})}
&=\frac{L_{2(\mathrm{table})}R_L}{2\pi\Delta f_{\mathrm{BW}}}
=\frac{(2)(50)}{2\pi(200)}\,\mathrm{H}=79.6\,\mathrm{mH}.
\end{aligned}
$$

关键的一步是让每个支路都在 $f_0$ 谐振：在电感上串联电容，在各电容两端并联电感。由谐振公式求得附加值：

$$
\begin{aligned}
L_{\text{与 }C_1\text{ 并联}}
&=\frac{1}{(2\pi f_0)^2C_{1(\mathrm{actual})}}
=\frac{1}{(2\pi\cdot995)^2(15.92\times10^{-6})}\,\mathrm{H}
\approx1.61\,\mathrm{mH},\\
L_{\text{与 }C_3\text{ 并联}}&\approx1.61\,\mathrm{mH},\\
C_{\text{与 }L_2\text{ 串联}}
&=\frac{1}{(2\pi f_0)^2L_{2(\mathrm{actual})}}
=\frac{1}{(2\pi\cdot995)^2(79.6\times10^{-3})}\,\mathrm{F}
\approx0.32\,\mu\mathrm{F}.
\end{aligned}
$$

最终带通电路见图 9.12 续图下部。

![图 9.12 续：缩放后的低通电路与谐振变换后的带通电路](images/figure_9_12_continued.png)

_图 9.12（续）。上图为阻抗、频率缩放后的低通电路；下图为最终带通电路。两只并联支路各为 15.92 μF 与 1.61 mH 并联，串联支路为 79.6 mH 与 0.32 μF 串联，源、负载均为 50 Ω。_
