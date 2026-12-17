import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { applyPromoCode } from "../src/services/promo-checkout.js";

const scenarios = [
  { label: "Exact uppercase (desktop)", code: "HOLIDAY20", subtotalCents: 12000 },
  { label: "Lowercase (mobile keyboard)", code: "holiday20", subtotalCents: 12000 },
  { label: "Trailing whitespace (email copy-paste)", code: "HOLIDAY20 ", subtotalCents: 12000 },
  { label: "Mixed case + leading space", code: " Holiday20", subtotalCents: 12000 },
  { label: "Unknown promo code (control)", code: "NOTREAL99", subtotalCents: 12000 },
];

const now = new Date("2026-12-17T16:00:00Z");
const lines: string[] = [
  "# Northstar Commerce — Checkout Promo Verification Artifact",
  "",
  `Timestamp: ${new Date().toISOString()}`,
  "",
  "| Scenario | Input Code | Outcome | Discount | Final Subtotal |",
  "| --- | --- | --- | --- | --- |",
];

let failedExpected = 0;

for (const s of scenarios) {
  const res = applyPromoCode({
    cartSubtotalCents: s.subtotalCents,
    rawCode: s.code,
    now,
  });
  const expectPass = s.code.trim().toUpperCase() === "HOLIDAY20";
  const matched = res.ok === expectPass;
  if (!matched) {
    failedExpected += 1;
  }

  const outcome = res.ok ? `PASS (${res.appliedCode})` : `ERROR (${res.errorCode})`;
  const discount = res.ok ? `$${(res.discountCents / 100).toFixed(2)}` : "-";
  const finalSub = res.ok ? `$${(res.finalSubtotalCents / 100).toFixed(2)}` : "-";
  lines.push(`| ${s.label} | \`${s.code}\` | ${outcome} | ${discount} | ${finalSub} |`);
}

lines.push("");
lines.push(
  failedExpected === 0
    ? "Verification Result: ALL CHECKOUT SCENARIOS PASSED"
    : `Verification Result: ${failedExpected} SCENARIO(S) FAILED`,
);

const report = lines.join("\n") + "\n";
console.log(report);

const artifactDir = "/opt/cursor/artifacts";
if (existsSync(artifactDir)) {
  writeFileSync(join(artifactDir, "checkout-verification.md"), report, "utf8");
  console.log("Wrote artifact: /opt/cursor/artifacts/checkout-verification.md");
} else {
  const localDir = join(process.cwd(), ".artifacts");
  mkdirSync(localDir, { recursive: true });
  writeFileSync(join(localDir, "checkout-verification.md"), report, "utf8");
}

process.exit(failedExpected === 0 ? 0 : 1);
