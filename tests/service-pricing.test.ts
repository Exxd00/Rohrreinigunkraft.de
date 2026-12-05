import assert from "node:assert/strict";
import test from "node:test";
import { getEnhancedServiceContent } from "../src/data/serviceContent";
import { services } from "../src/data/services";

test("service catalogue, guides and FAQs omit public pricing", () => {
  const pricingTerms = /€|\bEUR\b|preis|kostet|kostenlos|kostenrahmen|gebühr|zuschlag|zuschläge|mehrwertsteuer|mwst\.?|"(?:offers|priceRange|priceCurrency|priceSpecification)"\s*:/i;
  for (const service of services) {
    const guide = getEnhancedServiceContent(service.slug);
    assert.doesNotMatch(JSON.stringify({ service, guide }), pricingTerms, service.slug);
  }
});
