# Porting Guide: React + Vite → Shopify Liquid

This storefront is structured so porting to Shopify Online Store 2.0 Liquid is mechanical:

| React Component / File | Shopify Liquid Target |
| --- | --- |
| `src/components/AgeGate.tsx` | `sections/age-gate.liquid` |
| `src/components/Header.tsx` | `sections/header.liquid` |
| `src/components/Footer.tsx` | `sections/footer.liquid` |
| `src/components/ProductCard.tsx` | `snippets/product-card.liquid` |
| `src/components/Icons.tsx` | `snippets/icon.liquid` |
| `src/pages/HomePage.tsx` | `templates/index.json` + `sections/*.liquid` |
| `src/pages/CollectionPage.tsx` | `templates/collection.json` + `sections/main-collection.liquid` |
| `src/pages/ProductPage.tsx` | `templates/product.json` + `sections/main-product.liquid` |
| `src/lib/catalog.ts` | Replace JSON reads with Storefront GraphQL or Liquid `collections` / `product` objects |
| `src/data/settings.json` | `config/settings_data.json` & section `{% schema %}` |
