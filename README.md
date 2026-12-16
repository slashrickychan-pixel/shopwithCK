# Shop with CK

Traditional Chinese / HKD preorder catalogue. Static HTML, CSS and JavaScript.

Run: `python3 -m http.server 8000` and open http://localhost:8000.

## Current setup
- Curél mousse serum, 120g: HK$210.
- Elégance La Poudre Haute Nuance, IV, 8.8g with case: HK$720. No refill.
- All products are preorders. 20 February cutoff, expected arrival in Hong Kong 28 February. Year requires confirmation.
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

Seven new products (eight variants) added from the owner's ten screenshots. Existing two products retained. The supplied screenshots are stored unchanged; CSS positions the product area in the catalogue. Screenshots may show Japanese prices; the website HKD price controls.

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
