/*
 * 網站設定 Site settings
 * ------------------------------------------------------------
 * 店主只需修改這個檔案中的資料。
 * The owner only needs to edit the values in this file.
 */
window.SITE_CONFIG = {
  // 品牌名稱（暫定，待店主確認）
  // Working brand name — subject to confirmation.
  brandName: "Shop with CK",

  // Instagram 用戶名稱，不要包含 "@"，例如 "shopwithck"。
  // 留空 ("") 時，網站會顯示「Instagram 尚未設定」提示，按鈕不會連結到任何帳戶。
  // Instagram username without "@". Leave empty until the owner confirms it:
  // the site then shows a clear "not configured" notice instead of a link.
  instagramUsername: "",

  // 是否在頁面頂部顯示「預覽版本」提示（正式上線前改為 false）
  // Show the "preview / sample data" ribbon. Set to false before launch.
  showPreviewNotice: true,

  // 貨幣符號 Currency label
  currency: "HK$",
  preorderDeadline: "2月20日",
  expectedArrival: "2月28日",
  // Year must be confirmed before enabling checkout.
  preorderYear: null,
  // Stripe integration is intentionally disabled until configured and tested.
  stripeEnabled: false,
};
