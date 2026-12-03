"use client";

import { useEffect } from "react";
import { CONSENT_KEY, clearMeasurementData, getMeasurementChoice, initGclidTracking } from "@/lib/gclid";

const measurementId = "G-SFZFMCJXG2";
const disableProperty = "ga-disable-G-SFZFMCJXG2";
let tagInitialized = false;

function configureMeasurement() {
  const allowed = getMeasurementChoice() === "accepted-v2";
  Reflect.set(window, disableProperty, !allowed);
  if (!allowed) {
    clearMeasurementData();
    if (tagInitialized) {
      window.gtag?.("consent", "update", {
        analytics_storage: "denied", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      });
    }
    // GA may set its first-party cookies on the parent domain.
    let cookies: string;
    try { cookies = document.cookie; } catch { return; }
    for (const cookie of cookies.split(";")) {
      const name = cookie.trim().split("=")[0];
      if (!/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_)/.test(name)) continue;
      const expire = name + "=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie = expire;
      const parts = window.location.hostname.split(".");
      for (let i = 0; i < parts.length - 1; i++) {
        document.cookie = expire + "; Domain=" + parts.slice(i).join(".");
      }
    }
    return;
  }

  initGclidTracking();
  const granted = {
    analytics_storage: "granted", ad_storage: "granted",
    ad_user_data: "granted", ad_personalization: "denied",
  };
  if (tagInitialized) {
    window.gtag?.("consent", "update", granted);
    return;
  }
  tagInitialized = true;
  window.dataLayer ??= [];
  window.gtag = function () {
    // Google's gtag.js consumes the IArguments command shape in its pre-load queue.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", granted);
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    allow_ad_personalization_signals: false,
    cookie_expires: 90 * 24 * 60 * 60,
    cookie_update: false,
  });
  const script = document.createElement("script");
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  script.async = true;
  document.head.appendChild(script);
}

export default function TrackingInit() {
  useEffect(() => {
    configureMeasurement();
    const syncOtherTabs = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) configureMeasurement();
    };
    window.addEventListener("measurement-choice-changed", configureMeasurement);
    window.addEventListener("storage", syncOtherTabs);
    return () => {
      window.removeEventListener("measurement-choice-changed", configureMeasurement);
      window.removeEventListener("storage", syncOtherTabs);
    };
  }, []);
  return null;
}
