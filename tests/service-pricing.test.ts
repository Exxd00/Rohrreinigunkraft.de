import test from "node:test";
import assert from "node:assert/strict";
import { getServicePrice } from "../src/lib/service-pricing";
import { services } from "../src/data/services";
import { cameraReportPriceFrom, emergencyPricing, travelFeeText } from "../src/data/assessment-pricing";
import { packages } from "../src/data/packages";
import { allFAQ } from "../src/data/faq-database";

test("unpriced repair and specialist services never inherit a cleaning price", () => {
  for (const slug of ["inliner-sanierung", "rissreparatur", "partielle-reparatur", "kanalsanierung", "not-a-service"]) {
    assert.equal(getServicePrice(slug), undefined, slug);
  }
  assert.equal(getServicePrice("rohrreinigung"), 79);
  assert.equal(getServicePrice("kanalreinigung"), 149);
  assert.equal(getServicePrice("kamera-inspektion"), 129);
});

test("only the nine explicitly priced catalogue services expose a numeric offer", () => {
  const priced = services.filter(service => getServicePrice(service.slug) !== undefined);
  assert.equal(priced.length, 9);
  for (const service of priced) assert.ok(getServicePrice(service.slug)! > 0);
});

test("published service, package and time-based rates remain distinct from visit conditions", () => {
  const tariffs = {
    rohrreinigung: 79,
    kanalreinigung: 149,
    abflussreinigung: 69,
    "toilette-verstopft": 79,
    "rohrreinigung-notdienst": 99,
    "kamera-inspektion": 129,
    dichtheitspruefung: 179,
    rohrsanierung: 299,
    "rohrreinigung-wartung": 29,
  };
  for (const [slug, amount] of Object.entries(tariffs)) {
    assert.equal(getServicePrice(slug), amount, slug);
  }
  assert.equal(cameraReportPriceFrom, 149);
  assert.deepEqual(packages.map(item => item.priceFrom), [99, 149, 79, 249, 349, 0, 0, 29]);
  assert.deepEqual(Object.values(emergencyPricing).map(period => period.surcharge), [20, 40, 30]);
  assert.doesNotMatch(travelFeeText, /€|gratis|inklusive|kostenlos/i);

  for (const faq of allFAQ) {
    const answers = [faq.shortAnswer, faq.fullAnswer].join(" ");
    assert.doesNotMatch(answers, /(?:[Aa]nfahrt.{0,50}(?:25\s*€|inklusive|gratis)|25\s*€.{0,20}[Aa]nfahrt)/, faq.id);
  }
});
