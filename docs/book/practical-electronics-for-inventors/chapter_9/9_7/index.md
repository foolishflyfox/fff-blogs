# 9.7　无源陷波滤波器设计

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 9 章的9.7 节 “Passive Notch Filter Design”，书内第 674–675 页（PDF 第 703–704 页）。保留原书图号；原文错误另加译注。

设计陷波滤波器，可以采用与窄带带通例题相似的技术，但基本构件改用高通滤波器。先把陷波滤波器的 −3 dB 带宽对应到高通的 −3 dB 频率，把陷波滤波器的阻带带宽对应到高通的阻带频率，然后建立归一化高通电路。

用特殊方式作频率缩放，即将所有储能元件值除以 $2\pi\Delta f_{\mathrm{BW}}$，并照旧作阻抗缩放。再像窄带带通例题一样，在已有电感上串联附加电容，在已有电容两端并联附加电感，使各支路都在陷波中心频率 $f_0$ 谐振。

> 译注：原文首次将带宽写作 $\Delta f_{\mathrm{BW}}=f_1-f_2$，与后文相反，应为 $f_2-f_1$，这里统一使用正的带宽。

## 例题

设计一个陷波滤波器，−3 dB 点为 $f_1=800\,\mathrm{Hz}$、$f_2=1200\,\mathrm{Hz}$，在 900、1100 Hz 处均至少衰减 20 dB，源、负载阻抗均为 $600\,\Omega$，采用巴特沃思设计。

先求几何中心频率：

$$
f_0=\sqrt{f_1f_2}=\sqrt{(800)(1200)}\,\mathrm{Hz}\approx980\,\mathrm{Hz}.
$$

再求与两个阻带频率分别呈几何对称的另一频率：

$$
\begin{aligned}
f_a&=900\,\mathrm{Hz},& f_b&=\frac{(980\,\mathrm{Hz})^2}{900\,\mathrm{Hz}}\approx1067\,\mathrm{Hz},\\
f_b-f_a&\approx1067-900=167\,\mathrm{Hz},\\[2pt]
f_b&=1100\,\mathrm{Hz},& f_a&=\frac{(980\,\mathrm{Hz})^2}{1100\,\mathrm{Hz}}\approx873\,\mathrm{Hz},\\
f_b-f_a&\approx1100-873=227\,\mathrm{Hz}.
\end{aligned}
$$

取更严格的一对，即 227 Hz。陷波滤波器的陡峭系数为

$$
A_s=\frac{\text{−3 dB 带宽}}{\text{阻带带宽}}
=\frac{400\,\mathrm{Hz}}{227\,\mathrm{Hz}}\approx1.7.
$$

![图 9.13：陷波响应与高通响应的对应关系](images/figure_9_13.png)

_图 9.13。High-pass bandpass relationship：图内标题意为高通与带通的关系，此处实际说明高通与陷波响应的对应。陷波中心约 980 Hz，−3 dB 带宽 400 Hz，选定阻带带宽 227 Hz。_

先把此陡峭系数当作高通滤波器的陡峭系数，再按前述高通设计技巧操作：将高通响应水平翻转成低通响应，归一化，使阻带频率为 $1.7\,\mathrm{rad/s}$，并用图 9.6 选阶数。原文认为 $n=3$ 在 $1.7\,\mathrm{rad/s}$ 处至少能达到 −20 dB。接着查表 9.1，以 π 型建立归一化低通电路，再作低通—高通变换：

$$
\begin{aligned}
L_{1(\mathrm{transf})}&=1/C_{1(\mathrm{table})}=1/1=1\,\mathrm{H},\\
L_{3(\mathrm{transf})}&=1/C_{3(\mathrm{table})}=1/1=1\,\mathrm{H},\\
C_{2(\mathrm{transf})}&=1/L_{2(\mathrm{table})}=1/2=0.5\,\mathrm{F}.
\end{aligned}
$$

> 译注：原书第三式中间误写成 $1/1=0.5$，应为 $1/2=0.5$。阶数判断也有误：按精确频率计算，严格的陡峭系数为 $400/(1100-960000/1100)=1.76$，三阶衰减约 14.87 dB；即使四阶也仅约 19.69 dB，至少需五阶才能满足 20 dB 指标。图中的 −15 dB 与题设 −20 dB 不一致。以下保留原书三阶例题及其电路，不能视为已满足原题指标。

图 9.13 续图的前两个电路展示了这个变换。随后，把高通原型缩放到 $600\,\Omega$，并把 −3 dB 频率设为陷波带宽 $\Delta f_{\mathrm{BW}}=f_2-f_1=400\,\mathrm{Hz}$：

$$
\begin{aligned}
L_{1(\mathrm{actual})}
&=\frac{R_LL_{1(\mathrm{transf})}}{2\pi\Delta f_{\mathrm{BW}}}
=\frac{(600)(1)}{2\pi(400)}\,\mathrm{H}\approx0.24\,\mathrm{H},\\
L_{3(\mathrm{actual})}
&=\frac{R_LL_{3(\mathrm{transf})}}{2\pi\Delta f_{\mathrm{BW}}}\approx0.24\,\mathrm{H},\\
C_{2(\mathrm{actual})}
&=\frac{C_{2(\mathrm{transf})}}{2\pi\Delta f_{\mathrm{BW}}R_L}
=\frac{0.5}{2\pi(400)(600)}\,\mathrm{F}\approx0.33\,\mu\mathrm{F}.
\end{aligned}
$$

最后作关键修改：每个电感串联附加电容，每个电容并联附加电感，使支路在 $f_0$ 谐振。所需附加值为

$$
\begin{aligned}
C_{\text{与 }L_1\text{ 串联}}
&=\frac{1}{(2\pi f_0)^2L_{1(\mathrm{actual})}}\approx0.11\,\mu\mathrm{F},\\
C_{\text{与 }L_3\text{ 串联}}
&=\frac{1}{(2\pi f_0)^2L_{3(\mathrm{actual})}}\approx0.11\,\mu\mathrm{F},\\
L_{\text{与 }C_2\text{ 并联}}
&=\frac{1}{(2\pi f_0)^2C_{2(\mathrm{actual})}}\approx80\,\mathrm{mH}.
\end{aligned}
$$

![图 9.13 续：从低通原型到最终陷波电路](images/figure_9_13_continued.png)

_图 9.13（续）。四个电路依次为归一化低通、归一化高通、实际高通及最终陷波滤波器。源、负载各为 600 Ω；两条对地支路各为 0.24 H 与 0.11 μF 串联；信号通路中的支路为 0.33 μF 与 80 mH 并联。_

> 译注：原文最后三式的代入数值都把 $f_0$ 错写成 400 Hz；列出的结果实际采用约 980 Hz，本文依正确中心频率重排。附加电感下标误指 $C_1$，应为 $C_2$；电容缩放式分子误写 $C_{1(\mathrm{transf})}$，应为 $C_{2(\mathrm{transf})}$。续图下方标题 “Final bandpass filter” 也应为“最终陷波滤波器”。
