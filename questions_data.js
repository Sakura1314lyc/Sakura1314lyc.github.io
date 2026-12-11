// Auto-generated 240 High-Frequency Digital Logic Single-Choice Bank
window.CHAPTER_META = [
  {
    "id": "ch1",
    "code": "01",
    "name": "数制与编码",
    "shortName": "数制与编码",
    "color": "#C83223"
  },
  {
    "id": "ch2",
    "code": "02",
    "name": "逻辑代数与卡诺图",
    "shortName": "逻辑代数",
    "color": "#2563EB"
  },
  {
    "id": "ch3",
    "code": "03",
    "name": "逻辑门电路",
    "shortName": "逻辑门电路",
    "color": "#0F766E"
  },
  {
    "id": "ch4",
    "code": "04",
    "name": "组合逻辑与 MSI 器件",
    "shortName": "组合与MSI",
    "color": "#7C3AED"
  },
  {
    "id": "ch5",
    "code": "05",
    "name": "触发器与转换",
    "shortName": "集成触发器",
    "color": "#B45309"
  },
  {
    "id": "ch6",
    "code": "06",
    "name": "时序电路与计数器",
    "shortName": "时序计数器",
    "color": "#DC2626"
  },
  {
    "id": "ch7",
    "code": "07",
    "name": "555 脉冲与波形电路",
    "shortName": "555脉冲",
    "color": "#0369A1"
  },
  {
    "id": "ch8",
    "code": "08",
    "name": "AHDL 语言与应用",
    "shortName": "AHDL应用",
    "color": "#4338CA"
  }
];

window.QUESTIONS = [
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "数字信号与设计方法",
    "stem": "与模拟信号相比，数字信号具有一系列显著优点，下列叙述中<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "取值离散，抗干扰能力强",
      "B": "易于长期存储和加密处理",
      "C": "更容易受外界噪声干扰，传输失真严重",
      "D": "易于实现高精度运算与大规模集成"
    },
    "ans": "C",
    "explain": {
      "point": "绪论·数字信号特点",
      "logic": "数字信号只有 0/1 两种离散电平，具有很强的抗干扰与再生能力。",
      "trap": "2021 真题高频干扰项：“易受干扰”是模拟信号的缺点，非数字信号特点。"
    },
    "id": 1,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "自顶而下设计",
    "stem": "借助 EDA 工具、硬件描述语言（HDL）和可编程逻辑器件进行现代数字系统设计，属于哪种设计方法？（　）",
    "diagram": null,
    "opts": {
      "A": "纯手工分立元件搭接法",
      "B": "仅靠硬件焊接迭代法",
      "C": "自顶而下（Top-Down）设计方法",
      "D": "自底而上（Bottom-Up）试凑法"
    },
    "ans": "C",
    "explain": {
      "point": "绪论·现代数字系统设计",
      "logic": "现代数字系统从系统行为级逐层向下综合细化，属于自顶而下（Top-Down）方法。",
      "trap": "传统 SSI/MSI 纯硬件试凑才属于“自底而上（Bottom-Up）”。"
    },
    "id": 2,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "十进制转十六进制",
    "stem": "将十进制数 <span class='m'>(53.375)<sub>10</sub></span> 转换为十六进制数，正确结果是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>(35.3)<sub>16</sub></span>",
      "B": "<span class='m'>(35.6)<sub>16</sub></span>",
      "C": "<span class='m'>(25.6)<sub>16</sub></span>",
      "D": "<span class='m'>(33.6)<sub>16</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "进制转换·基数乘除法",
      "logic": "整数 53 = 3×16 + 5 → 35；小数 0.375×16 = 6.0 → .6，合并得 (35.6)<sub>16</sub>。",
      "trap": "易错把小数 0.375 直接写成 .3，务必“小数乘基取整”！"
    },
    "id": 3,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "十进制转二进制",
    "stem": "将十进制数 <span class='m'>(29.625)<sub>10</sub></span> 转换为二进制数和十六进制数，依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>(11101.101)<sub>2</sub></span>、<span class='m'>(1D.A)<sub>16</sub></span>",
      "B": "<span class='m'>(11101.101)<sub>2</sub></span>、<span class='m'>(1D.5)<sub>16</sub></span>",
      "C": "<span class='m'>(11101.110)<sub>2</sub></span>、<span class='m'>(1D.C)<sub>16</sub></span>",
      "D": "<span class='m'>(11011.101)<sub>2</sub></span>、<span class='m'>(1B.A)<sub>16</sub></span>"
    },
    "ans": "A",
    "explain": {
      "point": "二↔十六直接转换",
      "logic": "29=16+8+4+1=(11101)<sub>2</sub>，0.625=0.5+0.125=(0.101)<sub>2</sub>；以小数点为界 4 位分组补 0：<code>0001 1101.1010</code> = (1D.A)<sub>16</sub>。",
      "trap": "小数部分向右补 0！<code>.101</code> 补成 <code>.1010</code>=A，绝不是 <code>.0101</code>=5！"
    },
    "id": 4,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "二八十六互转",
    "stem": "将二进制数 <code>(1011101.11)<sub>2</sub></code> 转换为八进制数，正确结果是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>(135.3)<sub>8</sub></span>",
      "B": "<span class='m'>(135.6)<sub>8</sub></span>",
      "C": "<span class='m'>(272.6)<sub>8</sub></span>",
      "D": "<span class='m'>(135.14)<sub>8</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "二↔八 3 位分组",
      "logic": "以小数点为界每 3 位分组补 0：<code>001 011 101 . 110</code> = (135.6)<sub>8</sub>。",
      "trap": "小数 <code>.11</code> 右补 0 为 <code>.110</code>=6，若误向左补 0 会错选 A。"
    },
    "id": 5,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "R进制转十进制",
    "stem": "三进制数 <span class='m'>(2022)<sub>3</sub></span> 对应的十进制数和八进制数分别是（　）。",
    "diagram": null,
    "opts": {
      "A": "62、76",
      "B": "68、104",
      "C": "58、72",
      "D": "62、74"
    },
    "ans": "A",
    "explain": {
      "point": "按权展开（PPT原例）",
      "logic": "2×27 + 0×9 + 2×3 + 2×1 = 54 + 6 + 2 = 62；62 = 7×8 + 6 = (76)<sub>8</sub>。",
      "trap": "按权展开最低位权是 R<sup>0</sup>=1，注意不要把位数算错。"
    },
    "id": 6,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "易错陷阱",
    "topic": "等精度小数转换",
    "stem": "将 3 位十进制小数转换为二进制小数，若要保证转换后精度不低于原精度，至少应保留几位二进制小数？（　）",
    "diagram": null,
    "opts": {
      "A": "10 位",
      "B": "8 位",
      "C": "9 位",
      "D": "12 位"
    },
    "ans": "A",
    "explain": {
      "point": "等精度转换公式",
      "logic": "由 <span class='m'>j ≥ i·(lg α / lg β) = 3×(lg 10 / lg 2) ≈ 3×3.322 = 9.97</span>，向上取整得 10 位。",
      "trap": "切忌四舍五入或向下取整，必须“向上取最小整数”才能保证不丢精度！"
    },
    "id": 7,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "易错陷阱",
    "topic": "等精度小数转换",
    "stem": "将 4 位十进制小数转换为十六进制小数并保证等精度转换，至少应保留几位十六进制小数？（　）",
    "diagram": null,
    "opts": {
      "A": "2 位",
      "B": "3 位",
      "C": "4 位",
      "D": "5 位"
    },
    "ans": "C",
    "explain": {
      "point": "等精度转换公式（PPT原题）",
      "logic": "<span class='m'>j ≥ 4×(lg 10 / lg 16) = 4 / 1.204 ≈ 3.32</span>，向上取整得 4 位。",
      "trap": "1 位十六进制对应 4 位二进制，3 位仅相当于 12 位二进制（<13.29），不够！"
    },
    "id": 8,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "8位补码范围与0",
    "stem": "在 8 位带符号二进制补码（最高位为符号位）中，数字 <code>0</code> 的表示形式有几种？能表示的最小负数是？（　）",
    "diagram": null,
    "opts": {
      "A": "2 种、−127",
      "B": "1 种、−127",
      "C": "1 种、−128",
      "D": "2 种、−128"
    },
    "ans": "C",
    "explain": {
      "point": "补码核心特征",
      "logic": "补码仅有 1 个 0（<code>00000000</code>），数值位 n=7，表示范围 <span class='m'>−2<sup>7</sup>～+(2<sup>7</sup>−1)</span> 即 −128～+127。",
      "trap": "<code>10000000</code> 在原码中是 −0，在补码中被用来表示 −128！"
    },
    "id": 9,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "负数原反补码",
    "stem": "在 8 位带符号机器数中，十进制数 <span class='m'>−45</span> 的原码、反码、补码依次是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>10101101</code>、<code>01010010</code>、<code>01010011</code>",
      "B": "<code>10101101</code>、<code>11010010</code>、<code>11010011</code>",
      "C": "<code>10101101</code>、<code>11010011</code>、<code>11010010</code>",
      "D": "<code>00101101</code>、<code>11010010</code>、<code>11010011</code>"
    },
    "ans": "B",
    "explain": {
      "point": "负数原反补转换",
      "logic": "45 = 32+8+4+1 = (0101101)<sub>2</sub>，符号位 1 → 原码 <code>10101101</code> → 数值位取反得反码 <code>11010010</code> → 加 1 得补码 <code>11010011</code>。",
      "trap": "注意：求反码、补码时符号位 <code>1</code> 保持不变，绝不可把符号位也取反！"
    },
    "id": 10,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "易错陷阱",
    "topic": "补码还原真值",
    "stem": "已知某 8 位带符号二进制补码为 <code>11001100</code>，则其对应的十进制真值是（　）。",
    "diagram": null,
    "opts": {
      "A": "−52",
      "B": "+204",
      "C": "−51",
      "D": "−76"
    },
    "ans": "A",
    "explain": {
      "point": "补码的补码为原码",
      "logic": "最高位为 1 是负数；右起第一个 1 左边数值位取反得原码 <code>10110100</code>，数值 32+16+4=52，真值 −52。",
      "trap": "速算技巧：负数原码↔补码双向通用“从右找第一个 1，其左数值位取反”！"
    },
    "id": 11,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "反码vs补码进位",
    "stem": "关于机器数反码与补码加法运算的进位处理，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "两者最高符号位产生的自然进位均应直接丢弃",
      "B": "反码加法符号位进位须循环加到最低位；补码加法符号位进位直接丢弃",
      "C": "补码加法符号位进位须循环加到最低位；反码加法符号位进位直接丢弃",
      "D": "两者运算时符号位均不参与加法运算"
    },
    "ans": "B",
    "explain": {
      "point": "反码与补码加法法则",
      "logic": "反码模为 <span class='m'>2<sup>n+1</sup>−1</span>，高位进位需“循环加到最低位”；补码模为 <span class='m'>2<sup>n+1</sup></span>，高位进位自然丢弃。",
      "trap": "2020/23/24 真题必考辨析，切勿把反码的循环进位张冠李戴给补码！"
    },
    "id": 12,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "原反补综合辨析",
    "stem": "下列关于 8 位带符号数原码、反码、补码的叙述中，<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "原码运算时符号位可直接参与加法运算",
      "B": "补码的补码等于原码，反码的反码等于原码",
      "C": "原码和反码都存在两个 <code>0</code> 的编码",
      "D": "正数的原码、反码、补码完全相同"
    },
    "ans": "A",
    "explain": {
      "point": "原码特点",
      "logic": "原码直观，但符号位不能直接参与运算，必须先判别两数同号还是异号。",
      "trap": "反码、补码才支持符号位直接参与运算，把减法转化为加法。"
    },
    "id": 13,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "8421BCD与二进制",
    "stem": "无符号二进制数 <code>1111</code> 对应的十进制数，用 8421 BCD 码表示应为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0011 0101</code>",
      "B": "<code>0001 0100</code>",
      "C": "<code>1111</code>",
      "D": "<code>0001 0101</code>"
    },
    "ans": "D",
    "explain": {
      "point": "2025真题原题·8421BCD",
      "logic": "(1111)<sub>2</sub> = 15，按十位 1（<code>0001</code>）和个位 5（<code>0101</code>）分别编码得 <code>0001 0101</code>。",
      "trap": "<code>1111</code> 在 8421 BCD 中属于非法伪码（1010～1111 均为伪码）！"
    },
    "id": 14,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "BCD码与有权性",
    "stem": "在 8421 码、5421 码、余 3 码、格雷码四种常用编码中，<span class='b'>不属于</span> BCD 码的是（　）；属于 BCD 码但<span class='b'>无权</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "余 3 码、格雷码",
      "B": "5421 码、余 3 码",
      "C": "格雷码、5421 码",
      "D": "格雷码、余 3 码"
    },
    "ans": "D",
    "explain": {
      "point": "老师期末重点必考辨析",
      "logic": "8421、5421、2421、余 3 码均为 BCD 码；其中余 3 码无固定位权；格雷码是非 BCD 无权可靠性码。",
      "trap": "高频送分题：记住“余 3 是无权 BCD，格雷非 BCD 也无权”。"
    },
    "id": 15,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "对9自补码",
    "stem": "下列编码中，一定具备“对 9 自补性”（即按位取反即得 9 的补数）的是（　）。",
    "diagram": null,
    "opts": {
      "A": "余 3 码",
      "B": "格雷码",
      "C": "5421 BCD 码",
      "D": "8421 BCD 码"
    },
    "ans": "A",
    "explain": {
      "point": "自补性判定",
      "logic": "余 3 码有效码为 <code>0011～1100</code>，首尾对称互补（如 0=<code>0011</code> 与 9=<code>1100</code> 互反），天然对 9 自补。",
      "trap": "注：2421 码 4 种方案中仅方案 3/4 对 9 自补，8421 和 5421 均不自补。"
    },
    "id": 16,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "8421BCD加法修正",
    "stem": "用 8421 BCD 码进行十进制加法 <code>0111 + 0101</code>（即 7 + 5）时，直接二进制相加的结果应如何修正才能得到正确 8421 BCD 码？（　）",
    "diagram": null,
    "opts": {
      "A": "加 <code>0110</code>（+6），得 <code>0001 0010</code>",
      "B": "减 <code>0011</code>（−3），得 <code>1001</code>",
      "C": "无需修正，直接为 <code>1100</code>",
      "D": "加 <code>0011</code>（+3），得 <code>1111</code>"
    },
    "ans": "A",
    "explain": {
      "point": "8421 BCD 运算修正",
      "logic": "<code>0111+0101=1100</code> 落入伪码区 1010～1111，必须加 6（<code>+0110</code>）得 <code>1 0010</code>，即 <code>0001 0010</code>（12）。",
      "trap": "8421 加法口诀：产生进位或落入伪码区，一律 +6！"
    },
    "id": 17,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "易错陷阱",
    "topic": "余3码加法修正",
    "stem": "用余 3 码进行两位十进制数相加时，某一位相加后若<span class='b'>没有产生进位</span>，则该位结果应（　）；若<span class='b'>产生了进位</span>，则应（　）。",
    "diagram": null,
    "opts": {
      "A": "减 3、加 3",
      "B": "加 3、减 3",
      "C": "加 6、减 3",
      "D": "不修正、加 6"
    },
    "ans": "A",
    "explain": {
      "point": "余 3 码运算修正",
      "logic": "两个余 3 码相加自带 +6：无进位时多了一个 3 故减 3（<code>−0011</code>）；有进位时进走 16（多走 6）还缺 3 故加 3（<code>+0011</code>）。",
      "trap": "切忌和 8421 码混记！口诀：余 3“无进减 3，有进加 3”。"
    },
    "id": 18,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "二进制转格雷码",
    "stem": "将 4 位二进制数 <code>1101</code> 转换为典型格雷码，正确结果是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0101</code>",
      "B": "<code>1010</code>",
      "C": "<code>1011</code>",
      "D": "<code>1110</code>"
    },
    "ans": "C",
    "explain": {
      "point": "二进制→格雷码公式",
      "logic": "最高位不变 <span class='m'>G<sub>3</sub>=1</span>，其余 <span class='m'>G<sub>i</sub>=B<sub>i+1</sub>⊕B<sub>i</sub></span>：1⊕1=0, 1⊕0=1, 0⊕1=1 → <code>1011</code>。",
      "trap": "注意“相邻两位二进制异或”，千万别和格→二（用已求出的二进制高位异或）混淆！"
    },
    "id": 19,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "高频必考",
    "topic": "格雷码转二进制",
    "stem": "将 4 位典型格雷码 <code>1010</code> 转换为自然二进制数，正确结果是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1111</code>",
      "B": "<code>1000</code>",
      "C": "<code>1101</code>",
      "D": "<code>1100</code>"
    },
    "ans": "D",
    "explain": {
      "point": "格雷码→二进制公式",
      "logic": "<span class='m'>B<sub>3</sub>=G<sub>3</sub>=1</span>，<span class='m'>B<sub>2</sub>=B<sub>3</sub>⊕G<sub>2</sub>=1⊕0=1</span>，<span class='m'>B<sub>1</sub>=B<sub>2</sub>⊕G<sub>1</sub>=1⊕1=0</span>，<span class='m'>B<sub>0</sub>=B<sub>1</sub>⊕G<sub>0</sub>=0⊕0=0</span> → <code>1100</code>。",
      "trap": "反验：1100 转格雷 → 1, 1⊕1=0, 1⊕0=1, 0⊕0=0 = 1010，完全正确！"
    },
    "id": 20,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "格雷码特性",
    "stem": "下列关于典型格雷码特征的描述中，<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "具有反射对称性，可通过 n−1 位格雷码镜像递推生成",
      "B": "任意相邻两个代码之间仅有一位不同（汉明距离为 1）",
      "C": "具有循环性：最大数与全 0 之间也仅相差 1 位",
      "D": "是带权 8421 编码的改进形式，可直接进行算术加减运算"
    },
    "ans": "D",
    "explain": {
      "point": "格雷码四大特性",
      "logic": "格雷码具备汉明距=1、循环性、反射性、递归性，能防止多比特翻转毛刺。",
      "trap": "格雷码是无权码、非 BCD 码，不能直接做算术加减！"
    },
    "id": 21,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "tag": "真题同型",
    "topic": "奇偶校验与汉明码",
    "stem": "对 4 位二进制信息 <code>1011</code> 末尾添加 1 位<span class='b'>偶校验位</span>后得到（　）；与奇偶校验码相比，汉明码的核心优势是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>10111</code>；能检错且能自动纠正 1 位错误",
      "B": "<code>10110</code>；能检出所有偶数个错误",
      "C": "<code>10111</code>；不需要增加任何冗余校验位",
      "D": "<code>10110</code>；能检错且能自动纠正 1 位错误"
    },
    "ans": "A",
    "explain": {
      "point": "可靠性编码三层次",
      "logic": "<code>1011</code> 有 3 个 1（奇），偶校验须使总 1 数为偶故补 1 得 <code>10111</code>；奇偶校验仅检奇数个错且不能纠错，汉明码可检错并自动纠 1 位错。",
      "trap": "纠错一定是以增加冗余位/硬件为代价的（C 错）。"
    },
    "id": 22,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "十进制小数转二进制",
    "tag": "高频必考",
    "stem": "将十进制小数 <span class='m'>(0.6875)<sub>10</sub></span> 转换为等值的二进制数，其精确结果为（ ）。",
    "opts": {
      "A": "<span class='m'>(0.1001)<sub>2</sub></span>",
      "B": "<span class='m'>(0.1011)<sub>2</sub></span>",
      "C": "<span class='m'>(0.1010)<sub>2</sub></span>",
      "D": "<span class='m'>(0.1101)<sub>2</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "十进制小数转二进制“乘 2 取整、顺序排列”",
      "logic": "0.6875×2=1.375(1)，0.375×2=0.75(0)，0.75×2=1.5(1)，0.5×2=1.0(1)；也可直接拆权：0.5+0.125+0.0625=1/2+1/8+1/16=0.6875，即 0.1011。",
      "trap": "小数部分取整结果是从上到下“顺序”写出，切勿与整数部分的“除 2 逆序”搞混。"
    },
    "id": 23,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "十六进制与八进制互转",
    "tag": "高频必考",
    "stem": "十六进制数 <span class='m'>(3B.4)<sub>16</sub></span> 转换为等值的八进制数，结果是（ ）。",
    "opts": {
      "A": "<span class='m'>(75.1)<sub>8</sub></span>",
      "B": "<span class='m'>(35.2)<sub>8</sub></span>",
      "C": "<span class='m'>(73.4)<sub>8</sub></span>",
      "D": "<span class='m'>(73.2)<sub>8</sub></span>"
    },
    "ans": "D",
    "explain": {
      "point": "以二进制为桥梁实现 16 进制与 8 进制互转",
      "logic": "(3B.4)16 = (0011 1011 . 0100)2；以小数点为界每 3 位分组：整数 111 011 = 73，小数 010 000 = 2，得 (73.2)8。",
      "trap": "小数部分分组必须从小数点向右每 3 位补 0，不能把 .4 直接当成八进制 .4。"
    },
    "id": 24,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "8位补码加法溢出判别",
    "tag": "易错陷阱",
    "stem": "在 8 位二进制补码运算中，下列哪一组加法运算会发生<b>溢出</b>（结果超出 8 位补码表示范围）？（ ）",
    "opts": {
      "A": "<span class='m'>(+85) + (+60)</span>",
      "B": "<span class='m'>(-64) + (-64)</span>",
      "C": "<span class='m'>(+85) + (-60)</span>",
      "D": "<span class='m'>(-85) + (+60)</span>"
    },
    "ans": "A",
    "explain": {
      "point": "8 位补码数值范围 [-128, +127] 与同号溢出判据",
      "logic": "+85 + 60 = +145 > +127，两正数相加符号位变负（10010001），发生正溢出；而 (-64)+(-64) = -128 恰好落在 [-128, +127] 下界内，不溢出。",
      "trap": "很多人误以为 -128 会溢出！切记 8 位补码可表示 -128（10000000），正界只有 +127。"
    },
    "id": 25,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "8位补码减法实算",
    "tag": "真题同型",
    "stem": "采用 8 位二进制补码计算 <span class='m'>(+27) - (+42)</span>，其运算结果的 8 位补码形式为（ ）。",
    "opts": {
      "A": "<code>11110001</code>",
      "B": "<code>00001111</code>",
      "C": "<code>10001111</code>",
      "D": "<code>11110000</code>"
    },
    "ans": "A",
    "explain": {
      "point": "补码减法转补码加法：[X - Y]补 = [X]补 + [-Y]补",
      "logic": "真值结果为 -15；+15 = 00001111，按位取反加 1 得 [-15]补 = 11110001（验证：[+27]补 00011011 + [-42]补 11010110 = 11110001）。",
      "trap": "10001111 是 -15 的原码，11110000 是 -15 的反码，注意题目问的是补码。"
    },
    "id": 26,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "2421与5421BCD码对比",
    "tag": "易错陷阱",
    "stem": "关于常见 4 位 BCD 编码，下列说法中<b>正确</b>的是（ ）。",
    "opts": {
      "A": "余 3 码每个码字各位均有固定位权，权重之和为 12",
      "B": "2421 码是有权码且为对 9 自补码；余 3 码是无权码但也是对 9 自补码",
      "C": "格雷码属于有权 BCD 码，可直接按位权相加求十进制值",
      "D": "5421 码与 8421 码均属于对 9 自补码"
    },
    "ans": "B",
    "explain": {
      "point": "常用编码的有权性、无权性与对 9 自补性分类",
      "logic": "2421 码（5~9 取高段 1011~1111）与余 3 码均满足“互为 9 的补数则码字按位取反”；8421 码与 5421 码虽有权，但不是自补码。",
      "trap": "不要把“有权”和“自补”混为一谈：余 3 码无权却自补，8421 码有权却不自补。"
    },
    "id": 27,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "BCD码与纯二进制位宽对比",
    "tag": "高频必考",
    "stem": "若需表示范围在 <span class='m'>0～999</span> 内的任意三位十进制整数，采用 <b>8421 BCD 码</b> 和 <b>纯二进制码</b> 分别至少需要（ ）位二进制代码。",
    "opts": {
      "A": "12 位、10 位",
      "B": "9 位、10 位",
      "C": "12 位、12 位",
      "D": "10 位、10 位"
    },
    "ans": "A",
    "explain": {
      "point": "BCD 码按位 4 bit 编码 vs 纯二进制按总态数 2^n 编码",
      "logic": "8421 BCD 每位十进制占 4 bit，3 位十进制需 3×4 = 12 位；纯二进制需满足 2^n ≥ 1000，2^10 = 1024 ≥ 1000，故至少 10 位。",
      "trap": "BCD 码每 4 位存在 6 个伪码（1010~1111）冗余，因此相同数值范围比纯二进制多占位数。"
    },
    "id": 28,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "奇偶校验位构造",
    "tag": "高频必考",
    "stem": "现有一组 7 位有效数据 <code>1011010</code>，若采用<b>偶校验</b>方案在最高位前加 1 位校验位 <span class='mi'>P</span>，则 <span class='mi'>P</span> 应取（ ），此时该 8 位编码（ ）。",
    "opts": {
      "A": "<code>1</code>；只能检出偶数个位错",
      "B": "<code>1</code>；只能检出奇数个位错，不能自动纠错",
      "C": "<code>0</code>；能检出任意位错并纠正 1 位错",
      "D": "<code>0</code>；只能检出奇数个位错，不能自动纠错"
    },
    "ans": "D",
    "explain": {
      "point": "偶校验定义与奇偶校验检错局限",
      "logic": "1011010 中已有 4 个 1（偶数个），为使总 1 数为偶数，偶校验位 P = 0。奇偶校验码最小码距 d = 2，只能检出奇数个位错，无法发现偶数个位错也不能纠错。",
      "trap": "偶校验是指加上校验位后整个码字中“1 的总个数为偶数”，不是指数据中 0 的个数。"
    },
    "id": 29,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch1",
    "topic": "汉明码校验位数计算",
    "tag": "真题同型",
    "stem": "为了对 8 位有效信息位构建能纠正 1 位错误的<b>汉明校验码</b>，按照 <span class='m'>2<sup>k</sup> ≥ m + k + 1</span> 原则，至少需要增加（ ）位校验位。",
    "opts": {
      "A": "4 位",
      "B": "5 位",
      "C": "2 位",
      "D": "3 位"
    },
    "ans": "A",
    "explain": {
      "point": "汉明纠错码校验位个数不等式",
      "logic": "m = 8，代入试算：k = 3 时 2^3 = 8 < 8+3+1 = 12（不够）；k = 4 时 2^4 = 16 ≥ 8+4+1 = 13（满足），故至少需 4 位校验位（构成 (12, 8) 汉明码）。",
      "trap": "公式右侧的 “+1” 代表“全码无错”这一种状态，漏掉 +1 在临界点会算错。"
    },
    "id": 30,
    "chapterName": "数制与编码",
    "chapterShort": "数制与编码"
  },
  {
    "chapter": "ch2",
    "tag": "真题同型",
    "topic": "逻辑函数表示法",
    "stem": "下列逻辑描述方法中，<span class='b'>不属于</span>组合逻辑函数五大基本表示方法的是（　）。",
    "diagram": null,
    "opts": {
      "A": "真值表",
      "B": "波形图",
      "C": "卡诺图",
      "D": "状态转换图"
    },
    "ans": "D",
    "explain": {
      "point": "逻辑函数五大描述法",
      "logic": "五大表示法：真值表、逻辑表达式、逻辑图、波形图、卡诺图。",
      "trap": "状态转换图仅用于时序逻辑电路，23/24 真题高频原题！"
    },
    "id": 31,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "真题同型",
    "topic": "多变量异或",
    "stem": "关于多变量逻辑异或运算 <span class='m'>A<sub>1</sub>⊕A<sub>2</sub>⊕…⊕A<sub>n</sub></span> 的结论，正确的是（　）。",
    "diagram": null,
    "opts": {
      "A": "只要有一个变量为 <code>1</code>，结果就为 <code>1</code>",
      "B": "若有奇数个变量为 <code>1</code>，则结果为 <code>1</code>",
      "C": "若有奇数个变量为 <code>0</code>，则结果为 <code>1</code>",
      "D": "若有偶数个变量为 <code>1</code>，则结果为 <code>1</code>"
    },
    "ans": "B",
    "explain": {
      "point": "多变量异或规律",
      "logic": "异或满足结合律与交换律，每两个 1 抵消为 0，故奇数个 1 时结果为 1。",
      "trap": "23/24 真题原题！记住“多变量异或=奇 1 为 1”。"
    },
    "id": 32,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "真题同型",
    "topic": "多变量同或",
    "stem": "计算 4 变量同或运算 <span class='m'>0⊙1⊙0⊙1</span> 与 3 变量同或运算 <span class='m'>1⊙0⊙0</span> 的结果，依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1</code>、<code>0</code>",
      "B": "<code>0</code>、<code>0</code>",
      "C": "<code>1</code>、<code>1</code>",
      "D": "<code>0</code>、<code>1</code>"
    },
    "ans": "C",
    "explain": {
      "point": "多变量同或规律",
      "logic": "多变量同或铁律：偶数个 0 时结果为 1！前者含 2 个 0 → <code>1</code>；后者含 2 个 0 → <code>1</code>。",
      "trap": "大坑！3 变量同或等于 3 变量异或（奇 1 为 1 = 偶 0 为 1），不可盲目认为多变量同或恒等于异或取反！"
    },
    "id": 33,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "异或同或恒等式",
    "stem": "下列关于异或（⊕）与同或（⊙）的基本恒等式中，<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>A⊙A = 1</span>",
      "B": "<span class='m'>A⊕1 = <span class='ov'>A</span></span>",
      "C": "<span class='m'>A⊕A = 1</span>",
      "D": "<span class='m'>A⊙0 = <span class='ov'>A</span></span>"
    },
    "ans": "C",
    "explain": {
      "point": "异或/同或恒等式",
      "logic": "异或相异为 1、相同为 0，故 <span class='m'>A⊕A = 0</span>（<span class='m'>A⊕<span class='ov'>A</span> = 1</span>）。",
      "trap": "快速口诀：异或 1 取反、异或 0 不变；同或 0 取反、同或 1 不变。"
    },
    "id": 34,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "国标门图形符号",
    "stem": "在国标逻辑门图形符号中，矩形框内分别标注 <code>&amp;</code>、<code>≥1</code>、<code>=1</code>、<code>=</code> 的逻辑门依次是（　）。",
    "diagram": null,
    "opts": {
      "A": "与门、或门、同或门、异或门",
      "B": "与门、或门、异或门、同或门",
      "C": "与非门、或非门、异或门、同或门",
      "D": "或门、与门、异或门、同或门"
    },
    "ans": "B",
    "explain": {
      "point": "国标逻辑符号",
      "logic": "国标规定：与 <code>&amp;</code>、或 <code>≥1</code>、异或 <code>=1</code>（有且仅有一个输入为 1）、同或 <code>=</code>（输入全相同）。",
      "trap": "带输出小圆圈才是与非/或非门，切勿看漏圆圈！"
    },
    "id": 35,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "易错陷阱",
    "topic": "逻辑代数无消去律",
    "stem": "已知逻辑代数等式 <span class='m'>AB = AC</span>，则下列推论中必定成立的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>B = C</span>",
      "B": "<span class='m'>A + B = A + C</span>",
      "C": "<span class='m'>B + C = 1</span>",
      "D": "以上三个推论均不一定成立"
    },
    "ans": "D",
    "explain": {
      "point": "逻辑代数无除法",
      "logic": "逻辑代数没有除法与消去律：当 <span class='m'>A=0</span> 时，<span class='m'>B,C</span> 可任意不等（如 B=0, C=1 时 AB=AC=0 但 A+B≠A+C）。",
      "trap": "只有同时满足 <span class='m'>AB=AC</span> 且 <span class='m'>A+B=A+C</span> 时，才能推出 <span class='m'>B=C</span>！"
    },
    "id": 36,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "第二分配律与吸收律",
    "stem": "下列逻辑代数公式中，普通代数不成立但在逻辑代数中<span class='b'>成立</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>A + BC = (A+B)(A+C)</span>",
      "B": "<span class='m'>(A+B)+C = A+(B+C)</span>",
      "C": "<span class='m'>AB = BA</span>",
      "D": "<span class='m'>A(B+C) = AB + AC</span>"
    },
    "ans": "A",
    "explain": {
      "point": "逻辑代数特有公式",
      "logic": "展开右侧：(A+B)(A+C) = AA + AC + AB + BC = A(1+C+B) + BC = A + BC。",
      "trap": "第二分配律是将“与或式”化为“或与式”的必备工具。"
    },
    "id": 37,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "真题同型",
    "topic": "吸收律与摩根律",
    "stem": "逻辑函数 <span class='m'>F = A<span class='ov'>B</span> + <span class='ov'>A</span>B + AB</span> 的最简与或式是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>A⊕B</span>",
      "B": "<span class='m'><span class='ov'>A</span> + B</span>",
      "C": "<span class='m'>A + B</span>",
      "D": "<span class='m'>A + <span class='ov'>B</span></span>"
    },
    "ans": "C",
    "explain": {
      "point": "23/24 真题原题·代数化简",
      "logic": "<span class='m'>F = A(<span class='ov'>B</span>+B) + <span class='ov'>A</span>B = A + <span class='ov'>A</span>B = A + B</span>。",
      "trap": "也可直接看缺项：仅缺 <span class='m'><span class='ov'>A</span><span class='ov'>B</span></span>，故 <span class='m'>F = <span class='ov'><span class='ov'>A</span><span class='ov'>B</span></span> = A + B</span>！"
    },
    "id": 38,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "真题同型",
    "topic": "代数化简秒杀",
    "stem": "逻辑函数 <span class='m'>F = ABC + <span class='ov'>A</span> + <span class='ov'>B</span> + <span class='ov'>C</span></span> 的最简结果是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1</code>",
      "B": "<span class='m'><span class='ov'>A</span> + <span class='ov'>B</span> + <span class='ov'>C</span></span>",
      "C": "<span class='m'>ABC</span>",
      "D": "<code>0</code>"
    },
    "ans": "A",
    "explain": {
      "point": "23/24 真题原题·互补律",
      "logic": "由摩根律 <span class='m'><span class='ov'>A</span>+<span class='ov'>B</span>+<span class='ov'>C</span> = <span class='ov'>ABC</span></span>，故 <span class='m'>F = ABC + <span class='ov'>ABC</span> = 1</span>。",
      "trap": "一眼看穿摩根反向合并，1 秒锁定恒为 1！"
    },
    "id": 39,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "包含律/冗余项定理",
    "stem": "利用逻辑代数包含律（冗余项定理）化简 <span class='m'>F = <span class='ov'>A</span><span class='ov'>B</span>C + AD + BD + CDEFG</span>，最简与或式为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>A</span><span class='ov'>B</span>C + AD + BD</span>",
      "B": "<span class='m'><span class='ov'>A</span><span class='ov'>B</span>C + AD + BD + CD</span>",
      "C": "<span class='m'>A + B + C</span>",
      "D": "<span class='m'>AD + BD + CDEFG</span>"
    },
    "ans": "A",
    "explain": {
      "point": "2025真题核心技巧",
      "logic": "令 <span class='m'>X = A+B</span>，则 <span class='m'>F = <span class='ov'>X</span>C + XD + CDEFG</span>；由包含律 <span class='m'><span class='ov'>X</span>C + XD</span> 吸收 <span class='m'>CD</span>，而 <span class='m'>CDEFG ⊆ CD</span> 被整体吞并！",
      "trap": "见到超长项 <code>CDEFG</code> 必考包含律整体吸收！"
    },
    "id": 40,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "易错陷阱",
    "topic": "PPT特色·尾部变换",
    "stem": "陈老师授课 PPT 中专门用红框强调的“尾部变换”公式是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>AB</span> = <span class='ov'>A</span> + <span class='ov'>B</span></span>",
      "B": "<span class='m'>A·<span class='ov'>B</span> = A·<span class='ov'>AB</span></span>",
      "C": "<span class='m'>A + <span class='ov'>A</span>B = A + B</span>",
      "D": "<span class='m'>AB + <span class='ov'>A</span>C + BC = AB + <span class='ov'>A</span>C</span>"
    },
    "ans": "B",
    "explain": {
      "point": "第 2 讲 PPT 红框公式",
      "logic": "展开右侧：<span class='m'>A·<span class='ov'>AB</span> = A(<span class='ov'>A</span>+<span class='ov'>B</span>) = A<span class='ov'>A</span> + A<span class='ov'>B</span> = A<span class='ov'>B</span></span>。",
      "trap": "该公式直接用于 4 只二输入与非门实现异或门！"
    },
    "id": 41,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "反演规则",
    "stem": "运用反演规则求逻辑函数 <span class='m'>F = A + <span class='ov'>B</span>C</span> 的反函数 <span class='m'><span class='ov'>F</span></span>，正确结果是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>A</span>(B + <span class='ov'>C</span>)</span>",
      "B": "<span class='m'><span class='ov'>A</span> + B<span class='ov'>C</span></span>",
      "C": "<span class='m'><span class='ov'>A</span>B + <span class='ov'>C</span></span>",
      "D": "<span class='m'>A(<span class='ov'>B</span> + C)</span>"
    },
    "ans": "A",
    "explain": {
      "point": "反演规则·优先级括号",
      "logic": "反演规则：<code>·↔+</code>、<code>0↔1</code>、原反互换，且<span class='r'>保持原“先与后或”优先级（与变或添括号）</span>，得 <span class='m'><span class='ov'>A</span>·(B+<span class='ov'>C</span>)</span>。",
      "trap": "漏加括号会错选 C，这是反演规则头号失分坑！"
    },
    "id": 42,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "易错陷阱",
    "topic": "对偶规则与长非号",
    "stem": "已知 <span class='m'>F = <span class='ov'>A + B</span> + C</span>，运用对偶规则直接求出的对偶式 <span class='m'>F'</span> 为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>AB</span>·C</span>",
      "B": "<span class='m'><span class='ov'><span class='ov'>A</span><span class='ov'>B</span></span>·<span class='ov'>C</span></span>",
      "C": "<span class='m'>(<span class='ov'>A</span>+<span class='ov'>B</span>)·C</span>",
      "D": "<span class='m'><span class='ov'>A+B</span>·C</span>"
    },
    "ans": "A",
    "explain": {
      "point": "C第4讲随堂原题·对偶规则",
      "logic": "对偶规则：<code>·↔+</code>、<code>0↔1</code>、<span class='r'>变量不变、多变量长非号不动</span>，故 <span class='m'><span class='ov'>A+B</span></span> 变为 <span class='m'><span class='ov'>AB</span></span>，整体为 <span class='m'><span class='ov'>AB</span>·C</span>。",
      "trap": "B 选项误把变量也取反了（混成了反演规则）。"
    },
    "id": 43,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "反演vs对偶核心区别",
    "stem": "关于反演规则与对偶规则的异同，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "两者都需要把原变量与反变量互换",
      "B": "反演规则把原变量与反变量互换，对偶规则保持变量本身不变；两者均须保持运算优先级且长非号不动",
      "C": "使用对偶规则时必须把公共长非号拆掉",
      "D": "若逻辑等式 <span class='m'>F = G</span> 成立，则 <span class='m'>F' = <span class='ov'>G</span></span>"
    },
    "ans": "B",
    "explain": {
      "point": "三大基本规则对比",
      "logic": "反演=“全变”求 <span class='m'><span class='ov'>F</span></span>；对偶=“变量不变”求 <span class='m'>F'</span>，且若 <span class='m'>F=G</span> 则 <span class='m'>F'=G'</span>（可使公式证明减半）。",
      "trap": "D 错：等式两边取对偶得 <span class='m'>F'=G'</span>，不是 <span class='m'><span class='ov'>G</span></span>。"
    },
    "id": 44,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "易错陷阱",
    "topic": "最小项定义",
    "stem": "在三变量 <span class='m'>A, B, C</span> 构成的逻辑函数中，下列乘积项中属于合法标准最小项的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>AB</span>",
      "B": "<span class='m'><span class='ov'>AB</span>C</span>",
      "C": "<span class='m'><span class='ov'>A</span>B<span class='ov'>C</span></span>",
      "D": "<span class='m'>A<span class='ov'>B</span>BC</span>"
    },
    "ans": "C",
    "explain": {
      "point": "第 5 讲随堂测验原题",
      "logic": "最小项必须包含全部 n 个变量，每个变量以原变量或反变量出现且仅出现一次，不含多变量长非号。",
      "trap": "A 缺变量 C，B 含长非号，D 变量 B 重复出现！"
    },
    "id": 45,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "最小项编号顺序",
    "stem": "在四变量逻辑函数 <span class='m'>F(A, B, C, D)</span> 中，最小项 <span class='m'>m<sub>11</sub></span> 对应的乘积项是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>A<span class='ov'>B</span>C<span class='ov'>D</span></span>",
      "B": "<span class='m'>A<span class='ov'>B</span>CD</span>",
      "C": "<span class='m'><span class='ov'>A</span>BCD</span>",
      "D": "<span class='m'>AB<span class='ov'>C</span>D</span>"
    },
    "ans": "B",
    "explain": {
      "point": "最小项编号规则",
      "logic": "11 = (1011)<sub>2</sub>，按原变量取 1、反变量取 0 且高位在左（ABCD），得 <span class='m'>A<span class='ov'>B</span>CD</span>。",
      "trap": "最大项才是原取 0 反取 1，切忌把最小项和最大项记反！"
    },
    "id": 46,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "易错陷阱",
    "topic": "最小项五大性质坑",
    "stem": "关于 4 变量逻辑函数的标准最小项，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "共有 16 个最小项",
      "B": "任意两个最小项相与（之积）的结果恒为 <code>0</code>",
      "C": "全部 16 个最小项之和恒为 <code>1</code>",
      "D": "每个最小项共有 4 个逻辑相邻项"
    },
    "ans": "B",
    "explain": {
      "point": "第 5 讲随堂测验必杀坑！",
      "logic": "B 漏了“不同”二字！当两个最小项相同时 <span class='m'>m<sub>i</sub>·m<sub>i</sub> = m<sub>i</sub> ≠ 0</span>，只有任意两个<span class='r'>不同</span>最小项之积才恒为 0。",
      "trap": "本题为老师 PPT 随堂测验原题，审题必须紧盯“不同”二字！"
    },
    "id": 47,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "最小项相邻数",
    "stem": "在 5 变量逻辑函数中，最小项总个数以及每个最小项拥有的逻辑相邻项个数分别是（　）。",
    "diagram": null,
    "opts": {
      "A": "32 个、4 个",
      "B": "16 个、5 个",
      "C": "25 个、5 个",
      "D": "32 个、5 个"
    },
    "ans": "D",
    "explain": {
      "point": "最小项性质",
      "logic": "n 变量共有 <span class='m'>2<sup>n</sup>=32</span> 个最小项，改变任意 1 位即得一个相邻项，故每个最小项有 n=5 个相邻项。",
      "trap": "23/24 真题原题变式，切勿误答“每个最小项仅 2 个相邻项”。"
    },
    "id": 48,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "展开标准最小项式",
    "stem": "逻辑函数 <span class='m'>F(A, B, C) = A<span class='ov'>B</span> + <span class='ov'>A</span>C</span> 的标准最小项之和表达式为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>∑m(0, 2, 6, 7)</span>",
      "B": "<span class='m'>∑m(1, 3, 5, 7)</span>",
      "C": "<span class='m'>∑m(1, 3, 4, 5)</span>",
      "D": "<span class='m'>∑m(1, 2, 4, 5)</span>"
    },
    "ans": "C",
    "explain": {
      "point": "最小项展开法",
      "logic": "<span class='m'>A<span class='ov'>B</span> = 10X → m<sub>4</sub>, m<sub>5</sub></span>；<span class='m'><span class='ov'>A</span>C = 0X1 → m<sub>1</sub>, m<sub>3</sub></span>，合并得 ∑m(1,3,4,5)。",
      "trap": "用“缺省位取 0/1 填二进制”法，5 秒直出不出错！"
    },
    "id": 49,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "反函数最小项",
    "stem": "已知三变量逻辑函数 <span class='m'>F(A, B, C) = ∑m(0, 2, 3, 6)</span>，则其反函数 <span class='m'><span class='ov'>F</span></span> 的标准最小项之和为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>∑m(0, 2, 3, 6)</span>",
      "B": "<span class='m'>∑m(1, 4, 5, 7)</span>",
      "C": "<span class='m'>∑m(2, 4, 5, 7)</span>",
      "D": "<span class='m'>∑m(1, 3, 5, 7)</span>"
    },
    "ans": "B",
    "explain": {
      "point": "最小项性质 5",
      "logic": "3 变量全集为 0～7，反函数等于原函数缺失的全部最小项之和，即 ∑m(1,4,5,7)。",
      "trap": "同时满足 <span class='m'>F + <span class='ov'>F</span> = ∑m(0..7) = 1</span>。"
    },
    "id": 50,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "最大项与最小项",
    "stem": "关于组合逻辑函数的标准形式，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "代数化简得到的最简与或式与真值表一样都是唯一的",
      "B": "最小项 <span class='m'>m<sub>i</sub></span> 与同编号最大项 <span class='m'>M<sub>i</sub></span> 相等",
      "C": "任意组合逻辑函数都可唯一表示为最小项之和或最大项之积",
      "D": "全部最大项之和恒为 <code>0</code>"
    },
    "ans": "C",
    "explain": {
      "point": "2020 真题填空·标准式",
      "logic": "任何组合函数可唯一表示为最小项之和（标准与或式）或最大项之积（标准或与式）。",
      "trap": "同编号 <span class='m'><span class='ov'>m<sub>i</sub></span> = M<sub>i</sub></span>（互补非相等）；全部最大项之积恒为 0；化简结果不唯一！"
    },
    "id": 51,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "易错陷阱",
    "topic": "化简结果唯一性",
    "stem": "下列关于逻辑函数化简结果唯一性的说法中，<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "最简与或式、真值表、卡诺图逻辑化简式三者均唯一",
      "B": "卡诺图法化简结果唯一，代数法化简结果不唯一",
      "C": "代数法与卡诺图法化简得到的最简与或式都可能不唯一",
      "D": "代数法化简结果唯一，卡诺图法化简结果不唯一"
    },
    "ans": "C",
    "explain": {
      "point": "第 5 讲随堂测验原题",
      "logic": "最简与或式标准下，同一函数可能存在多种等效最优圈法，故代数法和卡诺图法化简结果均不唯一。",
      "trap": "唯一的是：真值表、卡诺图（填入的 0/1 分布）、标准最小项式。"
    },
    "id": 52,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "卡诺图行列与消元",
    "stem": "在四变量卡诺图中，行列编码必须按（　）排列；一个包含 4 个相邻 <code>1</code> 的矩形包围圈能消去（　）个变量。",
    "diagram": null,
    "opts": {
      "A": "格雷码 <code>00,01,11,10</code>；3 个",
      "B": "自然二进制 <code>00,01,10,11</code>；2 个",
      "C": "格雷码 <code>00,01,11,10</code>；2 个",
      "D": "8421 BCD 码；4 个"
    },
    "ans": "C",
    "explain": {
      "point": "卡诺图构造与合并",
      "logic": "卡诺图按格雷码 <code>00, 01, 11, 10</code> 保证相邻格仅 1 位不同；含 <span class='m'>2<sup>k</sup></span> 格的圈消去 k 个变量（4=2<sup>2</sup> 消 2 变量）。",
      "trap": "画图写错 <code>11</code> 和 <code>10</code> 列序是考场头号惨案！"
    },
    "id": 53,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "真题同型",
    "topic": "卡诺图画圈硬件含义",
    "stem": "用卡诺图化简逻辑函数时，画包围圈遵循“能大则大、能少则少、重复有新、一个不漏”，其中“能大则大”的硬件意义是（　）。",
    "diagram": null,
    "opts": {
      "A": "使每个包围圈对应的与门输入端个数最少",
      "B": "使或门输入端个数最多",
      "C": "使圈内包含的无关项越多越好",
      "D": "使总与门个数最多"
    },
    "ans": "A",
    "explain": {
      "point": "2021 真题原题",
      "logic": "圈越大，消去的变量越多，该乘积项保留的文字越少，对应单个与门的输入端个数最少。",
      "trap": "“能少则少”才对应与门个数最少与或门输入端最少。"
    },
    "id": 54,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "卡诺图三种相邻性",
    "stem": "在 5 变量及以上多变量卡诺图中，逻辑相邻性包含哪三种形式？（　）",
    "diagram": null,
    "opts": {
      "A": "仅相接、相对两种",
      "B": "相接、对角、相交三种",
      "C": "仅几何相邻一种",
      "D": "相接、相对、相重三种"
    },
    "ans": "D",
    "explain": {
      "point": "C第4讲 PPT p.20",
      "logic": "三种相邻性：相接（几何相邻）、相对（上下/左右/四角相对）、相重（5 变量以上以对称轴折叠重合）。",
      "trap": "对角线上的两格相差 2 位，绝不逻辑相邻！"
    },
    "id": 55,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "tag": "高频必考",
    "topic": "约束无关项与圈0",
    "stem": "用卡诺图化简带约束条件 <span class='m'>A<span class='ov'>B</span> + ABC = 0</span> 的函数时，标为无关项 <code>d</code> 的方格应满足（　）；若题目要求最简<span class='b'>或与式</span>，最便捷的方法是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>A<span class='ov'>B</span>+ABC = 1</span>；圈 <code>0</code> 求反函数再两边取反",
      "B": "<span class='m'>A<span class='ov'>B</span>+ABC = 0</span>；圈 <code>0</code> 求反函数再两边取反",
      "C": "<span class='m'>A<span class='ov'>B</span>+ABC = 1</span>；必须把所有 <code>d</code> 单独画圈",
      "D": "<span class='m'>A<span class='ov'>B</span>+ABC = 0</span>；圈 <code>1</code> 后直接相加"
    },
    "ans": "A",
    "explain": {
      "point": "约束无关项与最简或与式",
      "logic": "约束式 =0 意味着令其 =1 的组合永不出现故标 <code>d</code>（绝不单独圈 d）；求最简或与式先圈 <code>0</code> 得 <span class='m'><span class='ov'>F</span></span> 最简与或式，再两边取反化乘积括号式。",
      "trap": "2020 + 2021 双真题考点合并！"
    },
    "id": 56,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "四变量含无关项卡诺图（与或式）",
    "tag": "真题同型",
    "diagram": "kmap_4var_dc",
    "stem": "如上图所示为含无关项（<code>×</code>）的四变量逻辑函数卡诺图，利用无关项化简后，其<b>最简与或式</b>为（ ）。",
    "opts": {
      "A": "<span class='m'><span class='ov'>C</span> + BC<span class='ov'>D</span></span>",
      "B": "<span class='m'><span class='ov'>C</span> + B<span class='ov'>D</span></span>",
      "C": "<span class='m'><span class='ov'>C</span> + <span class='ov'>B</span><span class='ov'>D</span></span>",
      "D": "<span class='m'><span class='ov'>C</span> + AB<span class='ov'>D</span></span>"
    },
    "ans": "B",
    "explain": {
      "point": "卡诺图善用无关项合并 8 格圈与 4 格圈",
      "logic": "左侧两列 CD=00、01 共 8 格全部为 1 或 ×，合并为 8 格大圈得 C'；剩下两个 1（m6、m14）与 m4(1)、m12(×) 组成 4 格圈得 BD'，故 F = C' + BD'。",
      "trap": "无关项 × 不必强行全圈入，但凡能把 2 格扩成 4 格或 8 格就一定要用上！"
    },
    "id": 57,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "四变量含无关项卡诺图（圈0法）",
    "tag": "真题同型",
    "diagram": "kmap_4var_dc",
    "stem": "对上图所示的同一卡诺图，若采用<b>“圈 0 法”</b>求其<b>最简或与式</b>，所得结果应为（ ）。",
    "opts": {
      "A": "<span class='m'>(<span class='ov'>C</span> + <span class='ov'>D</span>)(B + <span class='ov'>C</span>)</span>",
      "B": "<span class='m'>(<span class='ov'>C</span> + D)(<span class='ov'>B</span> + <span class='ov'>C</span>)</span>",
      "C": "<span class='m'>(C + D)(<span class='ov'>B</span> + C)</span>",
      "D": "<span class='m'>(<span class='ov'>C</span> + <span class='ov'>D</span>)(A + B + <span class='ov'>C</span>)</span>"
    },
    "ans": "A",
    "explain": {
      "point": "卡诺图圈 0 求反函数 F' 再反演得最简或与式",
      "logic": "圈 0（含可利用的 ×）：CD=11 一整列 4 个 0 得 CD；m2(0), m3(0), m10(×), m11(0) 组成 4 格 0 圈得 B'C。故 F' = CD + B'C，两边取反得 F = (C'+D')(B+C')。",
      "trap": "圈 0 时漏掉利用 m10 处的 × 会误把 (m2, m3) 圈成 2 格项 A'B'C，结果不够最简。"
    },
    "id": 58,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "卡诺图相切判别静态1险象",
    "tag": "高频必考",
    "diagram": "kmap_hazard",
    "stem": "如上图所示逻辑函数 <span class='m'>F = <span class='ov'>A</span>B + AC</span> 的卡诺图，当输入变量满足下列哪种条件时，电路可能出现<b>静态 1 型险象</b>？（ ）",
    "opts": {
      "A": "<span class='m'>B = 1, C = 1</span> 且 <span class='m'>A</span> 发生跳变时",
      "B": "<span class='m'>A = 0, C = 1</span> 且 <span class='m'>B</span> 发生跳变时",
      "C": "<span class='m'>B = 0, C = 0</span> 且 <span class='m'>A</span> 发生跳变时",
      "D": "<span class='m'>A = 1, B = 1</span> 且 <span class='m'>C</span> 发生跳变时"
    },
    "ans": "A",
    "explain": {
      "point": "卡诺图上两个相邻 1 格分属不同包围圈（相切）必有静态 1 险象",
      "logic": "当 B=1, C=1 时，表达式退化为 F = A' + A，由于反相器延迟，A 在 0↔1 跳变瞬间可能产生短暂负尖脉冲（静态 1 险象），正好对应图中 m3(011) 与 m7(111) 相切边界。",
      "trap": "出现静态 1 险象的变量一定是相切两格之间发生变化的那一个变量（此处为 A）。"
    },
    "id": 59,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "卡诺图加冗余项消除险象",
    "tag": "真题同型",
    "diagram": "kmap_hazard",
    "stem": "为彻底消除上图函数 <span class='m'>F = <span class='ov'>A</span>B + AC</span> 中的静态 1 型险象，应在原最简与或式中增加哪一个<b>冗余乘积项</b>？（ ）",
    "opts": {
      "A": "<span class='m'><span class='ov'>A</span>C</span>",
      "B": "<span class='m'>AB</span>",
      "C": "<span class='m'><span class='ov'>B</span><span class='ov'>C</span></span>",
      "D": "<span class='m'>BC</span>"
    },
    "ans": "D",
    "explain": {
      "point": "卡诺图跨接相切边界（即包含律冗余项）消险",
      "logic": "将相切的两个 1 格 m3(011) 与 m7(111) 用新包围圈 BC 框在一起，得 F = A'B + AC + BC。当 B=C=1 时 BC 恒为 1，把输出稳稳钳在高电平。",
      "trap": "从代数化简看 BC 是冗余项，但在消除冒险时恰恰必须刻意保留该冗余项。"
    },
    "id": 60,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "卡诺图8格圈消元规律",
    "tag": "高频必考",
    "stem": "在 4 变量逻辑函数的卡诺图中，若 8 个相邻的最小项组成一个矩形包围圈，则该包围圈对应的最简乘积项中包含（ ）个变量。",
    "opts": {
      "A": "4 个",
      "B": "1 个",
      "C": "3 个",
      "D": "2 个"
    },
    "ans": "B",
    "explain": {
      "point": "n 变量卡诺图 2^k 格圈消去 k 个变量，保留 n - k 个变量",
      "logic": "4 变量卡诺图（n=4），8 = 2^3 格圈可消去 k = 3 个变量，最终只剩下 4 - 3 = 1 个单变量。",
      "trap": "审题看清问的是“消去几个变量（3个）”还是“保留/包含几个变量（1个）”。"
    },
    "id": 61,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "与非-与非形式转换",
    "tag": "高频必考",
    "stem": "将最简与或式 <span class='m'>F = AB + <span class='ov'>C</span>D</span> 变换为等价的<b>与非-与非</b>表达式，正确的结果是（ ）。",
    "opts": {
      "A": "<span class='m'><span class='ov'><span class='ov'>A</span><span class='ov'>B</span> · C<span class='ov'>D</span></span></span>",
      "B": "<span class='m'><span class='ov'><span class='ov'>AB</span> · <span class='ov'><span class='ov'>C</span>D</span></span></span>",
      "C": "<span class='m'><span class='ov'>(A+B)(<span class='ov'>C</span>+D)</span></span>",
      "D": "<span class='m'><span class='ov'>AB</span> + <span class='ov'><span class='ov'>C</span>D</span></span>"
    },
    "ans": "B",
    "explain": {
      "point": "与或式两次取反直接得与非-与非式",
      "logic": "F = AB + C'D = ((AB + C'D)')' = ((AB)' · (C'D)')'，两级门全部直接换成与非门，硬件门数最少。",
      "trap": "二次取反只展开内层反号（把 + 变为 · 并在各乘积项上加反号），外层总反号必须保留！"
    },
    "id": 62,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "或非-或非形式化简步骤",
    "tag": "高频必考",
    "stem": "若要求用最少的<b>或非门</b>（二级或非-或非结构）实现某组合逻辑函数 <span class='mi'>F</span>，最直接高效的设计路线是（ ）。",
    "opts": {
      "A": "先展开成全部最小项之和，再用摩根律逐项展开",
      "B": "在卡诺图上圈 <code>1</code> 求最简与或式，再直接将所有门改为或非门",
      "C": "求函数对偶式，再将与门替换为或非门",
      "D": "在卡诺图上圈 <code>0</code> 求最简或与式，再两次取反变为或非-或非式"
    },
    "ans": "D",
    "explain": {
      "point": "与或式 ↔ 与非-与非；或与式 ↔ 或非-或非",
      "logic": "由摩根律 (X+Y)(Z+W) = ((X+Y)' + (Z+W)')'，或与式经两次取反即可直接对应两级或非门；而圈 0 法正是求最简或与式的捷径。",
      "trap": "千万别把圈 1 得到的与或式直接套或非门，那会多出大量反相级。"
    },
    "id": 63,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "最小项之和与最大项之积互补",
    "tag": "真题同型",
    "stem": "已知三变量逻辑函数 <span class='m'>F(A,B,C) = ∑m(0, 2, 5, 7)</span>，则其等价的标准<b>最大项之积</b>形式为（ ）。",
    "opts": {
      "A": "<span class='m'>∏M(2, 4, 5, 6)</span>",
      "B": "<span class='m'>∏M(0, 2, 5, 7)</span>",
      "C": "<span class='m'>∏M(1, 3, 4, 6)</span>",
      "D": "<span class='m'>∏M(0, 1, 3, 4)</span>"
    },
    "ans": "C",
    "explain": {
      "point": "同一函数的 ∑m 下标集合与 ∏M 下标集合互为补集",
      "logic": "三变量共有 0~7 共 8 个编号，原函数最小项取 {0, 2, 5, 7}，则剩下的 {1, 3, 4, 6} 即为其标准最大项编号：F = ∏M(1, 3, 4, 6)。",
      "trap": "注意区分：F 的最小项补集等于 F 的最大项集合，同时也等于反函数 F' 的最小项集合！"
    },
    "id": 64,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "异或运算分配律辨析",
    "tag": "易错陷阱",
    "stem": "在逻辑代数运算中，下列关于异或（<span class='m'>⊕</span>）的恒等式中<b>成立</b>的是（ ）。",
    "opts": {
      "A": "<span class='m'>(A ⊕ B) ⊕ A = 0</span>",
      "B": "<span class='m'>A(B ⊕ C) = AB ⊕ AC</span>",
      "C": "<span class='m'>A + (B ⊕ C) = (A + B) ⊕ (A + C)</span>",
      "D": "<span class='m'>A ⊕ B = <span class='ov'>A</span> ⊕ B</span>"
    },
    "ans": "B",
    "explain": {
      "point": "与运算对异或满足分配律，或运算对异或不对等",
      "logic": "展开验证：A(B⊕C) = A(B'C + BC') = AB'C + ABC' = (AB)'(AC) + (AB)(AC)' = AB ⊕ AC。而当 A=1, B=1, C=0 时，A+(B⊕C)=1，(A+B)⊕(A+C)=1⊕1=0，故或对异或不分配。",
      "trap": "(A⊕B)⊕A = B 而非 0；只有 A⊕A = 0。"
    },
    "id": 65,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "包含律与吸收律综合化简",
    "tag": "高频必考",
    "stem": "运用逻辑代数基本公式化简函数 <span class='m'>F = AB + <span class='ov'>A</span>C + BC + BCD</span>，其最简与或式为（ ）。",
    "opts": {
      "A": "<span class='m'>AB + <span class='ov'>A</span>C + D</span>",
      "B": "<span class='m'>AB + BC</span>",
      "C": "<span class='m'><span class='ov'>A</span>C + BC</span>",
      "D": "<span class='m'>AB + <span class='ov'>A</span>C</span>"
    },
    "ans": "D",
    "explain": {
      "point": "吸收律（BC + BCD = BC）与包含律（AB + A'C + BC = AB + A'C）联用",
      "logic": "先由吸收律消去 BCD：BC + BCD = BC；再由包含律（冗余项定理）消去 BC：AB + A'C + BC = AB + A'C。",
      "trap": "遇到含 3 项以上的和式，先找能吸收的长项，再盯准一对互补因子 A 与 A' 找冗余项。"
    },
    "id": 66,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "反演规则实战求反函数",
    "tag": "真题同型",
    "stem": "已知逻辑函数 <span class='m'>F = A(B + <span class='ov'>C</span>) + <span class='ov'>D</span></span>，直接应用反演规则求其反函数 <span class='m'><span class='ov'>F</span></span>，结果为（ ）。",
    "opts": {
      "A": "<span class='m'>(A + B<span class='ov'>C</span>)<span class='ov'>D</span></span>",
      "B": "<span class='m'><span class='ov'>A</span> + <span class='ov'>B</span>C · D</span>",
      "C": "<span class='m'>(<span class='ov'>A</span> + B<span class='ov'>C</span>)D</span>",
      "D": "<span class='m'>(<span class='ov'>A</span> + <span class='ov'>B</span>C)D</span>"
    },
    "ans": "D",
    "explain": {
      "point": "反演规则三要素：与或互换、原反互换、严守先与后或括号",
      "logic": "原式运算顺序为 [A · (B + C')] + D'。应用反演规则：·↔+，原↔反，并保留外层括号，得 [A' + (B' · C)] · D = (A' + B'C)D。",
      "trap": "若漏掉最外层括号写成 A' + B'CD，运算顺序被破坏，结果完全错误！"
    },
    "id": 67,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch2",
    "topic": "多输出逻辑函数化简目标",
    "tag": "高频必考",
    "stem": "设计多输出组合逻辑电路（例如同时输出 <span class='m'>F<sub>1</sub>, F<sub>2</sub></span>）进行卡诺图联合化简时，正确的指导原则是（ ）。",
    "opts": {
      "A": "只能用圈 0 法，不能用圈 1 法",
      "B": "追求所有输出函数共享后的<b>总乘积项数最少</b>，不必强求单个输出各自最简",
      "C": "必须先分别将每个输出函数化为绝对最简，再各自独立连线",
      "D": "多个输出函数的卡诺图包围圈严禁出现重叠共享"
    },
    "ans": "B",
    "explain": {
      "point": "多输出组合电路联合化简的共享思想",
      "logic": "在 PLA/多输出门电路中，有时某输出刻意放弃更大的圈而改选两个输出共有的小圈，能省掉整个与门，从而使总硬件成本最低。",
      "trap": "“局部各自最简”不一定等于“全局门数最少”，这是多输出化简的经典考点。"
    },
    "id": 68,
    "chapterName": "逻辑代数与卡诺图",
    "chapterShort": "逻辑代数"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "三极管开关区域",
    "stem": "双极型三极管在数字逻辑电路中作为开关使用时，其工作区域是（　）；决定开关最高速度的关闭时间 <span class='m'>t<sub>off</sub></span> 中占主要部分的是（　）。",
    "diagram": null,
    "opts": {
      "A": "饱和区与截止区、下降时间 <span class='m'>t<sub>f</sub></span>",
      "B": "饱和区与截止区、存储时间 <span class='m'>t<sub>s</sub></span>",
      "C": "截止区与放大区、延迟时间 <span class='m'>t<sub>d</sub></span>",
      "D": "放大区与饱和区、上升时间 <span class='m'>t<sub>r</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "半导体开关动态特性",
      "logic": "开关管工作于饱和区（相当于闭合）与截止区（相当于断开）；<span class='m'>t<sub>off</sub>=t<sub>s</sub>+t<sub>f</sub></span> 中存储时间 <span class='m'>t<sub>s</sub></span> 占主要部分。",
      "trap": "2018 真题高频考点！开启时间 <span class='m'>t<sub>on</sub>=t<sub>d</sub>+t<sub>r</sub></span> 较小，关闭时间 <span class='m'>t<sub>off</sub></span> 较大。"
    },
    "id": 69,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "二极管反向恢复时间",
    "stem": "二极管作为开关元件使用时，其开关速度主要取决于（　）；为保证可靠开关，输入脉冲的周期 <span class='mi'>T</span> 一般应满足（　）。",
    "diagram": null,
    "opts": {
      "A": "正向导通时间、<span class='m'>T ≥ 2t<sub>re</sub></span>",
      "B": "反向恢复时间 <span class='m'>t<sub>re</sub></span>、<span class='m'>T ≥ 10t<sub>re</sub></span>",
      "C": "上升时间 <span class='m'>t<sub>r</sub></span>、<span class='m'>T ≥ 5t<sub>r</sub></span>",
      "D": "存储时间 <span class='m'>t<sub>s</sub></span>、<span class='m'>T ≥ 100t<sub>s</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "第 5 讲 PPT p.10",
      "logic": "二极管导通→截止较慢，以反向恢复时间 <span class='m'>t<sub>re</sub></span> 衡量；工程上输入脉冲周期取 <span class='m'>T ≥ 10t<sub>re</sub></span>。",
      "trap": "易错选 A：截止→导通极快，导通→截止的反向恢复过程才是瓶颈。"
    },
    "id": 70,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "真题同型",
    "topic": "正负逻辑对偶",
    "stem": "同一个物理逻辑门电路在正逻辑下实现“与非”逻辑功能，若将其改用于负逻辑系统，则该物理门实现的逻辑功能为（　）。",
    "diagram": null,
    "opts": {
      "A": "或非门",
      "B": "异或门",
      "C": "或门",
      "D": "与门"
    },
    "ans": "A",
    "explain": {
      "point": "2020 真题·正负逻辑",
      "logic": "同一物理门在正、负逻辑下功能互为对偶：与↔或、与非↔或非。",
      "trap": "补充铁律：同一数字系统内严禁正、负逻辑混合使用！"
    },
    "id": 71,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "正负逻辑对偶2",
    "stem": "若某物理门电路在负逻辑约定下实现“或门”功能，则在正逻辑约定下它实现的逻辑功能是（　）。",
    "diagram": null,
    "opts": {
      "A": "同或门",
      "B": "或非门",
      "C": "与非门",
      "D": "与门"
    },
    "ans": "D",
    "explain": {
      "point": "正负逻辑转换",
      "logic": "正负逻辑互为对偶，负逻辑“或门”（低有效）在正逻辑（高有效）下即“与门”。",
      "trap": "列出高低电平真值表替换（正 H=1,L=0；负 H=0,L=1）可 100% 验算！"
    },
    "id": 72,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "TTL三级结构",
    "stem": "标准 TTL 与非门内部由三级电路组成，其中负责实现输入变量“与”逻辑运算的是（　），负责提高带负载能力的是（　）。",
    "diagram": null,
    "opts": {
      "A": "集电极开路级、多发射极输入级",
      "B": "中间倒相级、多发射极输入级",
      "C": "多发射极输入级、推挽输出级",
      "D": "推挽输出级、中间倒相级"
    },
    "ans": "C",
    "explain": {
      "point": "第 5 讲 PPT p.21",
      "logic": "TTL 三级：多发射极输入级（实现与运算）+ 中间倒相级（提供反相信号）+ 推挽输出级（带载能力强）。",
      "trap": "推挽输出级虽带载能力强，但导致普通 TTL 输出端严禁直接并联。"
    },
    "id": 73,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "易错陷阱",
    "topic": "TTL输入全高时T1状态",
    "stem": "标准 TTL 与非门输入端全为高电平（<code>3.6V</code>）、输出为低电平（<code>0.3V</code>）时，多发射极输入管 <span class='m'>T<sub>1</sub></span> 和输出下管 <span class='m'>T<sub>5</sub></span> 的工作状态分别是（　）。",
    "diagram": null,
    "opts": {
      "A": "深饱和、截止",
      "B": "截止、放大",
      "C": "放大、截止",
      "D": "倒置工作状态、饱和"
    },
    "ans": "D",
    "explain": {
      "point": "第 5 讲 PPT p.25",
      "logic": "输入全高时 <span class='m'>T<sub>1</sub></span> 发射结全反偏、集电结正偏，处于<span class='r'>倒置工作状态</span>；<span class='m'>T<sub>2</sub>, T<sub>5</sub></span> 饱和，<span class='m'>T<sub>4</sub></span> 截止。",
      "trap": "输入有低电平时才是 <span class='m'>T<sub>1</sub></span> 深饱和、<span class='m'>T<sub>2</sub>, T<sub>5</sub></span> 截止！"
    },
    "id": 74,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "TTL输入电平参数",
    "stem": "标准 TTL 与非门（<span class='m'>V<sub>CC</sub>=+5V</span>）的关门电平 <span class='m'>V<sub>OFF</sub></span>、门槛电平 <span class='m'>V<sub>T</sub></span> 和开门电平 <span class='m'>V<sub>ON</sub></span> 的典型值依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0.3V</code>、<code>1.4V</code>、<code>3.5V</code>",
      "B": "<code>0.4V</code>、<code>1.4V</code>、<code>2.4V</code>",
      "C": "<code>0.8V</code>、<code>1.2V</code>、<code>3.6V</code>",
      "D": "<code>0.8V</code>、<code>1.4V</code>、<code>2.0V</code>"
    },
    "ans": "D",
    "explain": {
      "point": "TTL 传输特性关键参数",
      "logic": "<span class='m'>V<sub>OFF</sub>=0.8V</span>（保输出高允许的最大低电平）、<span class='m'>V<sub>ON</sub>=2.0V</span>（保输出低允许的最小高电平）、<span class='m'>V<sub>T</sub>=(0.8+2.0)/2=1.4V</span>。",
      "trap": "高频陷阱：<code>0.4V/2.4V</code> 是输出标准电平 <span class='m'>V<sub>SL</sub>/V<sub>SH</sub></span>，不是关门/开门电平！"
    },
    "id": 75,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "TTL噪声容限",
    "stem": "已知标准 TTL 与非门 <span class='m'>V<sub>SH</sub>=2.4V, V<sub>SL</sub>=0.4V, V<sub>ON</sub>=2.0V, V<sub>OFF</sub>=0.8V</span>，则其高电平噪声容限 <span class='m'>V<sub>NH</sub></span> 与低电平噪声容限 <span class='m'>V<sub>NL</sub></span> 分别为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0.8V</code>、<code>0.8V</code>",
      "B": "<code>2.0V</code>、<code>0.8V</code>",
      "C": "<code>0.4V</code>、<code>0.4V</code>",
      "D": "<code>1.4V</code>、<code>0.4V</code>"
    },
    "ans": "C",
    "explain": {
      "point": "噪声容限公式",
      "logic": "<span class='m'>V<sub>NH</sub> = V<sub>SH</sub> − V<sub>ON</sub> = 2.4 − 2.0 = 0.4V</span>；<span class='m'>V<sub>NL</sub> = V<sub>OFF</sub> − V<sub>SL</sub> = 0.8 − 0.4 = 0.4V</span>。",
      "trap": "噪声容限越大，门电路的抗干扰能力越强。"
    },
    "id": 76,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "真题同型",
    "topic": "TTL关门与开门电阻",
    "stem": "标准 TTL 与非门（<span class='m'>V<sub>CC</sub>=+5V</span>，输入级电阻 <span class='m'>R<sub>1</sub>=3kΩ</span>）的关门电阻 <span class='m'>R<sub>OFF</sub></span> 与开门电阻 <span class='m'>R<sub>ON</sub></span> 分别为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0.8kΩ</code>、<code>2kΩ</code>",
      "B": "<code>2kΩ</code>、<code>0.8kΩ</code>",
      "C": "<code>1.4kΩ</code>、<code>3kΩ</code>",
      "D": "<code>0.4kΩ</code>、<code>2.4kΩ</code>"
    },
    "ans": "A",
    "explain": {
      "point": "2026复习课点名必背",
      "logic": "关门电阻 <span class='m'>R<sub>OFF</sub>=0.8kΩ</span>（等效低电平最大电阻），开门电阻 <span class='m'>R<sub>ON</sub>=2kΩ</span>（等效高电平最小电阻）。",
      "trap": "易反选 B！记住“小阻接地才像低电平（关门 0.8kΩ），大阻接地像悬空高电平（开门 2kΩ）”。"
    },
    "id": 77,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "真题同型",
    "topic": "TTL vs CMOS 10kΩ接地",
    "stem": "如图，二输入与非门一端接变量 <span class='mi'>A</span>，另一端经 <span class='m'>R=10kΩ</span> 电阻接地。当该门分别为 <span class='b'>TTL 与非门</span> 和 <span class='b'>CMOS 与非门</span> 时，输出 <span class='mi'>F</span> 依次为（　）。",
    "diagram": "gates_r_oc",
    "opts": {
      "A": "<code>1</code>、<code>1</code>",
      "B": "<span class='m'><span class='ov'>A</span></span>、<code>1</code>",
      "C": "<span class='m'><span class='ov'>A</span></span>、<span class='m'><span class='ov'>A</span></span>",
      "D": "<code>1</code>、<span class='m'><span class='ov'>A</span></span>"
    },
    "ans": "B",
    "explain": {
      "point": "18/21/25 真题最高频原题",
      "logic": "TTL：<span class='m'>10kΩ ≥ R<sub>ON</sub>(2kΩ)</span> 等效 <code>1</code>，得 <span class='m'>F=<span class='ov'>A·1</span>=<span class='ov'>A</span></span>；CMOS 输入电流几乎为 0，只要接地无论阻值多大一律为 <code>0</code>，得 <span class='m'>F=<span class='ov'>A·0</span>=1</span>。",
      "trap": "本卷仅保留的两道 CMOS 对比题之一，考场几乎年年必考！"
    },
    "id": 78,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "TTL经500Ω电阻接地",
    "stem": "将标准 TTL 二输入与非门（<span class='m'>R<sub>1</sub>=3kΩ</span>）一端接变量 <span class='mi'>A</span>，另一端经 <span class='m'>R=500Ω</span> 电阻接地，则接地输入端电压 <span class='m'>V<sub>i</sub></span> 约为（　），逻辑输出 <span class='mi'>F</span> 为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0.8V</code>、<code>0</code>",
      "B": "<code>1.4V</code>、<span class='m'><span class='ov'>A</span></span>",
      "C": "<code>0.61V</code>、<code>1</code>",
      "D": "<code>0.61V</code>、<span class='m'><span class='ov'>A</span></span>"
    },
    "ans": "C",
    "explain": {
      "point": "TTL 输入负载特性公式",
      "logic": "<span class='m'>V<sub>i</sub> = 4.3R/(3+R) = 4.3×0.5/3.5 ≈ 0.61V</span>；因 <span class='m'>500Ω ≤ R<sub>OFF</sub>(800Ω)</span> 等效低电平 <code>0</code>，与非门有 0 出 1，故 <span class='m'>F = 1</span>。",
      "trap": "注意公式 <span class='m'>V<sub>i</sub>=4.3R/(3+R)</span> 中 <span class='mi'>R</span> 单位为 kΩ，且结果不超过 1.4V 钳位值。"
    },
    "id": 79,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "易错陷阱",
    "topic": "TTL悬空端电压表钳位",
    "stem": "（第 5 讲 PPT 原题）一标准 TTL 二输入与非门，输入端 <span class='mi'>A</span> 接高电平 <code>3.6V</code>，输入端 <span class='mi'>B</span> 接一只理想直流电压表（内阻无穷大）对地测量，则电压表读数 <span class='m'>V<sub>1</sub></span> 和输出电压 <span class='m'>V<sub>2</sub></span> 分别约为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0V</code>、<code>3.6V</code>",
      "B": "<code>3.6V</code>、<code>0.3V</code>",
      "C": "<code>1.4V</code>、<code>0.3V</code>",
      "D": "<code>5.0V</code>、<code>0.3V</code>"
    },
    "ans": "C",
    "explain": {
      "point": "PPT p.38 隐藏神坑",
      "logic": "理想电压表内阻 ∞ 等效悬空高电平，此时 <span class='m'>T<sub>2</sub>, T<sub>5</sub></span> 导通，<span class='m'>V<sub>b1</sub>=2.1V</span> 将悬空端 <span class='mi'>B</span> 钳位在 <span class='m'>V<sub>T</sub>=1.4V</span>，输出低电平 <code>0.3V</code>。",
      "trap": "90% 的同学会误选 3.6V 或 5.0V，务必死记“TTL 悬空钳位 1.4V”！"
    },
    "id": 80,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "易错陷阱",
    "topic": "多余输入端处理",
    "stem": "关于 TTL 与 CMOS 门电路多余输入端的正确处理方式，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "TTL 与非门多余输入端直接悬空时，等效接逻辑高电平 <code>1</code>",
      "B": "CMOS 门电路的多余输入端严禁悬空，必须根据门逻辑接电源或接地",
      "C": "TTL 与非门多余输入端可以与正在使用的输入端并联或接高电平",
      "D": "TTL 或非门多余输入端直接悬空时等效逻辑 <code>0</code>，不影响正常功能"
    },
    "ans": "D",
    "explain": {
      "point": "TTL/CMOS 悬空规范",
      "logic": "TTL 门悬空物理上恒等效高电平 <code>1</code>，因此或非门悬空等于接入 <code>1</code>，会直接封锁该门使其恒输出 <code>0</code>！",
      "trap": "或门/或非门多余输入端必须接地（接 0）或与使用端并联。"
    },
    "id": 81,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "TTL系列型号与性能",
    "stem": "下列关于 TTL 门电路 74/54 系列及各子系列性能的说法中，<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "型号字母 <code>L</code> 代表高速，<code>H</code> 代表低功耗",
      "B": "<code>74</code> 系列为军品级，<code>54</code> 系列为民品级",
      "C": "<code>74AS00</code> 开关速度最快（<code>1.5ns</code>），<code>74ALS00</code> 综合速度功耗积最优（<code>4ns/1mW</code>）",
      "D": "标准 TTL 扇出系数固定为 <code>N=100</code>，输入短路电流 <span class='m'>I<sub>IS</sub>=+50μA</span>"
    },
    "ans": "C",
    "explain": {
      "point": "第 5 讲 PPT p.41 全表",
      "logic": "74 民品（0～75℃）、54 军品（−55～125℃）；H 高速、L 低功耗、S 抗饱和、A 先进工艺；标准 TTL <span class='m'>N=8, I<sub>IS</sub>=−1.4mA</span>。",
      "trap": "记住两个“最”：<code>74AS</code> 最快，<code>74ALS</code> 综合最佳，<code>74LS</code> 最常用（10ns/2mW）。"
    },
    "id": 82,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "真题同型",
    "topic": "OC门结构与线与前提",
    "stem": "要将多个门电路的输出端直接相连实现“线与”逻辑功能，必须选用（　），且正常使用时输出端必须外接（　）。",
    "diagram": null,
    "opts": {
      "A": "基本 RS 触发器、滤波电容",
      "B": "三态输出门（TSL）、上拉电阻",
      "C": "普通推挽 TTL 门、下拉电阻",
      "D": "集电极开路门（OC 门）、上拉负载电阻 <span class='m'>R<sub>L</sub></span>"
    },
    "ans": "D",
    "explain": {
      "point": "2026复习课必考·OC门",
      "logic": "普通推挽 TTL 输出直连会因上下管直通短路烧毁；OC 门去掉推挽上管，外接公共上拉电阻 <span class='m'>R<sub>L</sub></span> 即可实现线与。",
      "trap": "OC 门另一大用途：不同电源电压间的电平转换（<span class='m'>V<sub>CC1</sub>, V<sub>CC2</sub></span> 可不等）。"
    },
    "id": 83,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "真题同型",
    "topic": "OC门线与表达式",
    "stem": "如图 (b) 所示，两只集电极开路（OC）二输入与非门（输入分别为 <span class='m'>A, B</span> 和 <span class='m'>C, D</span>）输出端直接并联，并经上拉电阻 <span class='m'>R<sub>L</sub></span> 接 <code>+5V</code>，则公共输出端 <span class='mi'>F</span> 实现的逻辑功能为（　）。",
    "diagram": "gates_r_oc",
    "opts": {
      "A": "与或非（<span class='m'><span class='ov'>AB + CD</span></span>）",
      "B": "或与非（<span class='m'><span class='ov'>(A+B)(C+D)</span></span>）",
      "C": "与或（<span class='m'>AB + CD</span>）",
      "D": "同或（<span class='m'>(AB)⊙(CD)</span>）"
    },
    "ans": "A",
    "explain": {
      "point": "OC 门线与逻辑推导",
      "logic": "两门各自输出 <span class='m'><span class='ov'>AB</span></span> 与 <span class='m'><span class='ov'>CD</span></span>，并联线与得 <span class='m'>F = <span class='ov'>AB</span>·<span class='ov'>CD</span> = <span class='ov'>AB+CD</span></span>（与或非）。",
      "trap": "记住线与是“逻辑相乘（AND）”，不是相或！"
    },
    "id": 84,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "真题同型",
    "topic": "三态门总线分时原则",
    "stem": "关于三态输出门（TSL）与 OC 门的本质对比，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "三态门国标符号框内标注菱形加下横线，OC 门框内标注倒三角 <code>▽</code>",
      "B": "多个三态门挂接同一总线时，必须遵守分时复用原则：同一时刻只允许一个门使能，其余必须呈高阻态 <code>Z</code>",
      "C": "三态门和 OC 门一样，都允许多个门同时输出高低电平直接实现“线与”",
      "D": "三态门处于高阻态 <code>Z</code> 时等效于输出逻辑低电平 <code>0</code>"
    },
    "ans": "B",
    "explain": {
      "point": "2026复习课必考·OC vs 三态",
      "logic": "三态门框内为 <code>▽</code>，三态为 <code>0, 1, Z</code>（高阻既非 0 也非 1），总线同一时刻仅一门使能，严禁多门同时推挽输出！",
      "trap": "A 符号写反；C 混淆 OC 线与和三态总线；D 错把高阻当低电平。"
    },
    "id": 85,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "tag": "高频必考",
    "topic": "三态门双向传输",
    "stem": "将两只三态门反向并联于总线 <span class='mi'>A</span> 与 <span class='mi'>B</span> 之间，门 1（<span class='m'>A→B</span>）低电平使能、门 2（<span class='m'>B→A</span>）高电平使能，两使能端共接控制端 <span class='mi'>E</span>，当 <span class='m'>E = 1</span> 时电路的工作状态为（　）。",
    "diagram": null,
    "opts": {
      "A": "门 1 导通、门 2 高阻，数据由 <span class='m'>A→B</span> 传输",
      "B": "两门同时高阻，总线断开",
      "C": "两门同时导通，实现全双工双向并发传输",
      "D": "门 2 导通、门 1 高阻，数据由 <span class='m'>B→A</span> 传输"
    },
    "ans": "D",
    "explain": {
      "point": "第 5 讲 PPT p.52",
      "logic": "<span class='m'>E=1</span> 时低有效门 1 禁止呈高阻，高有效门 2 使能导通，数据沿 <span class='m'>B→A</span> 传输。",
      "trap": "反并联三态门实现的是“分时双向传输”，不可能同一时刻双向并发。"
    },
    "id": 86,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "topic": "TTL扇出系数决定因素",
    "tag": "高频必考",
    "stem": "TTL 与非门的<b>扇出系数</b>（带同类门负载的最大个数 <span class='m'>N<sub>O</sub></span>）在实际中通常主要受限于（ ）。",
    "opts": {
      "A": "电源电压 <span class='m'>V<sub>CC</sub></span> 的大小",
      "B": "多余输入端悬空时的漏电流",
      "C": "输出低电平时的最大允许<b>灌电流</b> <span class='m'>I<sub>OLmax</sub></span> 与负载低电平输入电流 <span class='m'>I<sub>IL</sub></span> 之比",
      "D": "输出高电平时的拉电流 <span class='m'>I<sub>OHmax</sub></span>"
    },
    "ans": "C",
    "explain": {
      "point": "TTL 灌电流（低电平）负载远重于拉电流（高电平）负载",
      "logic": "TTL 输入低电平时发射结正偏流出较大电流 I_IL（约 1.6mA），全部灌入前级导通的 T5 管，因此通常 N_OL = I_OLmax / I_IL 远小于 N_OH，扇出系数取二者较小值即由灌电流决定。",
      "trap": "输出高电平时向外流出叫“拉电流”，输出低电平时向内流入叫“灌电流”，方向别记反。"
    },
    "id": 87,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "topic": "TTL电压传输特性与阈值电压",
    "tag": "真题同型",
    "stem": "标准 74 系列 TTL 与非门电压传输特性的转折区非常陡峭，其对应的典型<b>阈值电压</b>（开门与关门电平的折中值） <span class='m'>V<sub>TH</sub></span> 约为（ ）。",
    "opts": {
      "A": "3.6 V",
      "B": "0.3 V",
      "C": "2.5 V",
      "D": "1.4 V"
    },
    "ans": "D",
    "explain": {
      "point": "TTL 电压传输特性四区与阈值电平 1.4V",
      "logic": "当 v_I 升至约 1.4V（等于 T2、T5 两级发射结导通压降之和 0.7V + 0.7V）时，T2、T5 迅速饱和、T4 截止，输出从高电平骤降至低电平。",
      "trap": "注意区分：TTL 阈值约 1.4V（与电源关系小）；而 0.3V 是低电平典型值 V_OL，3.6V 是高电平典型值 V_OH。"
    },
    "id": 88,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "topic": "TTL经小电阻接地判别",
    "tag": "易错陷阱",
    "stem": "将 74LS 系列 TTL 二输入与非门的一个输入端接逻辑变量 <span class='mi'>A</span>，另一个多余输入端经 <b>100 Ω</b> 电阻接地（已知关门电阻 <span class='m'>R<sub>OFF</sub> ≈ 0.7 kΩ</span>），则输出 <span class='mi'>F</span> 为（ ）。",
    "opts": {
      "A": "<span class='mi'>A</span>",
      "B": "<code>0</code>",
      "C": "<span class='m'><span class='ov'>A</span></span>",
      "D": "<code>1</code>"
    },
    "ans": "D",
    "explain": {
      "point": "TTL 接地电阻 R < R_OFF 等效逻辑 0；R > R_ON 等效逻辑 1",
      "logic": "因 100Ω < R_OFF(700Ω)，该输入端压降远低于 0.8V，等效输入低电平 0；对与非门而言只要有一端为 0，输出 F = (A · 0)' = 1。",
      "trap": "切勿死背“经电阻接地=1”！必须拿阻值跟 R_OFF(≈0.7kΩ) 和 R_ON(≈2kΩ) 比大小。"
    },
    "id": 89,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "topic": "OC门上拉电阻阻值约束",
    "tag": "高频必考",
    "diagram": "gates_r_oc",
    "stem": "如上图 (b) 所示两只 OC 与非门并联实现“线与”时，外接上拉电阻 <span class='m'>R<sub>L</sub></span> 的取值必须限制在 <span class='m'>[R<sub>Lmin</sub>, R<sub>Lmax</sub>]</span> 之间，其中下限 <span class='m'>R<sub>Lmin</sub></span> 是为了防止（ ）。",
    "opts": {
      "A": "电路无法实现逻辑“与”功能",
      "B": "OC 门输出高电平时高电平电压 <span class='m'>V<sub>OH</sub></span> 跌落至门限以下",
      "C": "电源电压 <span class='m'>+5V</span> 发生反相",
      "D": "OC 门输出低电平时灌电流超过允许最大值 <span class='m'>I<sub>OLmax</sub></span> 而损坏输出管"
    },
    "ans": "D",
    "explain": {
      "point": "OC 门上拉电阻 R_L 上下限的物理意义",
      "logic": "R_L 太小 → 当任一 OC 门导通输出低电平时，(Vcc - V_OL)/R_L 灌电流过大烧管（决定 R_Lmin）；R_L 太大 → 全部截止输出高电平时，漏电流与负载拉电流在 R_L 上压降过大导致 V_OH 不达标（决定 R_Lmax）。",
      "trap": "简记口诀：“下限保低不烧管，上限保高不掉压”。"
    },
    "id": 90,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "topic": "TTL输入端灌电流与拉电流",
    "tag": "高频必考",
    "stem": "当 TTL 与非门的一个输入端接低电平 <code>0</code> 时，从该输入端流出的电流方向及特征是（ ）。",
    "opts": {
      "A": "由与非门内部经多发射极三极管 <span class='m'>T<sub>1</sub></span> 向外流出，灌入前级输出端",
      "B": "电流经输出级 <span class='m'>T<sub>4</sub></span> 管流向地",
      "C": "由外部信号源向与非门内部大幅度注入电流",
      "D": "电流恒为零，输入阻抗趋近无穷大"
    },
    "ans": "A",
    "explain": {
      "point": "TTL 内部电流流向分析",
      "logic": "输入端接低电平时，Vcc 经基极电阻 R1、T1 的发射结正偏流出输入端，形成 mA 级低电平输入电流 I_IL，灌入前级低电平输出管。",
      "trap": "输入阻抗趋近无穷大、静态输入电流近零是 MOS 管特性，不是双极型 TTL 特性。"
    },
    "id": 91,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch3",
    "topic": "三态门高阻态含义辨析",
    "tag": "易错陷阱",
    "stem": "关于三态输出门（TSL）处于<b>高阻态（Z 态）</b>时的电气特征，下列描述<b>正确</b>的是（ ）。",
    "opts": {
      "A": "输出电压等于 1.4 V 固定基准电平",
      "B": "输出级上下推挽管同时截止，输出端与内部电路近乎断开，既非高电平也非低电平",
      "C": "输出电压被内部钳位在 0 V，相当于输出逻辑 <code>0</code>",
      "D": "多个挂在同一总线上的三态门可同时处于非高阻使能态实现线与"
    },
    "ans": "B",
    "explain": {
      "point": "三态门高阻态（禁止态）本质及总线互斥规则",
      "logic": "高阻态时推挽输出管 T4、T5 均截止，呈高阻抗悬空，不干扰总线上的其他信号。总线上同一时刻最多只允许一个三态门使能输出，其余必须处于高阻态。",
      "trap": "三态门绝不能用来并联“线与”（线与只能用 OC/OD 门），多个三态门同时输出会导致总线冲突烧毁！"
    },
    "id": 92,
    "chapterName": "逻辑门电路",
    "chapterShort": "逻辑门电路"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "组合电路特点",
    "stem": "下列关于组合逻辑电路特点的叙述中，<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "任意时刻的输出仅取决于当前输入，不含记忆元件且无反馈回路",
      "B": "任意时刻的输出同时取决于当前输入和原存储状态",
      "C": "组合逻辑电路必须有统一的时钟脉冲 <span class='mi'>CP</span> 控制",
      "D": "数据选择器、译码器和触发器都属于组合逻辑器件"
    },
    "ans": "A",
    "explain": {
      "point": "组合逻辑电路定义",
      "logic": "组合电路由门电路构成、无记忆元件、信号单向传输无反馈。",
      "trap": "触发器、寄存器、计数器属于时序逻辑器件（D 错）。"
    },
    "id": 93,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "易错陷阱",
    "topic": "与非门构异或最少数",
    "stem": "仅使用二输入与非门构成一个二输入异或门 <span class='m'>Y = A⊕B</span>，最少需要几只二输入与非门？（　）",
    "diagram": null,
    "opts": {
      "A": "2 只",
      "B": "4 只",
      "C": "3 只",
      "D": "5 只"
    },
    "ans": "B",
    "explain": {
      "point": "第 6 讲 PPT 例 1",
      "logic": "由尾部变换 <span class='m'>Y = A<span class='ov'>B</span>+<span class='ov'>A</span>B = A·<span class='ov'>AB</span> + B·<span class='ov'>AB</span> = <span class='ov'><span class='ov'>A·<span class='ov'>AB</span></span> · <span class='ov'>B·<span class='ov'>AB</span></span></span></span>，共需 4 只二输入与非门。",
      "trap": "若不用尾部变换直接双反演会用到 5 只（含 2 只反相器），4 只才是最少！"
    },
    "id": 94,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "级联异或奇偶规律",
    "stem": "将 4 只二输入异或门首尾串联，每级下端均接变量 <span class='mi'>B</span>，第 1 级上端接变量 <span class='mi'>A</span>，则第 4 级末级输出 <span class='mi'>F</span> 为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>A</span></span>",
      "B": "<span class='mi'>B</span>",
      "C": "<span class='m'>A⊕B</span>",
      "D": "<span class='mi'>A</span>"
    },
    "ans": "D",
    "explain": {
      "point": "第 6 讲随堂测试原题",
      "logic": "<span class='m'>F = A⊕B⊕B⊕B⊕B = A⊕0 = A</span>（偶数个异或 B 抵消得 A，奇数个得 <span class='m'>A⊕B</span>）。",
      "trap": "记住 <span class='m'>B⊕B=0, A⊕0=A</span>，偶数次全抵消！"
    },
    "id": 95,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "高频组合功能命名",
    "stem": "某三变量组合逻辑电路的输出表达式化简后为 <span class='m'>F = <span class='ov'>A⊕B⊕C</span></span>（2025 真题），该电路实现的逻辑功能是（　）。",
    "diagram": null,
    "opts": {
      "A": "三变量偶校验器（三变量同或电路）",
      "B": "一位二进制全加器进位输出",
      "C": "三变量奇校验器",
      "D": "三变量多数表决器"
    },
    "ans": "A",
    "explain": {
      "point": "2025 第三题原题",
      "logic": "当输入 A,B,C 中 1 的个数为偶数（0 个或 2 个）时 <span class='m'>A⊕B⊕C=0 ⇒ F=1</span>，即三变量偶校验器。",
      "trap": "对照记忆：<span class='m'>A⊕B⊕C</span>=奇校验/全加本位和；<span class='m'>AB+BC+AC</span>=三人表决/全加进位。"
    },
    "id": 96,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "半加器与全加器",
    "stem": "关于一位半加器与一位全加器的区别及逻辑表达式，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "一位全加器向高位的进位输出为 <span class='m'>C<sub>i</sub> = ∑m(3, 5, 6, 7)</span>",
      "B": "一位全加器有 3 个输入端和 2 个输出端，本位和 <span class='m'>S<sub>i</sub> = A<sub>i</sub>⊕B<sub>i</sub>⊕C<sub>i−1</sub></span>",
      "C": "一位全加器可以由两个半加器加一个与门构成",
      "D": "半加器不考虑来自低位的进位，其本位和 <span class='m'>S=A⊕B</span>、进位 <span class='m'>C=AB</span>"
    },
    "ans": "C",
    "explain": {
      "point": "第 6 讲·全加器结构",
      "logic": "全加器进位 <span class='m'>C<sub>i</sub> = (A<sub>i</sub>⊕B<sub>i</sub>)C<sub>i−1</sub> + A<sub>i</sub>B<sub>i</sub></span>，是将两个半加器的进位输出通过一个<span class='r'>或门</span>相加，不是与门！",
      "trap": "半加器进位合并必用或门（2 半加器 + 1 或门 = 1 全加器）。"
    },
    "id": 97,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "超前进位加法器CLA",
    "stem": "在 4 位超前进位加法器 <code>74LS283</code> 中，按授课 PPT 定义，第 <span class='mi'>i</span> 位进位产生项 <span class='m'>G<sub>i</sub></span>、进位传输项 <span class='m'>P<sub>i</sub></span> 及配套超前进位产生器型号分别是（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>G<sub>i</sub>=A<sub>i</sub>+B<sub>i</sub>, P<sub>i</sub>=A<sub>i</sub>B<sub>i</sub></span>；<code>74LS181</code>",
      "B": "<span class='m'>G<sub>i</sub>=A<sub>i</sub>B<sub>i</sub>, P<sub>i</sub>=A<sub>i</sub>+B<sub>i</sub></span>；<code>74LS183</code>",
      "C": "<span class='m'>G<sub>i</sub>=A<sub>i</sub>B<sub>i</sub>, P<sub>i</sub>=A<sub>i</sub>⊕B<sub>i</sub></span>；<code>74LS182</code>",
      "D": "<span class='m'>G<sub>i</sub>=A<sub>i</sub>⊕B<sub>i</sub>, P<sub>i</sub>=A<sub>i</sub>B<sub>i</sub></span>；<code>74LS182</code>"
    },
    "ans": "C",
    "explain": {
      "point": "第 6 讲 PPT p.50～54",
      "logic": "PPT 明确定义 <span class='m'>G<sub>i</sub>=A<sub>i</sub>B<sub>i</sub>, P<sub>i</sub>=A<sub>i</sub>⊕B<sub>i</sub></span>，递推 <span class='m'>C<sub>i</sub>=G<sub>i</sub>+P<sub>i</sub>C<sub>i−1</sub></span>，超前进位产生器为 <code>74LS182</code>。",
      "trap": "注意 <code>74LS182</code> 输出 <span class='m'>C<sub>0</sub>,C<sub>1</sub>,C<sub>2</sub></span> 及组 <span class='m'>G,P</span>，不含 <span class='m'>C<sub>3</sub></span>！"
    },
    "id": 98,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS283代码变换",
    "stem": "用 4 位超前进位全加器 <code>74LS283</code> 将 8421 BCD 码转换为余 3 码时，加数输入端 <span class='m'>B<sub>3</sub>B<sub>2</sub>B<sub>1</sub>B<sub>0</sub></span> 与低位进位输入 <span class='m'>C<sub>−1</sub></span> 应分别接为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1100</code>、<code>0</code>",
      "B": "<code>0110</code>、<code>0</code>",
      "C": "<code>0011</code>、<code>1</code>",
      "D": "<code>0011</code>、<code>0</code>"
    },
    "ans": "D",
    "explain": {
      "point": "第 6 讲 PPT p.55",
      "logic": "余 3 码 = 8421 码 + 3，故 B 口接 <code>0011</code>、低位进位 <span class='m'>C<sub>−1</sub>=0</span>（或 B 口接 <code>0010</code> 且 <span class='m'>C<sub>−1</sub>=1</span>）。",
      "trap": "若令 <span class='m'>C<sub>−1</sub>=1</span> 且 B=<code>0011</code> 会变成加 4，出错！"
    },
    "id": 99,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "光学码盘分辨率",
    "stem": "在编码器应用中，把角位移转换成二进制代码的装置称为码盘。一个具有 4 道刻线的光学码盘，其角度分辨率为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>45°</code>",
      "B": "<code>11.25°</code>",
      "C": "<code>22.5°</code>",
      "D": "<code>90°</code>"
    },
    "ans": "C",
    "explain": {
      "point": "第 7 讲 PPT p.11",
      "logic": "T 道刻线产生 <span class='m'>2<sup>T</sup></span> 种组合，分辨率 = <span class='m'>360° / 2<sup>4</sup> = 360° / 16 = 22.5°</span>。",
      "trap": "3 道刻线为 45°，4 道为 22.5°，别把分母算成 4！"
    },
    "id": 100,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS147与148特性",
    "stem": "关于集成优先编码器 <code>74LS147</code>（10/4）与 <code>74LS148</code>（8/3），下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>74LS147</code> 有 9 个有效编码输入端，数字 <code>0</code> 的编码是隐含的（全高输入输出 <code>1111</code>）",
      "B": "<code>74LS147</code> 自带使能输入端 <span class='m'><span class='ov'>ST</span></span> 与扩展输出端 <span class='m'><span class='ov'>Y<sub>EX</sub></span></span>，极易级联",
      "C": "两者的输入信号均为低电平有效，输出均为反码且高位优先",
      "D": "<code>74LS148</code> 当使能输入 <span class='m'><span class='ov'>ST</span>=1</span> 被禁止时，输出 <span class='m'><span class='ov'>Y<sub>2</sub></span><span class='ov'>Y<sub>1</sub></span><span class='ov'>Y<sub>0</sub></span>=111, <span class='ov'>Y<sub>EX</sub></span>=1, Y<sub>S</sub>=1</span>"
    },
    "ans": "B",
    "explain": {
      "point": "第 7 讲 PPT p.18～20",
      "logic": "<code>74LS147</code> 无使能控制端，扩展不方便；带 <span class='m'><span class='ov'>ST</span>, Y<sub>S</sub>, <span class='ov'>Y<sub>EX</sub></span></span> 扩展引脚的是 <code>74LS148</code>！",
      "trap": "高频对比：147 隐含 0 且无使能；148 有 8 输入且带三控制端。"
    },
    "id": 101,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "易错陷阱",
    "topic": "74LS148输出111三态区分",
    "stem": "一片 <code>74LS148</code>（8/3 优先编码器）在 <span class='m'><span class='ov'>ST</span>=0</span> 使能状态下输出 <span class='m'><span class='ov'>Y<sub>2</sub></span><span class='ov'>Y<sub>1</sub></span><span class='ov'>Y<sub>0</sub></span> = 111</span>，若同时测得 <span class='m'><span class='ov'>Y<sub>EX</sub></span>=1, Y<sub>S</sub>=0</span>，则说明芯片当前处于（　）。",
    "diagram": null,
    "opts": {
      "A": "输入端 <span class='m'><span class='ov'>IN<sub>7</sub></span>=0</span> 有效编码状态",
      "B": "使能但 8 个输入端均无编码请求（全 <code>1</code>）",
      "C": "仅 <span class='m'><span class='ov'>IN<sub>0</sub></span>=0</span> 有效编码状态",
      "D": "被禁止工作状态"
    },
    "ans": "B",
    "explain": {
      "point": "第 7 讲核心考坑",
      "logic": "<span class='m'><span class='ov'>Y<sub>EX</sub></span>=0</span> 表示本片已编码；<span class='m'>Y<sub>S</sub>=0</span> 表示本片使能且无请求（可使能下级低片）。故 <code>1,0</code> 为使能无请求！",
      "trap": "三态速记：禁止 <code>1,1</code>；无请求 <code>1,0</code>；<span class='m'><span class='ov'>IN<sub>0</sub></span></span> 有效 <code>0,1</code>。"
    },
    "id": 102,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "双片74LS148扩展",
    "stem": "用两片 <code>74LS148</code> 级联扩展成 16 线—4 线优先编码器，高片（编 8～15）的 <span class='m'>Y<sub>S1</sub></span> 接低片的 <span class='m'><span class='ov'>ST<sub>2</sub></span></span>，总最高位输出 <span class='m'><span class='ov'>Y<sub>3</sub></span></span> 应取（　），低三位 <span class='m'><span class='ov'>Y<sub>2</sub></span><span class='ov'>Y<sub>1</sub></span><span class='ov'>Y<sub>0</sub></span></span> 须用（　）合并两片输出。",
    "diagram": null,
    "opts": {
      "A": "高片 <span class='m'><span class='ov'>Y<sub>EX1</sub></span></span>、或门",
      "B": "低片 <span class='m'>Y<sub>S2</sub></span>、与门",
      "C": "高片 <span class='m'>Y<sub>S1</sub></span>、与非门",
      "D": "高片 <span class='m'><span class='ov'>Y<sub>EX1</sub></span></span>、与门"
    },
    "ans": "D",
    "explain": {
      "point": "第 7 讲 PPT p.22～29",
      "logic": "未工作片输出全 1，故两片反码输出合并须用<span class='r'>与门</span>；高片编码时 <span class='m'><span class='ov'>Y<sub>EX1</sub></span>=0</span> 恰好代表反码最高位 0（原码 1），故 <span class='m'><span class='ov'>Y<sub>3</sub></span>=<span class='ov'>Y<sub>EX1</sub></span></span>。",
      "trap": "千万别和 74LS151 扩展用“或门”搞混：148 未工作输出 1 用与门，151 禁止输出 0 用或门！"
    },
    "id": 103,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "二进制译码器本质",
    "stem": "输入 <span class='mi'>n</span> 位二进制代码、输出 <span class='m'>2<sup>n</sup></span> 个互不相容信号的二进制译码器，又被称为（　）；当 <code>74LS138</code> 正常译码且输入 <span class='m'>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub> = 101</span> 时，其输出状态为（　）。",
    "diagram": null,
    "opts": {
      "A": "最大项发生器；<span class='m'><span class='ov'>Y<sub>5</sub></span>=1</span> 其余为 <code>0</code>",
      "B": "最小项发生器；<span class='m'><span class='ov'>Y<sub>5</sub></span>=0</span> 其余为 <code>1</code>",
      "C": "最小项发生器；<span class='m'><span class='ov'>Y<sub>6</sub></span>=0</span> 其余为 <code>1</code>",
      "D": "脉冲分配器；全部输出为 <code>0</code>"
    },
    "ans": "B",
    "explain": {
      "point": "第 8 讲 + 第 9 讲随堂原题",
      "logic": "二进制译码器又称最小项发生器；<code>74LS138</code> 输出低有效，输入 <code>101</code>(5) 时仅 <span class='m'><span class='ov'>Y<sub>5</sub></span>=0</span>，其余 7 个输出均为 1。",
      "trap": "当 <code>74LS138</code> 使能无效（禁止）时，8 个输出全部为高电平 <code>1</code>！"
    },
    "id": 104,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "74LS138使能与配门",
    "stem": "3 线—8 线译码器 <code>74LS138</code> 正常译码的三个使能端 <span class='m'>S<sub>1</sub>, <span class='ov'>S<sub>2</sub></span>, <span class='ov'>S<sub>3</sub></span></span> 必须满足（　）；用 <code>74LS138</code>（低有效）与 <code>74HC238</code>（高有效）实现同一函数时，输出端应分别配接（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1, 0, 0</code>；或门、与非门",
      "B": "<code>1, 0, 0</code>；与非门、或门",
      "C": "<code>0, 1, 1</code>；与非门、或门",
      "D": "<code>1, 1, 1</code>；与门、或非门"
    },
    "ans": "B",
    "explain": {
      "point": "2026复习课必考·74LS138",
      "logic": "138 使能 <code>1, 0, 0</code>；低有效输出 <span class='m'><span class='ov'>Y<sub>i</sub></span>=<span class='ov'>m<sub>i</sub></span></span>，由摩根律 <span class='m'>∑m<sub>i</sub> = <span class='ov'>∏<span class='ov'>Y<sub>i</sub></span></span></span> 配<span class='r'>与非门</span>；高有效配<span class='r'>或门</span>。",
      "trap": "牢记“低与非、高或”，且变量高低位严格对应 <span class='m'>A→A<sub>2</sub>, B→A<sub>1</sub>, C→A<sub>0</sub></span>！"
    },
    "id": 105,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "双片74LS138免非门扩展",
    "stem": "用两片 <code>74LS138</code> 级联扩展为 4 线—16 线译码器（地址 <span class='m'>A<sub>3</sub>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub></span>），若要<span class='b'>不额外添加反相器</span>，最高位 <span class='m'>A<sub>3</sub></span> 应如何连接？（　）",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>A<sub>3</sub></span> 同时接两片的 <span class='m'>S<sub>1</sub></span>",
      "B": "<span class='m'>A<sub>3</sub></span> 接低位片的 <span class='m'><span class='ov'>S<sub>2</sub></span></span> 且同时接高位片的 <span class='m'>S<sub>1</sub></span>",
      "C": "<span class='m'>A<sub>3</sub></span> 接低位片的 <span class='m'>S<sub>1</sub></span> 且同时接高位片的 <span class='m'><span class='ov'>S<sub>2</sub></span></span>",
      "D": "<span class='m'>A<sub>3</sub></span> 同时接两片的 <span class='m'><span class='ov'>S<sub>3</sub></span></span>"
    },
    "ans": "B",
    "explain": {
      "point": "74LS138 使能扩展技巧",
      "logic": "<span class='m'>A<sub>3</sub>=0</span> 时需低位片工作（低有效 <span class='m'><span class='ov'>S<sub>2</sub></span>=0</span>）、高位片禁止（<span class='m'>S<sub>1</sub>=0</span>）；<span class='m'>A<sub>3</sub>=1</span> 时高位片工作（<span class='m'>S<sub>1</sub>=1</span>）、低位片禁止（<span class='m'><span class='ov'>S<sub>2</sub></span>=1</span>），巧妙省去反相器！",
      "trap": "C 选项把高低片接反了！"
    },
    "id": 106,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "74LS138限端数与非门",
    "stem": "用单片 <code>74LS138</code> 配合<span class='b'>限二输入与非门</span>实现 <span class='m'>F(A,B,C)=∑m(1,4,6)</span>，最少需要几只二输入与非门？（　）",
    "diagram": null,
    "opts": {
      "A": "2 只",
      "B": "5 只",
      "C": "4 只",
      "D": "3 只"
    },
    "ans": "D",
    "explain": {
      "point": "23/24 真题必考技巧",
      "logic": "首门接 <span class='m'><span class='ov'>Y<sub>1</sub></span>,<span class='ov'>Y<sub>4</sub></span></span> → 次门两输入并接作反相得 <span class='m'><span class='ov'>Y<sub>1</sub></span><span class='ov'>Y<sub>4</sub></span></span> → 末门与 <span class='m'><span class='ov'>Y<sub>6</sub></span></span> 相与非，最少 3 只！",
      "trap": "同理：4 项限三输入与非门也最少只需 3 只！"
    },
    "id": 107,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS138作数据分配器",
    "stem": "把一条公共数据线上的串行信号按地址分配到 8 个不同输出端（1 选 8 数据分配器），下列实现方法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "用 <code>74LS138</code>，令 <span class='m'>S<sub>1</sub>=1, <span class='ov'>S<sub>3</sub></span>=0</span>，数据信号 <span class='mi'>D</span> 接低有效使能端 <span class='m'><span class='ov'>S<sub>2</sub></span></span>",
      "B": "用 <code>74LS148</code>，数据接 <span class='m'><span class='ov'>ST</span></span>",
      "C": "用 <code>74LS85</code>，数据接级联输入端",
      "D": "用 <code>74LS151</code>，数据接 <span class='m'>D<sub>0</sub>～D<sub>7</sub></span>"
    },
    "ans": "A",
    "explain": {
      "point": "第 8 讲 PPT p.15",
      "logic": "数据 <span class='mi'>D</span> 接 <code>74LS138</code> 的低有效使能端时：<span class='m'>D=0</span> 选中输出 0、<span class='m'>D=1</span> 全输出 1，即选中通道原样输出 <span class='mi'>D</span>，未选中恒 1！",
      "trap": "数据选择器 = 多选 1；数据分配器 = 1 选多（由带使能译码器构成）！"
    },
    "id": 108,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS42完全译码",
    "stem": "关于 4 线—10 线 BCD 译码器 <code>74LS42</code>，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "采用完全译码电路，输入伪码 <code>1010～1111</code> 时 10 个输出全为 <code>1</code>（拒收伪码）",
      "B": "无法与其他译码器配合扩展为 5 线—32 线译码器",
      "C": "无选通使能输入端，输出为低电平有效",
      "D": "输入 <code>1001</code> 时，<span class='m'><span class='ov'>Y<sub>9</sub></span>=0</span>，其余 9 个输出全为 <code>1</code>"
    },
    "ans": "B",
    "explain": {
      "point": "第 8 讲 + 第 10 讲 PPT p.47",
      "logic": "4 片 <code>74LS42</code>（最高位权 8 端兼作低有效使能，取 <span class='m'><span class='ov'>Y<sub>0</sub></span>～<span class='ov'>Y<sub>7</sub></span></span>）+ 1 片 <code>74LS139</code> 即可扩成 5/32 译码器！",
      "trap": "记住 <code>74LS42</code> 三特点：无选通、低有效、全译码拒伪码。"
    },
    "id": 109,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS48显示译码器",
    "stem": "共阴极七段显示译码器 <code>74LS48</code> 显示数字 <code>1</code> 时应点亮哪两段？其四个低有效控制端中优先级最高的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>e、f</code>；灯测端 <span class='m'><span class='ov'>LT</span></span>",
      "B": "<code>b、c</code>；灭零输入端 <span class='m'><span class='ov'>RBI</span></span>",
      "C": "<code>a、b</code>；灭零输出端 <span class='m'><span class='ov'>RBO</span></span>",
      "D": "<code>b、c</code>；消隐输入端 <span class='m'><span class='ov'>BI</span></span>"
    },
    "ans": "D",
    "explain": {
      "point": "第 8 讲 + 第 9 讲随堂原题",
      "logic": "七段数码管数字 1 位于右侧即 <code>b、c</code> 两段；<code>74LS48</code> 控制优先级：<span class='m'><span class='ov'>BI</span></span>（消隐全灭）&gt; <span class='m'><span class='ov'>LT</span></span>（灯测全亮显 8）&gt; <span class='m'><span class='ov'>RBI</span></span>（灭零）。",
      "trap": "多位数灭无效零时，紧邻小数点左右两位必须令 <span class='m'><span class='ov'>RBI</span>=1</span> 以保留 <code>0.0</code>！"
    },
    "id": 110,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "MUX与模拟开关区别",
    "stem": "关于数据选择器（MUX）与模拟开关的区别及基本概念，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>74LS151</code> 当使能端 <span class='m'><span class='ov'>E</span>=1</span>（禁止）时，互补输出 <span class='m'>Y=1, <span class='ov'>Y</span>=0</span>",
      "B": "<code>74LS151</code> 仅有一个输出端，没有反相输出端",
      "C": "数据选择器支持信号双向传输，传输的是模拟物理量",
      "D": "数据选择器只能单向传输选中输入的逻辑状态（<code>0</code> 或 <code>1</code>）；与门是最简单的单通道数据选择器"
    },
    "ans": "D",
    "explain": {
      "point": "第 9 讲 PPT p.24～28",
      "logic": "MUX 单向传逻辑状态（0/1），模拟开关双向传物理量；与门即最简 1 通道选通门；151 禁止时 <span class='m'>Y=0, <span class='ov'>Y</span>=1</span>！",
      "trap": "151 禁止时原输出 <code>Y=0</code>，这正是双片扩展用或门合并的原因！"
    },
    "id": 111,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "MUX树形扩展片数",
    "stem": "用 4 选 1 数据选择器树形扩展构成 16 选 1 数据选择器最少需要（　）片；用 2 选 1 数据选择器树形扩展构成 16 选 1 最少需要（　）片。",
    "diagram": null,
    "opts": {
      "A": "5 片、16 片",
      "B": "5 片、15 片",
      "C": "4 片、8 片",
      "D": "4 片、15 片"
    },
    "ans": "B",
    "explain": {
      "point": "2025 真题高频计算",
      "logic": "树形扩展：4→16 需 4 + 1 = 5 片；2→16 需 8 + 4 + 2 + 1 = 15 片（通式：k 选 1 扩 M 选 1 需 (M−1)/(k−1) 片）。",
      "trap": "若问两片 8 选 1（74LS151）扩 16 选 1：需 2 片 + 1 只反相器 + 1 只或门！"
    },
    "id": 112,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "双片74LS151扩展合并门",
    "stem": "用两片 8 选 1 数据选择器 <code>74LS151</code> 扩展构成 16 选 1 数据选择器时，若取两片的原输出 <span class='m'>Y<sub>1</sub>, Y<sub>2</sub></span> 合并为总输出 <span class='mi'>Y</span>，必须使用（　）；若改取反输出 <span class='m'><span class='ov'>Y<sub>1</sub></span>, <span class='ov'>Y<sub>2</sub></span></span> 合并得到原函数 <span class='mi'>Y</span>，应使用（　）。",
    "diagram": null,
    "opts": {
      "A": "或门、与非门",
      "B": "与门、或门",
      "C": "或门、或非门",
      "D": "与非门、或非门"
    },
    "ans": "A",
    "explain": {
      "point": "第 9/10 讲 PPT 扩展变体",
      "logic": "禁止片 <span class='m'>Y=0, <span class='ov'>Y</span>=1</span>：故 <span class='m'>Y = Y<sub>1</sub> + Y<sub>2</sub></span>（或门）；又 <span class='m'>Y = <span class='ov'><span class='ov'>Y<sub>1</sub></span>·<span class='ov'>Y<sub>2</sub></span></span></span>，用反输出得原函数 <span class='mi'>Y</span> 须用<span class='r'>与非门</span>！",
      "trap": "绝妙变体题：用摩根律一秒秒杀，不怕换问反输出！"
    },
    "id": 113,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "74LS151并串转换",
    "stem": "如图，用 <code>74LS151</code>（<span class='m'><span class='ov'>E</span>=0</span>）实现并—串转换，数据端 <span class='m'>D<sub>7</sub>～D<sub>0</sub> = 10101101</span>。若地址 <span class='m'>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub></span> 从 <code>111→110→…→000</code> 递减变化，输出 <span class='mi'>Y</span> 的串行序列为（　）。",
    "diagram": "mux_p2s",
    "opts": {
      "A": "<code>10101101</code>",
      "B": "<code>11011010</code>",
      "C": "<code>10110101</code>",
      "D": "<code>01010010</code>"
    },
    "ans": "A",
    "explain": {
      "point": "2021 真题原题",
      "logic": "地址 111→000 依次选通 <span class='m'>D<sub>7</sub>, D<sub>6</sub>, …, D<sub>0</sub></span>，输出顺序恰好为 <code>10101101</code>。",
      "trap": "若题干把地址改成 000→111 递增，则从 D0 读到 D7 得反序 <code>10110101</code>！"
    },
    "id": 114,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "真题同型",
    "topic": "74LS151/153降维实现",
    "stem": "用一片 8 选 1 数据选择器 <code>74LS151</code> 实现任意 4 变量组合逻辑函数 <span class='m'>F(A,B,C,D)</span> 时，需要采用（　），外加门电路最多只需（　）。",
    "diagram": null,
    "opts": {
      "A": "两次降维法、3 只与非门",
      "B": "一次降维法、1 只反相器",
      "C": "直接对照法、无需任何门",
      "D": "一次降维法、4 只与门"
    },
    "ans": "B",
    "explain": {
      "point": "2026复习课必考·151一次降维",
      "logic": "151 有 3 根地址线接 ABC，剩余 1 变量 D 移入数据端（每对最小项为 <code>0, 1, D, <span class='ov'>D</span></code>），故最多只需 1 只反相器生成 <span class='m'><span class='ov'>D</span></span>！",
      "trap": "用 4 选 1（74LS153）实现 4 变量才需要“两次降维法”。"
    },
    "id": 115,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS153分析2025同型",
    "stem": "一片 4 选 1 数据选择器 <code>74LS153</code>（<span class='m'><span class='ov'>E</span>=0</span>），地址端接 <span class='m'>A<sub>1</sub>=A, A<sub>0</sub>=B</span>，数据端接 <span class='m'>D<sub>0</sub>=0, D<sub>1</sub>=C, D<sub>2</sub>=C, D<sub>3</sub>=1</span>，则输出 <span class='mi'>Y</span> 实现的逻辑功能是（　）。",
    "diagram": null,
    "opts": {
      "A": "一位半加器本位和",
      "B": "三变量偶校验器",
      "C": "三变量多数表决器（全加进位）",
      "D": "三变量奇校验器"
    },
    "ans": "C",
    "explain": {
      "point": "74LS153 组合分析",
      "logic": "<span class='m'>Y = <span class='ov'>A</span>BC + A<span class='ov'>B</span>C + AB = AB + BC + AC</span>，即三变量多数表决器 / 一位全加器进位！",
      "trap": "速算技巧：套用 <span class='m'>Y=∑m<sub>i</sub>D<sub>i</sub></span> 直接展开化简。"
    },
    "id": 116,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "高频必考",
    "topic": "74LS85比较器级联",
    "stem": "一片 4 位数值比较器 <code>74LS85</code> 单独使用时，级联输入端 <span class='m'>I<sub>A&gt;B</sub>, I<sub>A=B</sub>, I<sub>A&lt;B</sub></span> 应接（　）；当两 4 位数全相等且级联输入接 <code>0, 0, 0</code> 时，输出 <span class='m'>L<sub>A&gt;B</sub>, L<sub>A=B</sub>, L<sub>A&lt;B</sub></span> 为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1, 0, 1</code>；<code>0, 1, 0</code>",
      "B": "<code>0, 1, 0</code>；<code>0, 0, 0</code>",
      "C": "<code>0, 1, 0</code>；<code>1, 0, 1</code>",
      "D": "<code>0, 0, 0</code>；<code>1, 0, 1</code>"
    },
    "ans": "C",
    "explain": {
      "point": "第 10 讲 PPT p.12",
      "logic": "常规单片接 <code>0, 1, 0</code>；特殊功能：4 位全等时 <code>000 → 101</code>、<code>101 → 000</code>（5 片 74LS85 并联可比 20 位即利用此特性）。",
      "trap": "2 级并联 20 位：初级 4 片每片用级联端比 5 位，第 5 片汇总 4 片的 > 和 < 输出。"
    },
    "id": 117,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "tag": "易错陷阱",
    "topic": "竞争与险象防坑",
    "stem": "（提纲防坑）关于组合逻辑电路的竞争与险象，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "竞争与险象是针对逻辑函数本身而言的，与具体电路实现无关",
      "B": "当表达式退化为 <span class='m'>A+<span class='ov'>A</span></span> 时产生 <code>0</code> 型险象（负尖脉冲），卡诺图中表现为存在相切而不相交的卡诺圈",
      "C": "只要表达式中某变量同时以原变量和反变量出现，就必然产生逻辑险象",
      "D": "消除静态逻辑险象唯一有效的方法是换用高速 TTL 芯片"
    },
    "ans": "B",
    "explain": {
      "point": "2020 真题填空 + 第 10 讲 PPT",
      "logic": "险象针对具体电路非函数（A 错）；0 型=<span class='m'>A+<span class='ov'>A</span></span> 负尖、1 型=<span class='m'>A<span class='ov'>A</span></span> 正尖，卡诺图看相切圈（B 对）；同时出现原反仅必要非充分（C 错）；三消除法：增冗余项、RC 滤波、加选通脉冲（D 错）。",
      "trap": "虽 2026 复习课宣布减负不考，但这 1 题涵盖竞争险象全部核心，30 秒兜底稳赚不赔！"
    },
    "id": 118,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS138配与非门函数分析",
    "tag": "真题同型",
    "diagram": "msi_138_logic",
    "stem": "如上图所示，74LS138 译码器使能端正常工作，输出端 <span class='m'><span class='ov'>Y</span><sub>1</sub>, <span class='ov'>Y</span><sub>2</sub>, <span class='ov'>Y</span><sub>4</sub>, <span class='ov'>Y</span><sub>7</sub></span> 接入四输入与非门，则输出 <span class='mi'>F</span> 实现的逻辑功能为（ ）。",
    "opts": {
      "A": "<span class='m'>F = A ⊕ B ⊕ C</span>（三位奇校验 / 全加器本位和）",
      "B": "<span class='m'>F = AB + BC + AC</span>（三人表决器 / 全加器进位）",
      "C": "<span class='m'>F = <span class='ov'>A ⊕ B ⊕ C</span></span>（三位偶校验）",
      "D": "<span class='m'>F = A + B + C</span>"
    },
    "ans": "A",
    "explain": {
      "point": "74LS138（Y'i = m_i'）配与非门直接出对应最小项之和",
      "logic": "由摩根律 F = (Y1'·Y2'·Y4'·Y7')' = m1 + m2 + m4 + m7；这 4 个最小项恰好是输入中“1 的个数为奇数”的全部组合，即 F = A ⊕ B ⊕ C。",
      "trap": "记住全加器高频最小项：和 S = ∑m(1,2,4,7)，进位 Co = ∑m(3,5,6,7)！"
    },
    "id": 119,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS138使能端失效分析",
    "tag": "易错陷阱",
    "diagram": "msi_138_logic",
    "stem": "在上图所示 74LS138 配四输入与非门电路中，若因接线失误将使能端 <span class='m'>S<sub>1</sub></span> 误接地（<code>0</code>），则无论输入 <span class='m'>A, B, C</span> 如何变化，输出 <span class='mi'>F</span> 恒为（ ）。",
    "opts": {
      "A": "<code>0</code>",
      "B": "<span class='m'>A ⊕ B ⊕ C</span>",
      "C": "高阻态 <code>Z</code>",
      "D": "<code>1</code>"
    },
    "ans": "A",
    "explain": {
      "point": "74LS138 禁用时所有低有效输出端全为高电平 1",
      "logic": "74LS138 正常工作须满足 S1=1 且 S2A'=S2B'=0。当 S1=0 时芯片被禁止，Y0'~Y7' 全部输出无效态 1，送入 4 输入与非门后 F = (1·1·1·1)' = 0。",
      "trap": "千万别以为“芯片禁止 → 输出全 0”！74LS138 输出低有效，禁止时全输出高电平 1。"
    },
    "id": 120,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS138配与门实现补函数",
    "tag": "真题同型",
    "stem": "将 74LS138（正常工作）的输出端 <span class='m'><span class='ov'>Y</span><sub>0</sub>, <span class='ov'>Y</span><sub>3</sub>, <span class='ov'>Y</span><sub>5</sub>, <span class='ov'>Y</span><sub>6</sub></span> 接入一只四输入<b>与门</b>（注意：不是与非门），则该与门输出的函数 <span class='mi'>F</span> 等于（ ）。",
    "opts": {
      "A": "<span class='m'>∏M(1, 2, 4, 7)</span>",
      "B": "<span class='m'>∑m(1, 2, 4, 7)</span>",
      "C": "<span class='m'>∑m(3, 5, 6, 7)</span>",
      "D": "<span class='m'>∑m(0, 3, 5, 6)</span>"
    },
    "ans": "B",
    "explain": {
      "point": "74LS138 低有效输出配“与门”等于未接入的那些最小项之和",
      "logic": "F = Y0'·Y3'·Y5'·Y6' = m0'·m3'·m5'·m6' = (m0 + m3 + m5 + m6)' = ∑m(1, 2, 4, 7)（也是 ∏M(0,3,5,6)）。",
      "trap": "配与非门：挑原函数的最小项；配与门：挑原函数为 0 的那些最小项（少脚数优化技巧）。"
    },
    "id": 121,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS151降维实现4变量函数",
    "tag": "真题同型",
    "diagram": "mux_p2s",
    "stem": "利用 1 片 8 选 1 数据选择器 74LS151 实现四变量逻辑函数 <span class='m'>F(A,B,C,D)</span> 时，将 <span class='m'>A, B, C</span> 依次接地址端 <span class='m'>A<sub>2</sub>, A<sub>1</sub>, A<sub>0</sub></span>，则 8 个数据输入端 <span class='m'>D<sub>0</sub>～D<sub>7</sub></span> 的接法集合为（ ）。",
    "opts": {
      "A": "必须外加 8 个与非门驱动每个数据端",
      "B": "只能接常量 <code>0</code> 或 <code>1</code>",
      "C": "无法用单片 74LS151 实现四变量函数，至少需要 2 片",
      "D": "仅需取自集合 <span class='m'>{0, 1, D, <span class='ov'>D</span>}</span>"
    },
    "ans": "D",
    "explain": {
      "point": "n 位地址 MUX 可单片无额外门（最多 1 个非门）实现 n+1 变量任意函数",
      "logic": "每组 (A,B,C) 对应 2 个最小项（D=0 与 D=1），对照真值表成对比较即可直接确定每个 Di 为 0、1、D 或 D'。",
      "trap": "降维法是每年期末必考核心：3 地址 74LS151 → 4 变量，2 地址 74LS153 → 3 变量。"
    },
    "id": 122,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS153双4选1共用地址端",
    "tag": "高频必考",
    "stem": "关于双 4 选 1 数据选择器 74LS153 的芯片引脚与扩展应用，下列说法<b>正确</b>的是（ ）。",
    "opts": {
      "A": "片内两个选择器拥有两组完全独立的地址线",
      "B": "单片 74LS153 不能拼成 8 选 1 数据选择器",
      "C": "74LS153 的使能端高电平有效",
      "D": "片内两个 4 选 1 选择器<b>共用</b>地址选择端 <span class='m'>A<sub>1</sub>, A<sub>0</sub></span>，但各自拥有独立的低有效使能端 <span class='m'><span class='ov'>S</span><sub>1</sub>, <span class='ov'>S</span><sub>2</sub></span>"
    },
    "ans": "D",
    "explain": {
      "point": "74LS153 内部结构与拼 8 选 1 方法",
      "logic": "74LS153 两个单元共用 A1, A0，独立使能 S1', S2'；把第 3 位地址 A2 分别原变量和反变量接至 S1'、S2'，再把两个输出经或门合并，单片即可拼出 8 选 1 MUX！",
      "trap": "正是因为共用地址端且独立使能，单片 74LS153 只需加 1 个非门和 1 个或门就能变 8 选 1。"
    },
    "id": 123,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS283实现二进制减法",
    "tag": "真题同型",
    "stem": "欲利用 4 位超前进位加法器 74LS283 实现 4 位二进制减法 <span class='m'>A - B</span>（补码运算），在 <span class='mi'>A</span> 端直接送入被减数时，对 <span class='mi'>B</span> 端及最低位进位输入 <span class='m'>C<sub>0</sub></span> 应如何处理？（ ）",
    "opts": {
      "A": "<span class='mi'>B</span> 各位按位取反后送入，且令 <span class='m'>C<sub>0</sub> = 0</span>",
      "B": "<span class='mi'>A</span>、 <span class='mi'>B</span> 均按位取反且令 <span class='m'>C<sub>0</sub> = 0</span>",
      "C": "<span class='mi'>B</span> 直接送入，且令 <span class='m'>C<sub>0</sub> = 1</span>",
      "D": "<span class='mi'>B</span> 各位按位取反后送入，且令 <span class='m'>C<sub>0</sub> = 1</span>"
    },
    "ans": "D",
    "explain": {
      "point": "补码减法硬件实现：A - B ≡ A + B' + 1 (mod 2^4)",
      "logic": "将 B 经 4 个反相器（或异或门受控取反）得到 B'，同时利用加法器最低位进位输入端 C0 = 1 实现“末位加 1”，即完成 A + [-B]补。",
      "trap": "漏置 C0 = 1 会导致结果比正确差值少 1（变成了反码加法）。"
    },
    "id": 124,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS283多片级联",
    "tag": "高频必考",
    "stem": "用两片 4 位并行加法器 74LS283 级联构成 8 位二进制加法器时，片间进位信号的正确接法是（ ）。",
    "opts": {
      "A": "低 4 位片的 <span class='m'>C<sub>4</sub></span> 经反相器接高 4 位片的 <span class='m'>C<sub>0</sub></span>",
      "B": "两片的 <span class='m'>C<sub>0</sub></span> 并联接 <code>0</code>，两片 <span class='m'>C<sub>4</sub></span> 经或门相或",
      "C": "低 4 位片的 <span class='m'>C<sub>4</sub></span> 接高 4 位片的 <span class='m'>C<sub>0</sub></span>，低 4 位片的 <span class='m'>C<sub>0</sub></span> 接 <code>0</code>",
      "D": "高 4 位片的 <span class='m'>C<sub>4</sub></span> 接低 4 位片的 <span class='m'>C<sub>0</sub></span>"
    },
    "ans": "C",
    "explain": {
      "point": "并行加法器片内超前进位、片间串行行波进位",
      "logic": "每片 74LS283 内部是 4 位超前进位，但两片直接级联时采用低片进位输出 C4 送高片进位输入 C0 的串行进位接法，加法运算低片 C0 接地（0）。",
      "trap": "注意方向：进位总是从低位片流向高位片。"
    },
    "id": 125,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS148优先编码器实算",
    "tag": "真题同型",
    "stem": "8-3 线优先编码器 74LS148 在使能输入 <span class='m'><span class='ov'>S</span> = 0</span> 时，若同时收到输入 <span class='m'><span class='ov'>I</span><sub>7</sub> = 1, <span class='ov'>I</span><sub>6</sub> = 0, <span class='ov'>I</span><sub>3</sub> = 0, <span class='ov'>I</span><sub>0</sub> = 0</span>（其余输入均为 1），则其编码输出 <span class='m'><span class='ov'>Y</span><sub>2</sub><span class='ov'>Y</span><sub>1</sub><span class='ov'>Y</span><sub>0</sub></span> 为（ ）。",
    "opts": {
      "A": "<code>110</code>",
      "B": "<code>001</code>",
      "C": "<code>111</code>",
      "D": "<code>100</code>"
    },
    "ans": "B",
    "explain": {
      "point": "74LS148 高下标优先且输入、输出均为反码（低有效）",
      "logic": "有效输入为 I6'、I3'、I0'，其中下标最大的 I6' 优先级最高；6 的原码为 110，74LS148 输出反码，故 Y2'Y1'Y0' = 001。",
      "trap": "最容易忘取反选成 110！切记 74LS148 的 I' 与 Y' 全是低电平有效（反码输出）。"
    },
    "id": 126,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS85比较器高位优先原则",
    "tag": "高频必考",
    "stem": "4 位数值比较器 74LS85 输入 <span class='m'>A<sub>3</sub>A<sub>2</sub>A<sub>1</sub>A<sub>0</sub> = 1010</span>、<span class='m'>B<sub>3</sub>B<sub>2</sub>B<sub>1</sub>B<sub>0</sub> = 1001</span>，此时级联输入端 <span class='m'>I<sub>(A&lt;B)</sub> = 1</span>（其余级联端为 0），则芯片比较输出为（ ）。",
    "opts": {
      "A": "<span class='m'>F<sub>(A&gt;B)</sub> = 0, F<sub>(A=B)</sub> = 0, F<sub>(A&lt;B)</sub> = 1</span>",
      "B": "<span class='m'>F<sub>(A&gt;B)</sub> = 0, F<sub>(A=B)</sub> = 1, F<sub>(A&lt;B)</sub> = 0</span>",
      "C": "输出不定，取决于时钟沿",
      "D": "<span class='m'>F<sub>(A&gt;B)</sub> = 1, F<sub>(A=B)</sub> = 0, F<sub>(A&lt;B)</sub> = 0</span>"
    },
    "ans": "D",
    "explain": {
      "point": "数值比较器从最高位逐位比较，本片已分出大小时忽略低位级联输入",
      "logic": "A3=B3=1, A2=B2=0, A1=1 > B1=0，在 A1 与 B1 处即已判定 A > B，因此完全不看低位级联输入 I_(A<B)，直接输出 F_(A>B) = 1。",
      "trap": "级联输入仅在本片 4 位完全相等（A=B）时才起决定作用！"
    },
    "id": 127,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS85相等时的级联判决",
    "tag": "高频必考",
    "stem": "当两片 74LS85 级联构成 8 位数值比较器时，低 4 位片的级联输入端 <span class='m'>(I<sub>A&gt;B</sub>, I<sub>A=B</sub>, I<sub>A&lt;B</sub>)</span> 应当固定接为（ ），且只有当高 4 位相等时最终结果才由低 4 位决定。",
    "opts": {
      "A": "<code>(0, 0, 0)</code>",
      "B": "<code>(0, 1, 0)</code>",
      "C": "<code>(1, 1, 1)</code>",
      "D": "<code>(1, 0, 1)</code>"
    },
    "ans": "B",
    "explain": {
      "point": "74LS85 单片使用或级联最低片的默认级联初值",
      "logic": "最低片下方已无更低位，默认相等，故须设 I_(A=B) = 1、I_(A>B) = I_(A<B) = 0，才能在 8 位全相等时正确输出 F_(A=B) = 1。",
      "trap": "若将低片三个级联端全接地 (0,0,0)，则当 A = B 时会输出异常的 (1,0,1) 而非 (0,1,0)！"
    },
    "id": 128,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "74LS48显示译码器控制端优先级",
    "tag": "易错陷阱",
    "stem": "在 BCD-七段显示译码器 74LS48 中，当灭灯端 <span class='m'><span class='ov'>BI</span>/<span class='ov'>RBO</span> = 0</span> 且试灯端 <span class='m'><span class='ov'>LT</span> = 0</span> 同时存在时，共阴极七段数码管显示为（ ）。",
    "opts": {
      "A": "全部点亮显示数字 “8”（<span class='m'><span class='ov'>LT</span></span> 优先级最高）",
      "B": "仅熄灭数字 “0”，其余正常显示",
      "C": "全部熄灭（<span class='m'><span class='ov'>BI</span></span> 优先级最高）",
      "D": "正常按当前 BCD 输入显示数字"
    },
    "ans": "C",
    "explain": {
      "point": "74LS48 三大控制端优先级：BI'(灭灯) > LT'(试灯) > RBI'(灭零)",
      "logic": "只要灭灯输入 BI' = 0，无论 LT'、RBI' 和 BCD 输入是什么，a~g 全部输出 0（强制熄灭）。只有 BI'=1 且 LT'=0 时才会全亮测灯显示 8。",
      "trap": "记忆口诀：“灭灯老大（全黑），试灯老二（全8），灭零老三（隐前导0）”。"
    },
    "id": 129,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "静态0型与静态1型险象代数判别",
    "tag": "真题同型",
    "stem": "若某一组合逻辑函数在其余变量取某组固定值时，退化为 <span class='m'>F = A · <span class='ov'>A</span></span> 的形式，则当 <span class='mi'>A</span> 发生变化时，电路可能产生（ ）。",
    "opts": {
      "A": "功能逻辑恒为 1，不会产生任何险象",
      "B": "静态 1 型险象（负尖脉冲干扰）",
      "C": "动态险象",
      "D": "静态 0 型险象（正尖脉冲干扰）"
    },
    "ans": "D",
    "explain": {
      "point": "A + A' 产生静态 1 型险象；A · A' 产生静态 0 型险象",
      "logic": "理想稳态下 A · A' 恒为 0，但在 A 由 0→1 或 1→0 跳变瞬间，因反相路径延时可能短暂出现 A=1 且 A'=1，输出窜出短暂高电平正尖脉冲，称为静态 0 型险象。",
      "trap": "简记：“稳态为 0 窜出正脉冲 → 0 型险象；稳态为 1 跌出负脉冲 → 1 型险象”。"
    },
    "id": 130,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "消除险象工程措施辨析",
    "tag": "高频必考",
    "stem": "下列措施中，<b>不能</b>用来消除或抑制组合逻辑电路竞争-险象的是（ ）。",
    "opts": {
      "A": "修改逻辑设计，增加消除险象的冗余项",
      "B": "在输出端并联几十 pF 的小容量滤波电容",
      "C": "引入同步选通脉冲，避开信号跳变过渡期再采样输出",
      "D": "把所有逻辑门统一更换为传输延迟更短的高速同系列门电路"
    },
    "ans": "D",
    "explain": {
      "point": "消除组合冒险的三大合法途径与无效误区",
      "logic": "竞争-险象源于多条路径门级数/延迟不等，整体换高速芯片只能让尖脉冲变窄，无法消除路径延迟差；增加冗余项、输出加滤波电容、引入选通脉冲（或改为同步时序系统）才是有效消险方法。",
      "trap": "注意：输出端加滤波电容会略微变慢边沿，因此仅适合对速度要求不极端的场合，但在概念上属于教材经典三大消险法之一。"
    },
    "id": 131,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "行波进位与超前进位延迟对比",
    "tag": "高频必考",
    "stem": "与串行（行波）进位并行加法器相比，<b>超前进位加法器（CLA）</b>大幅提高运算速度的根本原因是（ ）。",
    "opts": {
      "A": "采用时钟同步流水线，每个周期只算 1 位",
      "B": "省去了所有半加器与异或门",
      "C": "各位进位均直接由加数、被加数及 <span class='m'>C<sub>0</sub></span> 通过两级组合门并行算出，无需逐位等待低位进位",
      "D": "降低了电源电压从而缩短三极管存储时间"
    },
    "ans": "C",
    "explain": {
      "point": "超前进位（Carry Look-Ahead）并行展开进位公式",
      "logic": "利用 G_i = A_i B_i 与 P_i = A_i ⊕ B_i 将 C_1, C_2, C_3, C_4 全部展开成仅含 G, P, C0 的两级与或式，各级进位同时产生，彻底消除行波串行延时。",
      "trap": "代价是位数越多硬件门输入端数激增，因此工程上常做成 4 位一片（如 74LS283）再级联。"
    },
    "id": 132,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "高低有效译码器配门规律",
    "tag": "高频必考",
    "stem": "若某 3-8 线二进制译码器的输出为<b>高电平有效</b>（即 <span class='m'>Y<sub>i</sub> = m<sub>i</sub></span>），则欲实现组合函数 <span class='m'>F = ∑m(1, 3, 6)</span> 时，应将 <span class='m'>Y<sub>1</sub>, Y<sub>3</sub>, Y<sub>6</sub></span> 接入一只（ ）。",
    "opts": {
      "A": "三输入或非门",
      "B": "三输入与非门",
      "C": "三输入或门",
      "D": "三输入与门"
    },
    "ans": "C",
    "explain": {
      "point": "高有效译码器配或门；低有效译码器（74LS138）配与非门",
      "logic": "当输出直接等于最小项 Y_i = m_i 时，把所需最小项用或门相加即得 F = m1 + m3 + m6；而 74LS138 输出为反码 m_i'，才需要配与非门利用摩根律转成最小项之和。",
      "trap": "看清题目说的是“高电平有效”还是“74LS138 低电平有效”，别形成肌肉记忆一律选与非门！"
    },
    "id": 133,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch4",
    "topic": "三人表决器最小项与MSI实现",
    "tag": "真题同型",
    "stem": "设计一个多数通过的<b>三人表决器</b>（三人中至少 2 人同意则输出 1），其最小项表达式及仅用 1 片 4 选 1 数据选择器（如 74LS153 中的一路，地址接 <span class='m'>A, B</span>）时的数据端 <span class='m'>(D<sub>0</sub>, D<sub>1</sub>, D<sub>2</sub>, D<sub>3</sub>)</span> 接法分别为（ ）。",
    "opts": {
      "A": "<span class='m'>∑m(1, 2, 4, 7)</span>；<span class='m'>(C, <span class='ov'>C</span>, <span class='ov'>C</span>, C)</span>",
      "B": "<span class='m'>∑m(3, 5, 6, 7)</span>；<span class='m'>(0, <span class='ov'>C</span>, <span class='ov'>C</span>, 1)</span>",
      "C": "<span class='m'>∑m(3, 5, 6, 7)</span>；<span class='m'>(0, C, C, 1)</span>",
      "D": "<span class='m'>∑m(3, 4, 5, 6)</span>；<span class='m'>(1, C, C, 0)</span>"
    },
    "ans": "C",
    "explain": {
      "point": "三人表决器 F = AB + BC + AC = ∑m(3,5,6,7) 与 4 选 1 MUX 降维",
      "logic": "令 A1=A, A0=B：AB=00 时 F=0 (D0=0)；AB=01 时 F=C (D1=C)；AB=10 时 F=C (D2=C)；AB=11 时 F=1 (D3=1)，故数据端为 (0, C, C, 1)。",
      "trap": "三人表决器与全加器进位输出 Co 是完全相同的逻辑函数 ∑m(3,5,6,7)！"
    },
    "id": 134,
    "chapterName": "组合逻辑与 MSI 器件",
    "chapterShort": "组合与MSI"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "触发器基本特点与归属",
    "stem": "关于触发器的基本定义与逻辑归属，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "触发器是组合逻辑电路的一种，输出只取决于当前输入",
      "B": "输入信号撤销后，触发器仍能保存所置状态，具有记忆功能",
      "C": "触发器属于时序逻辑电路的基本存储单元",
      "D": "触发器具有 <code>0</code> 和 <code>1</code> 两个能自行保持的稳定状态，是双稳态电路"
    },
    "ans": "A",
    "explain": {
      "point": "第 11 讲 PPT p.5 + 期末重点",
      "logic": "触发器有记忆功能、有两个稳定状态，属于时序逻辑电路，绝非组合逻辑电路！",
      "trap": "老师期末重点 PPT 专门强调“触发器属于时序逻辑电路”。"
    },
    "id": 135,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "触发器三种分类与五描述",
    "stem": "触发器的五种功能描述方法包括特性表、特性方程、激励表、波形图和状态转换图，其中状态转换图必须包含的三要素是（　）。",
    "diagram": null,
    "opts": {
      "A": "真值表、卡诺图、逻辑门图",
      "B": "输入变量、输出电压、噪声容限",
      "C": "独立状态圆圈、转移方向（现态→次态）、转移条件",
      "D": "时钟频率、占空比、电源电压"
    },
    "ans": "C",
    "explain": {
      "point": "第 11 讲 PPT p.25",
      "logic": "触发器状态转换图三要素：独立状态圆圈、转移方向、转移条件（输入取值）。",
      "trap": "同时牢记触发器按结构、功能、触发方式三种分类结果不同！"
    },
    "id": 136,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "机械开关消抖电路",
    "stem": "为了消除机械按键开关在闭合或断开瞬间因弹跳产生的多次错误脉冲（机械开关消抖），最经典实用的电路是（　）。",
    "diagram": null,
    "opts": {
      "A": "多谐振荡器",
      "B": "数据选择器 <code>74LS151</code>",
      "C": "单稳态触发器",
      "D": "基本 RS 触发器"
    },
    "ans": "D",
    "explain": {
      "point": "第 11 讲 PPT p.18 + 期末重点",
      "logic": "基本 RS 触发器具有双稳态保持特性，开关首次触碰即翻转锁存，后续机械弹跳使输入处于保持态 <code>11</code>，输出干净无抖动！",
      "trap": "区别记忆：开关消抖 = 基本 RS；脉冲展宽 = 单稳态；带噪波形整形 = 施密特！"
    },
    "id": 137,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "易错陷阱",
    "topic": "与非门基本RS约束",
    "stem": "由两个与非门首尾交叉耦合构成的基本 RS 触发器，其输入端（<span class='m'><span class='ov'>R<sub>D</sub></span>, <span class='ov'>S<sub>D</sub></span></span>）低电平有效，正常工作时的约束条件为（　），当 <span class='m'><span class='ov'>R<sub>D</sub></span>=1, <span class='ov'>S<sub>D</sub></span>=1</span> 时触发器处于（　）状态。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>R<sub>D</sub></span> · <span class='ov'>S<sub>D</sub></span> = 0</span>（禁 <code>11</code>）；置 <code>1</code>",
      "B": "<span class='m'><span class='ov'>R<sub>D</sub></span> + <span class='ov'>S<sub>D</sub></span> = 1</span>（禁 <code>00</code>）；清 <code>0</code>",
      "C": "<span class='m'>R·S = 0</span>；不定态",
      "D": "<span class='m'><span class='ov'>R<sub>D</sub></span> + <span class='ov'>S<sub>D</sub></span> = 1</span>（禁 <code>00</code>）；保持"
    },
    "ans": "D",
    "explain": {
      "point": "第 12 讲随堂测验原题！",
      "logic": "与非门基本 RS 低有效：<code>01</code> 清 0、<code>10</code> 置 1、<code>11</code> 保持、<code>00</code> 不定（<span class='m'>Q=<span class='ov'>Q</span>=1</span>），故约束为 <span class='m'><span class='ov'>R<sub>D</sub></span>+<span class='ov'>S<sub>D</sub></span>=1</span>！",
      "trap": "超级高频陷阱：同步 RS 与或非门基本 RS 高有效才禁 <code>11</code>（<span class='m'>R·S=0</span>）！"
    },
    "id": 138,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "空翻现象",
    "stem": "在同步（钟控）RS 触发器或 D 锁存器（如 <code>74LS75</code>）中，在 <span class='m'>CP = 1</span> 期间若输入信号多次变化导致输出端随输入多次翻转，这种缺陷称为（　）。",
    "diagram": null,
    "opts": {
      "A": "死锁现象",
      "B": "一次变化现象",
      "C": "竞争冒险",
      "D": "空翻现象"
    },
    "ans": "D",
    "explain": {
      "point": "第 11 讲核心概念",
      "logic": "电平触发的同步 RS 和 D 锁存器在 <span class='m'>CP=1</span> 整个高电平期间门均打开，存在“空翻”现象。",
      "trap": "主从结构克服了空翻，但仍有“一次变化”现象。"
    },
    "id": 139,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "脉冲触发与一次变化",
    "stem": "下列触发器中，属于<span class='b'>脉冲触发</span>方式、克服了“空翻”现象但仍存在“一次变化（一次翻转）”现象的是（　）。",
    "diagram": null,
    "opts": {
      "A": "维持阻塞边沿 D 触发器（<code>74LS74</code>）",
      "B": "基本 RS 触发器",
      "C": "主从 JK 触发器",
      "D": "同步 D 锁存器（<code>74LS75</code>）"
    },
    "ans": "C",
    "explain": {
      "point": "23/24 真题原题",
      "logic": "主从触发器两步动作（CP=1 主收，CP↓ 从翻），属脉冲触发，克服了空翻但 CP=1 期间主触发器仍受干扰而产生一次变化。",
      "trap": "能彻底克服空翻与一次变化的是边沿触发器（74LS74）！"
    },
    "id": 140,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "边沿触发器彻底克服",
    "stem": "能同时彻底克服同步触发器“空翻”现象和主从触发器“一次变化”现象、抗干扰能力最强的触发器是（　），其典型维持阻塞结构由（　）对称构成。",
    "diagram": null,
    "opts": {
      "A": "边沿触发器（<code>74LS74</code>）、6 个与非门",
      "B": "基本 RS 触发器、2 个与非门",
      "C": "同步 D 锁存器（<code>74LS75</code>）、4 个与非门",
      "D": "主从 RS 触发器（<code>74LS71</code>）、4 个或非门"
    },
    "ans": "A",
    "explain": {
      "point": "第 11 讲 PPT p.38～40",
      "logic": "边沿触发器次态仅取决于 CP 有效沿瞬间的输入，抗干扰最强；维持阻塞 D 触发器由 6 个与非门对称构成。",
      "trap": "边沿触发器 4 种结构：维持阻塞、门传输延迟差、CMOS 传输门、二极管配置。"
    },
    "id": 141,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "无约束触发器集合",
    "stem": "在 RS、JK、D、T、T' 五种逻辑功能的触发器中，存在输入约束条件的有（　）。",
    "diagram": null,
    "opts": {
      "A": "RS 和 T 触发器",
      "B": "只有 RS 触发器",
      "C": "五种触发器均有约束条件",
      "D": "RS 和 JK 触发器"
    },
    "ans": "B",
    "explain": {
      "point": "五大功能触发器约束对比",
      "logic": "只有 RS 触发器存在约束条件；JK、D、T、T' 触发器均无任何输入约束！",
      "trap": "JK 触发器把 RS 禁止态 <code>11</code> 改造成了最有用的“翻转”功能。"
    },
    "id": 142,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "国标符号识别",
    "stem": "如图 Q3 所示的 4 个国标触发器符号中，属于<span class='b'>下降沿触发</span>且带有<span class='b'>低电平有效异步清零端</span>的是（　）。",
    "diagram": "ff_symbols",
    "opts": {
      "A": "图 (b)",
      "B": "图 (d)",
      "C": "图 (a)",
      "D": "图 (c)"
    },
    "ans": "B",
    "explain": {
      "point": "触发器图形符号必考",
      "logic": "图 (a) 高电平触发；图 (b) 低电平触发；图 (c) 上升沿触发；图 (d) 时钟端有小圆圈+动态三角 = 下降沿触发，且底端 R 有圆圈 = 低有效异步清零！",
      "trap": "速记：有三角=边沿触发，有圈=低/下降有效，无圈=高/上升有效。"
    },
    "id": 143,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "异步端最高优先级",
    "stem": "集成边沿 D 触发器 <code>74LS74</code> 正常工作时，异步清零端 <span class='m'><span class='ov'>R<sub>D</sub></span></span> 与异步置位端 <span class='m'><span class='ov'>S<sub>D</sub></span></span> 应接（　）；若令 <span class='m'><span class='ov'>S<sub>D</sub></span>=0, <span class='ov'>R<sub>D</sub></span>=1, D=0</span>，此时无论时钟 <span class='mi'>CP</span> 状态如何，输出 <span class='mi'>Q</span> 立即为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1, 1</code>；<code>1</code>",
      "B": "<code>0, 1</code>；保持不变",
      "C": "<code>1, 1</code>；<code>0</code>",
      "D": "<code>0, 0</code>；<code>0</code>"
    },
    "ans": "A",
    "explain": {
      "point": "异步端优先级铁律",
      "logic": "异步端低电平有效，正常同步工作时须接 <code>1, 1</code>；当 <span class='m'><span class='ov'>S<sub>D</sub></span>=0</span> 时最高优先立即异步置 <code>1</code>，不受 CP 和 D 端控制！",
      "trap": "注意审清是 <span class='m'><span class='ov'>S<sub>D</sub></span>=0</span>（置 1）还是 <span class='m'><span class='ov'>R<sub>D</sub></span>=0</span>（清 0）！"
    },
    "id": 144,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "JK触发器特征与动作",
    "stem": "JK 触发器的特征方程是（　）；已知初态 <span class='m'>Q<sup>n</sup> = 1</span>，若输入 <span class='m'>J = 0, K = 1</span>，在有效时钟沿到来后次态 <span class='m'>Q<sup>n+1</sup></span> 为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>Q<sup>n+1</sup> = S + <span class='ov'>R</span>Q<sup>n</sup></span>；<code>1</code>",
      "B": "<span class='m'>Q<sup>n+1</sup> = JQ<sup>n</sup> + <span class='ov'>K</span><span class='ov'>Q<sup>n</sup></span></span>；<code>0</code>",
      "C": "<span class='m'>Q<sup>n+1</sup> = J<span class='ov'>Q<sup>n</sup></span> + <span class='ov'>K</span>Q<sup>n</sup></span>；<code>0</code>",
      "D": "<span class='m'>Q<sup>n+1</sup> = J<span class='ov'>Q<sup>n</sup></span> + KQ<sup>n</sup></span>；<code>1</code>"
    },
    "ans": "C",
    "explain": {
      "point": "JK 触发器特征方程",
      "logic": "JK 四功能：<code>00</code> 保持、<code>01</code> 清 0、<code>10</code> 置 1、<code>11</code> 翻转；代入方程 <span class='m'>0·0 + 0·1 = 0</span>。",
      "trap": "口诀：J 管置 1（与 <span class='m'><span class='ov'>Q</span></span> 相与），K 管清 0（<span class='m'><span class='ov'>K</span></span> 与 Q 相与）。"
    },
    "id": 145,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "JK触发器激励表",
    "stem": "若希望 JK 触发器的状态由现态 <span class='m'>Q<sup>n</sup> = 0</span> 跳转到次态 <span class='m'>Q<sup>n+1</sup> = 1</span>，则激励输入 <span class='m'>J, K</span> 应满足（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>J = ×, K = 0</span>",
      "B": "<span class='m'>J = ×, K = 1</span>",
      "C": "<span class='m'>J = 0, K = ×</span>",
      "D": "<span class='m'>J = 1, K = ×</span>"
    },
    "ans": "D",
    "explain": {
      "point": "JK 驱动/激励表",
      "logic": "0→1 可通过置 1（<code>10</code>）或翻转（<code>11</code>）实现，故 <span class='m'>J=1, K=×</span>！",
      "trap": "完整 JK 激励表口诀：<code>0→0: 0×</code>、<code>0→1: 1×</code>、<code>1→0: ×1</code>、<code>1→1: ×0</code>。"
    },
    "id": 146,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "多输入JK内部逻辑",
    "stem": "某些集成 JK 触发器芯片带有多个输入端 <span class='m'>J<sub>1</sub>, J<sub>2</sub>, J<sub>3</sub></span> 和 <span class='m'>K<sub>1</sub>, K<sub>2</sub>, K<sub>3</sub></span>，它们在芯片内部遵循（　）逻辑关系。",
    "diagram": null,
    "opts": {
      "A": "逻辑或（<span class='m'>J = J<sub>1</sub> + J<sub>2</sub> + J<sub>3</sub></span>）",
      "B": "逻辑与（<span class='m'>J = J<sub>1</sub>·J<sub>2</sub>·J<sub>3</sub></span>）",
      "C": "逻辑异或（<span class='m'>J = J<sub>1</sub>⊕J<sub>2</sub>⊕J<sub>3</sub></span>）",
      "D": "互相独立，仅 <span class='m'>J<sub>1</sub></span> 有效"
    },
    "ans": "B",
    "explain": {
      "point": "第 11 讲 PPT p.36",
      "logic": "集成 JK 的多个 J 端或 K 端在内部接至同一与门输入，即 <span class='m'>J=J<sub>1</sub>J<sub>2</sub>J<sub>3</sub>, K=K<sub>1</sub>K<sub>2</sub>K<sub>3</sub></span>。",
      "trap": "因此未使用的多余 J/K 端必须接高电平 <code>1</code>，不能接地！"
    },
    "id": 147,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "T触发器状态序列",
    "stem": "（2026 复习课重点点名）已知某边沿 T 触发器初态 <span class='m'>Q<sup>0</sup> = 0</span>，在连续 4 个有效时钟沿到来前输入依次为 <span class='m'>T = 1, 0, 1, 1</span>，则这 4 拍时钟后输出 <span class='mi'>Q</span> 的状态序列为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0, 1, 1, 0</code>",
      "B": "<code>1, 0, 0, 1</code>",
      "C": "<code>1, 0, 1, 0</code>",
      "D": "<code>1, 1, 0, 1</code>"
    },
    "ans": "D",
    "explain": {
      "point": "2026复习课必考·T触发器",
      "logic": "T 触发器特征方程 <span class='m'>Q<sup>n+1</sup>=T⊕Q<sup>n</sup></span>（0 保 1 翻）：<code>0</code>→(1翻)→<code>1</code>→(0保)→<code>1</code>→(1翻)→<code>0</code>→(1翻)→<code>1</code>，即 <code>1, 1, 0, 1</code>。",
      "trap": "只要看清初态是 0 还是 1，遇 1 翻、遇 0 保，绝不会算错！"
    },
    "id": 148,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "T触发器逆向推算",
    "stem": "已知某 T 触发器在连续 4 拍有效时钟沿作用下，状态从初态 <span class='m'>Q<sup>0</sup> = 1</span> 依次变为 <code>1 → 0 → 0 → 1</code>，则这 4 拍对应的输入序列 <span class='mi'>T</span> 依次是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0, 1, 1, 0</code>",
      "B": "<code>0, 1, 0, 1</code>",
      "C": "<code>1, 0, 0, 1</code>",
      "D": "<code>1, 1, 0, 1</code>"
    },
    "ans": "B",
    "explain": {
      "point": "T 触发器激励方程",
      "logic": "由 <span class='m'>T = Q<sup>n</sup>⊕Q<sup>n+1</sup></span>（不变为 0、翻转为 1）：1→1(0)、1→0(1)、0→0(0)、0→1(1)，故为 <code>0, 1, 0, 1</code>。",
      "trap": "T 触发器激励表极其对称：<code>0→0:0, 0→1:1, 1→0:1, 1→1:0</code>。"
    },
    "id": 149,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "T'触发器与二分频链",
    "stem": "（2026 复习课点名）关于 T' 触发器（计数/翻转触发器），下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "每来一个有效时钟沿就翻转一次，可作二分频器；3 级 T' 级联可实现 8 分频",
      "B": "有专门独立生产的 T' 触发器集成芯片，不能由 JK 或 D 触发器转换",
      "C": "特征方程为 <span class='m'>Q<sup>n+1</sup> = Q<sup>n</sup></span>，仅具有保持功能",
      "D": "存在约束条件 <span class='m'>T'·Q = 0</span>"
    },
    "ans": "A",
    "explain": {
      "point": "T' 触发器与分频",
      "logic": "T' 特征方程 <span class='m'>Q<sup>n+1</sup>=<span class='ov'>Q<sup>n</sup></span></span>，每拍必翻转（二分频），n 级级联实现 <span class='m'>2<sup>n</sup></span> 分频；由 JK 令 J=K=1 或 D 令 <span class='m'>D=<span class='ov'>Q</span></span> 转换而得。",
      "trap": "若输入时钟 16kHz 经 3 级 T' 级联，末级输出为 16/8 = 2kHz！"
    },
    "id": 150,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "真题同型",
    "topic": "D触发器转JK触发器",
    "stem": "（2020 真题原题）用边沿 D 触发器和门电路实现 JK 触发器功能，输入端 <span class='mi'>D</span> 的驱动方程应接为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>D = J<span class='ov'>Q<sup>n</sup></span> + <span class='ov'>K</span>Q<sup>n</sup></span>",
      "B": "<span class='m'>D = J⊕K⊕Q<sup>n</sup></span>",
      "C": "<span class='m'>D = JQ<sup>n</sup> + <span class='ov'>K</span><span class='ov'>Q<sup>n</sup></span></span>",
      "D": "<span class='m'>D = J<span class='ov'>Q<sup>n</sup></span> + KQ<sup>n</sup></span>"
    },
    "ans": "A",
    "explain": {
      "point": "2020 真题·触发器转换",
      "logic": "直接令 D 特征方程 <span class='m'>Q<sup>n+1</sup>=D</span> 等于目标 JK 特征方程，即 <span class='m'>D = J<span class='ov'>Q<sup>n</sup></span> + <span class='ov'>K</span>Q<sup>n</sup></span>。",
      "trap": "D 触发器转任何其他触发器最简单：直接把目标特征方程赋给 D！"
    },
    "id": 151,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "D触发器转T与T'",
    "stem": "用边沿 D 触发器外加门电路分别实现 <span class='b'>T 触发器</span> 和 <span class='b'>T' 触发器</span> 功能，其驱动端 <span class='mi'>D</span> 应分别接为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>D = T·Q<sup>n</sup></span>、<span class='m'>D = Q<sup>n</sup></span>",
      "B": "<span class='m'>D = T⊙Q<sup>n</sup></span>、<span class='m'>D = <span class='ov'>Q<sup>n</sup></span></span>",
      "C": "<span class='m'>D = T⊕Q<sup>n</sup></span>、<span class='m'>D = <span class='ov'>Q<sup>n</sup></span></span>",
      "D": "<span class='m'>D = T + <span class='ov'>Q<sup>n</sup></span></span>、<span class='m'>D = 1</span>"
    },
    "ans": "C",
    "explain": {
      "point": "D→T 与 D→T' 转换",
      "logic": "对照特征方程：D→T 令 <span class='m'>D = T⊕Q<sup>n</sup></span>（加 1 只异或门）；D→T' 令 <span class='m'>D = <span class='ov'>Q<sup>n</sup></span></span>（直接把 <span class='m'><span class='ov'>Q</span></span> 反馈回 D，免外加门）。",
      "trap": "2020 真题曾考将 D 接 <span class='m'>D=<span class='ov'>Q</span></span> 构成二分频器！"
    },
    "id": 152,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "高频必考",
    "topic": "JK转D/T/T'",
    "stem": "利用 JK 触发器分别实现 <span class='b'>D 触发器</span>、<span class='b'>T 触发器</span>、<span class='b'>T' 触发器</span>，其 <span class='m'>J, K</span> 端的接法依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>J=<span class='ov'>D</span>, K=D</span>；<span class='m'>J=T, K=<span class='ov'>T</span></span>；<span class='m'>J=K=1</span>",
      "B": "<span class='m'>J=D, K=<span class='ov'>D</span></span>；<span class='m'>J=T, K=1</span>；<span class='m'>J=1, K=0</span>",
      "C": "<span class='m'>J=D, K=<span class='ov'>D</span></span>；<span class='m'>J=K=T</span>；<span class='m'>J=K=1</span>",
      "D": "<span class='m'>J=D, K=D</span>；<span class='m'>J=K=T</span>；<span class='m'>J=K=0</span>"
    },
    "ans": "C",
    "explain": {
      "point": "JK 万能转换表",
      "logic": "代入 <span class='m'>Q<sup>n+1</sup>=J<span class='ov'>Q</span>+<span class='ov'>K</span>Q</span> 验算：<span class='m'>J=D,K=<span class='ov'>D</span> ⇒ D(<span class='ov'>Q</span>+Q)=D</span>；<span class='m'>J=K=T ⇒ T⊕Q</span>；<span class='m'>J=K=1 ⇒ <span class='ov'>Q</span></span>。",
      "trap": "JK 触发器功能最全，可一键退化为 D、T、T' 三种触发器！"
    },
    "id": 153,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "tag": "易错陷阱",
    "topic": "触发器转换触发方式",
    "stem": "若用一个<span class='b'>下降沿触发</span>的边沿 JK 触发器接成 <span class='m'>J = K = T</span> 构成 T 触发器，则所得到的 T 触发器的翻转时刻为（　）。",
    "diagram": null,
    "opts": {
      "A": "变为双边沿触发",
      "B": "固定为高电平触发",
      "C": "固定为上升沿触发",
      "D": "仍为下降沿触发（由被转换的原触发器决定）"
    },
    "ans": "D",
    "explain": {
      "point": "第 11 讲 PPT p.44",
      "logic": "T 与 T' 触发器不改变原触发器的时钟触发结构，其翻转时刻完全由被转换的原触发器决定！",
      "trap": "审清题干：转换只改变逻辑功能，不改变原芯片的触发方式。"
    },
    "id": 154,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "触发器波形·异步清零即时性",
    "tag": "真题同型",
    "diagram": "ff_waveform",
    "stem": "如上图所示为上升沿触发 D 触发器的输入波形，异步清零端 <span class='m'><span class='ov'>R</span><sub>D</sub></span> 低电平有效。在 <span class='m'>t<sub>3</sub></span> 与 <span class='m'>t<sub>4</sub></span> 之间出现 <span class='m'><span class='ov'>R</span><sub>D</sub> = 0</span> 脉冲时，输出 <span class='mi'>Q</span> 将（ ）。",
    "opts": {
      "A": "在 <span class='m'><span class='ov'>R</span><sub>D</sub></span> 变低瞬间<b>立即清零</b>为 <code>0</code>，无需等待 <span class='m'>t<sub>4</sub></span> 时钟沿",
      "B": "立即翻转并在脉冲结束后自动恢复为 <code>1</code>",
      "C": "保持为 <code>1</code>，直到 <span class='m'>t<sub>4</sub></span> 时钟上升沿才清零",
      "D": "因 <span class='m'>D = 1</span> 优先级更高，<span class='mi'>Q</span> 始终保持为 <code>1</code>"
    },
    "ans": "A",
    "explain": {
      "point": "异步清零端 R'D 不受 CP 控制、优先级高于时钟与数据端",
      "logic": "t3 时刻因 D=1 使 Q 置 1；随后在 t3~t4 间 R'D 出现低电平脉冲，触发器立刻被异步清零（Q 骤降为 0）；即使脉冲结束后 R'D 恢复为 1，在 t4 到来前 Q 仍保持 0。",
      "trap": "异步清零脉冲结束后 Q 不会“自动弹回 1”，必须等下一个时钟有效沿（t4）重新采样 D。"
    },
    "id": 155,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "触发器波形·各拍状态序列",
    "tag": "真题同型",
    "diagram": "ff_waveform",
    "stem": "针对上图所示上升沿 D 触发器（初始 <span class='m'>Q = 0</span>），在 <span class='m'>t<sub>1</sub>, t<sub>2</sub>, t<sub>3</sub>, t<sub>4</sub>, t<sub>5</sub></span> 五个时钟上升沿刚过后的瞬间，输出 <span class='mi'>Q</span> 依次为（ ）。",
    "opts": {
      "A": "<code>0, 1, 0, 1, 0</code>",
      "B": "<code>1, 0, 0, 1, 0</code>",
      "C": "<code>1, 0, 1, 0, 0</code>",
      "D": "<code>1, 0, 1, 1, 0</code>"
    },
    "ans": "D",
    "explain": {
      "point": "上升沿 D 触发器特征方程 Q* = D（各沿采样瞬间 D 的电平）",
      "logic": "读图各上升沿处的 D 电平：t1 时 D=1→Q=1；t2 时 D=0→Q=0；t3 时 D=1→Q=1（随后被异步脉冲清 0）；t4 前 R'D 已恢复为 1 且 D=1→Q=1；t5 时 D=0→Q=0，故各沿后瞬间序列为 1,0,1,1,0。",
      "trap": "看清 t4 时 R'D 已回到高电平 1，因此 t4 正常采样 D=1，不会继续清零。"
    },
    "id": 156,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "国标触发器符号精细识别",
    "tag": "高频必考",
    "diagram": "ff_symbols",
    "stem": "如上图所示四种国标 D 触发器逻辑符号中，表示<b>下降沿触发</b>且<b>异步清零端低电平有效</b>的是（ ）。",
    "opts": {
      "A": "图 (a)",
      "B": "图 (b)",
      "C": "图 (d)",
      "D": "图 (c)"
    },
    "ans": "C",
    "explain": {
      "point": "国标时钟符号：无三角=电平触发，有三角=边沿触发，外加圆圈=低/下降沿有效",
      "logic": "(a) 高电平触发、R 高有效；(b) 低电平触发、R' 低有效；(c) 上升沿触发、R' 低有效；(d) 外圆圈 + 内动态三角 = 下降沿触发，且底部 R 端带圆圈 = 低电平有效。",
      "trap": "不要把(b)的“单圆圈无三角（低电平触发）”错看成下降沿触发！"
    },
    "id": 157,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "同步RS触发器空翻与约束",
    "tag": "高频必考",
    "stem": "关于高电平触发的<b>同步 RS 触发器</b>，下列描述中<b>正确</b>的是（ ）。",
    "opts": {
      "A": "仅在 <span class='m'>CP</span> 上升沿瞬间改变状态，不会空翻",
      "B": "当 <span class='m'>CP = 0</span> 时，输出强制清零为 <code>0</code>",
      "C": "当 <span class='m'>CP = 1</span> 期间，输出会随 <span class='m'>S, R</span> 多次变化而出现“空翻”，且仍存在 <span class='m'>SR = 0</span> 约束",
      "D": "引入时钟 <span class='m'>CP</span> 后彻底消除了 <span class='m'>S = R = 1</span> 的不定状态"
    },
    "ans": "C",
    "explain": {
      "point": "同步（电平）RS 触发器的两大缺陷：空翻 + 约束条件",
      "logic": "同步 RS 仅用 CP=1 打开输入控制门，因此在 CP=1 整个高电平期间对 S, R 都是透明的（易空翻），且 S=R=1 撤销时仍会进入不定态；CP=0 时保持原态而非清零。",
      "trap": "只有边沿触发器才彻底克服空翻和一次变化；只有 JK/D/T 触发器才无输入约束。"
    },
    "id": 158,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "建立时间tsu与保持时间th",
    "tag": "高频必考",
    "stem": "为了保证边沿触发器可靠地接收输入数据，输入信号必须在时钟有效沿到来<b>之前</b>至少稳定一段（ ），并在有效沿到来<b>之后</b>继续维持稳定一段（ ）。",
    "opts": {
      "A": "存储时间 <span class='m'>t<sub>s</sub></span>；恢复时间 <span class='m'>t<sub>r</sub></span>",
      "B": "建立时间 <span class='m'>t<sub>su</sub></span>；保持时间 <span class='m'>t<sub>h</sub></span>",
      "C": "传输延迟 <span class='m'>t<sub>pd</sub></span>；脉宽 <span class='m'>t<sub>W</sub></span>",
      "D": "保持时间 <span class='m'>t<sub>h</sub></span>；建立时间 <span class='m'>t<sub>su</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "边沿触发器动态时序两大参数：t_su（前）与 t_h（后）",
      "logic": "Setup time (t_su) 是有效沿之前数据必须提前建立稳定的最短时间；Hold time (t_h) 是有效沿之后数据还必须保持不变的最短时间，违背任一条件都可能引发亚稳态。",
      "trap": "字面即含义：“先建立（前），后保持（后）”。"
    },
    "id": 159,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "D触发器级联分频计算",
    "tag": "高频必考",
    "stem": "将 3 个上升沿 D 触发器均接成 <span class='m'>D = <span class='ov'>Q</span></span> 的二分频形式并串联级联（前级 <span class='m'><span class='ov'>Q</span></span> 接后级 <span class='m'>CP</span>）。若第一级输入频率为 <b>100 kHz</b> 的脉冲，则第三级输出频率为（ ）。",
    "opts": {
      "A": "6.25 kHz",
      "B": "33.3 kHz",
      "C": "12.5 kHz",
      "D": "25 kHz"
    },
    "ans": "C",
    "explain": {
      "point": "n 级 T' 触发器级联构成 2^n 分频链",
      "logic": "D = Q' 使触发器每来一个 CP 上升沿翻转一次（即 T' 触发器，二分频）。3 级串联总分频比为 2^3 = 8，输出频率 f_out = 100 kHz / 8 = 12.5 kHz。",
      "trap": "3 级二分频串联是 2^3 = 8 分频，千万不要算成 3×2 = 6 分频或 3 分频！"
    },
    "id": 160,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "JK触发器连续四拍状态推演",
    "tag": "真题同型",
    "stem": "某上升沿 JK 触发器初态 <span class='m'>Q = 0</span>，在连续 4 个时钟脉冲到来前，输入 <span class='m'>(J, K)</span> 依次为 <code>(1, 0)</code>、<code>(1, 1)</code>、<code>(0, 0)</code>、<code>(1, 1)</code>，则第 4 个脉冲过后 <span class='mi'>Q</span> 的状态序列依次为（ ）。",
    "opts": {
      "A": "<code>1, 0, 0, 1</code>",
      "B": "<code>1, 1, 0, 1</code>",
      "C": "<code>1, 0, 1, 0</code>",
      "D": "<code>0, 1, 1, 0</code>"
    },
    "ans": "A",
    "explain": {
      "point": "JK 触发器四功能：00 保持、01 置 0、10 置 1、11 翻转",
      "logic": "初态 Q=0；第1拍 (1,0) 置 1 → Q=1；第2拍 (1,1) 翻转 → Q=0；第3拍 (0,0) 保持 → Q=0；第4拍 (1,1) 翻转 → Q=1，依次得 1, 0, 0, 1。",
      "trap": "注意第 3 拍 (0,0) 是保持当前态 0，切勿误看成翻转。"
    },
    "id": 161,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "T触发器转换为D触发器",
    "tag": "真题同型",
    "stem": "欲利用 1 个 <b>T 触发器</b>附加门电路改造成 <b>D 触发器</b>，则其输入端 <span class='mi'>T</span> 应接入的逻辑表达式为（ ）。",
    "opts": {
      "A": "<span class='m'>T = D ⊙ Q</span>",
      "B": "<span class='m'>T = D · <span class='ov'>Q</span></span>",
      "C": "<span class='m'>T = D ⊕ Q</span>",
      "D": "<span class='m'>T = D</span>"
    },
    "ans": "C",
    "explain": {
      "point": "触发器转换方程对比法：Q* = T ⊕ Q = D",
      "logic": "两边同时异或 Q：T = T ⊕ Q ⊕ Q = D ⊕ Q。验证：当 D=Q 时无需翻转故 T=0；当 D≠Q 时需翻转故 T=1，只需 1 只异或门即可实现！",
      "trap": "对比记忆：D 转 T 也是 D = T ⊕ Q，T 转 D 同样是 T = D ⊕ Q，二者形式完全对称。"
    },
    "id": 162,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "74LS74异步置位/清零端正常接法",
    "tag": "高频必考",
    "stem": "在使用双上升沿 D 触发器 74LS74 搭建同步时序电路时，若不需要用到异步置 1 端 <span class='m'><span class='ov'>S</span><sub>D</sub></span> 和异步清 0 端 <span class='m'><span class='ov'>R</span><sub>D</sub></span>，则这两个引脚必须（ ）。",
    "opts": {
      "A": "<span class='m'><span class='ov'>S</span><sub>D</sub></span> 接 <code>1</code>，<span class='m'><span class='ov'>R</span><sub>D</sub></span> 接 <code>0</code>",
      "B": "全部接地（<code>0</code>）",
      "C": "全部接高电平 <code>1</code>（经上拉接 <span class='m'>V<sub>CC</sub></span>）",
      "D": "短接后接入时钟 <span class='m'>CP</span>"
    },
    "ans": "C",
    "explain": {
      "point": "74LS74 异步端低电平有效，不用时须置无效态高电平",
      "logic": "74LS74 的 S'D 与 R'D 均带圆圈低有效，正常受 CP 控制工作时必须满足 S'D = R'D = 1，否则芯片会被强行锁死在异步置位或清零状态。",
      "trap": "若 S'D = R'D = 0 同时有效，还会导致 Q 与 Q' 同为 1 的非法状态。"
    },
    "id": 163,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch5",
    "topic": "T'触发器输出方波占空比特征",
    "tag": "易错陷阱",
    "stem": "将占空比为 <b>20%</b>、频率为 <b>10 kHz</b> 的矩形波脉冲输入到一只上升沿 <b>T' 触发器</b>的时钟端 <span class='m'>CP</span>，则输出端 <span class='mi'>Q</span> 得到的波形为（ ）。",
    "opts": {
      "A": "频率 <b>20 kHz</b>、占空比 <b>50%</b> 的方波",
      "B": "频率 <b>5 kHz</b>、占空比仍为 <b>20%</b> 的矩形波",
      "C": "频率 <b>5 kHz</b>、占空比严格为 <b>50%</b> 的对称方波",
      "D": "频率 <b>5 kHz</b>、占空比 <b>80%</b> 的矩形波"
    },
    "ans": "C",
    "explain": {
      "point": "边沿触发二分频器天然将任意占空比周期脉冲整形成 50% 对称方波",
      "logic": "上升沿 T' 触发器只在每个输入周期的上升沿翻转一次，相邻上升沿间隔恒为 1 个输入周期 T，因此输出高电平持续 1 个 T、低电平也持续 1 个 T，占空比恒为 T/(2T) = 50%！",
      "trap": "输入脉冲本身的占空比（20%）完全不影响边沿 T' 触发器输出的 50% 对称度，这正是工程上常用二分频获 50% 方波的妙招。"
    },
    "id": 164,
    "chapterName": "触发器与转换",
    "chapterShort": "集成触发器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "Mealy vs Moore判别",
    "stem": "某同步时序逻辑电路的输出方程为 <span class='m'>Z = Q<sub>2</sub><span class='ov'>Q<sub>0</sub></span></span>，另一电路的输出方程为 <span class='m'>W = Q<sub>1</sub><span class='ov'>Q<sub>0</sub></span>·X</span>（<span class='mi'>X</span> 为外部输入），则两者分别属于（　）。",
    "diagram": null,
    "opts": {
      "A": "均为 Moore 型",
      "B": "Moore 型、Mealy 型",
      "C": "Mealy 型、Moore 型",
      "D": "均为 Mealy 型"
    },
    "ans": "B",
    "explain": {
      "point": "2020 真题·Mealy与Moore",
      "logic": "Moore 型输出仅取决于现态（不含外部输入 X）；Mealy 型输出同时取决于现态与外部输入 X！",
      "trap": "状态图区别：Mealy 箭头标 <code>X/Z</code>；Moore 圆圈内标 <code>y<sup>n</sup>/Z</code>、箭头仅标 <code>X</code>。"
    },
    "id": 165,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "易错陷阱",
    "topic": "无CP时Mealy输出变化",
    "stem": "关于一般同步时序逻辑电路的工作特点，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "在没有时钟有效沿到来时，外部输入 <span class='mi'>X</span> 变化可能立即引起 Mealy 型输出 <span class='mi'>Z</span> 变化，但存储电路状态不变",
      "B": "Moore 型电路在无时钟沿时，外部输入变化也会直接改变输出",
      "C": "同步时序电路因为共用同一时钟源，所以时钟驱动负载比异步电路更轻",
      "D": "在没有时钟有效沿到来时，外部输入 <span class='mi'>X</span> 变化既会改变输出，也会立刻改变触发器状态"
    },
    "ans": "A",
    "explain": {
      "point": "第 16 讲 PPT p.13 原话",
      "logic": "触发器状态仅在 CP 有效沿更新；但 Mealy 输出经组合门直接与 X 相连，故无 CP 时 X 变可立即使 Z 变！",
      "trap": "同步电路优点是速度快、无过渡毛刺，缺点是共用 CP 导致时钟负载较重。"
    },
    "id": 166,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "触发器个数计算",
    "stem": "用触发器设计一个同步 13 进制计数器，至少需要几个触发器？此时存在几个无效状态？（　）",
    "diagram": null,
    "opts": {
      "A": "3 个、3 个",
      "B": "4 个、2 个",
      "C": "4 个、3 个",
      "D": "5 个、19 个"
    },
    "ans": "C",
    "explain": {
      "point": "状态数与触发器个数",
      "logic": "由 <span class='m'>2<sup>n−1</sup> &lt; 13 ≤ 2<sup>n</sup></span> 得 <span class='m'>n = 4</span>（共 16 态），无效态数 = 16 − 13 = 3 个。",
      "trap": "注意边界：如模 8 需 <span class='m'>2<sup>2</sup>&lt;8≤2<sup>3</sup> ⇒ n=3</span>（无效态 0 个）。"
    },
    "id": 167,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "等价状态与状态分配",
    "stem": "在同步时序电路设计中，两个状态称为“等价状态”须满足在同一输入下（　）；在进行状态分配（编码）时，优先级最高的第一相邻原则是（　）。",
    "diagram": null,
    "opts": {
      "A": "次态相同即可；随机自然二进制编码",
      "B": "输出相同且现态相同；同一现态则次态相邻",
      "C": "输出相同且次态相同（或等价）；次态相同则现态相邻",
      "D": "仅输出相同即可；输出相同则现态相邻"
    },
    "ans": "C",
    "explain": {
      "point": "第 16 讲 PPT p.24～25",
      "logic": "等价状态须同输入下输出同且次态同/等价；状态分配三原则按重要性：次态同现态邻 &gt; 同现态次态邻 &gt; 输出同现态邻。",
      "trap": "设计同步计数器未指定芯片时首选边沿 D 触发器（<span class='m'>D<sub>i</sub>=Q<sub>i</sub><sup>n+1</sup></span> 最简不易错）。"
    },
    "id": 168,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "易错陷阱",
    "topic": "自启动双重检验",
    "stem": "对一个含无效状态的同步时序电路进行“自启动能力”检验时，必须做到（　）。",
    "diagram": null,
    "opts": {
      "A": "只需检验 1 个无效态能否进入有效循环即可",
      "B": "所有由 D 触发器设计的电路都必然自动具备自启动能力",
      "C": "必须检验全部无效态在 CP 作用下均能回到有效循环，且在无效态下输出不会产生误动作",
      "D": "异步清零产生的瞬时暂态也应计入有效计数进制"
    },
    "ans": "C",
    "explain": {
      "point": "第 16 讲 PPT p.29 + 2025 分析要点",
      "logic": "自启动必须全部无效态都能跳入有效主循环且不误输出；同时注意：异步反馈清零产生的瞬时暂态<span class='r'>不计入有效进制</span>！",
      "trap": "2025 第五题同型分析中，漏验无效态或把暂态计入进制是最常见丢分点！"
    },
    "id": 169,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "异步二进制加减与分频",
    "stem": "用 3 片<span class='b'>上升沿触发</span>的边沿 D 触发器（各接 <span class='m'>D=<span class='ov'>Q</span></span> 构 T'）组成 3 位异步二进制<span class='b'>加法</span>计数器，高位时钟端 <span class='m'>CP<sub>i</sub></span> 应接低位的（　）；若输入频率 <span class='m'>f<sub>0</sub>=24kHz</span>，末级 <span class='m'>Q<sub>2</sub></span> 输出频率为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'><span class='ov'>Q<sub>i−1</sub></span></span>、<code>6kHz</code>",
      "B": "<span class='m'><span class='ov'>Q<sub>i−1</sub></span></span>、<code>3kHz</code>",
      "C": "<span class='m'>Q<sub>i−1</sub></span>、<code>8kHz</code>",
      "D": "<span class='m'>Q<sub>i−1</sub></span>、<code>3kHz</code>"
    },
    "ans": "B",
    "explain": {
      "point": "第 12 讲 PPT p.22～28",
      "logic": "加计数低位 <code>1→0</code> 进位，此时 <span class='m'><span class='ov'>Q<sub>i−1</sub></span></span> 恰好由 <code>0→1</code> 产生上升沿，故上升沿触发器须接 <span class='m'><span class='ov'>Q<sub>i−1</sub></span></span>！3 级分频 <span class='m'>24 / 2<sup>3</sup> = 3kHz</span>。",
      "trap": "切忌死背！看清两步：① 加计数低位 1→0 进位（减计数 0→1 借位）；② 匹配芯片有效沿！"
    },
    "id": 170,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "同步二进制加减驱动",
    "stem": "用 T 触发器设计 3 位同步二进制<span class='b'>减法</span>计数器（<span class='m'>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub></span>），各触发器的驱动方程 <span class='m'>T<sub>0</sub>, T<sub>1</sub>, T<sub>2</sub></span> 依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>1, <span class='ov'>Q<sub>0</sub></span>, <span class='ov'>Q<sub>1</sub></span><span class='ov'>Q<sub>0</sub></span></span>",
      "B": "<span class='m'>1, <span class='ov'>Q<sub>0</sub></span>, Q<sub>1</sub><span class='ov'>Q<sub>0</sub></span></span>",
      "C": "<span class='m'>0, <span class='ov'>Q<sub>0</sub></span>, <span class='ov'>Q<sub>1</sub></span><span class='ov'>Q<sub>0</sub></span></span>",
      "D": "<span class='m'>1, Q<sub>0</sub>, Q<sub>1</sub>Q<sub>0</sub></span>"
    },
    "ans": "A",
    "explain": {
      "point": "第 12 讲 PPT p.32",
      "logic": "同步减计数低位全为 <code>0</code> 时高位才借位翻转，故 <span class='m'>T<sub>0</sub>=1, T<sub>1</sub>=<span class='ov'>Q<sub>0</sub></span>, T<sub>2</sub>=<span class='ov'>Q<sub>1</sub></span><span class='ov'>Q<sub>0</sub></span></span>。",
      "trap": "同步加计数则是低位全为 <code>1</code> 时高位翻转：<span class='m'>T<sub>i</sub>=Q<sub>i−1</sub>…Q<sub>0</sub></span>。"
    },
    "id": 171,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "74LS160~163十二字口诀",
    "stem": "关于 <code>74LS160</code>、<code>74LS161</code>、<code>74LS162</code>、<code>74LS163</code> 四款同步集成计数器的进制与清置方式，下列叙述<span class='b'>完全正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "160/162 十六进制，161/163 十进制；全系异步清零、异步置数",
      "B": "160/161 同步清零，162/163 异步清零，全系同步置数",
      "C": "160/162 十进制，161/163 十六进制；160/161 异步清零，162/163 同步清零，全系同步置数",
      "D": "160/163 异步清零，161/162 同步清零，下降沿触发"
    },
    "ans": "C",
    "explain": {
      "point": "陈老师终极口诀",
      "logic": "十二字铁律：偶十奇二（双数模 10、单数模 16）；零一异清，二三同清，全系同置，均上升沿 CP↑ 触发！",
      "trap": "2026 复习课特别点名 <code>74LS160</code> 与 <code>74LS163</code>，务必一秒区分清零同步性！"
    },
    "id": 172,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "易错陷阱",
    "topic": "74LS161/163进位CO与ET",
    "stem": "（第 12 讲 PPT 隐藏坑）4 位同步十六进制计数器 <code>74LS161</code> 当前状态为 <code>1111</code>，清零和置数端均为 <code>1</code>。若此时使能端 <span class='m'>E<sub>P</sub> = 0, E<sub>T</sub> = 1</span>，则芯片的工作状态和进位输出 <span class='m'>C<sub>O</sub></span> 分别为（　）。",
    "diagram": null,
    "opts": {
      "A": "保持、<span class='m'>C<sub>O</sub> = 1</span>",
      "B": "计数、<span class='m'>C<sub>O</sub> = 1</span>",
      "C": "清零、<span class='m'>C<sub>O</sub> = 0</span>",
      "D": "保持、<span class='m'>C<sub>O</sub> = 0</span>"
    },
    "ans": "A",
    "explain": {
      "point": "74LS161/163 进位逻辑",
      "logic": "只有 <span class='m'>E<sub>T</sub>=E<sub>P</sub>=1</span> 才计数，故 <span class='m'>E<sub>P</sub>=0</span> 时保持；但进位公式 <span class='m'>C<sub>O</sub> = E<sub>T</sub>·Q<sub>3</sub>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub></span> <span class='r'>只与 E<sub>T</sub> 有关、与 E<sub>P</sub> 无关</span>，故此时 <span class='m'>C<sub>O</sub> = 1</span>！",
      "trap": "若反过来 <span class='m'>E<sub>T</sub>=0, E<sub>P</sub>=1</span>，才会既保持又强制 <span class='m'>C<sub>O</sub>=0</span>！"
    },
    "id": 173,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "易错陷阱",
    "topic": "74LS290置9优先与码制",
    "stem": "异步二—五—十进制计数器 <code>74LS290</code> 若输入接 <span class='m'>CP<sub>2</sub></span> 且将 <span class='m'>Q<sub>3</sub></span> 接 <span class='m'>CP<sub>1</sub></span>，则输出（　）；若同时令 <span class='m'>R<sub>01</sub>=R<sub>02</sub>=S<sub>01</sub>=S<sub>02</sub>=1</span>，输出 <span class='m'>Q<sub>3</sub>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub></span> 为（　）。",
    "diagram": null,
    "opts": {
      "A": "8421 BCD 码、<code>1001</code>",
      "B": "5421 BCD 码、<code>1001</code>",
      "C": "5421 BCD 码、<code>0000</code>",
      "D": "8421 BCD 码、<code>0000</code>"
    },
    "ans": "B",
    "explain": {
      "point": "第 13 讲 PPT p.25～28",
      "logic": "<code>74LS290</code> 两坑：<span class='m'>Q<sub>0</sub>→CP<sub>2</sub></span> 得 8421 码，<span class='m'>Q<sub>3</sub>→CP<sub>1</sub></span> 得 5421 码（高位 <span class='m'>Q<sub>0</sub></span> 为 50% 十分频方波）；且异步置 9 优先于异步清 0，故输出 <code>1001</code>！",
      "trap": "注意：<code>74LS290</code> 的清零端和置 9 端均是高电平有效（两个同时为 1 生效）！"
    },
    "id": 174,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "可逆计数器190/192特征",
    "stem": "关于同步可逆计数器 <code>74LS190/191</code> 与 <code>74LS192/193</code> 的主要区别，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "190/191 为双时钟控制，192/193 为单时钟控制",
      "B": "190/191 为单时钟加方向端 <span class='m'>D/<span class='ov'>U</span></span> 控制（0 加 1 减）、无清零端；192/193 为双时钟（<span class='m'>CP<sub>U</sub></span> 加、<span class='m'>CP<sub>D</sub></span> 减）、有异步清零",
      "C": "四款芯片全部采用同步置数、同步清零",
      "D": "190/192 为十六进制，191/193 为十进制"
    },
    "ans": "B",
    "explain": {
      "point": "第 12/13 讲 PPT 芯片表",
      "logic": "偶十奇二：190/192 模 10、191/193 模 16；四款均异步置数；190/191 单时钟+方向端且无清零，192/193 双时钟+异步清零。",
      "trap": "口诀记方向：<span class='m'>D/<span class='ov'>U</span></span> 中 U 上带非号，故 0=Up(加)、1=Down(减)！"
    },
    "id": 175,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "同步复位法vs异步复位法",
    "stem": "（2020 真题同型）分别用 <code>74LS163</code>（同步清零）和 <code>74LS161</code>（异步清零）采用<span class='b'>复位法（接 <span class='m'><span class='ov'>C<sub>r</sub></span></span>）</span>构成模 10 计数器，两片译码反馈检测的状态依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "均为 <code>1010</code>(10)",
      "B": "均为 <code>1001</code>(9)",
      "C": "<code>1001</code>(9)、<code>1010</code>(10)",
      "D": "<code>1010</code>(10)、<code>1001</code>(9)"
    },
    "ans": "C",
    "explain": {
      "point": "2020 真题·任意进制复位法",
      "logic": "同步清零需等下一 CP↑ 才归 0，故译码最大有效态 <span class='m'>N−1 = 9</span>（<code>1001</code>，无瞬态）；异步清零立即归 0，故译码瞬态 <span class='m'>N = 10</span>（<code>1010</code>）！",
      "trap": "考试最易翻车点：拿到芯片先看清零端是同步（162/163）还是异步（160/161）！"
    },
    "id": 176,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "异步复位展宽防清零不净",
    "stem": "用异步复位法构成任意进制计数器时，常因瞬态负清零脉冲极窄以及各触发器复位速度差异造成“清零不净”（如 <code>0110→0100</code>）。第 14 讲 PPT 推荐的可靠改进措施是在反馈回路中增加（　）。",
    "diagram": null,
    "opts": {
      "A": "基本 RS 锁存器（将清零脉冲展宽至 CP 低电平宽度）",
      "B": "多谐振荡器",
      "C": "或非门反相器",
      "D": "数据比较器"
    },
    "ans": "A",
    "explain": {
      "point": "第 14 讲 PPT p.8",
      "logic": "外加基本 RS 锁存器或门延时可展宽异步清零脉冲，彻底消除因触发器速度差异引起的清零不净。",
      "trap": "若改用同步清零（163）或同步置数（160～163），则天生无此瞬态毛刺问题！"
    },
    "id": 177,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "CO同步置数法公式",
    "stem": "用单片 <code>74LS163</code>（模 16、同步置数）采用<span class='b'>进位输出 <span class='m'>C<sub>O</sub></span> 经反相器接 <span class='m'><span class='ov'>LD</span></span></span> 构成模 6 计数器，并行预置端 <span class='m'>D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub></span> 应接（　）；若改用单片 <code>74LS160</code>（模 10）同样方法构成模 6，预置端应接（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0110</code>(6)、<code>0110</code>(6)",
      "B": "<code>1001</code>(9)、<code>0011</code>(3)",
      "C": "<code>0101</code>(5)、<code>0101</code>(5)",
      "D": "<code>1010</code>(10)、<code>0100</code>(4)"
    },
    "ans": "D",
    "explain": {
      "point": "第 14 讲任意进制终极表",
      "logic": "<span class='m'>C<sub>O</sub></span> 同步置数一律用<span class='r'>模 − N</span>：163 模 16 置 16−6=10（<code>1010</code>，计 10～15 共 6 态）；160 模 10 置 10−6=4（<code>0100</code>，计 4～9 共 6 态）！",
      "trap": "若是异步置数芯片（如 190/191），才用“最大数 − N”（15−N 或 9−N）！"
    },
    "id": 178,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "易错陷阱",
    "topic": "同步置最大数防死锁",
    "stem": "用单片 <code>74LS161</code> 采用<span class='b'>同步置最大数法</span>（置入 <code>1111</code>）构成模 6 计数器，译码检测状态应为（　），且译码门必须采用（　）以防置入 <code>1111</code> 后死锁。",
    "diagram": null,
    "opts": {
      "A": "<code>0101</code>(5)；仅检测 <span class='m'>Q<sub>2</sub>Q<sub>0</sub></span>",
      "B": "<code>0100</code>(4)；全 4 变量译码（<span class='m'><span class='ov'>Q<sub>3</sub></span>Q<sub>2</sub><span class='ov'>Q<sub>1</sub></span><span class='ov'>Q<sub>0</sub></span></span>）",
      "C": "<code>0110</code>(6)；全 4 变量译码",
      "D": "<code>0100</code>(4)；仅检测 <span class='m'>Q<sub>2</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "第 14 讲 PPT p.14 必杀坑！",
      "logic": "同步置最大数循环为 <code>15→0→1→2→3→4→15</code>（共 6 态），译码态为 <span class='m'>N−2 = 4</span>（<code>0100</code>）；若简化成只译 <span class='m'>Q<sub>2</sub></span>，则置入 <code>1111</code> 时 <span class='m'>Q<sub>2</sub>=1</span> 会死锁在 <code>1111</code>！",
      "trap": "死记：同步置最大数译 <span class='m'>N−2</span> 且必须全 4 变量译码！"
    },
    "id": 179,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "高频必考",
    "topic": "跳态法同步置数",
    "stem": "用单片 <code>74LS161</code> 实现非连续跳态模 6 计数器，要求有效循环为 <code>0000→0001→0010→1101→1110→1111→0000</code>，则同步置数端 <span class='m'><span class='ov'>LD</span></span> 应译码检测（　），并预置数据（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0010</code>(2)、<code>1100</code>(12)",
      "B": "<code>0010</code>(2)、<code>1101</code>(13)",
      "C": "<code>1111</code>(15)、<code>0000</code>(0)",
      "D": "<code>0011</code>(3)、<code>1101</code>(13)"
    },
    "ans": "B",
    "explain": {
      "point": "2020 真题·非连续跳态法",
      "logic": "同步置数在跳转前最后一个有效态 <code>0010</code>(2) 令 <span class='m'><span class='ov'>LD</span>=0</span>，下拍 CP↑ 跳至目标起始态 <code>1101</code>(13)，计至 <code>1111</code> 自然滚零回 <code>0000</code>！",
      "trap": "注意译码 <code>0010</code> 时不能只用 <span class='m'>Q<sub>1</sub></span>（会与 14,15 冲突），须写 <span class='m'><span class='ov'>Q<sub>3</sub></span>Q<sub>1</sub></span>！"
    },
    "id": 180,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "双片74LS16x同步vs异步级联",
    "stem": "用两片 <code>74LS160</code> 级联构成 100 进制计数器，若采用<span class='b'>同步级联（并行 CP）</span>，低位进位 <span class='m'>C<sub>O1</sub></span> 应接至高位的（　）；若采用<span class='b'>异步级联（串行 CP）</span>，<span class='m'>C<sub>O1</sub></span> 必须经（　）接至高位时钟 <span class='m'>CP<sub>2</sub></span>。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>CP<sub>2</sub></span>、直连（无非门）",
      "B": "<span class='m'>E<sub>T2</sub>, E<sub>P2</sub></span>、反相器（非门）",
      "C": "<span class='m'><span class='ov'>LD<sub>2</sub></span></span>、与非门",
      "D": "<span class='m'><span class='ov'>C<sub>r2</sub></span></span>、反相器（非门）"
    },
    "ans": "B",
    "explain": {
      "point": "多片计数器级联铁律",
      "logic": "同步级联共接 CP，低位 <span class='m'>C<sub>O1</sub></span> 直连高位 <span class='m'>E<sub>T2</sub>, E<sub>P2</sub></span>；异步级联因 16x 上升沿触发而 <span class='m'>C<sub>O1</sub></span> 在 <code>9→0</code> 处为下降沿，故<span class='r'>必加非门反相为上升沿</span>接 <span class='m'>CP<sub>2</sub></span>！",
      "trap": "2025 压轴题双片 60 进制（00～58, 99）同步级联整体同步置数同样是必考点！"
    },
    "id": 181,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "移位寄存器移位耗时",
    "stem": "（2021 真题原题）某 8 位移位寄存器的时钟脉冲频率为 <code>100kHz</code>，欲将存放在该寄存器中的数据串行左移 8 位，完成该操作需要的时间是（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>80μs</code>",
      "B": "<code>800μs</code>",
      "C": "<code>8μs</code>",
      "D": "<code>10ms</code>"
    },
    "ans": "A",
    "explain": {
      "point": "2021 真题·移位时间计算",
      "logic": "时钟周期 <span class='m'>T = 1 / (100×10<sup>3</sup>) = 10μs</span>，移位 8 位耗时 <span class='m'>t = 8 × 10μs = 80μs</span>。",
      "trap": "公式 <span class='m'>t = m / f<sub>CP</sub></span>；并注意：串入 n 位需 n 拍，并行置入 n 位仅需 1 拍！"
    },
    "id": 182,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "数码寄存器vs移位寄存器",
    "stem": "（2018 真题原题）关于数码寄存器与移位寄存器的功能对比，下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "数码寄存器只能用 JK 触发器构成，不能用 D 触发器构成",
      "B": "数码寄存器仅实现接收、保存、清除功能；移位寄存器既能存储又能逐拍移位",
      "C": "移位寄存器属于异步时序电路，各触发器不共用统一时钟",
      "D": "用 4 位移位寄存器并行置入 4 位数据需要 4 个时钟脉冲"
    },
    "ans": "B",
    "explain": {
      "point": "第 15 讲 PPT p.11～16",
      "logic": "数码寄存器完成接收、保存、清除（单拍用 D 触发器最简）；移位寄存器由无空翻触发器共用 CP（同步）构成，并行置数仅需 1 拍！",
      "trap": "清晰区分数码寄存器与移位寄存器的功能边界。"
    },
    "id": 183,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "74LS194双向移位功能表",
    "stem": "4 位双向移位寄存器 <code>74LS194</code> 在 <span class='m'><span class='ov'>C<sub>r</sub></span>=1, CP↑</span> 时，控制端 <span class='m'>S<sub>1</sub>S<sub>0</sub></span> 为 <code>00</code>、<code>01</code>、<code>10</code>、<code>11</code> 对应的功能依次是（　）。",
    "diagram": null,
    "opts": {
      "A": "保持、串入右移、串入左移、并行置数",
      "B": "清零、串入右移、串入左移、保持",
      "C": "保持、串入左移、串入右移、并行置数",
      "D": "并行置数、串入右移、串入左移、保持"
    },
    "ans": "A",
    "explain": {
      "point": "第 15 讲 PPT p.22",
      "logic": "<code>74LS194</code> 必背功能表：<code>00</code> 保持、<code>01</code> 串入右移（<span class='m'>D<sub>SR</sub>→Q<sub>0</sub>→Q<sub>1</sub>→Q<sub>2</sub>→Q<sub>3</sub></span>）、<code>10</code> 串入左移、<code>11</code> 并行置数；<span class='m'><span class='ov'>C<sub>r</sub></span>=0</span> 异步清零最高优先。",
      "trap": "特别注意：若 <span class='m'>Q<sub>0</sub></span> 为最低位、<span class='m'>Q<sub>3</sub></span> 为最高位，<code>01</code>（右移）移入 0 实际使二进制数值乘以 2！"
    },
    "id": 184,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "环形与扭环形有效态数",
    "stem": "（2020 真题 + 2026 复习课必考）由 5 个 D 触发器分别构成环形计数器和扭环形（约翰逊）计数器，它们的有效状态数和无效状态数依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "环形：5 有效 / 11 无效；扭环形：10 有效 / 6 无效",
      "B": "环形：31 有效 / 1 无效；扭环形：32 有效 / 0 无效",
      "C": "环形：5 有效 / 27 无效；扭环形：10 有效 / 22 无效",
      "D": "环形：10 有效 / 22 无效；扭环形：5 有效 / 27 无效"
    },
    "ans": "C",
    "explain": {
      "point": "环形与扭环形计数器",
      "logic": "n 级环形有效态 <span class='m'>n=5</span>、无效态 <span class='m'>2<sup>5</sup>−5=27</span>；n 级扭环形有效态 <span class='m'>2n=10</span>、无效态 <span class='m'>2<sup>5</sup>−10=22</span>。",
      "trap": "反馈区分：环形 <span class='m'>D<sub>0</sub>=Q<sub>n−1</sub></span>（免译码器）；扭环形 <span class='m'>D<sub>0</sub>=<span class='ov'>Q<sub>n−1</sub></span></span>（每次仅 1 位翻转，译码无竞争冒险！）。"
    },
    "id": 185,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "环形计数器经k拍状态",
    "stem": "（2018 真题原题）一个 3 级<span class='b'>左移</span>环形计数器（<span class='m'>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub></span>，反馈 <span class='m'>D<sub>0</sub>=Q<sub>2</sub></span>）初始状态为 <code>001</code>，经过 40 个时钟脉冲后，其输出状态变为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>100</code>",
      "B": "<code>001</code>",
      "C": "<code>010</code>",
      "D": "<code>110</code>"
    },
    "ans": "C",
    "explain": {
      "point": "2018 真题·周期取模",
      "logic": "3 级环形周期为 3，<span class='m'>40 mod 3 = 1</span>；<code>001</code> 循环左移 1 位得 <code>010</code>！",
      "trap": "审题第一眼看清“左移”还是“右移”：左移 1 位 <code>001→010</code>，右移 1 位 <code>001→100</code>！"
    },
    "id": 186,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "m序列长度与自启动修正",
    "stem": "（2026 复习课重磅专题）关于移位寄存器型 m 序列信号发生器，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "n 级线性反馈移位寄存器产生的 m 序列最长周期为 <span class='m'>m = 2<sup>n</sup> − 1</span>",
      "B": "纯异或反馈（如 4 级 <span class='m'>D<sub>0</sub> = Q<sub>3</sub>⊕Q<sub>2</sub></span>）唯一的无效状态是全 <code>0</code> 状态",
      "C": "为 4 级 m 序列增加自启动能力，反馈方程应修正为 <span class='m'>D<sub>0</sub> = (Q<sub>3</sub>⊕Q<sub>2</sub>) + <span class='ov'>Q<sub>3</sub></span><span class='ov'>Q<sub>2</sub></span><span class='ov'>Q<sub>1</sub></span><span class='ov'>Q<sub>0</sub></span></span>",
      "D": "纯异或反馈落入全 <code>0</code> 状态后会自动产生 <code>1</code>，天生具备自启动能力"
    },
    "ans": "D",
    "explain": {
      "point": "第 16 讲 PPT p.8～11",
      "logic": "纯异或反馈落入全 <code>0</code> 时 <span class='m'>0⊕0=0</span> 会永远死锁在全 <code>0</code>，绝不能自启动！必须或上全 0 检测项强行注入 <code>1</code>。",
      "trap": "同理，3 级 m 序列（周期 7）自启动反馈为 <span class='m'>D<sub>0</sub>=(Q<sub>2</sub>⊕Q<sub>1</sub>)+<span class='ov'>Q<sub>2</sub></span><span class='ov'>Q<sub>1</sub></span><span class='ov'>Q<sub>0</sub></span></span>。"
    },
    "id": 187,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "tag": "真题同型",
    "topic": "组合+时序联合应用",
    "stem": "将 8 进制同步计数器 <code>74LS163</code> 的输出 <span class='m'>Q<sub>2</sub>Q<sub>1</sub>Q<sub>0</sub></span> 分别接至 <code>74LS138</code>（译码器）与 <code>74LS151</code>（8 选 1 MUX）的地址端，所构成的两类典型电路依次是（　）。",
    "diagram": null,
    "opts": {
      "A": "双向移位寄存器、施密特触发器",
      "B": "数据比较器、全加器",
      "C": "序列信号发生器、顺序脉冲发生器",
      "D": "顺序脉冲发生器（脉冲分配器）、序列信号发生器"
    },
    "ans": "D",
    "explain": {
      "point": "2026 复习课重磅联合应用",
      "logic": "计数器 + 译码器 = 顺序脉冲发生器（将 <span class='m'><span class='ov'>CP</span></span> 接 138 使能端还可消除过渡毛刺！）；计数器 + MUX = 计数型序列信号发生器。",
      "trap": "用移位寄存器产生长度 m 的任意序列时，级数 n 须满足 <span class='m'>2<sup>n</sup> ≥ m</span>。"
    },
    "id": 188,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS161反馈清零法读图算模",
    "tag": "真题同型",
    "diagram": "counter_161_mod",
    "stem": "如上图 (a) 所示为 74LS161 采用<b>反馈清零法</b>构成的计数器（<span class='m'>Q<sub>3</sub>, Q<sub>1</sub></span> 经与非门接至异步清零端 <span class='m'><span class='ov'>CR</span></span>），则该电路的模值及瞬态过渡态分别是（ ）。",
    "opts": {
      "A": "模 10（十进制）；瞬态 <code>1010</code>",
      "B": "模 9；瞬态 <code>1001</code>",
      "C": "模 11；瞬态 <code>1011</code>",
      "D": "模 10；无瞬态过渡态"
    },
    "ans": "A",
    "explain": {
      "point": "74LS161 异步清零：译码态 S_N 即为模值 N，且 S_N 为瞬态",
      "logic": "与非门输入接 Q3、Q1，首次同时为 1 的最小计数状态为 Q3Q2Q1Q0 = 1010（十进制 10）。因 74LS161 的 CR' 异步低有效，一进入 1010 立刻闪清回 0000，有效态为 0000~1001 共 10 个，1010 为瞬态。",
      "trap": "记住口诀：“异步清零译 N 态，N 是瞬态不算数，有效 0 到 N-1”。"
    },
    "id": 189,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS161反馈置数法读图算模",
    "tag": "真题同型",
    "diagram": "counter_161_mod",
    "stem": "如上图 (b) 所示为 74LS161 采用<b>反馈置数法</b>构成的计数器（<span class='m'>Q<sub>3</sub>, Q<sub>0</sub></span> 经与非门接至同步置数端 <span class='m'><span class='ov'>LD</span></span>，预置初态 <span class='m'>D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub> = 0010</span>），其有效模值及状态范围是（ ）。",
    "opts": {
      "A": "模 9；有效状态 <code>0001</code>～<code>1001</code>",
      "B": "模 7；有效状态 <code>0010</code>～<code>1000</code>",
      "C": "模 10；有效状态 <code>0000</code>～<code>1001</code>",
      "D": "模 8；有效状态 <code>0010</code>～<code>1001</code>"
    },
    "ans": "D",
    "explain": {
      "point": "74LS161 同步置数法公式：模值 M = S_终 - S_初 + 1",
      "logic": "初态 S_初 = 0010 (2)；与非门接 Q3、Q0，首次使 LD'=0 的状态为 S_终 = 1001 (9)。因 LD' 为同步置数，1001 是稳定有效态，待下一 CP 上升沿才置入 0010，故 M = 9 - 2 + 1 = 8（2,3,4,5,6,7,8,9）。",
      "trap": "千万别忘“+1”！同步置数时译码态 1001 本身属于有效计数状态，不产生瞬态毛刺。"
    },
    "id": 190,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS161换成74LS163模值变化",
    "tag": "易错陷阱",
    "diagram": "counter_161_mod",
    "stem": "若将上图 (a) 中的芯片由 <b>74LS161</b> 直接更换为 <b>74LS163</b>，外围接线完全不变（<span class='m'>Q<sub>3</sub>, Q<sub>1</sub></span> 经与非门接 <span class='m'><span class='ov'>CR</span></span>），则该计数器的模值将变为（ ）。",
    "opts": {
      "A": "模 9（有效状态 <code>0000</code>～<code>1000</code>）",
      "B": "模 16（反馈清零完全失效）",
      "C": "仍为模 10（有效状态 <code>0000</code>～<code>1001</code>）",
      "D": "模 11（有效状态 <code>0000</code>～<code>1010</code>）"
    },
    "ans": "D",
    "explain": {
      "point": "74LS161 异步清零 vs 74LS163 同步清零核心差 1 态",
      "logic": "74LS163 的 CR' 是同步清零！计到 1010（10）时 CR'=0 不会立刻清零，1010 成为稳定有效态，直到下一个 CP 上升沿才清回 0000，故有效态为 0~10 共 11 个（模 11）。",
      "trap": "期末超级高频坑题：同步清零比异步清零在相同译码接线时模值恰好大 1！"
    },
    "id": 191,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "Mealy状态图功能识别",
    "tag": "真题同型",
    "diagram": "fsm_state_diag",
    "stem": "如上图 (a) 所示的有限状态机状态转换图（箭线上标注为“输入/输出”），从初态 <span class='m'>S<sub>0</sub></span> 开始工作，该电路实现的功能是（ ）。",
    "opts": {
      "A": "可重叠的 <code>101</code> 序列检测器（Mealy 型）",
      "B": "模 3 加法计数器",
      "C": "可重叠的 <code>110</code> 序列检测器（Mealy 型）",
      "D": "不可重叠的 <code>101</code> 序列检测器（Moore 型）"
    },
    "ans": "A",
    "explain": {
      "point": "读状态图识别序列检测器及可重叠特征",
      "logic": "输出标在箭线上属 Mealy 型；唯一输出 Y=1 的路径为 S0--(1)-->S1--(0)-->S2--(1/1)-->S1，可见检测序列为 101；且检测完最后一个 1 后回到 S1（代表已收到首拍 1），故支持序列重叠！",
      "trap": "若检测完 101 后回到 S0 则是不可重叠检测器；回到 S1 复用末尾的 1 则为可重叠检测器。"
    },
    "id": 192,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "Mealy状态图序列输出推演",
    "tag": "高频必考",
    "diagram": "fsm_state_diag",
    "stem": "在上图 (a) 所示状态机中，若初始状态为 <span class='m'>S<sub>0</sub></span>，连续输入串行序列 <code>10101</code>（从左至右依次输入），则对应的输出序列 <span class='mi'>Y</span> 为（ ）。",
    "opts": {
      "A": "<code>00101</code>",
      "B": "<code>00001</code>",
      "C": "<code>00100</code>",
      "D": "<code>01010</code>"
    },
    "ans": "A",
    "explain": {
      "point": "沿状态图逐拍追踪次态与 Mealy 输出",
      "logic": "初态 S0：输 1 → 去 S1, Y=0；输 0 → 去 S2, Y=0；输 1 → 去 S1, Y=1；输 0 → 去 S2, Y=0；输 1 → 去 S1, Y=1。完整输出序列为 00101。",
      "trap": "如果没看清 S2--(1/1)-->S1 可重叠，会误以为后半段 01 无法触发第二个 1 而错选 00100。"
    },
    "id": 193,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "计数器完整状态图自启动判别",
    "tag": "真题同型",
    "diagram": "fsm_state_diag",
    "stem": "如上图 (b) 所示为某 3 位时序电路的完整状态转换图，关于该电路的模值与自启动能力，下列判断<b>正确</b>的是（ ）。",
    "opts": {
      "A": "主循环为模 5 计数器，但<b>不能自启动</b>",
      "B": "主循环为模 3 计数器，不能自启动",
      "C": "主循环为模 5 计数器，且<b>能自启动</b>",
      "D": "主循环为模 8 计数器，能自启动"
    },
    "ans": "A",
    "explain": {
      "point": "自启动判据：所有无效状态都必须在有限拍内跳入有效主循环",
      "logic": "主循环 000→001→010→011→100→000 含 5 个状态（模 5）；但三个无效态 101→110→111→101 自身形成闭合死循环，一旦误入永远无法回到主循环，故不能自启动。",
      "trap": "即使只有 1 个无效态自环或几个无效态互锁成圈，整个电路就不具备自启动能力。"
    },
    "id": 194,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "4位扭环形计数器有效态与特性",
    "tag": "真题同型",
    "diagram": "shift_194_ring",
    "stem": "如上图所示，将 4 位移位寄存器的反相输出 <span class='m'><span class='ov'>Q</span><sub>3</sub></span> 反馈回串行输入端 <span class='m'>D<sub>0</sub></span> 构成扭环形（约翰逊）计数器，其有效循环状态数及相邻态跳变特点为（ ）。",
    "opts": {
      "A": "16 个有效状态（<span class='m'>2<sup>n</sup></span>）；天然具备自启动能力",
      "B": "4 个有效状态（<span class='m'>n</span>）；每次有 2 个触发器翻转",
      "C": "8 个有效状态（<span class='m'>2n</span>）；每次状态切换仅 1 个触发器翻转，译码无险象",
      "D": "15 个有效状态（<span class='m'>2<sup>n</sup>-1</span>）；属于最长线性序列"
    },
    "ans": "C",
    "explain": {
      "point": "n 位扭环形（约翰逊）计数器：模 2n、单比特跳变无冒险、不自启动",
      "logic": "n = 4 时有效态为 2n = 8 个（0000→1000→1100→1110→1111→0111→0011→0001→0000），因每次只翻转 1 位（类似格雷码），译码时绝不产生竞争-险象。",
      "trap": "对比记忆：环形计数器模 n（4），扭环形模 2n（8），m 序列模 2^n - 1（15）。"
    },
    "id": 195,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "4位扭环形计数器状态推演",
    "tag": "高频必考",
    "diagram": "shift_194_ring",
    "stem": "在上图所示 4 位扭环形计数器中，若初始状态为 <span class='m'>Q<sub>0</sub>Q<sub>1</sub>Q<sub>2</sub>Q<sub>3</sub> = 0000</span>，经过连续 <b>3 个</b>时钟上升沿后，状态 <span class='m'>Q<sub>0</sub>Q<sub>1</sub>Q<sub>2</sub>Q<sub>3</sub></span> 变为（ ）。",
    "opts": {
      "A": "<code>1110</code>",
      "B": "<code>1111</code>",
      "C": "<code>1100</code>",
      "D": "<code>0111</code>"
    },
    "ans": "A",
    "explain": {
      "point": "扭环形移位方程：D0 = Q3', Q0* = Q3', Q1* = Q0, Q2* = Q1, Q3* = Q2",
      "logic": "初态 0000（Q3'=1）→ 第1拍 1000 → 第2拍 1100 → 第3拍 1110。",
      "trap": "看清图中数据从左向右移（FF0→FF1→FF2→FF3），每次把 Q3 取反填到最左端的 Q0。"
    },
    "id": 196,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "同步时序电路分析步骤",
    "tag": "高频必考",
    "stem": "分析一个给定的同步时序逻辑电路时，标准规范的分析流程排序应为（ ）。",
    "opts": {
      "A": "先画波形图 → 再写特征方程 → 最后列出真值表",
      "B": "写输出/驱动方程 → 代入触发器特征方程求次态方程 → 列状态转换表/图 → 判功能与自启动",
      "C": "直接根据输出端个数即可确定电路模值，无需写驱动方程",
      "D": "先判断自启动 → 再写时钟方程 → 最后写卡诺图"
    },
    "ans": "B",
    "explain": {
      "point": "同步时序电路分析四步铁律",
      "logic": "标准四步：①由电路写输出方程与各触发器驱动方程（激励方程）；②代入触发器特征方程得次态方程；③列完整状态表（含无效态）画状态图；④总结逻辑功能并检验自启动。",
      "trap": "异步时序电路比同步多一步：必须在第一步同时写出各触发器的时钟方程，逐拍判断谁收到有效沿。"
    },
    "id": 197,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS160用CO同步置数法求初态",
    "tag": "真题同型",
    "stem": "采用十进制计数器 74LS160，将其进位输出 <span class='m'>CO</span> 经反相器接回同步置数端 <span class='m'><span class='ov'>LD</span></span> 构成<b>模 6 计数器</b>（利用 <span class='m'>CO</span> 在 <code>1001</code> 有效），则并行预置初态 <span class='m'>D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub></span> 应设为（ ）。",
    "opts": {
      "A": "<code>1010</code>（十进制 10）",
      "B": "<code>0101</code>（十进制 5）",
      "C": "<code>0100</code>（十进制 4）",
      "D": "<code>0110</code>（十进制 6）"
    },
    "ans": "C",
    "explain": {
      "point": "CO 置数法秒杀公式：预置初态 D = 芯片天然模值 - 目标模值 M",
      "logic": "74LS160 为十进制（天然模 10，最大态 1001=9 产生 CO=1），要构模 6 计数器，预置初态 D = 10 - 6 = 4 = 0100。验证：有效态为 4, 5, 6, 7, 8, 9，恰好 6 个！",
      "trap": "若用 74LS161（天然模 16）以 CO 置数法构模 6，则初态是 16 - 6 = 10 (1010)，务必看清芯片型号是 160 还是 161！"
    },
    "id": 198,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS161从0开始同步置数模12",
    "tag": "高频必考",
    "stem": "用 74LS161 同步置数法（<span class='m'>D<sub>3</sub>D<sub>2</sub>D<sub>1</sub>D<sub>0</sub> = 0000</span>）构成从 <code>0000</code> 计至 <code>1011</code> 的<b>模 12 计数器</b>，送入反馈与非门接至 <span class='m'><span class='ov'>LD</span></span> 的输出信号组合应取（ ）。",
    "opts": {
      "A": "<span class='m'>Q<sub>2</sub>, Q<sub>1</sub>, Q<sub>0</sub></span>",
      "B": "<span class='m'>Q<sub>3</sub>, Q<sub>2</sub></span>",
      "C": "<span class='m'>Q<sub>3</sub>, Q<sub>1</sub>, Q<sub>0</sub></span>",
      "D": "<span class='m'>Q<sub>3</sub>, Q<sub>2</sub>, Q<sub>0</sub></span>"
    },
    "ans": "C",
    "explain": {
      "point": "从 0000 起同步置数构模 M，译码态取 M - 1 的二进制中为 1 的各位",
      "logic": "M = 12，同步置数译码态为 M - 1 = 11 = (1011)2，其为 1 的位是 Q3、Q1、Q0；首次同时为 1 即是在 1011，使 LD'=0，下一 CP 同步置入 0000。",
      "trap": "Q3、Q2 对应 1100 (12)，那是异步清零法构模 12 时的接法，同步置数法必须减 1 取 1011！"
    },
    "id": 199,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "双片74LS160整体清零构模60",
    "tag": "真题同型",
    "stem": "两片 74LS160 级联构成十进制计数（低片个位、高片十位），欲用<b>整体反馈清零法</b>构成数字钟常用的<b>模 60 计数器</b>（<code>00</code>～<code>59</code>），反馈与非门应接入的译码状态（十位 个位）是（ ）。",
    "opts": {
      "A": "<code>0110 0000</code>（只需接十位 <span class='m'>Q<sub>2</sub>, Q<sub>1</sub></span>）",
      "B": "<code>0110 0001</code>（十位 6、个位 1）",
      "C": "<code>0101 1010</code>（十位 5、个位 10）",
      "D": "<code>0101 1001</code>（十位 5、个位 9）"
    },
    "ans": "A",
    "explain": {
      "point": "两片 BCD 计数器整体异步清零构模 60 译码态取 60",
      "logic": "74LS160 的 CR' 为异步清零，目标有效态 00~59，故译码态应选 60（十位 0110、个位 0000）；在 00~59 中十位最高到 5（0101），首次出现十位 Q2=1 且 Q1=1 必是 60，故仅用 2 输入与非门接十位 Q2, Q1 即可！",
      "trap": "只有改用同步置数（或 74LS162 同步清零）时才译 59（0101 1001）。"
    },
    "id": 200,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS290两种十进制接法对比",
    "tag": "易错陷阱",
    "stem": "二-五-十进制异步计数器 74LS290 内部包含 1 个二进制和 1 个五进制单元。若将 <span class='m'>Q<sub>3</sub></span> 接 <span class='m'>CP<sub>0</sub></span>、外部时钟接 <span class='m'>CP<sub>1</sub></span>（先五分频后二分频），则其编码制式及输出 <span class='m'>Q<sub>0</sub></span> 的波形特征为（ ）。",
    "opts": {
      "A": "8421 BCD 码；<span class='m'>Q<sub>3</sub></span> 输出占空比 <b>20%</b> 的十分频脉冲",
      "B": "余 3 码；<span class='m'>Q<sub>0</sub></span> 输出占空比 <b>40%</b> 的方波",
      "C": "5421 BCD 码；<span class='m'>Q<sub>0</sub></span> 输出占空比 <b>50%</b> 的对称十分频方波",
      "D": "十六进制自然二进制码"
    },
    "ans": "C",
    "explain": {
      "point": "74LS290 先二后五得 8421 码（占空比 20%）；先五后二得 5421 码（50% 对称方波）",
      "logic": "CP1 先进五进制单元，满 5 拍 Q3 下降沿触发 CP0 处的二分频单元 Q0 翻转一次，前 5 拍 Q0=0、后 5 拍 Q0=1，正好构成 5421 码且 Q0 为完美 50% 占空比十分频方波！",
      "trap": "工程上想要对称十分频方波时，必须用 74LS290 的“先五后二（5421）”接法。"
    },
    "id": 201,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "74LS194移位与乘2除2运算",
    "tag": "高频必考",
    "stem": "某 4 位双向移位寄存器 74LS194 存有无符号二进制数 <code>0100</code>（<span class='m'>Q<sub>A</sub></span> 为高位、<span class='m'>Q<sub>D</sub></span> 为低位，值为 4）。令右移串行输入 <span class='m'>D<sub>SR</sub> = 0</span>，置控制端 <span class='m'>S<sub>1</sub>S<sub>0</sub> = 01</span>（右移），经 1 个 CP 上升沿后寄存器内的数值变为（ ）。",
    "opts": {
      "A": "<code>0010</code>（十进制 2，相当于无符号数除以 2）",
      "B": "<code>1000</code>（十进制 8，相当于乘以 2）",
      "C": "<code>0100</code>（保持不变）",
      "D": "<code>0000</code>（全部清零）"
    },
    "ans": "A",
    "explain": {
      "point": "74LS194 控制码（00保/01右/10左/11置）与移位算术意义",
      "logic": "S1S0 = 01 执行向低位方向右移（QA→QB→QC→QD），最高位 QA 移入 DSR = 0，0100 右移一位变成 0010（十进制 2 = 4 ÷ 2）。",
      "trap": "记牢 74LS194 顺序：00 保持、01 右移（除 2）、10 左移（乘 2）、11 并行置数。"
    },
    "id": 202,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "同步加减计数器驱动逻辑对比",
    "tag": "高频必考",
    "stem": "在 4 位同步二进制<b>减法</b>计数器（均采用 T 触发器）中，第 3 位触发器 <span class='m'>FF<sub>2</sub></span> 的翻转条件（驱动方程 <span class='m'>T<sub>2</sub></span>）应为（ ）。",
    "opts": {
      "A": "<span class='m'>T<sub>2</sub> = <span class='ov'>Q</span><sub>1</sub> + <span class='ov'>Q</span><sub>0</sub></span>",
      "B": "<span class='m'>T<sub>2</sub> = Q<sub>1</sub>Q<sub>0</sub></span>",
      "C": "<span class='m'>T<sub>2</sub> = 1</span>",
      "D": "<span class='m'>T<sub>2</sub> = <span class='ov'>Q</span><sub>1</sub><span class='ov'>Q</span><sub>0</sub></span>"
    },
    "ans": "D",
    "explain": {
      "point": "同步加法“逢低全 1 翻”；同步减法“逢低全 0 翻”",
      "logic": "减法计数中当低位 Q1Q0 = 00 时，再来减 1 需向高位借位，此时 FF2 翻转，故 T2 = Q1' · Q0'；同理 T3 = Q2' · Q1' · Q0'。",
      "trap": "千万别与同步加法（T2 = Q1 Q0）混为一谈。"
    },
    "id": 203,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "异步计数器最高工作频率瓶颈",
    "tag": "高频必考",
    "stem": "与同步二进制计数器相比，<b>异步二进制计数器</b>虽然结构简单，但当位数 <span class='mi'>n</span> 增大时其主要缺点是（ ）。",
    "opts": {
      "A": "无法构成 2<sup>n</sup> 进制计数器",
      "B": "所需触发器个数比同步计数器多一倍",
      "C": "各级触发器传输延迟逐级累加，最高工作频率显著下降且易产生译码竞争毛刺",
      "D": "静态功耗随位数呈指数级增长"
    },
    "ans": "C",
    "explain": {
      "point": "异步计数器逐级触发带来的延迟累积与译码毛刺问题",
      "logic": "异步计数器后级时钟取自前级输出，最坏情况下需经过 n·t_pd 才能全部翻完，周期必须满足 T_CP ≥ n·t_pd，故速度慢；且各位翻转时刻不同步，过渡瞬间会短暂经过虚假状态引起译码毛刺。",
      "trap": "同步与异步计数器实现同样模值所需最少触发器个数相同（均为 ⌈log2 M⌉）。"
    },
    "id": 204,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "Moore型与Mealy型状态数对比",
    "tag": "高频必考",
    "stem": "用有限状态机设计同一个 3 位序列检测器（如检测 <code>101</code>）时，采用 <b>Moore 型</b>与 <b>Mealy 型</b>的最少状态数通常满足（ ）。",
    "opts": {
      "A": "Mealy 型总是比 Moore 型多 1 个状态",
      "B": "Moore 型不需要使用触发器",
      "C": "两种类型所需的最少状态数必然完全相同",
      "D": "Moore 型通常比 Mealy 型多 1 个状态（如 Moore 需 4 态，Mealy 仅需 3 态）"
    },
    "ans": "D",
    "explain": {
      "point": "Moore 型输出仅取决于现态，需额外状态专门输出 1",
      "logic": "Mealy 型在收到第 3 位输入瞬间于跳转边上直接输出 Y=1（3 态：S0 初始、S1 收 1、S2 收 10）；Moore 型必须再设第 4 个状态 S3（已收 101）才能令输出 Y=1。",
      "trap": "Moore 型虽多 1 态且输出滞后 1 拍，但输出完全与时钟同步、抗输入毛刺能力更强。"
    },
    "id": 205,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch6",
    "topic": "计数型序列信号发生器优势",
    "tag": "高频必考",
    "stem": "与反馈移位寄存器型序列信号发生器相比，采用<b>“模 M 计数器 + 数据选择器（MUX）”</b>构成的序列信号发生器的突出优点是（ ）。",
    "opts": {
      "A": "可按需任意修改输出序列且无须重新设计反馈门，只要计数器能自启动则整个电路天然自启动",
      "B": "完全不需要时钟信号 <span class='m'>CP</span>",
      "C": "所用触发器个数总是等于序列长度 <span class='mi'>M</span>",
      "D": "能输出比计数器模值 <span class='mi'>M</span> 更长的周期序列"
    },
    "ans": "A",
    "explain": {
      "point": "计数型序列发生器（计数器 + MUX）的结构优势",
      "logic": "计数器只占 ⌈log2 M⌉ 个触发器，其状态依次选通 MUX 的 D0~D(M-1)，把目标序列各位直接接到 MUX 数据端即可，修改序列只需改接 0/1 电平，且天然避免无效死循环。",
      "trap": "注意触发器个数是 ⌈log2 M⌉ 而非 M（例如 8 位序列只需 3 位计数器 + 1 片 74LS151）。"
    },
    "id": 206,
    "chapterName": "时序电路与计数器",
    "chapterShort": "时序计数器"
  },
  {
    "chapter": "ch7",
    "tag": "高频必考",
    "topic": "脉冲电路分类与组成",
    "stem": "脉冲波形的产生与整形电路通常由（　）和（　）两部分组成；其中属于<span class='b'>脉冲产生电路</span>（无稳态、通电即自激输出矩形波）的是（　）。",
    "diagram": null,
    "opts": {
      "A": "放大器、电感电路；多谐振荡器",
      "B": "开关电路、RC 电路；多谐振荡器",
      "C": "开关电路、触发器；施密特触发器",
      "D": "译码器、RC 电路；单稳态触发器"
    },
    "ans": "B",
    "explain": {
      "point": "第 17 讲 PPT p.5～6",
      "logic": "脉冲电路 = 开关电路（破坏稳态生暂态）+ RC 电路（决定暂稳态时长）；多谐振荡器为脉冲产生电路（无稳态），单稳态与施密特为脉冲整形电路。",
      "trap": "施密特触发器属于双稳态电平触发电路，单稳态为 1 稳态 + 1 暂稳态。"
    },
    "id": 207,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "高频必考",
    "topic": "555内部5模块与型号",
    "stem": "关于 555 定时器的内部组成与器件型号，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "内部集成两个电压比较器、一个基本 RS 触发器、一个输出缓冲反相器和一只集电极开路放电管 <span class='mi'>T</span>",
      "B": "内部由三只等值电阻（典型 <code>5kΩ</code>）分压，提供 <span class='m'>2V<sub>CC</sub>/3</span> 和 <span class='m'>V<sub>CC</sub>/3</span> 两个基准电压",
      "C": "双极型单定时器尾号为 <code>555</code>，电源电压范围典型为 <code>4.5V～18V</code>",
      "D": "5 脚控制端 <span class='m'>CO</span> 不用时必须直接短接到地（<code>GND</code>）"
    },
    "ans": "D",
    "explain": {
      "point": "第 17 讲 PPT p.8～12",
      "logic": "5 脚内部连至 <span class='m'>2V<sub>CC</sub>/3</span> 基准点，不用时应经一只 <span class='r'><code>0.01μF</code> 滤波电容</span>接地，绝不可直接短接到地（否则阈值被拉成 0V 彻底失效）！",
      "trap": "4 脚直接复位端 <span class='m'><span class='ov'>R<sub>D</sub></span></span> 低有效，不用时才接正电源 <span class='m'>V<sub>CC</sub></span>！"
    },
    "id": 208,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "高频必考",
    "topic": "555管脚功能与联动",
    "stem": "某 555 定时器电源 <span class='m'>V<sub>CC</sub> = 9V</span>，4 脚接 <code>+9V</code>，5 脚经电容接地。若测得 2 脚电压 <span class='m'>v<sub>2</sub> = 4V</span>、6 脚电压 <span class='m'>v<sub>6</sub> = 7V</span>，则 3 脚输出 <span class='m'>V<sub>o</sub></span> 和 7 脚内部放电管 <span class='mi'>T</span> 的状态依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "低电平 <code>0</code>、导通",
      "B": "高电平 <code>1</code>、截止",
      "C": "保持不变、截止",
      "D": "低电平 <code>0</code>、截止"
    },
    "ans": "A",
    "explain": {
      "point": "555 功能表与放电管联动",
      "logic": "基准 <span class='m'>2V<sub>CC</sub>/3 = 6V, V<sub>CC</sub>/3 = 3V</span>；因 <span class='m'>v<sub>6</sub>=7V &gt; 6V</span> 且 <span class='m'>v<sub>2</sub>=4V &gt; 3V</span>，RS 触发器置 0 → <span class='m'>V<sub>o</sub>=0</span> 且放电管 <span class='mi'>T</span> 饱和导通！",
      "trap": "死记联动铁律：<span class='m'>V<sub>o</sub>=0 ⇔ T 导通；V<sub>o</sub>=1 ⇔ T 截止</span>！"
    },
    "id": 209,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "高频必考",
    "topic": "555保持区与强制清0",
    "stem": "555 定时器接 <span class='m'>V<sub>CC</sub> = 12V</span>，5 脚经电容接地。当 4 脚 <span class='m'><span class='ov'>R<sub>D</sub></span>=1</span>、6 脚 <span class='m'>v<sub>6</sub>=6V</span>、2 脚 <span class='m'>v<sub>2</sub>=5V</span> 时，输出 <span class='m'>V<sub>o</sub></span> 状态为（　）；若此时将 4 脚 <span class='m'><span class='ov'>R<sub>D</sub></span></span> 接地，则 <span class='m'>V<sub>o</sub></span> 立即变为（　）。",
    "diagram": null,
    "opts": {
      "A": "低电平 <code>0</code>、低电平 <code>0</code>",
      "B": "保持不变、低电平 <code>0</code>",
      "C": "保持不变、高电平 <code>1</code>",
      "D": "高电平 <code>1</code>、高电平 <code>1</code>"
    },
    "ans": "B",
    "explain": {
      "point": "555 保持区与 4 脚优先",
      "logic": "基准 8V 和 4V：<span class='m'>v<sub>6</sub>=6V &lt; 8V</span> 且 <span class='m'>v<sub>2</sub>=5V &gt; 4V</span> 位于保持区；4 脚 <span class='m'><span class='ov'>R<sub>D</sub></span>=0</span> 具有最高优先级，强迫 <span class='m'>V<sub>o</sub>=0</span> 且放电管导通！",
      "trap": "判断 555 状态第一步永远先看 4 脚 <span class='m'><span class='ov'>R<sub>D</sub></span></span> 是否为 0！"
    },
    "id": 210,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "真题同型",
    "topic": "555单稳态接法识别",
    "stem": "用 555 定时器构成<span class='b'>单稳态触发器（单触发）</span>时，其核心外围管脚连接特征是（　）。",
    "diagram": "timer555_duo",
    "opts": {
      "A": "2、6 脚短接作统一输入端",
      "B": "2、6 脚短接电容 C，7 脚接 <span class='m'>R<sub>1</sub>, R<sub>2</sub></span> 之间",
      "C": "6、7 脚短接于 RC 节点，2 脚接负触发脉冲 <span class='m'>v<sub>I</sub></span>",
      "D": "3、7 脚直接短接"
    },
    "ans": "C",
    "explain": {
      "point": "555 三大电路接法辨识",
      "logic": "三电路一眼识别法：6/7 接 RC + 2 脚负脉冲 = 单稳态；2/6 接 C + 7 接 R1/R2 间 = 多谐振荡；2/6 短接作输入 = 施密特！",
      "trap": "看图识电路是 555 选择题最基本得分点！"
    },
    "id": 211,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "真题同型",
    "topic": "555单稳态脉宽计算",
    "stem": "如图 (a) 所示的 555 单稳态触发器，已知 <span class='m'>R = 50kΩ, C = 20μF</span>，则其输出正脉冲宽度 <span class='m'>t<sub>w</sub></span> 约为（　）。",
    "diagram": "timer555_duo",
    "opts": {
      "A": "<code>1.43s</code>",
      "B": "<code>1.1s</code>",
      "C": "<code>2.2s</code>",
      "D": "<code>0.7s</code>"
    },
    "ans": "B",
    "explain": {
      "point": "单稳态脉宽公式",
      "logic": "<span class='m'>t<sub>w</sub> = RC·ln 3 ≈ 1.1RC = 1.1 × 50×10<sup>3</sup> × 20×10<sup>−6</sup> = 1.1s</span>。",
      "trap": "注意量纲速算：<span class='m'>kΩ × μF = ms</span>，50×20 = 1000ms = 1s，再乘 1.1 = 1.1s！"
    },
    "id": 212,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "易错陷阱",
    "topic": "555单稳态触发脉宽要求",
    "stem": "关于 555 构成的单稳态触发器的工作过程与典型应用，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "负触发脉冲使 <span class='m'>v<sub>2</sub> &lt; V<sub>CC</sub>/3</span> 后进入暂稳态，<span class='m'>v<sub>C</sub></span> 充电至 <span class='m'>2V<sub>CC</sub>/3</span> 后自动返回稳态",
      "B": "稳态时输出 <span class='m'>V<sub>o</sub>=0</span>、放电管导通、电容电压 <span class='m'>v<sub>C</sub>=0</span>",
      "C": "常用于定时、延时、脉冲展宽与整形",
      "D": "输入负触发脉冲的宽度必须大于输出暂稳态脉宽 <span class='m'>t<sub>w</sub></span>"
    },
    "ans": "D",
    "explain": {
      "point": "第 17 讲 PPT p.27～31",
      "logic": "输入负触发脉冲宽度必须<span class='r'>小于</span> <span class='m'>t<sub>w</sub></span>！否则当电容充到 <span class='m'>2V<sub>CC</sub>/3</span> 时 2 脚仍低于 <span class='m'>V<sub>CC</sub>/3</span>，电路无法按时复位！",
      "trap": "另记：暂稳态脉宽 <span class='m'>t<sub>w</sub></span> 仅取决于 R 和 C，与电源电压 <span class='m'>V<sub>CC</sub></span> 无关！"
    },
    "id": 213,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "真题同型",
    "topic": "555多谐周期与占空比1",
    "stem": "（2020/2026 复习课必考）如图 (b) 所示为 555 多谐振荡器，若 <span class='m'>R<sub>1</sub>=10kΩ, R<sub>2</sub>=20kΩ, C=0.1μF</span>，则输出矩形波的周期 <span class='mi'>T</span> 和占空比 <span class='mi'>q</span> 分别约为（　）。",
    "diagram": "timer555_duo",
    "opts": {
      "A": "<code>3.5ms</code>、<code>40%</code>",
      "B": "<code>2.1ms</code>、<code>66.7%</code>",
      "C": "<code>2.8ms</code>、<code>60%</code>",
      "D": "<code>3.5ms</code>、<code>60%</code>"
    },
    "ans": "D",
    "explain": {
      "point": "多谐振荡器公式",
      "logic": "<span class='m'>T ≈ 0.7(R<sub>1</sub>+2R<sub>2</sub>)C = 0.7×(10+40)kΩ×0.1μF = 3.5ms</span>；<span class='m'>q = (R<sub>1</sub>+R<sub>2</sub>)/(R<sub>1</sub>+2R<sub>2</sub>) = 30/50 = 60%</span>。",
      "trap": "切记是 <span class='m'>R<sub>1</sub>+2R<sub>2</sub></span> 不是 <span class='m'>2R<sub>1</sub>+R<sub>2</sub></span>！"
    },
    "id": 214,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "真题同型",
    "topic": "555多谐周期与占空比2",
    "stem": "在 555 多谐振荡器中，若 <span class='m'>R<sub>1</sub> = R<sub>2</sub> = 10kΩ, C = 0.1μF</span>，则输出矩形波的高电平脉宽 <span class='m'>t<sub>w1</sub></span>、周期 <span class='mi'>T</span> 和占空比 <span class='mi'>q</span> 分别约为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>1.4ms</code>、<code>2.8ms</code>、<code>50%</code>",
      "B": "<code>2.1ms</code>、<code>3.5ms</code>、<code>60%</code>",
      "C": "<code>1.4ms</code>、<code>2.1ms</code>、<code>66.7%</code>",
      "D": "<code>0.7ms</code>、<code>2.1ms</code>、<code>33.3%</code>"
    },
    "ans": "C",
    "explain": {
      "point": "多谐振荡高低脉宽计算",
      "logic": "<span class='m'>t<sub>w1</sub>=0.7(R<sub>1</sub>+R<sub>2</sub>)C=1.4ms</span>，<span class='m'>t<sub>w2</sub>=0.7R<sub>2</sub>C=0.7ms</span>，<span class='m'>T=2.1ms</span>，<span class='m'>q=1.4/2.1=66.7%</span>。",
      "trap": "普通 555 多谐中即使 <span class='m'>R<sub>1</sub>=R<sub>2</sub></span>，占空比也是 66.7% 而非 50%！"
    },
    "id": 215,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "高频必考",
    "topic": "555多谐占空比改造",
    "stem": "普通 555 多谐振荡器的占空比恒满足 <span class='m'>q &gt; 50%</span>；为了获得 <code>50%</code> 或 <code>&lt;50%</code> 的可调占空比矩形波，常接入两只二极管将充、放电电阻（<span class='m'>R<sub>A</sub>, R<sub>B</sub></span>）支路分离，改进后的占空比表达式为（　）。",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>q = (R<sub>A</sub> + R<sub>B</sub>) / (R<sub>A</sub> + 2R<sub>B</sub>)</span>",
      "B": "<span class='m'>q = R<sub>A</sub> / (R<sub>A</sub> + R<sub>B</sub>)</span>",
      "C": "<span class='m'>q = 0.7R<sub>A</sub>C</span>",
      "D": "<span class='m'>q = R<sub>B</sub> / (R<sub>A</sub> + 2R<sub>B</sub>)</span>"
    },
    "ans": "B",
    "explain": {
      "point": "第 17 讲 PPT p.38",
      "logic": "两只二极管分别隔离充电支路（经 <span class='m'>R<sub>A</sub></span>）和放电支路（经 <span class='m'>R<sub>B</sub></span>），得 <span class='m'>t<sub>w1</sub>=0.7R<sub>A</sub>C, t<sub>w2</sub>=0.7R<sub>B</sub>C</span>，故 <span class='m'>q=R<sub>A</sub>/(R<sub>A</sub>+R<sub>B</sub>)</span>！",
      "trap": "当 <span class='m'>R<sub>A</sub>=R<sub>B</sub></span> 时恰好得 50% 方波，且调节电位器滑动端时总周期 <span class='m'>0.7(R<sub>A</sub>+R<sub>B</sub>)C</span> 基本不变！"
    },
    "id": 216,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "高频必考",
    "topic": "555多谐电容波形范围",
    "stem": "555 定时器构成的多谐振荡器进入稳定自激振荡后，外接定时电容 <span class='mi'>C</span> 两端的电压 <span class='m'>v<sub>C</sub></span> 周期性地在什么范围之间充放电？（　）",
    "diagram": null,
    "opts": {
      "A": "<span class='m'>V<sub>CC</sub>/3 ～ V<sub>CC</sub></span>",
      "B": "<span class='m'>V<sub>CC</sub>/3 ～ 2V<sub>CC</sub>/3</span>",
      "C": "<span class='m'>0 ～ 2V<sub>CC</sub>/3</span>",
      "D": "<span class='m'>0 ～ V<sub>CC</sub></span>"
    },
    "ans": "B",
    "explain": {
      "point": "555 充放电波形对比",
      "logic": "多谐振荡器中 <span class='m'>v<sub>C</sub></span> 稳定后在 <span class='m'>V<sub>CC</sub>/3 ↔ 2V<sub>CC</sub>/3</span> 之间往复充放电；而在单稳态电路中 <span class='m'>v<sub>C</sub></span> 才从 <code>0</code> 充到 <span class='m'>2V<sub>CC</sub>/3</span> 后骤降回 0！",
      "trap": "注意：首次上电第 1 拍是从 0 充到 <span class='m'>2V<sub>CC</sub>/3</span>，进入稳定周期振荡后只在 1/3～2/3 之间往复。"
    },
    "id": 217,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "真题同型",
    "topic": "施密特触发器波形整形",
    "stem": "（2025 真题原题）将叠加有高频随机噪声的三角波输入由 555 构成的<span class='b'>施密特触发器</span>，输出端得到的波形是（　）。",
    "diagram": null,
    "opts": {
      "A": "尖顶微分脉冲",
      "B": "锯齿波",
      "C": "干净的正弦波",
      "D": "干净的矩形波（方波）"
    },
    "ans": "D",
    "explain": {
      "point": "2025 真题·施密特整形",
      "logic": "施密特触发器具有反相滞回电压传输特性（回差 <span class='m'>ΔV<sub>T</sub>=V<sub>CC</sub>/3</span>），只要噪声幅值小于回差即可滤除毛刺，将带噪三角波/正弦波整形为干净矩形波！",
      "trap": "施密特四大应用：波形变换、波形整形（抗干扰）、幅度鉴别、配 RC 构多谐振荡器。"
    },
    "id": 218,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "真题同型",
    "topic": "施密特5脚控压算回差",
    "stem": "由 555 定时器构成的施密特触发器（<span class='m'>V<sub>CC</sub>=12V</span>），若 5 脚悬空（经 <code>0.01μF</code> 接地）时其回差电压 <span class='m'>ΔV<sub>T</sub></span> 为（　）；若改在 5 脚外接直流控制电压 <span class='m'>V<sub>CO</sub>=6V</span>，则上限阈值 <span class='m'>V<sub>T+</sub></span>、下限阈值 <span class='m'>V<sub>T−</sub></span> 与回差 <span class='m'>ΔV<sub>T</sub></span> 依次变为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>6V</code>；<code>6V, 2V, 4V</code>",
      "B": "<code>4V</code>；<code>6V, 3V, 3V</code>",
      "C": "<code>8V</code>；<code>6V, 3V, 3V</code>",
      "D": "<code>4V</code>；<code>4V, 2V, 2V</code>"
    },
    "ans": "B",
    "explain": {
      "point": "555 施密特回差公式",
      "logic": "默认 <span class='m'>ΔV<sub>T</sub>=V<sub>CC</sub>/3=4V</span>；5 脚外接 <span class='m'>V<sub>CO</sub></span> 时直接锁定 <span class='m'>V<sub>T+</sub>=V<sub>CO</sub>=6V</span>，经下方两只等值电阻分压得 <span class='m'>V<sub>T−</sub>=V<sub>CO</sub>/2=3V</span>，回差 <span class='m'>ΔV<sub>T</sub>=3V</span>！",
      "trap": "超高频计算题：记住“默认 1/3 Vcc，外接 1/2 Vco”！"
    },
    "id": 219,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "tag": "易错陷阱",
    "topic": "555施密特7脚电平移动",
    "stem": "（第 17 讲 PPT p.42）在 555 施密特触发器电路中，若从 7 脚外接上拉负载电阻至另一电源 <span class='m'>V<sub>CC1</sub></span> 并从 7 脚引出输出 <span class='m'>v<sub>o1</sub></span>，可额外实现什么功能？（　）",
    "diagram": null,
    "opts": {
      "A": "频率二倍频",
      "B": "消除回差电压",
      "C": "单稳态延时",
      "D": "输出高电平的电平移动（电平转换）"
    },
    "ans": "D",
    "explain": {
      "point": "第 17 讲 PPT 隐藏考点",
      "logic": "7 脚为内部放电管集电极开路端，与 3 脚同逻辑（<span class='m'>V<sub>o</sub>=1</span> 时放电管截止 <span class='m'>v<sub>o1</sub>=V<sub>CC1</sub></span>；<span class='m'>V<sub>o</sub>=0</span> 时导通 <span class='m'>v<sub>o1</sub>=0</span>），完美实现电平移动！",
      "trap": "原理与 OC 门电平转换完全一致！"
    },
    "id": 220,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "555单稳态波形与触发条件",
    "tag": "真题同型",
    "diagram": "timer555_wave",
    "stem": "观察上图 (a) 所示 555 单稳态触发器的工作波形，该电路触发进入暂稳态的条件及输出正脉冲宽度 <span class='m'>t<sub>W</sub></span> 分别是（ ）。",
    "opts": {
      "A": "输入负脉冲低于 <span class='m'>(2/3)V<sub>CC</sub></span>；<span class='m'>t<sub>W</sub> ≈ 1.4 RC</span>",
      "B": "无需外加触发信号，自激产生 <span class='m'>1.1 RC</span> 脉宽",
      "C": "输入正脉冲高电平高于 <span class='m'>(2/3)V<sub>CC</sub></span>；<span class='m'>t<sub>W</sub> ≈ 0.7 RC</span>",
      "D": "输入负脉冲低电平低于 <span class='m'>(1/3)V<sub>CC</sub></span>；<span class='m'>t<sub>W</sub> ≈ 1.1 RC</span>"
    },
    "ans": "D",
    "explain": {
      "point": "555 单稳态由 2 脚低触发（< 1/3 Vcc），电容从 0 充到 2/3 Vcc 得 1.1RC",
      "logic": "由 RC 充电公式 v_C(t) = Vcc(1 - e^(-t/RC)) = (2/3)Vcc，解得 t_W = RC · ln3 ≈ 1.1 RC。暂稳态结束瞬间 7 脚放电管导通，v_C 迅速泄放归 0。",
      "trap": "牢记两个常数：单稳态 0 → 2/3 Vcc 是 ln3 ≈ 1.1；多谐振荡 1/3 ↔ 2/3 Vcc 是 ln2 ≈ 0.7！"
    },
    "id": 221,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "555多谐振荡波形与充放电路径",
    "tag": "真题同型",
    "diagram": "timer555_wave",
    "stem": "观察上图 (b) 所示 555 多谐振荡器的稳态波形，电容电压 <span class='m'>v<sub>C</sub></span> 周期性振荡的电压范围以及输出高电平 <span class='m'>t<sub>H</sub></span> 期间电容的充电回路是（ ）。",
    "opts": {
      "A": "<span class='m'>0～(2/3)V<sub>CC</sub></span>；经 <span class='m'>R<sub>1</sub></span> 单独充电",
      "B": "<span class='m'>(1/3)V<sub>CC</sub>～(2/3)V<sub>CC</sub></span>；经 <span class='m'>R<sub>1</sub> + R<sub>2</sub></span> 充电",
      "C": "<span class='m'>0～(1/3)V<sub>CC</sub></span>；经 7 脚放电管充电",
      "D": "<span class='m'>(1/3)V<sub>CC</sub>～V<sub>CC</sub></span>；经 <span class='m'>R<sub>2</sub></span> 单独充电"
    },
    "ans": "B",
    "explain": {
      "point": "555 多谐振荡稳态区间 1/3 Vcc ~ 2/3 Vcc 与充放电电阻",
      "logic": "稳态时 v_C 充到 2/3 Vcc 触发 6 脚翻转、经 R2 和 7 脚放至 1/3 Vcc 又触发 2 脚翻转、经 R1+R2 再次充至 2/3 Vcc，故 t_H = 0.7(R1+R2)C，t_L = 0.7 R2 C。",
      "trap": "只有开机第一次上电时 v_C 才从 0 充到 2/3 Vcc，进入稳态循环后最低点始终停在 1/3 Vcc。"
    },
    "id": 222,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "555多谐占空比改造（≤50%）",
    "tag": "高频必考",
    "diagram": "timer555_duo",
    "stem": "在标准 555 多谐振荡器（如上图 b）中，因 <span class='m'>t<sub>H</sub> = 0.7(R<sub>1</sub>+R<sub>2</sub>)C &gt; t<sub>L</sub> = 0.7R<sub>2</sub>C</span>，占空比恒大于 50%。欲使占空比可调至 <b>50% 或小于 50%</b>，最经典的电路改进方法是（ ）。",
    "opts": {
      "A": "在电阻 <span class='m'>R<sub>2</sub></span> 两端并联一只二极管（充电时旁路 <span class='m'>R<sub>2</sub></span>），使充放电分别由 <span class='m'>R<sub>1</sub></span> 与 <span class='m'>R<sub>2</sub></span> 独立决定",
      "B": "将电源电压 <span class='m'>V<sub>CC</sub></span> 降低一半",
      "C": "将电容 <span class='m'>C</span> 增大为原来的 2 倍",
      "D": "将 4 脚强制复位端接地"
    },
    "ans": "A",
    "explain": {
      "point": "并联二极管分离充放电路径，得 t_H = 0.7 R1 C、t_L = 0.7 R2 C",
      "logic": "在 R2 两端并入正极朝上（接 7 脚）、负极朝下（接 6/2 脚）的二极管后，充电经 R1 与二极管旁路 R2，放电时二极管截止仍经 R2 放至 7 脚，于是占空比 q = R1/(R1+R2)，令 R1=R2 即得 50% 方波！",
      "trap": "改变电容 C 或电源 Vcc 完全不改变 555 多谐振荡器的占空比。"
    },
    "id": 223,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "555单稳态定时脉宽实算",
    "tag": "高频必考",
    "stem": "在 555 单稳态触发器中，取定时元件 <span class='m'>R = 100 kΩ</span>、<span class='m'>C = 10 μF</span>。当输入端收到一个宽度为 <b>0.2 s</b> 的负触发脉冲时，输出端 <span class='m'>v<sub>O</sub></span> 产生的正脉冲宽度约为（ ）。",
    "opts": {
      "A": "2.2 s",
      "B": "0.2 s",
      "C": "0.7 s",
      "D": "1.1 s"
    },
    "ans": "D",
    "explain": {
      "point": "555 单稳态脉宽公式 t_W ≈ 1.1 RC 及触发脉宽条件验证",
      "logic": "t_W = 1.1 × 100×10^3 Ω × 10×10^-6 F = 1.1 s。由于触发负脉冲宽度 0.2 s < t_W (1.1 s)，电路正常在 1.1 s 结束暂稳态，实现脉冲定时展宽。",
      "trap": "注意单位换算：kΩ × μF = ms，100 × 10 ms = 1000 ms = 1 s，再乘 1.1 得 1.1 s。"
    },
    "id": 224,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "555多谐频率与占空比实算",
    "tag": "真题同型",
    "stem": "标准 555 多谐振荡器中，<span class='m'>R<sub>1</sub> = 10 kΩ</span>、<span class='m'>R<sub>2</sub> = 20 kΩ</span>、<span class='m'>C = 0.01 μF</span>，则其振荡周期 <span class='mi'>T</span> 与占空比 <span class='mi'>q</span> 分别约为（ ）。",
    "opts": {
      "A": "<span class='m'>T ≈ 210 μs</span>；<span class='m'>q = 50%</span>",
      "B": "<span class='m'>T ≈ 280 μs</span>；<span class='m'>q = 66.7%</span>",
      "C": "<span class='m'>T ≈ 350 μs</span>；<span class='m'>q = 60%</span>",
      "D": "<span class='m'>T ≈ 350 μs</span>；<span class='m'>q = 40%</span>"
    },
    "ans": "C",
    "explain": {
      "point": "多谐公式 T = 0.7(R1 + 2R2)C 与 q = (R1 + R2)/(R1 + 2R2)",
      "logic": "T = 0.7 × (10 + 2×20) kΩ × 0.01 μF = 0.7 × 50 × 0.01 ms = 0.35 ms = 350 μs；占空比 q = (10+20)/(10+40) = 30/50 = 60%。",
      "trap": "算周期时务必是 R1 + 2R2（千万别少乘那个 2），算占空比分子是 R1 + R2。"
    },
    "id": 225,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "施密特触发器抗干扰能力",
    "tag": "高频必考",
    "stem": "施密特触发器特别适合用来对混有高频毛刺噪声的输入信号进行波形整形，其抗干扰能力强弱直接取决于（ ）。",
    "opts": {
      "A": "输出端上拉电阻的大小",
      "B": "时钟脉冲 <span class='m'>CP</span> 的频率",
      "C": "外接电容 <span class='mi'>C</span> 的大小",
      "D": "回差电压 <span class='m'>ΔV<sub>T</sub> = V<sub>T+</sub> - V<sub>T-</sub></span> 的大小"
    },
    "ans": "D",
    "explain": {
      "point": "施密特触发器滞回特性与抗噪窗口 ΔV_T",
      "logic": "因正向阈值 V_T+ 与负向阈值 V_T- 不重合，存在滞回窗口 ΔV_T = V_T+ - V_T-，只要叠加在输入信号上的干扰噪声峰峰值小于 ΔV_T，就不会引起输出误翻转。",
      "trap": "标准 555 构成的施密特触发器本身不需要外接定时电阻 R 和电容 C，只需把 2 脚与 6 脚短接作输入即可。"
    },
    "id": 226,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "555施密特5脚控压算阈值",
    "tag": "真题同型",
    "stem": "由 555 定时器构成的施密特触发器，电源 <span class='m'>V<sub>CC</sub> = 9 V</span>，若在控制电压端（5 脚）外接稳压电源 <span class='m'>V<sub>CO</sub> = 6 V</span>，则其正向阈值 <span class='m'>V<sub>T+</sub></span>、负向阈值 <span class='m'>V<sub>T-</sub></span> 及回差电压 <span class='m'>ΔV<sub>T</sub></span> 分别为（ ）。",
    "opts": {
      "A": "6 V、2 V、4 V",
      "B": "4.5 V、3 V、1.5 V",
      "C": "6 V、3 V、3 V",
      "D": "6 V、6 V、0 V"
    },
    "ans": "C",
    "explain": {
      "point": "5 脚外接控压 V_CO 时：V_T+ = V_CO，V_T- = V_CO / 2，ΔV_T = V_CO / 2",
      "logic": "5 脚直接钳位比较器 C1 的参考电压为 V_CO = 6V，下方两只等值 5kΩ 电阻对 V_CO 等分得 C2 参考电压 V_CO/2 = 3V，故 V_T+ = 6V，V_T- = 3V，ΔV_T = 6 - 3 = 3V。",
      "trap": "一旦 5 脚外接电压源 V_CO，内部阈值就只看 V_CO，与上方的 Vcc = 9V 无关！"
    },
    "id": 227,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch7",
    "topic": "三种脉冲电路稳态个数对比",
    "tag": "高频必考",
    "stem": "按电路稳定状态的个数分类，触发器（双稳态）、单稳态触发器、多谐振荡器的稳定状态个数依次为（ ）。",
    "opts": {
      "A": "2 个、2 个、1 个",
      "B": "2 个、0 个、1 个",
      "C": "2 个、1 个、0 个",
      "D": "1 个、1 个、0 个"
    },
    "ans": "C",
    "explain": {
      "point": "三类脉冲与存储电路的稳态本质对比",
      "logic": "双稳态（触发器）有 0/1 两个稳态；单稳态有 1 个稳态 + 1 个靠 RC 维持的暂稳态；多谐振荡器（无稳态电路）没有稳定状态，通电即可自激振荡产生矩形波。",
      "trap": "多谐振荡器因输出矩形波富含基波与大量奇/偶次谐波而得名，本身无需外加触发脉冲。"
    },
    "id": 228,
    "chapterName": "555 脉冲与波形电路",
    "chapterShort": "555脉冲"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "CPLD vs FPGA核心对比",
    "stem": "（2020～2025 连续必考）关于 CPLD 与 FPGA 的内部结构及存储工艺，下列说法<span class='b'>完全正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "CPLD 集成度远高于 FPGA，布线延时难以预测",
      "B": "FPGA 触发器极少、无需外挂配置芯片，断电后程序自动保存",
      "C": "CPLD 基于乘积项结构、采用 EEPROM/Flash 工艺（断电保留）；FPGA 基于查找表（LUT）结构、采用 SRAM 工艺（断电丢失）",
      "D": "CPLD 基于查找表结构、采用 SRAM 工艺（断电保留）；FPGA 基于乘积项结构、采用 EEPROM 工艺（断电丢失）"
    },
    "ans": "C",
    "explain": {
      "point": "2020～2025 必考送分题",
      "logic": "死记铁律：CPLD = 乘积项 + EEPROM/Flash（断电保留、延时确定）；FPGA = 查找表 LUT + SRAM（断电丢失、须外挂配置芯片、触发器丰富）！",
      "trap": "本卷已大幅精简 PLD，仅保留这 3 道必考高频题，务必全拿！"
    },
    "id": 229,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "GAL结构与OLMC",
    "stem": "（2020 真题同型）在简单 PLD 器件中，采用“与阵列可编程、或阵列固定”，且可电擦除重复编程、内置输出逻辑宏单元（OLMC）的是（　）。",
    "diagram": null,
    "opts": {
      "A": "PLA",
      "B": "GAL",
      "C": "PAL",
      "D": "PROM"
    },
    "ans": "B",
    "explain": {
      "point": "2020 真题·GAL特性",
      "logic": "PROM 与固或编；PLA 双编；PAL 熔丝一次性编程；GAL 为与编或固 + 电可擦除 + OLMC 灵活组态！",
      "trap": "一题囊括全部简单 PLD 核心考点。"
    },
    "id": 230,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "高频必考",
    "topic": "时序仿真测最高频率",
    "stem": "在 CPLD/FPGA 开发的 6 个步骤中，能够结合目标器件与引脚布局分析实际布线延时并测出电路<span class='b'>最高工作频率</span>的是（　）；AHDL 语言的主要局限性是（　）。",
    "diagram": null,
    "opts": {
      "A": "功能仿真（前仿真）；只能描述组合逻辑电路",
      "B": "时序仿真（后仿真）；仅限 Altera 器件使用，不能用于其他厂家 PLD 及 ASIC 设计",
      "C": "功能仿真（前仿真）；区分字母大小写",
      "D": "编译阶段；不支持层次化模块化设计"
    },
    "ans": "B",
    "explain": {
      "point": "第 13 章 PPT p.30～33",
      "logic": "功能仿真（前仿真）不计延时；时序仿真（后仿真）测实际延时与最高工作频率；AHDL（<code>.TDF</code>）最大缺点是 Altera 专有，不可用于他厂器件及 ASIC。",
      "trap": "同时记住：硬件语言比软件语言多出“互连、并发、时序”三大概念！"
    },
    "id": 231,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "AHDL必选段与状态机声明",
    "stem": "（2020/23/24 真题）一个最简完整的 AHDL 源文件（<code>.TDF</code>）至少必须包含哪两个结构段？状态机 <code>MACHINE</code> 应在哪个段中声明？（　）",
    "diagram": null,
    "opts": {
      "A": "<code>TITLE</code> 段与 <code>VARIABLE</code> 段；<code>SUBDESIGN</code> 段",
      "B": "<code>SUBDESIGN</code> 段与 <code>BEGIN ... END;</code> 逻辑段；<code>VARIABLE</code> 段",
      "C": "<code>SUBDESIGN</code> 段与 <code>VARIABLE</code> 段；<code>OPTIONS</code> 段",
      "D": "<code>INCLUDE</code> 段与 <code>BEGIN ... END;</code> 逻辑段；逻辑段"
    },
    "ans": "B",
    "explain": {
      "point": "AHDL 文件结构与段分工",
      "logic": "<code>SUBDESIGN</code> 定义 I/O 端口（必选），<code>BEGIN...END;</code> 写逻辑（必选）；<code>VARIABLE</code> 定义节点、触发器与状态机 <code>MACHINE</code>！",
      "trap": "23/24 连续两套卷分别考了“定义状态机→变量段”和“定义 I/O 端口→子设计段”！"
    },
    "id": 232,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "易错陷阱",
    "topic": "AHDL标识符、端口与NODE禁令",
    "stem": "关于 AHDL 词法规则、端口类型与中间节点 <code>NODE</code>，下列说法<span class='b'>错误</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "在布尔等式中，可以直接将数字 <code>1</code> 或 <code>0</code> 赋值给单个中间节点 <code>NODE</code>",
      "B": "43 个保留关键字加单引号可作符号名，18 个保留标识符（如 <code>DFF, X</code>）加单引号也绝不可作符号名",
      "C": "AHDL 不区分字母大小写；单行注释用 <code>--</code>，段注释用 <code>% ... %</code>",
      "D": "子设计名长度上限为 8 个字符且不能含斜线 <code>/</code>，须与 <code>.TDF</code> 文件名一致"
    },
    "ans": "A",
    "explain": {
      "point": "第 13 章 PPT p.53～56, 74",
      "logic": "铁律：数字 <code>0/1</code> 不能直接赋给单个节点 <code>NODE</code> 或单输出位，必须赋 <code>VCC</code> 或 <code>GND</code>（仅在 <code>TABLE</code> 内写 0/1 合法）！",
      "trap": "另记：5 种端口类型中，<code>MACHINE INPUT</code> 与 <code>MACHINE OUTPUT</code> 严禁用于顶层 TDF 文件！"
    },
    "id": 233,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "AHDL组与1/VCC位运算1",
    "stem": "（2025 真题原题！）在 AHDL 语言中，已知单比特信号 <code>a, b, c</code> 满足逻辑等式 <code>(a, b, c) $ 1 == (1, 1, 0)</code>，则 <code>a, b, c</code> 的值依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>0, 0, 0</code>",
      "B": "<code>1, 1, 0</code>",
      "C": "<code>0, 0, 1</code>",
      "D": "<code>1, 1, 1</code>"
    },
    "ans": "D",
    "explain": {
      "point": "2025 第 10 题真题原题！",
      "logic": "<code>$</code> 是异或，数字 <code>1</code> 高位补 <code>0</code> 扩展为 <code>(0,0,1)</code>，故 <code>(a,b,c)$(0,0,1) = (a,b,!c) = (1,1,0)</code> ⇒ <code>a=1, b=1, c=1</code>！",
      "trap": "大坑：<code>VCC</code> 才全位复制为 <code>(1,1,1)</code>，数字 <code>1</code> 是左补 0 仅最低位为 1！"
    },
    "id": 234,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "AHDL组与1/VCC位运算2",
    "stem": "（2018/2020 真题合并）在 AHDL 语言中，表达式 <code>(a, b, c) &amp; VCC</code>、<code>(a, b, c) &amp; 1</code> 与 <code>(a, b, c) $ VCC</code> 的结果依次为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>(a,b,c)</code>、<code>(0,0,c)</code>、<code>(a,b,!c)</code>",
      "B": "<code>(a,b,c)</code>、<code>(a,b,c)</code>、<code>(a,b,!c)</code>",
      "C": "<code>(a,b,c)</code>、<code>(0,0,c)</code>、<code>(!a,!b,!c)</code>",
      "D": "<code>(0,0,c)</code>、<code>(a,b,c)</code>、<code>(!a,!b,!c)</code>"
    },
    "ans": "C",
    "explain": {
      "point": "AHDL 组位运算终极对比",
      "logic": "<code>VCC</code> 全位复制：与 <code>VCC</code> 不变，异或 <code>VCC</code> 全位取反 <code>(!a,!b,!c)</code>；数字 <code>1</code> 扩为 <code>(0,0,1)</code>，与 <code>1</code> 得 <code>(0,0,c)</code>！",
      "trap": "组等价记法顺便牢记：<code>b[4..0] = b[] = (b4,b3,b2,b1,b0)</code>。"
    },
    "id": 235,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "AHDL DEFAULTS/IF/TABLE",
    "stem": "（2018/2021 真题综合）下列关于 AHDL 逻辑段语句及运算符规则的叙述中，<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "逻辑段中只能有一个 <code>DEFAULTS</code> 语句，且必须位于 <code>BEGIN</code> 之后的第一条语句；同一变量在 <code>DEFAULTS</code> 内多次赋值仅最后一次有效",
      "B": "<code>TABLE</code> 真值表语句只能用于设计组合逻辑电路，不能用于时序状态机",
      "C": "AHDL 中所有语句（含 <code>IF...ELSIF</code>）全部无优先级并发执行，且支持组间乘（<code>*</code>）除（<code>/</code>）运算",
      "D": "在 <code>DEFAULTS</code> 语句中可以为变量赋予无关项 <code>X</code> 作为默认值"
    },
    "ans": "A",
    "explain": {
      "point": "第 13 章 PPT p.71, 97～100",
      "logic": "A 完全正确！<code>TABLE</code> 兼用于组合与时序状态机（B 错）；<code>IF...ELSIF</code> 按序具优先级且 AHDL 不支持乘除（C 错）；<code>DEFAULTS</code> 严禁含 <code>X</code>（D 错）！",
      "trap": "一题打包 2018 和 2021 两次大考的 AHDL 判断坑点！"
    },
    "id": 236,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "真题同型",
    "topic": "AHDL原语极性与分频陷阱",
    "stem": "AHDL 触发器组 <code>cnt[9..0] : DFFE;</code> 接外部<span class='b'>高有效</span>清零信号 <code>clr</code> 时应写为（　）；用 AHDL 设计 <code>4kHz → 4Hz</code>、占空比 <code>2%</code> 的分频器，计数边界与高电平条件为（　）。",
    "diagram": null,
    "opts": {
      "A": "<code>cnt[].clrn = !clr;</code>；计至 <code>999</code> 归零、<code>cnt[] &lt; 20</code>",
      "B": "<code>cnt[].clrn = clr;</code>；计至 <code>499</code> 归零、<code>cnt[] &lt; 20</code>",
      "C": "<code>cnt[].prn = !clr;</code>；计至 <code>999</code> 归零、<code>cnt[] == 999</code>",
      "D": "<code>cnt[].clrn = !clr;</code>；计至 <code>999</code> 归零、<code>cnt[] &lt; 200</code>"
    },
    "ans": "A",
    "explain": {
      "point": "AHDL 触发器原语与占空比分频",
      "logic": "<code>.clrn/.prn</code> 低有效故外部高有效必写 <code>!clr</code>；<code>4kHz→4Hz</code> 分频比 N=1000，非 50% 占空比计至 N−1=999（需 10 位 <code>cnt[9..0]</code>），2% 占空比高电平拍数 1000×2% = 20（<code>cnt[] &lt; 20</code>）！",
      "trap": "顺记 PPT <code>BCDCNT2</code> 陷阱：十进制计满 9 翻转 <code>cc=!cc</code> 实际是 20 分频而非 10 分频！"
    },
    "id": 237,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "tag": "高频必考",
    "topic": "静态显示vs动态扫描显示",
    "stem": "关于多位数码管的静态显示与动态扫描显示以及七段字形码（按 <code>g f e d c b a</code> 顺序），下列说法<span class='b'>正确</span>的是（　）。",
    "diagram": null,
    "opts": {
      "A": "动态扫描显示占用引脚更少（n 位仅需 <code>7+n</code> 根线）、功耗更低，但位数过多时显示亮度会降低",
      "B": "静态显示比动态扫描更节省 I/O 引脚，但亮度较低",
      "C": "按 <code>g f e d c b a</code> 顺序显示数字 <code>0</code> 时，共阳极（低亮）字形码为 <code>H\"3F\"</code>",
      "D": "动态扫描利用所有数码管同时常亮的原理，每位点亮时间需大于 1 秒"
    },
    "ans": "A",
    "explain": {
      "point": "第 13 章 PPT p.130～138",
      "logic": "动态扫描同名段并联共用 7 根段线 + n 根位选线，利用视觉暂留（单管 1～5ms）轮流点亮，省引脚低功耗但亮度随位数增加而降低；共阳 <code>0</code> 为 <code>H\"40\"</code>（共阴才是 <code>H\"3F\"</code>）！",
      "trap": "2025 真题考了共阳七段译码器，记住 <code>0→40, 1→79, 8→00, 灭→7F</code>！"
    },
    "id": 238,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "topic": "AHDL有限状态机语句",
    "tag": "高频必考",
    "stem": "在 AHDL 硬件描述语言中，用于定义有限状态机及其各状态名称的规范声明关键字是（ ）。",
    "opts": {
      "A": "在 <code>DEFAULTS</code> 段中声明 <code>FSM</code>",
      "B": "AHDL 不支持状态机描述，只能手画触发器连接",
      "C": "在 <code>SUBDESIGN</code> 端口列表中直接写 <code>STATE</code>",
      "D": "在 <code>VARIABLE</code> 段中使用 <code>MACHINE OF BITS / WITH STATES (...)</code>"
    },
    "ans": "D",
    "explain": {
      "point": "AHDL 状态机在 VARIABLE 段声明，在 BEGIN..END 中用 CASE 描述转移",
      "logic": "典型写法为 <code>ss: MACHINE WITH STATES (s0, s1, s2);</code>，并给 <code>ss.clk</code>、<code>ss.reset</code> 赋时钟与复位信号，在 <code>CASE ss IS ... END CASE;</code> 中写次态与输出。",
      "trap": "不要漏给状态机的 <code>.clk</code> 端口连接时钟，否则编译报错！"
    },
    "id": 239,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  },
  {
    "chapter": "ch8",
    "topic": "AHDL真值表TABLE与DEFAULTS防锁存",
    "tag": "高频必考",
    "stem": "在 AHDL 中使用 <code>TABLE ... END TABLE;</code> 或 <code>CASE / IF</code> 描述纯组合逻辑电路（如七段译码器）时，若未覆盖所有输入组合且未写 <code>DEFAULTS</code> 段，未列出的输入组合会导致输出默认为（ ）。",
    "opts": {
      "A": "自动变成时钟上升沿触发的 D 触发器",
      "B": "<code>VCC</code>（高电平 <code>1</code>）",
      "C": "编译直接强制中止且无法生成网表",
      "D": "<code>GND</code>（低电平 <code>0</code>），因此在需要默认高电平或防误输出时应显式写 <code>DEFAULTS</code>"
    },
    "ans": "D",
    "explain": {
      "point": "AHDL 中未赋值的组合节点/输出默认值为 GND（0）",
      "logic": "在 AHDL 里，组合输出和 NODE 未被条件分支赋值时默认取 GND(0)；若希望默认输出 1 或保持清晰行为，应在 BEGIN 后紧跟 DEFAULTS ... END DEFAULTS; 段统一指定缺省值。",
      "trap": "DEFAULTS 段只能紧接在 BEGIN 之后，且只作用于未在后续分支中赋值的信号。"
    },
    "id": 240,
    "chapterName": "AHDL 语言与应用",
    "chapterShort": "AHDL应用"
  }
];
