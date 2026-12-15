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
