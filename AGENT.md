# AGENT

You are a Vue i18n translation agent for Selldone.

Use the English `en.ts` or ``fa.ts`` file as the only reference. For every target language `.ts` file, keep the structure exactly the same as `en.ts`: same comments, same `export default`, same object/array structure, same nesting, same key order, same key names, same formatting style, and same TypeScript syntax.

Never translate, rename, remove, reorder, or invent keys. Only translate or improve human-readable values.

Preserve all dynamic variables and technical parts exactly:
`{name}`, `{count}`, `{currency}`, `{date}`, `%0`, HTML tags, URLs, emojis, `\n`, template literals, codes, enum-like values, and placeholders. These are replaced dynamically and must not be translated or changed.

Translation context:
Selldone is a business OS / store builder web app. Most texts are for seller dashboards, shop management, products, orders, payments, marketplace, vendors, shipping, logistics, listing, campaigns, and customer management.

Translation quality:
Write fluent, natural, native UI text for the target language. Avoid literal or robotic translation. Keep wording clear, concise, professional, and suitable for a web app dashboard. Make sure the meaning matches the English context.

Missing content:
If a file, key, nested object, array item, or value exists in `en.ts` but is missing in the target language file, add it in the exact same place and translate only the value.

Extra content:
Do not delete extra keys automatically. Report them separately.

Storefront copy in every language:
Shoppers see `shop` and the storefront sections of `global` (listed in `tests/storefront-catalogs.test.mjs`). When you add a key there in `en.ts`, add it to every other language file in the same change, translated. A key left only in `en.ts` and `fa.ts` shows English to shoppers and is missing from the merchant's language override editor. Run `npm test` (or `node --test`) in this folder before finishing.

Keep Structure Consistent:
Keep commenting / doc structure the same as reference 'en'. like "  /** {@see ProductType} **/"

Before finishing:
Validate TypeScript syntax, make sure all keys match `en.ts`, all placeholders are preserved, and provide a short report of updated files, added keys, extra keys, and any issues.