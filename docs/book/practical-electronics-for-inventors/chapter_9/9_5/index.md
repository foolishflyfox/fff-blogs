# 9.5　无源高通滤波器设计

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 9 章的9.5 节 “Passive High-Pass Filter Design”，书内第 670–671 页（PDF 第 699–700 页）。保留原书图号；原文错误另加译注。

假设要设计一个巴特沃思高通滤波器：$f_{3\mathrm{dB}}=1000\,\mathrm{Hz}$，在阻带频率 $f_s=300\,\mathrm{Hz}$ 处至少衰减 45 dB，源和负载阻抗都是 $50\,\Omega$。该怎样设计？诀窍是将高通响应看作反转的低通响应，先设计归一化低通滤波器，再转换其中的元件，得到归一化高通滤波器，最后进行频率和阻抗缩放。

先画出高通响应的简单草图，如图 9.10 左上。然后将曲线沿水平方向翻转，得到低通响应，再将其归一化。这样就能利用已有的低通设计技巧，稍后再用元件变换得到所需高通滤波器。陡峭系数与归一化阻带频率的求法基本同前，不过这次取 $f_{3\mathrm{dB}}/f_s$：

$$
A_s=\frac{f_{3\mathrm{dB}}}{f_s}=\frac{1000\,\mathrm{Hz}}{300\,\mathrm{Hz}}\approx3.3.
$$

因此，归一化阻带频率是 −3 dB 频率的 3.3 倍，即 $3.3\,\mathrm{rad/s}$。

接下来，用图 9.6 确定在 $3.3\,\mathrm{rad/s}$ 处至少达到 −45 dB 的响应曲线，$n=5$ 可以满足，因此建立五阶 LC 网络。该选 π 型还是 T 型？起初你可能认为源、负载阻抗相等，而且 π 型电感较少，所以应选 π 型。但稍后的低通—高通变换会把电感换为电容、电容换为电感。因此，现在选低通 T 型网络，最终的高通电路反而能少用电感。归一化五阶低通网络见图 9.10。

> 译注：这里的“水平翻转”是频率倒数变换，在对数频率轴上表现为关于截止频率的镜像；不是在线性频率轴上作普通左右翻转。

![图 9.10：从低通原型转换并缩放成高通滤波器](images/figure_9_10.png)

_图 9.10。上部为高通响应及其归一化低通对应响应；下方依次为 T 型低通原型、变换后的高通原型及缩放后的最终高通电路。原型的源、负载各为 1 Ω，实际电路各为 50 Ω。table／transf／actual 分别表示查表值／变换值／实际值。各元件计算如下。_

把电感换成数值为 $1/L$ 的电容，把电容换成数值为 $1/C$ 的电感：

$$
\begin{aligned}
C_{1(\mathrm{transf})}&=1/L_{1(\mathrm{table})}=1/0.6180=1.6180\,\mathrm{F},\\
C_{3(\mathrm{transf})}&=1/L_{3(\mathrm{table})}=1/2.0=0.5\,\mathrm{F},\\
C_{5(\mathrm{transf})}&=1/L_{5(\mathrm{table})}=1/0.6180=1.6180\,\mathrm{F},\\
L_{2(\mathrm{transf})}&=1/C_{2(\mathrm{table})}=1/1.6180=0.6180\,\mathrm{H},\\
L_{4(\mathrm{transf})}&=1/C_{4(\mathrm{table})}=1/1.6180=0.6180\,\mathrm{H}.
\end{aligned}
$$

接着作频率和阻抗缩放：

$$
\begin{aligned}
C_{1(\mathrm{actual})}=C_{5(\mathrm{actual})}
&=\frac{1.6180}{2\pi(1000)(50)}\,\mathrm{F}\approx5.1\,\mu\mathrm{F},\\
C_{3(\mathrm{actual})}&=\frac{0.5}{2\pi(1000)(50)}\,\mathrm{F}\approx1.6\,\mu\mathrm{F},\\
L_{2(\mathrm{actual})}=L_{4(\mathrm{actual})}
&=\frac{(0.6180)(50)}{2\pi(1000)}\,\mathrm{H}\approx4.9\,\mathrm{mH}.
\end{aligned}
$$

其中电容缩放公式为 $C_{n(\mathrm{actual})}=C_{n(\mathrm{transf})}/(2\pi f_{3\mathrm{dB}}R_L)$，电感缩放公式为 $L_{n(\mathrm{actual})}=L_{n(\mathrm{transf})}R_L/(2\pi f_{3\mathrm{dB}})$。

> 译注：原书缩放算式把电容变换值的单位误写为 H、电感变换值的单位误写为 F，这里更正。图 9.10 最终电路右侧的电感误标成第二个 $L_2$，应为 $L_4$。倒数变换针对归一化系数，不能直接将带单位的实际电感值取倒数当作实际电容值。
