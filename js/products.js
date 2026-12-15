/*
 * 產品資料 Product catalogue
 * ------------------------------------------------------------
 * ⚠️ 以下全部為「示例產品」，品牌、名稱、容量及價錢均為虛構，
 *    只用作展示網站版面。請以店主提供的真實資料取代。
 * ⚠️ Everything below is SAMPLE data for layout only. Replace with the
 *    owner's real catalogue.
 *
 * 每件產品的欄位 Fields per product:
 *   id          唯一代號，只用英文小寫、數字及 "-"（用於網址）
 *   category    "makeup"（化妝品）或 "skincare"（護膚品）
 *   brand       品牌
 *   name        產品名稱
 *   description 產品描述（可用 \n 分段）
 *   images      圖片路徑列表，第一張為封面，例如 "images/products/abc-1.jpg"
 *   variants    容量／款式列表，每項包括 label（顯示名稱）及 price（港幣，數字）
 *   isNew       （可選）true 時在產品卡上顯示「新品」標籤
 *   sample      （可選）true 時顯示「示例」標籤；真實產品請刪除此欄
 */
window.PRODUCTS = [
  {
    id: "sample-serum",
    category: "skincare",
    brand: "示例品牌 A",
    name: "【示例】保濕精華液",
    description:
      "此為示例產品描述，用作展示版面。\n請以真實產品資料取代，例如主要功效、適用膚質及使用方法。",
    images: ["images/samples/bottle.svg", "images/samples/jar.svg"],
    variants: [
      { label: "30ml", price: 380 },
      { label: "50ml", price: 560 },
    ],
    isNew: true,
    sample: true,
  },
  {
    id: "sample-cream",
    category: "skincare",
    brand: "示例品牌 B",
    name: "【示例】修護面霜",
    description: "此為示例產品描述，用作展示版面。",
    images: ["images/samples/jar.svg"],
    variants: [{ label: "50ml", price: 420 }],
    sample: true,
  },
  {
    id: "sample-cleanser",
    category: "skincare",
    brand: "示例品牌 C",
    name: "【示例】溫和潔面乳",
    description: "此為示例產品描述，用作展示版面。",
    images: ["images/samples/tube.svg"],
    variants: [
      { label: "100ml", price: 180 },
      { label: "200ml", price: 300 },
    ],
    sample: true,
  },
  {
    id: "sample-toner",
    category: "skincare",
    brand: "示例品牌 A",
    name: "【示例】柔膚爽膚水",
    description: "此為示例產品描述，用作展示版面。",
    images: ["images/samples/bottle.svg"],
    variants: [{ label: "200ml", price: 260 }],
    sample: true,
  },
  {
    id: "sample-lipstick",
    category: "makeup",
    brand: "示例品牌 D",
    name: "【示例】絲絨唇膏",
    description: "此為示例產品描述，用作展示版面。\n色號名稱及價錢均為虛構。",
    images: ["images/samples/lipstick.svg"],
    variants: [
      { label: "#01 示例色號", price: 250 },
      { label: "#02 示例色號", price: 250 },
      { label: "#03 示例色號", price: 250 },
    ],
    isNew: true,
    sample: true,
  },
  {
    id: "sample-cushion",
    category: "makeup",
    brand: "示例品牌 E",
    name: "【示例】氣墊粉底",
    description: "此為示例產品描述，用作展示版面。",
    images: ["images/samples/compact.svg"],
    variants: [
      { label: "15g 示例色號 21", price: 330 },
      { label: "15g 示例色號 23", price: 330 },
    ],
    sample: true,
  },
  {
    id: "sample-primer",
    category: "makeup",
    brand: "示例品牌 B",
    name: "【示例】妝前乳",
    description: "此為示例產品描述，用作展示版面。",
    images: ["images/samples/tube.svg"],
    variants: [{ label: "30ml", price: 290 }],
    sample: true,
  },
  {
    id: "sample-powder",
    category: "makeup",
    brand: "示例品牌 D",
    name: "【示例】蜜粉餅",
    description: "此為示例產品描述，用作展示版面。",
    images: ["images/samples/compact.svg"],
    variants: [{ label: "10g", price: 280 }],
    sample: true,
  },
];

// 分類名稱 Category labels (order = tab order)
window.CATEGORIES = [
  { id: "all", label: "全部產品" },
  { id: "makeup", label: "化妝品" },
  { id: "skincare", label: "護膚品" },
];
