# 2.36　非周期性电源

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 2 章的 2.36 节 “Nonperiodic Sources”，书内第 243–245 页（PDF 第 272–274 页），包含矩形脉冲的傅里叶变换算例与图 2.218。保留原书图号和公式编号；插图保留英文标注，图内说明译为中文。原文的用词及适用条件另加译注。

与傅里叶级数一样，非周期性的电压、电流也可以表示为正弦波的叠加。不过，它不再是对一组离散、具有谐波关系的频率求和，而是具有**连续频谱**。

可以把非周期函数看作周期无限大的周期函数。傅里叶级数中的基波角频率 $\omega_0=2\pi/T$，在周期趋于无穷大时趋于零。为提醒我们现在处理的是无穷小量，将这个角频率间隔写作 $\Delta\omega$。各次谐波之间相隔无穷小的 $\Delta\omega$，于是所有频率都出现了。与傅里叶级数相同，可将波形写成：

$$
\begin{aligned}
V(t)&=\sum_{n=-\infty}^{\infty}C_ne^{jn\omega_0t}\\
&=\sum_{n=-\infty}^{\infty}C_ne^{j\omega t}\frac{T\Delta\omega}{2\pi}\\
&=\frac{1}{2\pi}\sum_{n=-\infty}^{\infty}C_nT e^{j\omega t}\Delta\omega.
\end{aligned}
$$

这里使用了 $\omega=n\omega_0$、$T\Delta\omega=2\pi$。由于 $\Delta\omega$ 为无穷小，可将求和换成积分（$d\omega=\Delta\omega$）：

$$
V(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}C_nT e^{j\omega t}\,d\omega.
$$

与前面一样：

$$
C_n=\frac{1}{T}\int_{-T/2}^{T/2}V(t)e^{-j\omega t}\,dt.
$$

不过，现在 $T$ 趋于无穷大，因而可以写成：

$$
C_nT=\int_{-\infty}^{\infty}V(t)e^{-j\omega t}\,dt.
$$

虽然 $T$ 无限大，但 $C_nT$ 通常仍为有限值。将它称为 $V(t)$ 的**傅里叶变换**，改写为 $\overline V(\omega)$。积分之后，它只依赖角频率 $\omega$。下面两个表达式称为一对**傅里叶变换对**：

$$
V(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}\overline V(\omega)e^{j\omega t}\,d\omega,
\tag{2.105}
$$

$$
\overline V(\omega)=\int_{-\infty}^{\infty}V(t)e^{-j\omega t}\,dt.
\tag{2.106}
$$

这两个方程相互对应。有时也将变换定义为 $C_nT/\sqrt{2\pi}$，以使两式在形式上更加对称。

与傅里叶级数系数一样，傅里叶变换 $\overline V(\omega)$ 一般为复数；当实值 $V(t)$ 是时间的偶函数时，变换为实数；当它是奇函数时，变换为纯虚数。因此，绘制傅里叶变换时，通常画其模 $|\overline V(\omega)|$，或者模的平方 $|\overline V(\omega)|^2$ 随 $\omega$ 的变化；原书称后者为功率谱。

> 译注：对于本节的有限能量、非周期脉冲，$|\overline V(\omega)|^2$ 更准确地称为能量谱密度，换算电能时还需考虑阻抗和所用的归一化约定。功率谱密度一般用于持续信号或随机过程，不能把两种概念直接等同。

作为例子，计算图 2.218a 的矩形脉冲的傅里叶变换：

$$
V(t)=\begin{cases}
0,&t<-\tau/2\ \text{或}\ t>\tau/2,\\
V_0,&-\tau/2\le t\le\tau/2.
\end{cases}
$$

> 译注：原书将零值区域的两个条件用“and”连接，应为“或”；此处已修正。

由式（2.106）：

$$
\overline V(\omega)=V_0\int_{-\tau/2}^{\tau/2}e^{-j\omega t}\,dt
=\frac{2V_0}{\omega}\sin\frac{\omega\tau}{2}.
$$

图 2.218b 绘出模 $|\overline V(\omega)|$ 随 $\omega$ 的变化。与前面一样，大部分频谱集中在零频率附近、宽度约为 $1/\tau$ 的频带内。

![图 2.218：矩形脉冲及其傅里叶变换幅度谱](images/figure_2_218.png)

_图 2.218。（a）高度为 $V_0$、持续时间为 $\tau$ 的矩形脉冲，范围为 $-\tau/2$ 至 $\tau/2$；（b）其变换模 $|\overline V(\omega)|$，中心峰值为 $V_0\tau$，两侧第一零点为 $\omega=\pm2\pi/\tau$。_

> 译注：正文“约为 $1/\tau$”是以普通频率 $f$ 为尺度；横轴若使用角频率 $\omega$，第一零点应为 $\pm2\pi/\tau$，如图所示。$\omega=0$ 处公式中的 $0/0$ 应取极限，得到 $\overline V(0)=V_0\tau$。

实际中，若把这种非周期脉冲施加到总阻抗为 $Z(\omega)$ 的复杂电路，就可以先求方波脉冲电压的傅里叶变换：

$$
\overline V(\omega)=V_0\int_{-\tau/2}^{\tau/2}e^{-j\omega t}\,dt
=\frac{2V_0}{\omega}\sin\frac{\omega\tau}{2},
$$

再除以阻抗，得到电流的傅里叶变换：

$$
\overline I(\omega)=\frac{\overline V(\omega)}{Z(\omega)}.
\tag{2.107}
$$

随后，用傅里叶逆变换求出电流随时间的函数，并进一步确定电路内部各处的电压、电流：

$$
I(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}\overline I(\omega)e^{j\omega t}\,d\omega.
$$

> 译注：上述直接相除的方法适用于线性时不变电路的零状态响应，或已适当处理初始储能的情况；任意初始电容电压、电感电流所产生的自然响应，不能直接省略。

对于这样的问题，傅里叶变换看起来可能极其困难：试着把一个简单 RLC 网络的阻抗代进去，再求这些积分，就能体会到。不过，原书认为，虽然傅里叶变换有时很繁琐，它仍为非周期问题提供了最容易的求解途径。

这种分析方法先用式（2.106）求电源的傅里叶变换，把问题转换到频域；再利用阻抗和式（2.107）求未知量的变换；最后通过式（2.105）的逆变换返回时域。即便要计算复杂积分，这种方法通常仍比直接求解含时变电源的微分方程容易。

一种称为**频谱分析仪**的专用仪器，可以显示电压的频谱幅值 $|\overline V(\omega)|$ 随频率的变化。

困难的内容已经讲得够多了，接下来让仿真器替我们做这些运算吧。
