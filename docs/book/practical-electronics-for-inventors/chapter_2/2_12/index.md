# 2.12　欧姆定律与电阻器

> 译自 _Practical Electronics for Inventors, 4th Edition_（《发明家实用电子学》第 4 版）第 2 章的 2.12 节 “Ohm’s Law and Resistors”，包含 2.12.1–2.12.5，书内第 50–62 页（PDF 第 79–91 页）。保留原书公式编号和图号；插图保留英文标注，图注和图内说明译为中文。原文中的公式、数值及标注问题另加译注；图 2.48 例题按原元件值复算，并与原书结果对照。

电阻器是电路中用来限制电流或设定电压的器件。图 2.38 给出了电阻器的电路符号，常用的有两种形式。图中还展示了可以手动调节阻值的可变电阻器符号，以及实际电阻器的模型。实际模型在后面讨论高频交流应用时会变得重要，现在可以暂时忽略。

![图 2.38：固定与可变电阻器的符号，以及实际电阻器的等效模型](images/figure_2_38.png)

_图 2.38。Resistor Symbols——电阻器符号；Fixed——固定电阻器；Variable (Rheostat)——可变电阻器（变阻器）；Variable (Potentiometer)——可变电阻器（电位器）；Variable (Trimpot)——可变电阻器（微调电位器）；Real Resistor Models——实际电阻器模型；Ideal——理想模型；Temperature Variable Model——考虑温度变化的模型；Very Accurate Resistor Model——更精细的电阻器模型；Lead 1／Lead 2——引线 1／引线 2。实际模型包含引线、电阻体及寄生电感、电容等效应。_

如果在电阻器两端施加直流电压，就可以利用欧姆定律求出流过电阻器的电流。把欧姆定律代入广义功率定律，还可以求出电阻器因发热而耗散的功率：

$$
V=I\times R
\tag{2.15}
$$

$$
P=IV=\frac{V^2}{R}=I^2R
\tag{2.16}
$$

式（2.15）为欧姆定律，式（2.16）为电阻的功率关系。$R$ 是电阻值，单位为欧姆（Ω）；$P$ 是耗散功率，单位为瓦特（W）；$V$ 是电压，单位为伏特（V）；$I$ 是电流，单位为安培（A）。

### 单位前缀

原书列举的常见电阻值范围为 1 Ω 至 10,000,000 Ω。多数情况下，阻值较大，采用单位前缀可以简化书写。例如，100,000 Ω 可以写成 100 kΩ，或简写为 100k；其中 k 表示乘以 1000。2,000,000 Ω 可以写成 2 MΩ，或简写为 2M；其中 M 表示乘以 1,000,000。

相反，电压、电流和功率常常小于一个基本单位，这时可以使用以下前缀：

| 前缀 | 中文名称 | 倍率 |
| ---- | -------- | ---- |
| m | 毫 | $10^{-3}$ |
| µ | 微 | $10^{-6}$ |
| n | 纳 | $10^{-9}$ |
| p | 皮 | $10^{-12}$ |

例如，$0.0000594\,\mathrm{A}=5.94\times10^{-5}\,\mathrm{A}$ 可以写为 $59.4\,\mathrm{\mu A}$；$0.0035\,\mathrm{V}=3.5\times10^{-3}\,\mathrm{V}$ 可以写为 3.5 mV；0.166 W 可以写为 166 mW。

### 例题：电阻器的电流与耗散功率

**题目：** 如图 2.39，把一个 100 Ω 电阻器接在 12 V 电池两端。流过电阻器的电流是多少？电阻器耗散多少功率？

**解答：**

$$
I=\frac{V}{R}=\frac{12\,\mathrm{V}}{100\,\Omega}=0.12\,\mathrm{A}=120\,\mathrm{mA}
$$

$$
P=IV=(0.12\,\mathrm{A})(12\,\mathrm{V})=1.44\,\mathrm{W}
$$

![图 2.39：欧姆定律、功率关系及 12 V 电源驱动 100 Ω 电阻的例子](images/figure_2_39.png)

_图 2.39。Ohm’s Law——欧姆定律；Power Loss——耗散功率；Example——例题。图中给出 $V=IR$、$I=V/R$、$R=V/I$，以及 $P=IV=I^2R=V^2/R$ 的等价计算。图内说明：若电阻器的额定功率小于 1.44 W，它可能烧毁，阻值也会随之改变。经验上，宜选用额定功率为预计最大耗散功率两倍的电阻器。_

## 2.12.1　电阻器的额定功率

设计电路时，确定电阻器耗散多少功率非常重要。所有实际电阻器都有不得超过的最大允许额定功率。如果超过这个功率，电阻器很可能烧毁，内部结构受损，阻值也会改变。常见通用电阻器的额定功率有 1/8 W、1/4 W、1/2 W 和 1 W；大功率电阻器则可以从 2 W 到数百瓦。

前面的例题中，电阻器耗散 1.44 W，因此必须确保所用电阻器的额定功率大于 1.44 W，否则就可能冒烟。原书给出的经验规则是：额定功率至少取预计最大耗散功率的两倍。在这个例子中，2 W 电阻器虽然可能工作，但 3 W 电阻器能留出更多余量。

> 译注：1.44 W 的两倍为 2.88 W，所以 3 W 才满足上述“两倍”经验规则。额定功率还与规定的环境温度、安装和散热条件有关，实际选型须核对数据手册中的降额曲线；不能仅靠固定倍数判断。参见 [Vishay《固定薄膜电阻器通用资料》](https://www.vishay.com/docs/20103/geninfo.pdf)。

为了说明额定功率的重要性，考虑图 2.40 的电路。电源电压固定为 5 V，而电阻可以变化。电阻增大时，电流减小，根据功率关系，耗散功率也随之减小。电阻减小时，电流和功率都会增大。最右边的图表明：电阻越小，所需额定功率就越大，否则电阻器会烧毁。

![图 2.40：固定 5 V 电压下，电流和耗散功率随电阻变化的关系](images/figure_2_40.png)

_图 2.40。Power Loss and Power Ratings of Resistors——电阻器的耗散功率与额定功率；Current & Power vs. Resistance——电流、功率与电阻的关系；Current——电流；Power (Heat)——功率（热）；Resistance——电阻；Resistor Power Rating——电阻器额定功率；Power Dissipation——耗散功率。右图说明：25 Ω 电阻器两端施加 5 V 时，耗散功率为 1 W，所选额定功率应大于 1 W；在相同电压下，电阻更小则更容易超出额定功率。图中还列出 5 W、2 W、1 W、1/2 W、1/4 W、1/8 W 和 1/16 W 等功率等级。_

### 例题 1：已知电流与电阻

**题目：** 用电流表测得，流过 4.7 kΩ 电阻器的电流为 1.0 mA。电阻器两端的电压是多少？耗散功率是多少？

**解答：**

$$
V=IR=(0.001\,\mathrm{A})(4700\,\Omega)=4.7\,\mathrm{V}
$$

$$
P=I^2R=(0.001\,\mathrm{A})^2(4700\,\Omega)=0.0047\,\mathrm{W}=4.7\,\mathrm{mW}
$$

### 例题 2：已知电压与电流

**题目：** 用电压表测得，一个没有阻值标记的电阻器两端电压为 24 V；用电流表测得电流为 50 mA。求电阻及其耗散功率。

**解答：**

$$
R=\frac{V}{I}=\frac{24\,\mathrm{V}}{0.05\,\mathrm{A}}=480\,\Omega
$$

$$
P=IV=(0.05\,\mathrm{A})(24\,\mathrm{V})=1.2\,\mathrm{W}
$$

### 例题 3：兆欧级电阻

**题目：** 在一个 1 MΩ 电阻器两端施加 3 V 电压。求电流和耗散功率。

**解答：**

$$
I=\frac{V}{R}=\frac{3\,\mathrm{V}}{1{,}000{,}000\,\Omega}=0.000003\,\mathrm{A}=3\,\mathrm{\mu A}
$$

$$
P=\frac{V^2}{R}=\frac{(3\,\mathrm{V})^2}{1{,}000{,}000\,\Omega}=0.000009\,\mathrm{W}=9\,\mathrm{\mu W}
$$

### 例题 4：由功率上限计算电压

**题目：** 有 2 Ω、100 Ω、3 kΩ、68 kΩ 和 1 MΩ 五个电阻器，额定功率均为 1 W。在不超过额定功率的条件下，每个电阻器两端最多能施加多大电压？

**解答：** 由 $P=V^2/R$，得 $V=\sqrt{PR}$。原书给出的结果如下：

| 电阻 | 仅按 1 W 功率限制计算的电压上限 |
| ---- | ------------------------------ |
| 2 Ω | 1.4 V |
| 100 Ω | 10.0 V |
| 3 kΩ | 54.7 V |
| 68 kΩ | 260.7 V |
| 1 MΩ | 1000 V |

> 译注：表列电压沿用原书近似值，仅表示功率约束。实际电阻器还有最大连续工作电压等限制，允许电压不能超过这些限制；尤其不能由“1 MΩ、1 W”就认定元件可以承受 1000 V。参见前引 [Vishay 电阻器资料中的极限元件电压定义](https://www.vishay.com/docs/20103/geninfo.pdf)。

## 2.12.2　电阻器并联

实际电路很少只单独使用一个电阻器，通常会把多个电阻器以不同方式连接。最基本的两种接法就是串联与并联。

两个或更多电阻器并联时，每个电阻器两端的电压相同，而支路电流随阻值而异。组合后的总电阻小于其中最小的电阻。并联总电阻的计算式为：

$$
R_{\mathrm{total}}=\frac{1}{\dfrac{1}{R_1}+\dfrac{1}{R_2}+\dfrac{1}{R_3}+\dfrac{1}{R_4}+\cdots}
\tag{2.17}
$$

只有两个电阻并联时，这是非常常见的情况，公式简化为：

$$
R_{\mathrm{total}}=\frac{R_1R_2}{R_1+R_2}
\tag{2.18}
$$

省略号表示可以并联任意数量的电阻器。

可以这样推导并联公式：各支路电流之和等于总电流，称为**基尔霍夫电流定律** ：

$$
I_{\mathrm{total}}=I_1+I_2+I_3+\cdots+I_N
$$

应用欧姆定律：

$$
I_{\mathrm{total}}=\frac{V_1}{R_1}+\frac{V_2}{R_2}+\cdots+\frac{V_N}{R_N}
$$

所有电阻器两端电压都等于 $V_{\mathrm{total}}$，因此：

$$
I_{\mathrm{total}}=V_{\mathrm{total}}\left(\frac{1}{R_1}+\frac{1}{R_2}+\cdots+\frac{1}{R_N}\right)
$$

括号中的量就是 $1/R_{\mathrm{total}}$，从而得到式（2.17）。

> 译注：原书误把括号中的量称为 $R_{\mathrm{total}}$；它实际是总电阻的倒数，即总电导。原文在该行末尾的下标也不一致，这里统一为 $N$。

表示并联还有一种简写，即用双竖线 $\parallel$。因此，“$R_1$ 与 $R_2$ 并联”可以写为：

$$
R_1\parallel R_2=\frac{1}{1/R_1+1/R_2}=\frac{R_1R_2}{R_1+R_2}
$$

在运算顺序上，可以把并联符号看作与乘除类似的运算。例如，$Z_{\mathrm{in}}=R_1+R_2\parallel R_{\mathrm{load}}$，应先求 $R_2$ 与 $R_{\mathrm{load}}$ 的并联等效值，再加上 $R_1$。

### 例题 1：两个电阻器并联

**题目：** 一个 1000 Ω 电阻器与一个 3000 Ω 电阻器并联，接在 12 V 电源两端，求总电阻、总电流、各支路电流，以及总耗散功率和各电阻器的耗散功率。

![图 2.41：两个并联电阻的等效电路及分流公式](images/figure_2_41.png)

_图 2.41。Resistors in Parallel——电阻器并联；Equivalent Circuit——等效电路；Current Divider——分流器。$R_1=1.0\,\mathrm{k\Omega}$、$R_2=3.0\,\mathrm{k\Omega}$，图中两只电阻器的额定功率均为 1/2 W；实际耗散功率分别为 144 mW 和 48 mW。_

**解答：**

$$
R_{\mathrm{total}}=\frac{(1000\,\Omega)(3000\,\Omega)}{1000\,\Omega+3000\,\Omega}=750\,\Omega
$$

由欧姆定律，各支路电流为：

$$
I_1=\frac{12\,\mathrm{V}}{1000\,\Omega}=12\,\mathrm{mA},\qquad
I_2=\frac{12\,\mathrm{V}}{3000\,\Omega}=4\,\mathrm{mA}
$$

各支路电流相加，得到总输入电流：

$$
I_{\mathrm{in}}=I_1+I_2=12\,\mathrm{mA}+4\,\mathrm{mA}=16\,\mathrm{mA}
$$

利用基尔霍夫电流定律和欧姆定律，还可以得到图 2.41 下方的**分流公式** ：

$$
I_1=I_{\mathrm{in}}\frac{R_2}{R_1+R_2},\qquad
I_2=I_{\mathrm{in}}\frac{R_1}{R_1+R_2}
$$

已知输入电流而不知道输入电压时，这两个公式尤其方便。总电流也可以直接由等效电阻求得：

$$
I_{\mathrm{in}}=\frac{V_{\mathrm{in}}}{R_{\mathrm{total}}}=\frac{12\,\mathrm{V}}{750\,\Omega}=0.016\,\mathrm{A}=16\,\mathrm{mA}
$$

应用功率关系，得到：

$$
\begin{aligned}
P_{\mathrm{tot}}&=I_{\mathrm{in}}V_{\mathrm{in}}=(0.016\,\mathrm{A})(12\,\mathrm{V})=0.192\,\mathrm{W}=192\,\mathrm{mW}\\
P_1&=I_1V_{\mathrm{in}}=(0.012\,\mathrm{A})(12\,\mathrm{V})=0.144\,\mathrm{W}=144\,\mathrm{mW}\\
P_2&=I_2V_{\mathrm{in}}=(0.004\,\mathrm{A})(12\,\mathrm{V})=0.048\,\mathrm{W}=48\,\mathrm{mW}
\end{aligned}
$$

> 译注：原书总功率计算式把电流误写为 0.0016 A，正确值应为 0.016 A；原书给出的 0.192 W 结果是正确的。原书等效电阻计算的中间乘积还漏了平方单位，此处以完整的乘除式表示。

### 例题 2：三个电阻器并联

**题目：** 三个电阻器 $R_1=1\,\mathrm{k\Omega}$、$R_2=2\,\mathrm{k\Omega}$、$R_3=4\,\mathrm{k\Omega}$ 并联。求等效电阻。若接到 24 V 电池上，再求总电流、各支路电流、总耗散功率和各电阻器的耗散功率。

![图 2.42：三个并联电阻的电流、功率与等效电阻](images/figure_2_42.png)

_图 2.42　三个电阻器两端的电压相同，但各支路电流随阻值而异。图中各电阻器额定功率均为 1 W；实际耗散功率近似标为 0.58 W、0.29 W、0.14 W，总功率标为 1 W。Equivalent Circuit——等效电路。_

**解答：** 并联总电阻满足：

$$
\frac{1}{R_{\mathrm{total}}}=\frac{1}{1000\,\Omega}+\frac{1}{2000\,\Omega}+\frac{1}{4000\,\Omega}=0.00175\,\Omega^{-1}
$$

$$
R_{\mathrm{total}}=\frac{1}{0.00175\,\Omega^{-1}}\approx571.43\,\Omega
$$

各电阻器的电流、功率为：

| 电阻器 | 电流 $I=V/R$ | 耗散功率 $P=IV$ |
| ------ | ------------ | --------------- |
| $R_1=1\,\mathrm{k\Omega}$ | 24 mA | 0.576 W（图中约 0.58 W） |
| $R_2=2\,\mathrm{k\Omega}$ | 12 mA | 0.288 W（图中约 0.29 W） |
| $R_3=4\,\mathrm{k\Omega}$ | 6 mA | 0.144 W（图中约 0.14 W） |

$$
I_{\mathrm{total}}=24\,\mathrm{mA}+12\,\mathrm{mA}+6\,\mathrm{mA}=42\,\mathrm{mA}
$$

$$
P_{\mathrm{total}}=(0.042\,\mathrm{A})(24\,\mathrm{V})=1.008\,\mathrm{W}\approx1.0\,\mathrm{W}
$$

> 译注：原书把电导之和的单位误写为 Ω，此处改为 $\Omega^{-1}$；原书正文和图中把等效电阻写成 572 Ω，按列出的阻值计算应约为 571.43 Ω。各支路功率由图中公式展开计算，原图保留原样。

## 2.12.3　电阻器串联

多个电阻器串联时，总电阻等于各电阻之和。流过每个串联电阻器的电流相同，而各自两端的电压随阻值而异。总电阻的公式为：

$$
R_{\mathrm{total}}=R_1+R_2+R_3+R_4+\cdots
\tag{2.19}
$$

省略号表示可以继续加入更多串联电阻器。

可以由各电压降之和等于总外加电压来推导这个公式：

$$
V_{\mathrm{total}}=V_1+V_2+\cdots+V_N
$$

这体现了**基尔霍夫电压定律** 。应用欧姆定律，并注意每个电阻器都流过同一个电流 $I$：

$$
IR_{\mathrm{total}}=IR_1+IR_2+\cdots+IR_N
$$

约去 $I$，就得到式（2.19）。

### 例题 1：两个电阻器串联与分压公式

**题目与解答：** 把 1.0 kΩ 电阻器与 2.0 kΩ 电阻器串联，总电阻为：

$$
R_{\mathrm{tot}}=1000\,\Omega+2000\,\Omega=3000\,\Omega=3\,\mathrm{k\Omega}
$$

再把这个串联组合接到图 2.43 的电池上，总电流等于外加电压除以总电阻：

$$
I=\frac{V_{\mathrm{in}}}{R_{\mathrm{tot}}}=\frac{9\,\mathrm{V}}{3000\,\Omega}=0.003\,\mathrm{A}=3\,\mathrm{mA}
$$

![图 2.43：两个串联电阻的等效电路及分压公式](images/figure_2_43.png)

_图 2.43。Resistors in Series——电阻器串联；Equivalent Circuit——等效电路；Voltage Divider——分压器；0 V Reference——0 V 参考点。图中 $R_1=1.0\,\mathrm{k\Omega}$、$R_2=2.0\,\mathrm{k\Omega}$，两只电阻器的额定功率均为 1/4 W，实际耗散功率分别为 9 mW、18 mW。节点电压自上而下为 +9 V、+6 V、0 V。_

由于是串联电路，各电阻器的电流都等于总电流：$I_1=I_2=3\,\mathrm{mA}$。由欧姆定律：

$$
V_1=(0.003\,\mathrm{A})(1000\,\Omega)=3\,\mathrm{V},\qquad
V_2=(0.003\,\mathrm{A})(2000\,\Omega)=6\,\mathrm{V}
$$

实际上，不必先算出电流。直接把 $I=V_{\mathrm{in}}/(R_1+R_2)$ 代入 $V_1=IR_1$、$V_2=IR_2$，就得到：

$$
V_1=V_{\mathrm{in}}\frac{R_1}{R_1+R_2},\qquad
V_2=V_{\mathrm{in}}\frac{R_2}{R_1+R_2}
$$

这些关系称为**分压公式** ，在电子学中非常有用，值得记住。通常把 $V_2$ 称为输出电压 $V_{\mathrm{out}}$。各电阻器上的电压降与其阻值成正比，所以 2000 Ω 电阻器的电压降，是 1000 Ω 电阻器的两倍。两者相加，得到外加电压：

$$
V_{\mathrm{in}}=V_1+V_2,\qquad9\,\mathrm{V}=3\,\mathrm{V}+6\,\mathrm{V}
$$

总耗散功率与各电阻器的耗散功率为：

$$
\begin{aligned}
P_{\mathrm{tot}}&=IV_{\mathrm{in}}=(0.003\,\mathrm{A})(9\,\mathrm{V})=27\,\mathrm{mW}\\
&=I^2R_{\mathrm{tot}}=(0.003\,\mathrm{A})^2(3000\,\Omega)=27\,\mathrm{mW}\\
P_1&=I^2R_1=(0.003\,\mathrm{A})^2(1000\,\Omega)=9\,\mathrm{mW}\\
P_2&=I^2R_2=(0.003\,\mathrm{A})^2(2000\,\Omega)=18\,\mathrm{mW}
\end{aligned}
$$

阻值较大的电阻器耗散的功率也为另一只的两倍。

### 例题 2：几乎不取用电流的负载

**题目：** 某集成电路（IC）的输入需要恒定的 5 V，而电源电压为 9 V。利用分压公式设计一个输出为 5 V 的分压器。假定 IC 输入电阻很高，为 10 MΩ，几乎不从分压器取用电流。

![图 2.44：分压器连接高输入电阻的 IC 输入端](images/figure_2_44.png)

_图 2.44　9 V 输入，经 $R_1$、$R_2$ 分压得到约 5 V。$R_{\mathrm{IN}}$ 表示 IC 的输入电阻。_

**解答：** 由于忽略 IC 输入电流，可以直接使用：

$$
V_{\mathrm{out}}=V_{\mathrm{in}}\frac{R_2}{R_1+R_2}
$$

选取电阻时，要避免分压器电流过大，造成不必要的功率损耗。为简化计算，先取 $R_2=10\,\mathrm{k\Omega}$。整理分压公式，求得：

$$
R_1=R_2\frac{V_{\mathrm{in}}-V_{\mathrm{out}}}{V_{\mathrm{out}}}
=(10{,}000\,\Omega)\frac{9-5}{5}=8000\,\Omega=8\,\mathrm{k\Omega}
$$

> 译注：正文的 IC 输入电阻为 10 MΩ，图中却标为 1 MΩ，二者不一致。这个例题针对近似不取用电流的输入端，不能把电阻分压器直接当作通用的 IC 供电稳压器。

### 例题 3：考虑负载电流的分压器

**题目：** 电源为 10 V，需要连接的器件额定工作电压为 3 V，取用电流为 9.1 mA。为这个负载设计分压器。

**解答：** 负载会取用电流，可以在指定工作点把它等效为与 $R_2$ 并联的电阻。因此，不考虑负载而直接使用空载分压公式是行不通的。原书采用所谓的“10% 规则”。

**10% 规则：** 原文把它描述为一种兼顾负载和分压器功耗的选阻方法：先选择 $R_2$，使流过它的电流 $I_2$ 为所需负载电流的 10%。这个电阻称为**泄放电阻** ，相应电流称为**泄放电流** 。

![图 2.45：根据负载电流设计电阻分压器](images/figure_2_45.png)

_图 2.45。Designing a Voltage Divider——设计分压器；Adjusted for Load——考虑负载后的选值；Equivalent Circuit——等效电路；Load——负载。图中选用 $R_1=700\,\Omega$、$R_2=3300\,\Omega$，两者额定功率均为 1/4 W；负载的工作点等效电阻约为 330 Ω。_

本例泄放电流为：

$$
I_{\mathrm{bleed}}=I_2=0.10(9.1\,\mathrm{mA})=0.91\,\mathrm{mA}
$$

由欧姆定律，泄放电阻为：

$$
R_{\mathrm{bleed}}=R_2=\frac{3\,\mathrm{V}}{0.00091\,\mathrm{A}}\approx3297\,\Omega
$$

考虑电阻容差与标准阻值，选择接近的 3300 Ω。然后选择 $R_1$，使输出维持在 3 V。先计算流过 $R_1$ 的总电流：

$$
I_1=I_2+I_{\mathrm{load}}=0.91\,\mathrm{mA}+9.1\,\mathrm{mA}\approx10.0\,\mathrm{mA}=0.01\,\mathrm{A}
$$

再由欧姆定律：

$$
R_1=\frac{10\,\mathrm{V}-3\,\mathrm{V}}{0.01\,\mathrm{A}}=700\,\Omega
$$

耗散功率为：

$$
P_{R1}=\frac{(7\,\mathrm{V})^2}{700\,\Omega}=0.07\,\mathrm{W}=70\,\mathrm{mW}
$$

$$
P_{R2}=\frac{(3\,\mathrm{V})^2}{3300\,\Omega}\approx0.003\,\mathrm{W}=3\,\mathrm{mW}
$$

因此，低功率的 1/4 W 电阻器就足够。

实际计算出来的泄放电阻值，不一定正好是现有的标准阻值。由于泄放电流比例本来就是经验估计，可以选取接近的阻值。例如，算得 500 Ω 时，可以采用容差为 5% 的 510 Ω 电阻器；标准阻值表见原书前置资料。选定实际泄放电阻后，必须重新计算泄放电流。泄放电阻两端的电压，必须满足与它并联的负载所需电压。第 3 章关于电阻器的部分还会介绍分压器及更复杂的分压结构。

> 译注：原图最下方把负载与 $R_2$ 的等效组合标成了 $R_{\mathrm{load}}+R_2$，但这两者实际是并联，应该写成 $R_{\mathrm{load}}\parallel R_2\approx300\,\Omega$。$P_{R2}$ 更精确的值为 2.73 mW；0.91 mA 与 9.1 mA 之和为 10.01 mA，正文按原书近似取 10.0 mA。
>
> 原书这里的“10%”专指泄放电流为负载电流的 10%，不是输出电压误差为 10%，也不代表负载变化时能够稳压。例如，按 700 Ω、3300 Ω 选值，若负载断开，空载输出会升到 $10\times3300/(700+3300)=8.25\,\mathrm{V}$。该方法仅针对指定负载工作点，使用条件见本节末尾的说明。

### 例题：三个电阻器串联

**题目：** 求 $R_1=3.3\,\mathrm{k\Omega}$、$R_2=4.7\,\mathrm{k\Omega}$、$R_3=10\,\mathrm{k\Omega}$ 串联后的等效电阻。若接到 24 V 电池上，求总电流、各电阻器的电压降、总耗散功率和各自的耗散功率。

![图 2.46：三个串联电阻的电流、电压和耗散功率](images/figure_2_46.png)

_图 2.46。Resistors in Series——电阻器串联；Equivalent Circuit——等效电路。图内说明：电阻器旁的 1/4 W 标签表示最大额定功率，不是实际耗散功率；各串联电阻器的电流相同，但电压降随阻值变化。_

**解答：**

$$
R_{\mathrm{total}}=R_1+R_2+R_3=3.3\,\mathrm{k\Omega}+4.7\,\mathrm{k\Omega}+10\,\mathrm{k\Omega}=18\,\mathrm{k\Omega}
$$

$$
I_{\mathrm{total}}=\frac{24\,\mathrm{V}}{18{,}000\,\Omega}\approx0.00133\,\mathrm{A}=1.33\,\mathrm{mA}
$$

按原书先把电流取为 1.33 mA，各电压降为：

$$
\begin{aligned}
V_1&=I_{\mathrm{total}}R_1=(1.33\,\mathrm{mA})(3.3\,\mathrm{k\Omega})\approx4.39\,\mathrm{V}\\
V_2&=I_{\mathrm{total}}R_2=(1.33\,\mathrm{mA})(4.7\,\mathrm{k\Omega})\approx6.25\,\mathrm{V}\\
V_3&=I_{\mathrm{total}}R_3=(1.33\,\mathrm{mA})(10\,\mathrm{k\Omega})=13.30\,\mathrm{V}
\end{aligned}
$$

$$
P_{\mathrm{total}}=I_{\mathrm{total}}V_{\mathrm{total}}\approx(1.33\,\mathrm{mA})(24\,\mathrm{V})\approx32\,\mathrm{mW}
$$

原书将各电阻器的功率列在图 2.46 中。

> 译注：过早把电流取为 1.33 mA，会使三个电压降的和略小于 24 V。保留精度计算，$V_1=4.40\,\mathrm{V}$、$V_2\approx6.267\,\mathrm{V}$、$V_3\approx13.333\,\mathrm{V}$；各功率分别约为 5.867 mW、8.356 mW、17.778 mW，总功率为 32 mW。原图左上角列出 5.87 mW、8.44 mW、17.69 mW，其中 $R_1$ 旁还另标成 5.97 mW，存在标注和数值不一致；图片保留原样。

## 2.12.4　化简复杂电阻网络

求复杂电阻网络的等效电阻时，先把网络拆分成可以识别的串联、并联组合。求出这些组合的等效电阻，用单个等效电阻替代，就得到一个更简单的新网络。再继续拆分、化简，反复进行，直到只剩一个等效电阻。下面用例题说明。

### 例题 1：先并联、再串联

**题目：** 用电路化简的方法，求图 2.47 中连接到电池上的网络的等效电阻。然后求电池提供的总电流、各电阻器的电压降及电流。

![图 2.47：5 kΩ 与 10 kΩ、8 kΩ 的并联组合串联，逐步化简网络](images/figure_2_47.png)

_图 2.47　串并联例题 1。电源为 250 V，$R_1=5.0\,\mathrm{k\Omega}$、$R_2=10.0\,\mathrm{k\Omega}$、$R_3=8.0\,\mathrm{k\Omega}$。先把 $R_2$、$R_3$ 并联替换为 $R_{\mathrm{eq}}^{(1)}$，再与 $R_1$ 串联，得到 $R_{\mathrm{eq}}^{(2)}$。图中各阶段等效值沿用原书近似数值。_

**解答：** $R_2$、$R_3$ 构成并联支路，可化简为：

$$
R_{\mathrm{eq}}^{(1)}=\frac{R_2R_3}{R_2+R_3}
=\frac{(10.0\,\mathrm{k\Omega})(8.0\,\mathrm{k\Omega})}{10.0\,\mathrm{k\Omega}+8.0\,\mathrm{k\Omega}}
\approx4.4\,\mathrm{k\Omega}
$$

它与 $R_1$ 串联，因此按原书近似值：

$$
R_{\mathrm{eq}}^{(2)}=R_1+R_{\mathrm{eq}}^{(1)}\approx5.0\,\mathrm{k\Omega}+4.4\,\mathrm{k\Omega}=9.4\,\mathrm{k\Omega}
$$

总电流也就是 $R_1$ 中的电流：

$$
I_{\mathrm{total}}=\frac{V_{\mathrm{total}}}{R_{\mathrm{eq}}^{(2)}}\approx\frac{250\,\mathrm{V}}{9.4\,\mathrm{k\Omega}}\approx26.6\,\mathrm{mA}=I_1
$$

$R_2$、$R_3$ 两端电压相同，等于 $R_{\mathrm{eq}}^{(1)}$ 上的电压：

$$
V_2=V_3=V_{R_{\mathrm{eq}}^{(1)}}\approx(26.6\,\mathrm{mA})(4.4\,\mathrm{k\Omega})\approx117\,\mathrm{V}
$$

由欧姆定律：

$$
I_2=\frac{V_2}{R_2}\approx\frac{117\,\mathrm{V}}{10\,\mathrm{k\Omega}}=11.7\,\mathrm{mA},\qquad
I_3=\frac{V_3}{R_3}\approx\frac{117\,\mathrm{V}}{8.0\,\mathrm{k\Omega}}\approx14.6\,\mathrm{mA}
$$

由基尔霍夫电压定律，$R_1$ 上的电压为：

$$
V_1=250\,\mathrm{V}-117\,\mathrm{V}=133\,\mathrm{V}
$$

也可以由欧姆定律求得：

$$
V_1=I_1R_1\approx(26.6\,\mathrm{mA})(5.0\,\mathrm{k\Omega})=133\,\mathrm{V}
$$

> 译注：以上沿用原书逐步取近似值的方法，造成支路电流之和 26.3 mA 与总电流 26.6 mA 不一致。保留中间精度复算，应有 $R_{\mathrm{eq}}^{(1)}\approx4.444\,\mathrm{k\Omega}$、$R_{\mathrm{eq}}^{(2)}\approx9.444\,\mathrm{k\Omega}$、$I_{\mathrm{total}}\approx26.471\,\mathrm{mA}$、$V_1\approx132.353\,\mathrm{V}$、$V_2=V_3\approx117.647\,\mathrm{V}$、$I_2\approx11.765\,\mathrm{mA}$、$I_3\approx14.706\,\mathrm{mA}$。

### 例题 2：先串联、再并联、最后串联

**题目：** 求图 2.48 网络的等效电阻、总电流、各电阻器的电流和电压降。

![图 2.48：四个电阻组成的串并联网络及逐步化简过程](images/figure_2_48.png)

_图 2.48　串并联例题 2。电源为 12 V，$R_1=1.0\,\mathrm{k\Omega}$、$R_2=6.8\,\mathrm{k\Omega}$、$R_3=3.3\,\mathrm{k\Omega}$、$R_4=10.0\,\mathrm{k\Omega}$。先求 $R_3$ 与 $R_4$ 串联，再与 $R_2$ 并联，最后与 $R_1$ 串联。原图的若干数值有误，保留图片用于对照。_

> 译注：原书在第二步把 $6.8\parallel13.3\,\mathrm{k\Omega}$ 算成了 4.3 kΩ，实际应约为 4.4995 kΩ，后续结果因而受到影响。以下按原图元件值复算，末尾列出原书结果以便对照。

**解答：** 首先，$R_3$ 与 $R_4$ 串联：

$$
R_{\mathrm{eq}}^{(1)}=R_3+R_4=3.3\,\mathrm{k\Omega}+10.0\,\mathrm{k\Omega}=13.3\,\mathrm{k\Omega}
$$

这个等效电阻与 $R_2$ 并联：

$$
R_{\mathrm{eq}}^{(2)}=\frac{R_2R_{\mathrm{eq}}^{(1)}}{R_2+R_{\mathrm{eq}}^{(1)}}
=\frac{(6.8\,\mathrm{k\Omega})(13.3\,\mathrm{k\Omega})}{6.8\,\mathrm{k\Omega}+13.3\,\mathrm{k\Omega}}
\approx4.4995\,\mathrm{k\Omega}
$$

再与 $R_1$ 串联：

$$
R_{\mathrm{eq}}^{(3)}=R_1+R_{\mathrm{eq}}^{(2)}\approx5.4995\,\mathrm{k\Omega}
$$

总电流为：

$$
I_{\mathrm{total}}=\frac{12\,\mathrm{V}}{R_{\mathrm{eq}}^{(3)}}\approx2.1820\,\mathrm{mA}
$$

$R_{\mathrm{eq}}^{(2)}$ 两端的电压，也就是 b 点相对于 d 点的电压，为：

$$
V_b=I_{\mathrm{total}}R_{\mathrm{eq}}^{(2)}\approx9.8180\,\mathrm{V}
$$

$R_1$ 上的电压为：

$$
V_{R1}=I_{\mathrm{total}}R_1\approx2.1820\,\mathrm{V}
$$

由基尔霍夫电压定律，也可以核对 $12-V_b=V_{R1}$。流过 $R_2$ 的电流为：

$$
I_2=\frac{V_b}{R_2}\approx\frac{9.8180\,\mathrm{V}}{6.8\,\mathrm{k\Omega}}\approx1.4438\,\mathrm{mA}
$$

流过 $R_{\mathrm{eq}}^{(1)}$ 的电流，也就是 $R_3$、$R_4$ 中的电流，为：

$$
I_3=I_4=\frac{V_b}{R_{\mathrm{eq}}^{(1)}}\approx\frac{9.8180\,\mathrm{V}}{13.3\,\mathrm{k\Omega}}\approx0.7382\,\mathrm{mA}
$$

用基尔霍夫电流定律核对：

$$
I_{\mathrm{total}}-I_2\approx2.1820\,\mathrm{mA}-1.4438\,\mathrm{mA}=0.7382\,\mathrm{mA}
$$

各串联电阻的电压降为：

$$
V_{R3}=I_3R_3\approx2.4360\,\mathrm{V},\qquad
V_{R4}=I_4R_4\approx7.3819\,\mathrm{V}
$$

由基尔霍夫电压定律，二者之和等于 $V_b$；用未取整的数值计算，关系严格成立。

原书结果与复算结果的对照如下：

| 量 | 原书值 | 复算值（近似） |
| -- | ------ | -------------- |
| $R_{\mathrm{eq}}^{(2)}$ | 4.3 kΩ | 4.4995 kΩ |
| $R_{\mathrm{eq}}^{(3)}$ | 5.3 kΩ | 5.4995 kΩ |
| $I_{\mathrm{total}}=I_1$ | 正文 2.26 mA，图中约 2.3 mA | 2.1820 mA |
| $V_b=V_{R2}$ | 9.7 V | 9.8180 V |
| $V_{R1}$ | 2.3 V | 2.1820 V |
| $I_2$ | 1.43 mA | 1.4438 mA |
| $I_3=I_4$ | 0.73 mA | 0.7382 mA |
| $V_{R3}$ | 2.4 V | 2.4360 V |
| $V_{R4}$ | 7.3 V | 7.3819 V |

> 译注：原书还把电流核对式写为 $2.26-1.43=0.73$，但左侧实际为 0.83；并且把流过 $R_{\mathrm{eq}}^{(1)}$ 的电流下标误写成了 $R_{\mathrm{eq}}^{(2)}$。以上均已按实际拓扑修正。

## 2.12.5　多路分压器

### 例题 1：多个正电压输出

**题目：** 设计一个多路分压器，为三个负载供电：负载 1 为 75 V、30 mA；负载 2 为 50 V、10 mA；负载 3 为 25 V、10 mA。使用“10% 规则”和图 2.49 构成分压器。

![图 2.49：由 100 V 电源向三个负载提供 75 V、50 V 和 25 V 的多路分压器](images/figure_2_49.png)

_图 2.49。Multiple-Load Voltage Divider——多负载分压器；Load 1／2／3——负载 1／2／3。电源为 100 V，负载共同回到 0 V。电阻旁的瓦数是额定功率；上方 $P_{R1}$ 等标注是实际耗散功率。_

**解答：** 应用这条经验规则选择电阻时，要注意泄放电流取的是**总负载电流** 的 10%。步骤如下。

先求泄放电流：

$$
I_{R4}=0.1(10\,\mathrm{mA}+10\,\mathrm{mA}+30\,\mathrm{mA})=5\,\mathrm{mA}
$$

由欧姆定律，泄放电阻 $R_4$ 为：

$$
R_4=\frac{25\,\mathrm{V}-0\,\mathrm{V}}{0.005\,\mathrm{A}}=5000\,\Omega
$$

$R_3$ 中的电流等于 $R_4$ 电流加上负载 3 电流：

$$
I_{R3}=I_{R4}+I_{\mathrm{load3}}=5\,\mathrm{mA}+10\,\mathrm{mA}=15\,\mathrm{mA}
$$

用负载 2 与负载 3 之间的电压差计算 $R_3$：

$$
R_3=\frac{50\,\mathrm{V}-25\,\mathrm{V}}{0.015\,\mathrm{A}}\approx1667\,\Omega
$$

原书考虑容差与标准阻值，取为 1.68 kΩ。流过 $R_2$ 的电流为：

$$
I_{R2}=I_{R3}+I_{\mathrm{load2}}=15\,\mathrm{mA}+10\,\mathrm{mA}=25\,\mathrm{mA}
$$

$$
R_2=\frac{75\,\mathrm{V}-50\,\mathrm{V}}{0.025\,\mathrm{A}}=1000\,\Omega
$$

流过 $R_1$ 的电流为：

$$
I_{R1}=I_{R2}+I_{\mathrm{load1}}=25\,\mathrm{mA}+30\,\mathrm{mA}=55\,\mathrm{mA}
$$

$$
R_1=\frac{100\,\mathrm{V}-75\,\mathrm{V}}{0.055\,\mathrm{A}}\approx455\,\Omega
$$

利用 $P=IV$，求出电阻与负载的耗散功率，原图结果如下：

| 元件 | 耗散功率 | 图中所选额定功率 |
| ---- | -------- | ---------------- |
| $R_1$ | 1.375 W | 2 W |
| $R_2$ | 0.625 W | 1 W |
| $R_3$ | 0.375 W | 1 W |
| $R_4$ | 0.125 W | 1/2 W |
| 负载 1 | 2.25 W | — |
| 负载 2 | 0.50 W | — |
| 负载 3 | 0.25 W | — |

电阻器总耗散功率为 2.50 W，负载功率共 3.00 W，总输入功率为 5.5 W。

> 译注：表列功率按目标节点电压和设计电流计算。把计算阻值取为近似或标准值后，各节点电压一般也会略有变化，需要重新核算；不能同时把取整后的所有阻值和理想目标电压都视为精确值。

### 例题 2：同时提供正、负电压

很多情况下，分压器负载需要正、负两种电压。把公共参考点与回流端设在两个分压电阻之间，就可以从单个电源获得相对于这个参考点的正、负电压。参考点具体放在哪里，取决于负载所需的电压。

例如，图 2.50 用一个给定电源为三个负载提供：

| 负载 | 所需电压 | 电流 |
| ---- | -------- | ---- |
| 负载 1 | +50 V | 50 mA |
| 负载 2 | +25 V | 10 mA |
| 负载 3 | −25 V | 100 mA |

![图 2.50：以分压链中间节点为公共点，向正负电压负载供电](images/figure_2_50.png)

_图 2.50。Voltage Divider with Positive and Negative Requirements——满足正、负电压需求的分压器。电源总电压为 100 V，A 点设为 0 V，电源负端为 −25 V，正端因此为 +75 V；上方两个抽头分别为 +50 V、+25 V。负载 1、2 的回流接到 A 点，负载 3 则从 A 点向 −25 V 节点取用电流。_

**解答：** $R_4$、$R_2$ 和 $R_1$ 的计算方法与前例相同。先求泄放电流：

$$
I_{R4}=0.10(I_{\mathrm{load1}}+I_{\mathrm{load2}}+I_{\mathrm{load3}})=16\,\mathrm{mA}
$$

$$
R_4=\frac{25\,\mathrm{V}}{0.016\,\mathrm{A}}=1562.5\,\Omega
$$

原书近似写为 1562 Ω。为求 $R_3$ 中的电流，在 A 点应用基尔霍夫电流定律。取流入 A 点为正：

$$
I_{R3}+I_{\mathrm{load2}}+I_{\mathrm{load1}}-I_{R4}-I_{\mathrm{load3}}=0
$$

$$
I_{R3}+10\,\mathrm{mA}+50\,\mathrm{mA}-16\,\mathrm{mA}-100\,\mathrm{mA}=0
$$

因此 $I_{R3}=56\,\mathrm{mA}$，进而：

$$
R_3=\frac{25\,\mathrm{V}}{0.056\,\mathrm{A}}\approx446\,\Omega
$$

再计算 $R_2$：

$$
I_{R2}=I_{R3}+I_{\mathrm{load2}}=56\,\mathrm{mA}+10\,\mathrm{mA}=66\,\mathrm{mA}
$$

$$
R_2=\frac{25\,\mathrm{V}}{0.066\,\mathrm{A}}\approx379\,\Omega
$$

最后计算 $R_1$：

$$
I_{R1}=I_{R2}+I_{\mathrm{load1}}=66\,\mathrm{mA}+50\,\mathrm{mA}=116\,\mathrm{mA}
$$

$$
R_1=\frac{25\,\mathrm{V}}{0.116\,\mathrm{A}}\approx216\,\Omega
$$

_原图还给出以下功率标值：$R_1$ 为 2.9 W，$R_2$ 为 1.7 W，$R_3$ 为 1.4 W，$R_4$ 为 0.4 W，电阻器合计 6.4 W；三个负载分别为 2.5 W、0.25 W、2.5 W，总输入功率标为 11.7 W。图中所选电阻器额定功率分别为 4 W、3 W、3 W、1 W。_

> 译注：按未取整的设计电压、电流，$R_2$ 的功率为 1.65 W，四只电阻器合计 6.35 W，负载合计 5.25 W，总输入功率应为 $100\,\mathrm{V}\times116\,\mathrm{mA}=11.6\,\mathrm{W}$。原图的 11.7 W 来自对部分功率先取近似值再相加。图 2.49、2.50 的额定功率选择，也没有全部满足前文“至少两倍”的经验余量，应结合具体元件和散热条件重新核对。

分压器虽然容易使用，却不具备稳压功能。如果负载电阻改变，或电源电压发生变化，各负载的电压都会受到影响。因此，不宜把这种分压器用于负载变化会显著影响输出的电路。对于需要稳定电压、同时取用较大电流的应用，最好使用稳压器 IC 等有源器件，后面会进一步介绍。
