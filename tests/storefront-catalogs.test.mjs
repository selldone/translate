// Storefront copy must exist in every locale. vue-i18n falls back to English for a missing
// key, so a shop in German would show English, and the shop language override editor would
// have no German row to edit. Run from this folder: `node --test`.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const root = new URL("../", import.meta.url);

// Sections of global/en.ts the storefront reads as `global.<section>.*`
// (src/Applications/Storefront and @selldone/components-vue/storefront, shared UI it mounts).
const STOREFRONT_GLOBAL_SECTIONS = [
  "valuation_choices", "quantity_pricing", "commons", "dialogs", "actions", "receiver_info",
  "transaction_status", "placeholders", "notification", "address_info", "variants", "status",
  "transportation_type", "virtual_item_info", "basket_order_info_summery", "basket_status",
  "basket_delivery_state", "basket_return_request_view", "return_request_list", "sort",
  "search_box", "payment_form", "discount_input", "gift_card", "need_login", "cookie",
  "basket_item_message", "faq", "map_view", "wheel_fortune", "variant_filter", "service",
  "buyer_rating_statement", "ProductExternal", "product_section_incentivise", "membership",
];

function load(file) {
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  const exports = {};
  // Relative imports are other catalogs; anything else is a doc-only (@see) import.
  const require = (spec) => (spec.startsWith("./") ? { __esModule: true, default: load(new URL(spec + ".ts", file)) } : {});
  vm.runInNewContext(outputText, { exports, require });
  return exports.default;
}

const isTree = (value) => value !== null && typeof value === "object";

function missing(reference, target, path = [], out = []) {
  for (const key of Object.keys(reference)) {
    const here = [...path, key];
    const has = isTree(target) && Object.prototype.hasOwnProperty.call(target, key);
    if (!has) out.push(here.join(".") + (isTree(reference[key]) ? ".*" : ""));
    else if (isTree(reference[key])) {
      if (isTree(target[key])) missing(reference[key], target[key], here, out);
      else out.push(here.join(".") + " (expected an object)");
    }
  }
  return out;
}

function check(catalog, pick = (messages) => messages) {
  const folder = new URL(catalog + "/", root);
  const english = pick(load(new URL("en.ts", folder)));
  const locales = readdirSync(folder).filter((name) => name.endsWith(".ts") && name !== "en.ts");
  assert.ok(locales.length > 1, `no locales found in ${catalog}/`);
  const failures = [];
  for (const name of locales) {
    const gaps = missing(english, load(new URL(name, folder)));
    if (gaps.length) failures.push(`${catalog}/${name} lacks ${gaps.length}: ${gaps.slice(0, 6).join(", ")}${gaps.length > 6 ? ", …" : ""}`);
  }
  assert.equal(
    failures.length,
    0,
    `Add the missing keys in the same place as ${catalog}/en.ts and translate only the values (see AGENT.md).\n` +
      failures.slice(0, 20).join("\n"),
  );
}

test("every locale has every shop (storefront) key from shop/en.ts", () => {
  check("shop");
});

test("every locale has every key of the storefront sections of global/en.ts", () => {
  check("global", (messages) => {
    for (const section of STOREFRONT_GLOBAL_SECTIONS) assert.ok(section in messages, `global/en.ts has no section ${section}`);
    return Object.fromEntries(STOREFRONT_GLOBAL_SECTIONS.map((section) => [section, messages[section]]));
  });
});

test("the drift check reports a key that only English has", () => {
  const gaps = missing(
    { basket_page: { order_summary: "Order summary", total: "Total" }, list: ["a", "b"], share_order: { title: "Share" } },
    { basket_page: { total: "Gesamt" }, list: ["a"] },
  );
  assert.deepEqual(gaps, ["basket_page.order_summary", "list.1", "share_order.*"]);
});
