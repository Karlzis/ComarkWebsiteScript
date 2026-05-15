export type ProductCategory = "switch" | "fieldbus" | "wireless" | "converter";

export interface Product {
  id: string;
  category: ProductCategory;
  name: { zh: string; en: string };
  description: { zh: string; en: string };
}

export const products: Product[] = [
  {
    id: "crs9228",
    category: "switch",
    name: { zh: "CRS9228 系列", en: "CRS9228 Series" },
    description: {
      zh: "工业以太网交换机，适用于轨交、电力等关键网络",
      en: "Industrial Ethernet switch for rail transit, power and critical networks",
    },
  },
  {
    id: "crs3220",
    category: "switch",
    name: { zh: "CRS3220/3228 系列", en: "CRS3220/3228 Series" },
    description: {
      zh: "千兆/万兆工业交换机，高密度端口组网",
      en: "Gigabit/10G industrial switch with high-density ports",
    },
  },
  {
    id: "crs3120",
    category: "switch",
    name: { zh: "CRS3120/3128 系列", en: "CRS3120/3128 Series" },
    description: {
      zh: "三层管理型工业以太网交换机",
      en: "Layer 3 managed industrial Ethernet switch",
    },
  },
  {
    id: "crs7228",
    category: "switch",
    name: { zh: "CRS7228", en: "CRS7228" },
    description: {
      zh: "轨交专用工业以太网交换机",
      en: "Rail transit dedicated industrial Ethernet switch",
    },
  },
  {
    id: "crs7128",
    category: "switch",
    name: { zh: "CRS7128 系列", en: "CRS7128 Series" },
    description: {
      zh: "紧凑型工业以太网交换机",
      en: "Compact industrial Ethernet switch",
    },
  },
  {
    id: "ci-pf110",
    category: "fieldbus",
    name: { zh: "Ci-PF110/120 系列", en: "Ci-PF110/120 Series" },
    description: {
      zh: "PROFIBUS 转光纤模块，长距离总线延伸",
      en: "PROFIBUS-to-fiber converter for long-distance bus extension",
    },
  },
  {
    id: "ci-pf11",
    category: "fieldbus",
    name: { zh: "Ci-PF11/12/21/22 系列", en: "Ci-PF11/12/21/22 Series" },
    description: {
      zh: "PROFIBUS 数据光端机，抗干扰总线通信",
      en: "PROFIBUS fiber optic modem for interference-resistant communication",
    },
  },
  {
    id: "ci-af11",
    category: "fieldbus",
    name: {
      zh: "Ci-AF/DF/OF11/12/21/22 系列",
      en: "Ci-AF/DF/OF11/12/21/22 Series",
    },
    description: {
      zh: "多协议工业总线光纤转换模块",
      en: "Multi-protocol industrial fieldbus fiber converter",
    },
  },
  {
    id: "ci-rf110",
    category: "fieldbus",
    name: { zh: "Ci-RF110/120 系列", en: "Ci-RF110/120 Series" },
    description: {
      zh: "冗余链路 RLM 模块，提升总线可靠性",
      en: "Redundant link module (RLM) for enhanced bus reliability",
    },
  },
  {
    id: "ci-cf11",
    category: "fieldbus",
    name: {
      zh: "Ci-CF11/12 系列（替代 1786RPA/RPFM/S）",
      en: "Ci-CF11/12 Series (1786RPA/RPFM/S replacement)",
    },
    description: {
      zh: "ControlNet 光纤模块，兼容罗克韦尔生态",
      en: "ControlNet fiber module compatible with Rockwell ecosystem",
    },
  },
  {
    id: "ck1041pn",
    category: "fieldbus",
    name: { zh: "CK1041PN/1050PN", en: "CK1041PN/1050PN" },
    description: {
      zh: "PROFINET 通信模块，实时工业以太网",
      en: "PROFINET communication module for real-time industrial Ethernet",
    },
  },
  {
    id: "ck7110",
    category: "fieldbus",
    name: { zh: "CK7110 系列", en: "CK7110 Series" },
    description: {
      zh: "嵌入式工业通信模块",
      en: "Embedded industrial communication module",
    },
  },
  {
    id: "ck7110m",
    category: "fieldbus",
    name: { zh: "CK7110M 系列", en: "CK7110M Series" },
    description: {
      zh: "模块化嵌入式通信接口",
      en: "Modular embedded communication interface",
    },
  },
  {
    id: "ck7110mp",
    category: "fieldbus",
    name: { zh: "CK7110MP 系列", en: "CK7110MP Series" },
    description: {
      zh: "高性能嵌入式 PROFIBUS/PROFINET 模块",
      en: "High-performance embedded PROFIBUS/PROFINET module",
    },
  },
  {
    id: "wp310",
    category: "wireless",
    name: { zh: "WP310", en: "WP310" },
    description: {
      zh: "工业级无线 AP，支持 Wi-Fi6 严苛环境部署",
      en: "Industrial wireless AP with Wi-Fi6 for harsh environments",
    },
  },
  {
    id: "mg5011",
    category: "wireless",
    name: { zh: "MG5011", en: "MG5011" },
    description: {
      zh: "工业无线客户端/网桥设备",
      en: "Industrial wireless client/bridge device",
    },
  },
  {
    id: "ci-pp200",
    category: "converter",
    name: { zh: "Ci-PP200 系列", en: "Ci-PP200 Series" },
    description: {
      zh: "工业光电转换器，单模/多模光纤接入",
      en: "Industrial fiber media converter, single/multi-mode",
    },
  },
  {
    id: "ci-cc200",
    category: "converter",
    name: { zh: "Ci-CC200 系列", en: "Ci-CC200 Series" },
    description: {
      zh: "串口/以太网互联转换设备",
      en: "Serial/Ethernet interconnection converter",
    },
  },
  {
    id: "ci-pp30",
    category: "converter",
    name: { zh: "Ci-PP30 系列", en: "Ci-PP30 Series" },
    description: {
      zh: "紧凑型光纤收发器，即插即用",
      en: "Compact fiber transceiver, plug-and-play",
    },
  },
  {
    id: "ci-af110",
    category: "converter",
    name: {
      zh: "Ci-AF/DF/OF110/120 系列",
      en: "Ci-AF/DF/OF110/120 Series",
    },
    description: {
      zh: "工业级协议光电转换与延伸",
      en: "Industrial protocol fiber conversion and extension",
    },
  },
];

export const featuredProductIds = [
  "crs9228",
  "ci-pf110",
  "wp310",
  "crs3220",
  "ci-cf11",
  "ck1041pn",
];
