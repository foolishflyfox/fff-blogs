# 2.26　复数

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 2 章的 2.26 节 “Complex Numbers”，书内第 159–164 页（PDF 第 188–193 页）。保留原书图号、表号和公式编号；插图保留英文标注，图内说明译为中文。表 2.10 按表示形式分组排版。原文笔误及适用条件另加译注。

在介绍正弦源驱动电路的分析方法之前，先快速复习一下复数会很有帮助。稍后你会看到，正弦电路与复数具有一种共同特征。借助一些技巧，可以用复数及其运算来建立正弦电路的模型并求解；更重要的是，这样可以避开微分方程。

一个复数由两部分组成：实部和虚部，见图 2.153。

![图 2.153：复数的实部、虚部及电子学中的 j 记号](images/figure_2_153.png)

_图 2.153。Complex Number——复数；Real Part——实部；Imaginary Part——虚部；Used in electronics——电子学中使用的写法。一般写作 $Z=a+ib$，电子学中通常写作 $Z=a+jb$。_

$a$ 和 $b$ 都是实数，而 $i=\sqrt{-1}$ 是虚数单位，因此 $ib$ 是复数中的虚数项。在实际应用中，为避免虚数单位 $i$ 与电流符号 $i$ 混淆，通常用 $j$ 代替虚数单位 $i$。

> 译注：严格地说，$Z=a+jb$ 的实部是 $a$，虚部是实数 $b$，而 $jb$ 是虚数项。原文把 $ib$ 也称作虚部；本节末尾的 $\operatorname{Im}Z$ 则采用标准定义，表示 $b$。

复数可以画在**复平面**上（也称阿尔冈平面或高斯平面），其中横轴为实轴，纵轴为虚轴，见图 2.154。

![图 2.154：复平面上的复数及其直角坐标形式](images/figure_2_154.png)

_图 2.154。Complex Plane——复平面；Real Axis——实轴；Imaginary Axis——虚轴；Rectangular (Cartesian) Form of Complex Number——复数的直角坐标（笛卡尔）形式。$P(a,b)$ 是复平面上表示复数 $z=a+jb$ 的点；$a$ 表示实轴上的水平位置，$b$ 表示虚轴上的竖直位置。图中还给出 $-3+j2$、$j4$、$3+j3$、$2-j2$、$-j5$、$-4-j2$ 和 $-5$ 等例子。_

从图上看，复数可以理解为从原点 $0$ 指向点 $P$ 的矢量，其大小，也就是长度，为：

$$
r=\sqrt{a^2+b^2}
\tag{2.61}
$$

它与实轴正方向的夹角为：

$$
\theta=\arctan\left(\frac ba\right)
=\tan^{-1}\left(\frac ba\right)
\tag{2.62}
$$

> 译注：式（2.62）直接用反正切主值计算时只适用于 $a>0$ 的情形。一般应根据 $a$、$b$ 的符号确定象限，或使用 $\theta=\operatorname{atan2}(b,a)$；$a=0$ 且 $b\ne0$ 时，相角为 $\pm90^\circ$。零复数的相角没有定义。下文及原图中的 $\tan^{-1}(b/a)$ 同样需要注意象限；这里的 $\tan^{-1}$ 表示反正切，不是正切的倒数。

再往前一步：为了让复数便于电路分析，可以稍微改变它的表示形式。用 $r\cos\theta$ 代替 $a$，用 $r\sin\theta$ 代替 $b$，就得到复数的**极坐标三角形式**，见图 2.155。

![图 2.155：复数的模、相角及三角形式](images/figure_2_155.png)

_图 2.155。Trigonometric Form of Complex Number——复数的三角形式；其余坐标标注与图 2.154 相同。点 $P(a,b)$ 表示复数 $Z=r\cos\theta+jr\sin\theta$，其中 $a=r\cos\theta$、$b=r\sin\theta$，$r$ 为模，$\theta$ 为与实轴正方向的夹角。_

现在已经接近目标，只剩下最后一点。很久以前，欧拉发现，三角形式中的 $\cos\theta+j\sin\theta$ 与 $e^{j\theta}$ 有如下关系：

$$
e^{j\theta}=\cos\theta+j\sin\theta
\tag{2.63}
$$

可以分别展开 $e^{j\theta}$、$\cos\theta$ 和 $j\sin\theta$ 的幂级数来证明这一点。将 $\cos\theta$ 与 $j\sin\theta$ 的幂级数相加，结果恰好等于 $e^{j\theta}$ 的幂级数。这意味着复数还可以表示为：

$$
z=re^{j\theta}
\tag{2.64}
$$

这就是复数的**极坐标指数形式**。它还可以简写为：

$$
z=r\angle\theta
\tag{2.65}
$$

这种形式称为极坐标形式，与矢量和角度的运算有关。不过，将它看作极坐标指数形式的简写更有帮助，因为它与指数形式本质相同，运算规则也相同，却更直观，计算时也更方便。

这样，我们基本上有四种表示复数的方法：

$$
z=a+jb,\qquad
z=r\cos\theta+jr\sin\theta,\qquad
z=re^{j\theta},\qquad
z=r\angle\theta.
$$

每种形式都有自己的用途。有时用 $z=a+jb$ 比较方便，有时则用 $z=re^{j\theta}$ 或 $z=r\angle\theta$ 更方便，具体取决于情况，稍后就会看到。

![图 2.156：复数各表示形式之间的转换及 3+j4 的例子](images/figure_2_156.png)

_图 2.156。Various Ways to Express a Complex Number——复数的各种表示方法；Rectangular Form——直角坐标形式；Trigonometric Form——三角形式；Polar Form——极坐标形式；Exponential——指数形式；Shorthand——简写形式；How to convert to and from…——如何相互转换；Example——示例。_

图 2.156 的模型旨在帮助你理解复数各种表示形式之间的关系。由直角坐标形式转为极坐标形式时，计算 $r=\sqrt{a^2+b^2}$ 和相角 $\theta$；反向转换时，计算 $a=r\cos\theta$、$b=r\sin\theta$。图中的例子为：

$$
\begin{aligned}
Z&=3+j4,\\
r&=\sqrt{3^2+4^2}=5,\\
\theta&=\tan^{-1}(4/3)\approx53.1^\circ,\\
Z&\approx5\cos(53.1^\circ)+j5\sin(53.1^\circ)\\
 &\approx5e^{j(53.1^\circ)}
 =5\angle53.1^\circ.
\end{aligned}
$$

后面还需要用到复数的运算规则，表 2.10 对此作了汇总。

## 表 2.10　复数的运算规则

### 直角坐标形式

设 $z_1=a+jb$、$z_2=c+jd$。

| 运算 | 规则 |
| --- | --- |
| 加法／减法 | $z_1\pm z_2=(a\pm c)+j(b\pm d)$ |
| 乘法 | $z_1z_2=(ac-bd)+j(ad+bc)$ |
| 除法 | $\displaystyle\frac{z_1}{z_2}=\frac{ac+bd}{c^2+d^2}+j\frac{bc-ad}{c^2+d^2}$ |

**加法示例：**

$$
\begin{aligned}
z_1&=3+j4,\qquad z_2=5-j7,\\
z_1+z_2&=(3+5)+j(4-7)=8-j3.
\end{aligned}
$$

**乘法示例：**

$$
\begin{aligned}
z_1&=5+j2,\qquad z_2=-4+j3,\\
z_1z_2&=[5(-4)-2(3)]+j[5(3)+2(-4)]\\
&=-26+j7.
\end{aligned}
$$

**除法示例：**

$$
\begin{aligned}
z_1&=1+j,\qquad z_2=3+j2,\\
\frac{z_1}{z_2}
&=\frac{1(3)+1(2)}{3^2+2^2}
+j\frac{1(3)-1(2)}{3^2+2^2}\\
&=\frac5{13}+j\frac1{13}.
\end{aligned}
$$

### 三角形式

设 $z_1=r_1\cos\theta_1+jr_1\sin\theta_1$、$z_2=r_2\cos\theta_2+jr_2\sin\theta_2$。

| 运算 | 规则 |
| --- | --- |
| 加法／减法 | 可以直接计算，但涉及三角恒等式；先转为直角坐标形式再相加或相减更方便。 |
| 乘法 | $z_1z_2=r_1r_2[\cos(\theta_1+\theta_2)+j\sin(\theta_1+\theta_2)]$ |
| 除法 | $\displaystyle\frac{z_1}{z_2}=\frac{r_1}{r_2}[\cos(\theta_1-\theta_2)+j\sin(\theta_1-\theta_2)]$ |

### 指数形式

设 $z_1=r_1e^{j\theta_1}$、$z_2=r_2e^{j\theta_2}$。

| 运算 | 规则 |
| --- | --- |
| 加法／减法 | 直接在这种形式下相加或相减，通常不能立即得到简化结果；最好先转为直角坐标形式。 |
| 乘法 | $z_1z_2=r_1r_2e^{j(\theta_1+\theta_2)}$ |
| 除法 | $\displaystyle\frac{z_1}{z_2}=\frac{r_1}{r_2}e^{j(\theta_1-\theta_2)}$ |

**乘法示例：**

$$
\begin{aligned}
z_1&=5e^{j(180^\circ)},\qquad z_2=2e^{j(90^\circ)},\\
z_1z_2&=5(2)e^{j(180^\circ+90^\circ)}=10e^{j(270^\circ)}.
\end{aligned}
$$

**除法示例：**

$$
\begin{aligned}
z_1&=8e^{j(180^\circ)},\qquad z_2=2e^{j(60^\circ)},\\
\frac{z_1}{z_2}&=\frac82e^{j(180^\circ-60^\circ)}=4e^{j(120^\circ)}.
\end{aligned}
$$

### 极坐标简写形式

设 $z_1=r_1\angle\theta_1$、$z_2=r_2\angle\theta_2$。

| 运算 | 规则 |
| --- | --- |
| 加法／减法 | 与指数形式一样，最好先转为直角坐标形式，再相加或相减。 |
| 乘法 | $z_1z_2=r_1r_2\angle(\theta_1+\theta_2)$ |
| 除法 | $\displaystyle\frac{z_1}{z_2}=\frac{r_1}{r_2}\angle(\theta_1-\theta_2)$ |

**乘法示例：**

$$
\begin{aligned}
z_1&=5\angle180^\circ,\qquad z_2=2\angle90^\circ,\\
z_1z_2&=5(2)\angle(180^\circ+90^\circ)=10\angle270^\circ.
\end{aligned}
$$

**除法示例：**

$$
\begin{aligned}
z_1&=8\angle180^\circ,\qquad z_2=2\angle60^\circ,\\
\frac{z_1}{z_2}&=\frac82\angle(180^\circ-60^\circ)=4\angle120^\circ.
\end{aligned}
$$

_原表脚注：进行乘、除计算时，极坐标简写形式通常最有效率；其他形式要么较难计算，要么结果不够直观。_

> 译注：原表在指数形式和极坐标形式的加减法说明中，另称“$r_1$ 与 $r_2$ 相等时除外”。模相等本身并不能保证和或差已是简化的极坐标形式，因此这里不保留这一例外。所有除法公式均要求除数不为零。指数中的角度在严格数学表达中应使用弧度；本节沿用原书带角度符号的工程写法，例如 $e^{j(90^\circ)}$ 表示 $e^{j\pi/2}$。

## 一些实用关系式

处理复数时，了解下列关系很有用。

角度与弧度之间的换算为：

$$
X\text{（度）}=\frac{180^\circ}{\pi}X\text{（弧度）},\qquad
X\text{（弧度）}=\frac{\pi}{180^\circ}X\text{（度）}.
$$

虚数单位与倒数的关系为：

$$
j=\sqrt{-1},\qquad j^2=-1,\qquad \frac1j=-j,\qquad
\frac1{A+jB}=\frac{A-jB}{A^2+B^2}.
$$

其中，$A$、$B$ 为实数，且不能同时为零。

$$
\begin{aligned}
e^{j(0^\circ)}&=1,& e^{j(90^\circ)}&=j,& e^{j(180^\circ)}&=-1,&
e^{j(270^\circ)}&=-j,& e^{j(360^\circ)}&=1,\\
1\angle0^\circ&=1,& 1\angle90^\circ&=j,& 1\angle180^\circ&=-1,&
1\angle270^\circ&=-j,& 1\angle360^\circ&=1.
\end{aligned}
$$

平方时，模平方、相角加倍：

$$
Z^2=(re^{j\theta})^2=r^2e^{j2\theta},
\qquad\text{或}\qquad
Z^2=(r\angle\theta)^2=r^2\angle2\theta.
$$

下面的例子说明，如何结合直角坐标形式和极坐标形式，简化包含复数加法、乘法和除法的计算：

$$
\begin{aligned}
\frac{(2+j5)+(3-j10)}{(3+j4)(2+j8)}
&=\frac{5-j5}{(3+j4)(2+j8)}\\[4pt]
&\approx\frac{7.07\angle(-45.0^\circ)}{(5\angle53.1^\circ)(8.25\angle76.0^\circ)}\\[4pt]
&=\frac{7.07\angle(-45.0^\circ)}{41.25\angle129.1^\circ}\\[4pt]
&\approx0.17\angle(-174.1^\circ).
\end{aligned}
$$

如有需要，还可以很容易地将结果转为三角形式或直角坐标形式：

$$
\begin{aligned}
0.17\angle(-174.1^\circ)
&=0.17\cos(-174.1^\circ)+j0.17\sin(-174.1^\circ)\\
&\approx-0.17-j0.017.
\end{aligned}
$$

> 译注：原书将分子 $5-j5$ 错换成 $7.07\angle45.0^\circ$，正确相角应为 $-45.0^\circ$，因此后面的 $-84.1^\circ$ 和 $0.017-j0.17$ 也不正确。上文按正确相角修正。若不在中途舍入，原式的准确直角坐标结果为 $-\frac{29}{170}-j\frac3{170}\approx-0.170588-j0.017647$，极坐标形式约为 $0.171499\angle(-174.094^\circ)$。

注意，当涉及乘法或除法时，先将复数项转为指数形式的简写更方便。也就是说，加、减法通常使用直角坐标形式（在这种情况下，三角形式也不难处理），乘、除法则使用指数形式的简写。如果你理解了前面的计算，接下来的交流理论就会容易掌握。

有时也会用下列记号来表示复数的性质：

$$
\begin{aligned}
|Z|&=\sqrt{(\operatorname{Re}Z)^2+(\operatorname{Im}Z)^2},\\[4pt]
\arg(Z)&=\arctan\left(\frac{\operatorname{Im}Z}{\operatorname{Re}Z}\right)
=\tan^{-1}\left(\frac{\operatorname{Im}Z}{\operatorname{Re}Z}\right).
\end{aligned}
\tag{2.66}
$$

其中，$|Z|$ 是复数的大小或**模**，也就是 $r$；$\operatorname{Re}Z$ 是实部，$\operatorname{Im}Z$ 是虚部；$\arg(Z)$ 表示 $Z$ 的**辐角**，也就是相角 $\theta$。例如，若 $Z=3+j4$，则：

$$
\operatorname{Re}Z=3,\qquad
\operatorname{Im}Z=4,\qquad
|Z|=\sqrt{3^2+4^2}=5,\qquad
\arg(Z)=\arctan\left(\frac43\right)\approx53.1^\circ.
$$

> 译注：式（2.66）的反正切表达式也需要按象限修正，参见式（2.62）的译注。非零复数的辐角相差 $2\pi$ 的整数倍时表示同一方向；实际计算通常选择一个固定区间内的主值。
