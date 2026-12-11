import assert from "node:assert/strict";
import test from "node:test";
import { wcCallbackHref } from "../src/lib/wc-campaign-callback.ts";
import { CONSENT_KEY, getTrackingData, initGclidTracking } from "../src/lib/gclid.ts";

const tags = "utm_source=google&utm_medium=organic&utm_campaign=gbp_wc_20261209";

test("WC CTA forwards only exact campaign tags, never extra values", () => {
  assert.equal(wcCallbackHref("?"+tags+"&gclid=sample&extra=example"), "/kontakt?"+tags);
  assert.equal(wcCallbackHref("?"+tags+"&utm_medium=organic"), "/kontakt");
  assert.equal(wcCallbackHref("?utm_source=google&utm_medium=cpc"), "/kontakt");
  assert.equal(wcCallbackHref(""), "/kontakt");
});

test("on the callback page, late analytics consent enables campaign attribution", () => {
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
  const globals = ["window","document","localStorage"];
  const originals = Object.fromEntries(globals.map(k => [k,Object.getOwnPropertyDescriptor(globalThis,k)]));
  const href=wcCallbackHref("?"+tags);
  Object.defineProperties(globalThis,{
    window:{value:{location:new URL(href,"https://example.test"),sessionStorage:storage,localStorage:storage},configurable:true},
    document:{value:{referrer:"https://example.test/service/toilette-verstopft"},configurable:true},
    localStorage:{value:storage,configurable:true},
  });
  try {
    initGclidTracking();
    assert.equal(getTrackingData().campaign,"");
    assert.equal(values.size,0);
    storage.setItem(CONSENT_KEY,"rejected");
    initGclidTracking();
    assert.equal(getTrackingData().campaign,"");
    assert.equal(values.size,1);
    storage.setItem(CONSENT_KEY,"accepted-v2");
    initGclidTracking();
    const result=getTrackingData();
    assert.equal(result.campaign,"gbp_wc_20261209");
    assert.equal(result.gclid,null);
  } finally {
    for(const k of globals) {
      if(originals[k])Object.defineProperty(globalThis,k,originals[k]);
      else delete globalThis[k];
    }
  }
});
