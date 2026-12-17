# Shop with CK

Traditional Chinese / HKD preorder catalogue. Static HTML, CSS and JavaScript.

Run: `python3 -m http.server 8000` and open http://localhost:8000.

## Current setup
- Elégance La Poudre Haute Nuance, IV, 8.8g with case: HK$720. No refill.
- Products without `availability: "in_stock"` are preorders. 20 February cutoff, expected arrival in Hong Kong 28 February. Year requires confirmation.
- SF Express freight collect only; customer pays shipping.
- Full payment required. Unavailable items receive a full refund of their item amount.
- Stripe interface is a disabled preview only. No payments or orders are processed.
- Instagram username, real product photos and other return policies remain pending.

## Editing
Product data: `js/products.js`. Store configuration: `js/config.js`. Policies and interface: `js/app.js`.
Prices agreed with owner: Japanese tax-exclusive JPY price × 0.06, rounded upward to HK$10.

## Before enabling payments
Confirm preorder year, configure and test Stripe checkout and order fulfilment, replace placeholder photos, and confirm remaining store details. Do not place secret keys in this public repository. The `stripeEnabled` field is reserved; changing it alone does not activate payment processing.

## Additional catalogue

Seven new products (eight variants) added from the owner's ten screenshots. Elégance La Poudre retained; Curél mousse serum subsequently removed at the owner's request. The supplied screenshots are stored unchanged; CSS positions the product area in the catalogue. Screenshots may show Japanese prices; the website HKD price controls.

| Product | Variant | JPY before tax | HKD |
|---|---|---:|---:|
| Dior Dior Capture PDRN-Shot | 20ml | 11800 | 710 |
| Dior Dior Capture Le Sérum | 30ml | 15700 | 950 |
| Dior Dior Capture Le Sérum | 50ml | 21200 | 1280 |
| b idol Aisare Loose Powder | 01 しっとり肌 | 1800 | 110 |
| b idol Fuwa Hoppe Cheek | 01 微笑みコーラルベージュ | 1600 | 100 |
| SHISEIDO HAKU HAKU Night Cream Mask | 75g | 8500 | 510 |
| Elégance Plaisir Eyes | 10 ディープブラウン（深棕色） | 3500 | 210 |
| Dior Dior Forever On Set Powder | 05 Crystal Pink | 7500 | 450 |

Dior Chinese names checked against Dior Hong Kong. b idol, HAKU and Plaisir Eyes Chinese labels are descriptive translations; no Hong Kong official translation confirmed. Original Japanese names retained. Unknown weights are not invented. Payment remains disabled.

## ELIXIR, TAKAMI, MAQuillAGE and ALBION additions

Eight products added from owner screenshots; all preorder, full-size. Prices use the supplied Japanese prices before tax.

| Product | Variant | JPY before tax | HKD |
|---|---|---:|---:|
| ELIXIR Total V Firming Cream ca | 50g 正裝 | 10200 | 620 |
| ELIXIR Retinopower Wrinkle Cream ba L | 22g | 8000 | 480 |
| ELIXIR The Serum aa | 50ml 正裝 | 8100 | 490 |
| TAKAMI Skinpeel | 30ml | 5200 | 320 |
| TAKAMI Essence 5CE Premium | 30ml | 7500 | 450 |
| TAKAMI Skin Peel Hand & Nail | 正裝（容量待確認） | 3000 | 180 |
| MAQuillAGE Essence Base EX | Pure Ivory（ピュアアイボリー） | 3000 | 180 |
| ALBION S-UV Cut Wrinkle Illuminating Day Cream | 50g | 10600 | 640 |

TAKAMI Hand & Nail: screenshot says 100g, official Japanese lineup says 40g. Capacity remains explicitly pending owner confirmation; do not silently replace the SKU. TAKAMI 5CE Premium is retained as the Japanese Premium version, not the HK 5C+E version. MAQuillAGE weight is not supplied and is omitted.

Naming references: https://elixir.com.hk/products/ ; https://www.takami-labo.com.hk/zh-hant/products/ ; https://www.takami-labo.com/products/lineup ; https://maquillage.shiseido.co.jp/features/essence-base-ex/ . Unverified Hong Kong names are labelled as translations.

## In-stock products

INIKA Phytofuse Renew Eye Cream: HK$360. Box date is the manufacturing date. Open within three years of manufacture and before June 2027; use within six months after opening. Reduced price due to approaching opening deadline; size not supplied, so not invented.

La Roche-Posay Mela B3 Serum: 30ml HK$380; 50ml HK$480. Both new products are in stock with SF Express freight collect. These are owner-set prices, not JPY conversion prices. Card, detail, payment and copy text distinguish stock from preorder; online payment remains disabled.
