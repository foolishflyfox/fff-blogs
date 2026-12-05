import { DefaultTheme, defineConfig } from "vitepress";
import { posix } from "path";
import { Transformer } from "markmap-lib";
import { fileURLToPath } from "url";

type SidebarItemX = DefaultTheme.SidebarItem & {
  prefix?: string;
};

// 思维导图支持步骤一
const transformer = new Transformer();
function escapeHtml(unsafe: any) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
////结束思维导图设置/////

/**
 * 添加路径前缀
 */
function addLinkPrefix(
  item: SidebarItemX,
  prefix = "",
): DefaultTheme.SidebarItem {
  if (item.link !== undefined) {
    item.link = posix.join(prefix, item.link);
  }
  let newPrefix = prefix;
  if (item.prefix) {
    newPrefix = posix.join(newPrefix, item.prefix);
    delete item.prefix;
  }
  if (item.items?.length) {
    item.items.forEach((e) => addLinkPrefix(e, newPrefix));
  }
  return item;
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/fff-blogs/",
  title: "My Blogs",
  description: "博客文章内容",
  head: [
    // 设置 favicon
    [
      "link",
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/fff-blogs/favicon.svg",
      },
    ],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    // 导航栏上显示的 Logo，位于站点标题前
    logo: "/favicon.svg",
    // 可以自定义此项以替换导航中的默认站点标题 (应用配置中的 title)
    siteTitle: "fff blogs",
    nav: [
      { text: "首页", link: "/" },
      { text: "读书", link: "/book/overview" },
      { text: "技术", link: "/technology/overview" },
      { text: "生活", link: "/life/overview" },
    ],

    sidebar: {
      "/book/": [
        {
          text: "读书",
          items: [
            { text: "总览", link: "overview" },
            {
              text: "发明家实用电子学",
              prefix: "practical-electronics-for-inventors",
              collapsed: true,
              items: [
                { text: "总览", link: "overview" },
                { text: "第 1 章 电子学导论", link: "chapter_1/" },
                {
                  text: "第 2 章 理论",
                  collapsed: true,
                  items: [
                    {
                      text: "2.1 电子学理论",
                      link: "chapter_2/2_1/",
                    },
                    {
                      text: "2.2 电流",
                      link: "chapter_2/2_2/",
                    },
                    {
                      text: "2.3 电压",
                      link: "chapter_2/2_3/",
                    },
                    {
                      text: "2.4 导电的微观图景（供感兴趣的读者阅读）",
                      link: "chapter_2/2_4/",
                    },
                    {
                      text: "2.5 电阻、电阻率与电导率",
                      link: "chapter_2/2_5/",
                    },
                    {
                      text: "2.6 绝缘体、导体与半导体",
                      link: "chapter_2/2_6/",
                    },
                    {
                      text: "2.7 热与功率",
                      link: "chapter_2/2_7/",
                    },
                    {
                      text: "2.8 热传导与热阻",
                      link: "chapter_2/2_8/",
                    },
                    {
                      text: "2.9 线规",
                      link: "chapter_2/2_9/",
                    },
                    {
                      text: "2.10 地与接地",
                      link: "chapter_2/2_10/",
                    },
                    {
                      text: "2.11 电路",
                      link: "chapter_2/2_11/",
                    },
                    {
                      text: "2.12 欧姆定律与电阻器",
                      link: "chapter_2/2_12/",
                    },
                    {
                      text: "2.13 电压源与电流源",
                      link: "chapter_2/2_13/",
                    },
                    {
                      text: "2.14 测量电压、电流与电阻",
                      link: "chapter_2/2_14/",
                    },
                    {
                      text: "2.15 电池的组合连接",
                      link: "chapter_2/2_15/",
                    },
                    {
                      text: "2.16 开路与短路",
                      link: "chapter_2/2_16/",
                    },
                    {
                      text: "2.17 基尔霍夫定律",
                      link: "chapter_2/2_17/",
                    },
                    {
                      text: "2.18 叠加定理",
                      link: "chapter_2/2_18/",
                    },
                    {
                      text: "2.19 戴维南定理与诺顿定理",
                      link: "chapter_2/2_19/",
                    },
                    {
                      text: "2.20 交流电路",
                      link: "chapter_2/2_20/",
                    },
                    {
                      text: "2.21 交流电与电阻：电压、电流的有效值",
                      link: "chapter_2/2_21/",
                    },
                    {
                      text: "2.22 市电供电",
                      link: "chapter_2/2_22/",
                    },
                    {
                      text: "2.23 电容器",
                      link: "chapter_2/2_23/",
                    },
                    {
                      text: "2.24 电感器",
                      link: "chapter_2/2_24/",
                    },
                    {
                      text: "2.25 复杂电路建模",
                      link: "chapter_2/2_25/",
                    },
                    {
                      text: "2.26 复数",
                      link: "chapter_2/2_26/",
                    },
                    {
                      text: "2.27 正弦电源电路",
                      link: "chapter_2/2_27/",
                    },
                    {
                      text: "2.28 交流电路中的功率",
                      link: "chapter_2/2_28/",
                    },
                    {
                      text: "2.29 戴维南定理的交流形式",
                      link: "chapter_2/2_29/",
                    },
                    {
                      text: "2.30 谐振电路",
                      link: "chapter_2/2_30/",
                    },
                    {
                      text: "2.31 分贝讲解",
                      link: "chapter_2/2_31/",
                    },
                    {
                      text: "2.32 输入阻抗与输出阻抗",
                      link: "chapter_2/2_32/",
                    },
                    {
                      text: "2.33 双端口网络与滤波器",
                      link: "chapter_2/2_33/",
                    },
                    {
                      text: "2.34 暂态电路",
                      link: "chapter_2/2_34/",
                    },
                    {
                      text: "2.35 含周期性非正弦电源的电路",
                      link: "chapter_2/2_35/",
                    },
                    {
                      text: "2.36 非周期性电源",
                      link: "chapter_2/2_36/",
                    },
                    {
                      text: "2.37 SPICE",
                      link: "chapter_2/2_37/",
                    },
                  ],
                },
                {
                  text: "第 3 章 基本电子电路元件",
                  collapsed: false,
                  items: [
                    { text: "3.1 导线、电缆与连接器", link: "chapter_3/3_1/" },
                    { text: "3.2 电池", link: "chapter_3/3_2/" },
                    { text: "3.3 开关", link: "chapter_3/3_3/" },
                    { text: "3.4 继电器", link: "chapter_3/3_4/" },
                    { text: "3.5 电阻器", link: "chapter_3/3_5/" },
                    { text: "3.6 电容器", link: "chapter_3/3_6/" },
                    { text: "3.7 电感器", link: "chapter_3/3_7/" },
                    { text: "3.8 变压器", link: "chapter_3/3_8/" },
                    { text: "3.9 熔断器与断路器", link: "chapter_3/3_9/" },
                  ],
                },
                {
                  text: "第 4 章 半导体",
                  collapsed: false,
                  items: [
                    { text: "4.1 半导体技术", link: "chapter_4/4_1/" },
                    { text: "4.2 二极管", link: "chapter_4/4_2/" },
                    { text: "4.3 晶体管", link: "chapter_4/4_3/" },
                    { text: "4.4 晶闸管", link: "chapter_4/4_4/" },
                    { text: "4.5 瞬态电压抑制器", link: "chapter_4/4_5/" },
                    { text: "4.6 集成电路", link: "chapter_4/4_6/" },
                  ],
                },
                {
                  text: "第 5 章 光电子学",
                  collapsed: false,
                  items: [
                    { text: "5.1 光子简述", link: "chapter_5/5_1/" },
                    { text: "5.2 灯", link: "chapter_5/5_2/" },
                    { text: "5.3 发光二极管", link: "chapter_5/5_3/" },
                    { text: "5.4 光敏电阻", link: "chapter_5/5_4/" },
                    { text: "5.5 光电二极管", link: "chapter_5/5_5/" },
                    { text: "5.6 太阳能电池", link: "chapter_5/5_6/" },
                    { text: "5.7 光电晶体管", link: "chapter_5/5_7/" },
                    { text: "5.8 光控晶闸管", link: "chapter_5/5_8/" },
                    { text: "5.9 光耦合器", link: "chapter_5/5_9/" },
                    { text: "5.10 光纤", link: "chapter_5/5_10/" },
                  ],
                },
                {
                  text: "第 6 章 传感器",
                  collapsed: false,
                  items: [
                    { text: "6.1 基本原理", link: "chapter_6/6_1/" },
                    { text: "6.2 温度", link: "chapter_6/6_2/" },
                    { text: "6.3 接近与触摸", link: "chapter_6/6_3/" },
                    { text: "6.4 运动、力与压力", link: "chapter_6/6_4/" },
                    { text: "6.5 化学量", link: "chapter_6/6_5/" },
                    { text: "6.6 光、辐射、磁与声", link: "chapter_6/6_6/" },
                    { text: "6.7 全球定位系统（GPS）", link: "chapter_6/6_7/" },
                  ],
                },
                {
                  text: "第 7 章 电子学实践",
                  collapsed: false,
                  items: [
                    { text: "7.1 安全", link: "chapter_7/7_1/" },
                    { text: "7.2 电路制作", link: "chapter_7/7_2/" },
                    { text: "7.3 万用表", link: "chapter_7/7_3/" },
                    { text: "7.4 示波器", link: "chapter_7/7_4/" },
                    { text: "7.5 电子实验室", link: "chapter_7/7_5/" },
                  ],
                },
                {
                  text: "第 8 章 运算放大器",
                  collapsed: false,
                  items: [
                    { text: "第 8 章导言", link: "chapter_8/" },
                    { text: "8.1 运算放大器的水流类比", link: "chapter_8/8_1/" },
                    { text: "8.2 运算放大器如何工作（一种“回避细节”的解释）", link: "chapter_8/8_2/" },
                    { text: "8.3 理论", link: "chapter_8/8_3/" },
                    { text: "8.4 负反馈", link: "chapter_8/8_4/" },
                    { text: "8.5 正反馈", link: "chapter_8/8_5/" },
                    { text: "8.6 实际运算放大器的种类", link: "chapter_8/8_6/" },
                    { text: "8.7 运算放大器的规格", link: "chapter_8/8_7/" },
                    { text: "8.8 运算放大器的供电", link: "chapter_8/8_8/" },
                    { text: "8.9 实用注意事项", link: "chapter_8/8_9/" },
                    { text: "8.10 电压与电流失调补偿", link: "chapter_8/8_10/" },
                    { text: "8.11 频率补偿", link: "chapter_8/8_11/" },
                    { text: "8.12 比较器", link: "chapter_8/8_12/" },
                    { text: "8.13 带迟滞的比较器", link: "chapter_8/8_13/" },
                    { text: "8.14 使用单电源比较器", link: "chapter_8/8_14/" },
                    { text: "8.15 窗口比较器", link: "chapter_8/8_15/" },
                    { text: "8.16 电压电平指示器", link: "chapter_8/8_16/" },
                    { text: "8.17 仪表放大器", link: "chapter_8/8_17/" },
                    { text: "8.18 应用", link: "chapter_8/8_18/" },
                  ],
                },
                {
                  text: "第 9 章 滤波器",
                  collapsed: false,
                  items: [
                    { text: "第 9 章导言", link: "chapter_9/" },
                    { text: "9.1 开始设计滤波器前需要了解的事项", link: "chapter_9/9_1/" },
                    { text: "9.2 基本滤波器", link: "chapter_9/9_2/" },
                    { text: "9.3 无源低通滤波器设计", link: "chapter_9/9_3/" },
                    { text: "9.4 关于滤波器类型的说明", link: "chapter_9/9_4/" },
                    { text: "9.5 无源高通滤波器设计", link: "chapter_9/9_5/" },
                    { text: "9.6 无源带通滤波器设计", link: "chapter_9/9_6/" },
                    { text: "9.7 无源陷波滤波器设计", link: "chapter_9/9_7/" },
                    { text: "9.8 有源滤波器设计", link: "chapter_9/9_8/" },
                    { text: "9.9 集成滤波电路", link: "chapter_9/9_9/" },
                  ],
                },
                {
                  text: "第 10 章 振荡器与定时器",
                  collapsed: false,
                  items: [
                    { text: "第 10 章导言", link: "chapter_10/" },
                    { text: "10.1 RC 张弛振荡器", link: "chapter_10/10_1/" },
                    { text: "10.2 555 定时器集成电路", link: "chapter_10/10_2/" },
                    { text: "10.3 压控振荡器", link: "chapter_10/10_3/" },
                    { text: "10.4 文氏桥与双 T 振荡器", link: "chapter_10/10_4/" },
                    { text: "10.5 LC 振荡器（正弦振荡器）", link: "chapter_10/10_5/" },
                    { text: "10.6 晶体振荡器", link: "chapter_10/10_6/" },
                    { text: "10.7 微控制器振荡器", link: "chapter_10/10_7/" },
                  ],
                },
                {
                  text: "第 11 章 稳压器与电源",
                  collapsed: false,
                  items: [
                    { text: "第 11 章导言", link: "chapter_11/" },
                    { text: "11.1 稳压器集成电路", link: "chapter_11/11_1/" },
                    { text: "11.2 几种稳压器应用概览", link: "chapter_11/11_2/" },
                    { text: "11.3 变压器", link: "chapter_11/11_3/" },
                    { text: "11.4 整流器封装", link: "chapter_11/11_4/" },
                    { text: "11.5 几种简单电源", link: "chapter_11/11_5/" },
                    { text: "11.6 减小纹波的技术要点", link: "chapter_11/11_6/" },
                    { text: "11.7 补充说明", link: "chapter_11/11_7/" },
                    { text: "11.8 开关稳压电源", link: "chapter_11/11_8/" },
                    { text: "11.9 开关模式电源（SMPS）", link: "chapter_11/11_9/" },
                    { text: "11.10 市售电源的封装形式", link: "chapter_11/11_10/" },
                    { text: "11.11 电源制作", link: "chapter_11/11_11/" },
                  ],
                },
                {
                  text: "第 12 章 数字电子学",
                  collapsed: false,
                  items: [
                    { text: "第 12 章导览", link: "chapter_12/" },
                    { text: "12.1 数字电子学基础", link: "chapter_12/12_1/" },
                    { text: "12.2 逻辑门", link: "chapter_12/12_2/" },
                    { text: "12.3 组合逻辑器件", link: "chapter_12/12_3/" },
                    { text: "12.4 逻辑系列", link: "chapter_12/12_4/" },
                    { text: "12.5 逻辑集成电路的供电与测试", link: "chapter_12/12_5/" },
                    { text: "12.6 时序逻辑", link: "chapter_12/12_6/" },
                    { text: "12.7 计数器集成电路", link: "chapter_12/12_7/" },
                    { text: "12.8 移位寄存器", link: "chapter_12/12_8/" },
                    { text: "12.9 模拟／数字接口", link: "chapter_12/12_9/" },
                    { text: "12.10 显示器", link: "chapter_12/12_10/" },
                    { text: "12.11 存储器件", link: "chapter_12/12_11/" },
                  ],
                },
                {
                  text: "第 13 章 微控制器",
                  collapsed: false,
                  items: [
                    { text: "第 13 章导言", link: "chapter_13/" },
                    { text: "13.1 微控制器的基本结构", link: "chapter_13/13_1/" },
                    { text: "13.2 微控制器示例", link: "chapter_13/13_2/" },
                    { text: "13.3 评估板与开发板", link: "chapter_13/13_3/" },
                    { text: "13.4 Arduino", link: "chapter_13/13_4/" },
                    { text: "13.5 与微控制器连接的接口", link: "chapter_13/13_5/" },
                  ],
                },
                {
                  text: "第 14 章 可编程逻辑",
                  collapsed: false,
                  items: [
                    { text: "第 14 章导言", link: "chapter_14/" },
                    { text: "14.1 可编程逻辑", link: "chapter_14/14_1/" },
                    { text: "14.2 现场可编程门阵列（FPGA）", link: "chapter_14/14_2/" },
                    { text: "14.3 ISE 与 Elbert V2", link: "chapter_14/14_3/" },
                    { text: "14.4 Elbert 2 开发板", link: "chapter_14/14_4/" },
                    { text: "14.5 下载资源", link: "chapter_14/14_5/" },
                    { text: "14.6 绘制 FPGA 逻辑设计图", link: "chapter_14/14_6/" },
                    { text: "14.7 Verilog", link: "chapter_14/14_7/" },
                    { text: "14.8 用 Verilog 描述 FPGA 设计", link: "chapter_14/14_8/" },
                    { text: "14.9 模块化设计", link: "chapter_14/14_9/" },
                    { text: "14.10 仿真", link: "chapter_14/14_10/" },
                    { text: "14.11 VHDL", link: "chapter_14/14_11/" },
                  ],
                },
              ],
            },
            {
              text: "软件架构",
              prefix: "architecture",
              collapsed: false,
              items: [
                {
                  text: "软件设计: 从专业到卓越",
                  link: "software-design",
                },
                {
                  text: "构建之法: 现代软件工程第四版",
                  link: "construction-method",
                },
              ],
            },
            {
              text: "HTML5 Canvas 核心技术",
              prefix: "html5-canvas",
              collapsed: true,
              items: [
                { text: "预览", link: "overview" },
                { text: "基础知识", link: "01-essentials" },
                { text: "绘制", link: "02-drawing" },
                { text: "文本", link: "03-text" },
                { text: "图像与视频", link: "04-image-and-video" },
                { text: "动画", link: "05-animation" },
                { text: "精灵", link: "06-sprite" },
                { text: "新特性", link: "new-features" },
              ],
            },
          ],
        },
      ].map((e) => addLinkPrefix(e, "/book")),
      "/technology/": [
        {
          text: "技术",
          items: [
            { text: "总览", link: "overview" },
            {
              text: "跟月影学可视化",
              prefix: "visualization-yueying",
              collapsed: true,
              items: [
                { text: "开篇词", link: "opening-verse" },
                { text: "01.可视化的四种方式", link: "01-visualize-ways" },
                { text: "02.Canvas 绘图", link: "02-canvas-draw" },
                { text: "03.SVG 绘图", link: "03-svg-draw" },
              ],
            },
            {
              text: "现代计算机图形学入门",
              prefix: "games101",
              collapsed: true,
              items: [
                { text: "概览", link: "overview" },
                {
                  text: "计算机视觉概述",
                  link: "01-overview-of-computer-graphics",
                },
                {
                  text: "线性代数",
                  link: "02-review-of-linear-algebra",
                },
              ],
            },
            {
              text: "FUXA 教程",
              prefix: "fuxa",
              collapsed: true,
              items: [
                { text: "概览", link: "overview" },
                { text: "开始", link: "get-start" },
              ],
            },
          ],
        },
      ].map((e) => addLinkPrefix(e, "/technology")),
      "/life/": [
        {
          text: "生活",
          items: [{ text: "总览", link: "overview" }],
        },
      ].map((e) => addLinkPrefix(e, "/life")),
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/vuejs/vitepress" },
    ],
  },
  markdown: {
    // true: 全部显示; false: 全部不显示; number: 只有代码行数 ≥ 该值时才显示
    lineNumbers: true,
    // 全局设置自定义标题
    container: {
      tipLabel: "提示",
      warningLabel: "警告",
      dangerLabel: "危险",
      infoLabel: "信息",
      detailsLabel: "详细信息",
    },
    math: true,
    config: (md) => {
      // 思维导图支持步骤二
      const temp = md.renderer.rules.fence?.bind(md.renderer.rules)!;
      md.renderer.rules.fence = (tokens, idx, options, env, slf) => {
        const token = tokens[idx];
        if (token.info === "mindmap") {
          try {
            const { root } = transformer.transform(token.content.trim());
            return `<svg class="markmap-svg" data-json='${escapeHtml(
              JSON.stringify(root),
            )}'></svg>`;
          } catch (ex) {
            return `<pre>${ex}</pre>`;
          }
        }
        return temp(tokens, idx, options, env, slf);
      };
      ////结束思维导图设置////
    },
  },
  vite: {
    server: {
      // 设置服务端口号
      port: 5088,
      // 允许局域网访问
      host: true,
    },
    resolve: {
      alias: {
        // 指定 docs 表示的根目录为 docs
        "@docs": fileURLToPath(new URL("../", import.meta.url)),
      },
    },
  },
  ignoreDeadLinks: [
    // 以 http://localhost 开始的 url，不检查是否为 dead link
    /^http:\/\/localhost/,
  ],
});
