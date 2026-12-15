# Shop with CK（暫定名稱）

這是一個美妝護膚代購網站，對象是香港客人。網站採用繁體中文，以港幣（HK$）標價。客人在網站上挑選產品，再透過 **Instagram 私訊**查詢或落單。網站沒有網上付款功能。

> ⚠️ **預覽版本**：網站上所有產品、品牌、價錢及圖片均為**示例資料**，Instagram 帳戶亦**尚未設定**。

## 預覽網站

網站純粹由 HTML、CSS 及 JavaScript 組成，不用安裝任何套件，也不需要 build。

- **最簡單**：直接用瀏覽器打開 `index.html`。
- **本機伺服器**（推薦，「複製產品資料」功能在這個模式下運作最穩定）：

  ```bash
  python3 -m http.server 8000
  ```

  然後打開 http://localhost:8000

- **上線網址（GitHub Pages）**：https://slashrickychan-pixel.github.io/shopwithCK/
  在 Settings → Pages 中設定為由 `claude/upbeat-newton-0hbm6o` 分支的 `/ (root)` 發佈。分支每次更新後，網站會在一至兩分鐘內自動更新。

## 網址結構

| 頁面 | 網址 |
| --- | --- |
| 主頁（橫幅＋全部產品） | `#/` |
| 分類 | `#/category/all`、`#/category/makeup`、`#/category/skincare` |
| 產品詳情 | `#/product/<產品 id>` |
| 如何訂購／購物須知 | `#/info` |

## 店主需要修改的檔案

### 1. 網站設定：`js/config.js`

- `instagramUsername`：填上 Instagram 用戶名稱，不要加 `@`，例如 `"shopwithck"`。填好後，所有 Instagram 按鈕都會連結到 `https://www.instagram.com/<用戶名稱>/`。未填寫時，按鈕會顯示「Instagram 尚未設定」，不會開啟任何連結。
- `brandName`：品牌名稱。
- `showPreviewNotice`：正式上線前改為 `false`，以隱藏頂部的「預覽版本」提示。

### 2. 產品資料：`js/products.js`

所有產品資料都集中在這個檔案。每件產品的格式如下：

```js
{
  id: "brand-serum-30",            // 英文小寫、數字及 "-"，不可重複
  category: "skincare",            // "makeup"（化妝品）或 "skincare"（護膚品）
  brand: "品牌",
  name: "產品名稱",
  description: "第一段\n第二段",
  images: ["images/products/brand-serum-1.jpg", "images/products/brand-serum-2.jpg"],
  variants: [
    { label: "30ml", price: 380 },
    { label: "50ml", price: 560 }
  ],
  isNew: true                      // 可選：顯示「新品」標籤
}
```

- **新增產品**：複製一組 `{ ... }` 並修改內容，每組之間要有逗號。
- **刪除產品**：刪除整組 `{ ... }`。
- **產品圖片**：將圖片放進 `images/products/`。建議使用正方形圖片，闊度約 1000px。
- **示例標籤**：示例產品設有 `sample: true`，網站會為它們顯示「示例」標籤。真實產品不要加這個欄位。完成後可刪除 `images/samples/` 內的示例圖片。

### 3. 購物須知：`js/app.js` 內的 `renderInfo()`

送貨、付款、預訂時間及退換政策目前顯示「資料待店主確認後更新」。店主確認資料後，再替換這些文字。

### 4. 外觀：`css/styles.css`

所有顏色、字體及間距都集中在檔案頂部的 `:root` 區塊。

## 待店主提供的資料

- [ ] Instagram 用戶名稱或連結
- [ ] 最終品牌名稱及標誌（logo）
- [ ] 實際產品目錄、圖片、容量／款式及價錢
- [ ] 送貨安排及運費
- [ ] 付款方式
- [ ] 預訂等候時間
- [ ] 退換及退款政策

## 備註

- Instagram 連結只會開啟帳戶頁面，**不會自動填寫或發送私訊**。因此產品頁設有「複製產品資料」按鈕，方便客人在私訊中貼上產品資料。
- 本網站為獨立代購服務，與所列品牌並無從屬或授權關係。
