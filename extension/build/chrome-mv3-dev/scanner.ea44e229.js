(function(define){var __define; typeof define === "function" && (__define=define,define=null);
// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"7Tqo5":[function(require,module,exports) {
var d = globalThis.process?.argv || [];
var y = ()=>globalThis.process?.env || {};
var H = new Set(d), _ = (e)=>H.has(e), G = d.filter((e)=>e.startsWith("--") && e.includes("=")).map((e)=>e.split("=")).reduce((e, [t, o])=>(e[t] = o, e), {});
var Z = _("--dry-run"), p = ()=>_("--verbose") || y().VERBOSE === "true", q = p();
var u = (e = "", ...t)=>console.log(e.padEnd(9), "|", ...t);
var x = (...e)=>console.error("\uD83D\uDD34 ERROR".padEnd(9), "|", ...e), v = (...e)=>u("\uD83D\uDD35 INFO", ...e), m = (...e)=>u("\uD83D\uDFE0 WARN", ...e), S = 0, c = (...e)=>p() && u(`\u{1F7E1} ${S++}`, ...e);
var n = {
    "isContentScript": true,
    "isBackground": false,
    "isReact": false,
    "runtimes": [
        "script-runtime"
    ],
    "host": "localhost",
    "port": 1815,
    "entryFilePath": "D:\\trust_engine_hackathon\\extension\\src\\contents\\scanner.ts",
    "bundleId": "54bbddddea44e229",
    "envHash": "e792fbbdaa78ee84",
    "verbose": "false",
    "secure": false,
    "serverPort": 1012
};
module.bundle.HMR_BUNDLE_ID = n.bundleId;
globalThis.process = {
    argv: [],
    env: {
        VERBOSE: n.verbose
    }
};
var D = module.bundle.Module;
function I(e) {
    D.call(this, e), this.hot = {
        data: module.bundle.hotData[e],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(t) {
            this._acceptCallbacks.push(t || function() {});
        },
        dispose: function(t) {
            this._disposeCallbacks.push(t);
        }
    }, module.bundle.hotData[e] = void 0;
}
module.bundle.Module = I;
module.bundle.hotData = {};
var l = globalThis.browser || globalThis.chrome || null;
function b() {
    return !n.host || n.host === "0.0.0.0" ? "localhost" : n.host;
}
function C() {
    return n.port || location.port;
}
var E = "__plasmo_runtime_script_";
function L(e, t) {
    let { modules: o } = e;
    return o ? !!o[t] : !1;
}
function O(e = C()) {
    let t = b();
    return `${n.secure || location.protocol === "https:" && !/localhost|127.0.0.1|0.0.0.0/.test(t) ? "wss" : "ws"}://${t}:${e}/`;
}
function B(e) {
    typeof e.message == "string" && x("[plasmo/parcel-runtime]: " + e.message);
}
function P(e) {
    if (typeof globalThis.WebSocket > "u") return;
    let t = new WebSocket(O());
    return t.addEventListener("message", async function(o) {
        let r = JSON.parse(o.data);
        if (r.type === "update" && await e(r.assets), r.type === "error") for (let a of r.diagnostics.ansi){
            let w = a.codeframe || a.stack;
            m("[plasmo/parcel-runtime]: " + a.message + `
` + w + `

` + a.hints.join(`
`));
        }
    }), t.addEventListener("error", B), t.addEventListener("open", ()=>{
        v(`[plasmo/parcel-runtime]: Connected to HMR server for ${n.entryFilePath}`);
    }), t.addEventListener("close", ()=>{
        m(`[plasmo/parcel-runtime]: Connection to the HMR server is closed for ${n.entryFilePath}`);
    }), t;
}
var s = "__plasmo-loading__";
function $() {
    let e = globalThis.window?.trustedTypes;
    if (typeof e > "u") return;
    let t = document.querySelector('meta[name="trusted-types"]')?.content?.split(" "), o = t ? t[t?.length - 1].replace(/;/g, "") : void 0;
    return typeof e < "u" ? e.createPolicy(o || `trusted-html-${s}`, {
        createHTML: (a)=>a
    }) : void 0;
}
var T = $();
function g() {
    return document.getElementById(s);
}
function f() {
    return !g();
}
function F() {
    let e = document.createElement("div");
    e.id = s;
    let t = `
  <style>
    #${s} {
      background: #f3f3f3;
      color: #333;
      border: 1px solid #333;
      box-shadow: #333 4.7px 4.7px;
    }

    #${s}:hover {
      background: #e3e3e3;
      color: #444;
    }

    @keyframes plasmo-loading-animate-svg-fill {
      0% {
        fill: transparent;
      }
    
      100% {
        fill: #333;
      }
    }

    #${s} .svg-elem-1 {
      animation: plasmo-loading-animate-svg-fill 1.47s cubic-bezier(0.47, 0, 0.745, 0.715) 0.8s both infinite;
    }

    #${s} .svg-elem-2 {
      animation: plasmo-loading-animate-svg-fill 1.47s cubic-bezier(0.47, 0, 0.745, 0.715) 0.9s both infinite;
    }
    
    #${s} .svg-elem-3 {
      animation: plasmo-loading-animate-svg-fill 1.47s cubic-bezier(0.47, 0, 0.745, 0.715) 1s both infinite;
    }

    #${s} .hidden {
      display: none;
    }

  </style>
  
  <svg height="32" width="32" viewBox="0 0 264 354" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M139.221 282.243C154.252 282.243 166.903 294.849 161.338 308.812C159.489 313.454 157.15 317.913 154.347 322.109C146.464 333.909 135.26 343.107 122.151 348.538C109.043 353.969 94.6182 355.39 80.7022 352.621C66.7861 349.852 54.0034 343.018 43.9705 332.983C33.9375 322.947 27.105 310.162 24.3369 296.242C21.5689 282.323 22.9895 267.895 28.4193 254.783C33.8491 241.671 43.0441 230.464 54.8416 222.579C59.0353 219.777 63.4908 217.438 68.1295 215.588C82.0915 210.021 94.6978 222.671 94.6978 237.703L94.6978 255.027C94.6978 270.058 106.883 282.243 121.914 282.243H139.221Z" fill="#333" class="svg-elem-1" ></path>
    <path d="M192.261 142.028C192.261 126.996 204.867 114.346 218.829 119.913C223.468 121.763 227.923 124.102 232.117 126.904C243.915 134.789 253.11 145.996 258.539 159.108C263.969 172.22 265.39 186.648 262.622 200.567C259.854 214.487 253.021 227.272 242.988 237.308C232.955 247.343 220.173 254.177 206.256 256.946C192.34 259.715 177.916 258.294 164.807 252.863C151.699 247.432 140.495 238.234 132.612 226.434C129.808 222.238 127.47 217.779 125.62 213.137C120.056 199.174 132.707 186.568 147.738 186.568L165.044 186.568C180.076 186.568 192.261 174.383 192.261 159.352L192.261 142.028Z" fill="#333" class="svg-elem-2" ></path>
    <path d="M95.6522 164.135C95.6522 179.167 83.2279 191.725 68.8013 187.505C59.5145 184.788 50.6432 180.663 42.5106 175.227C26.7806 164.714 14.5206 149.772 7.28089 132.289C0.041183 114.807 -1.85305 95.5697 1.83772 77.0104C5.52849 58.4511 14.6385 41.4033 28.0157 28.0228C41.393 14.6423 58.4366 5.53006 76.9914 1.83839C95.5461 -1.85329 114.779 0.0414162 132.257 7.2829C149.735 14.5244 164.674 26.7874 175.184 42.5212C180.62 50.6576 184.744 59.5332 187.46 68.8245C191.678 83.2519 179.119 95.6759 164.088 95.6759L122.869 95.6759C107.837 95.6759 95.6522 107.861 95.6522 122.892L95.6522 164.135Z" fill="#333" class="svg-elem-3"></path>
  </svg>
  <span class="hidden">Context Invalidated, Press to Reload</span>
  `;
    return e.innerHTML = T ? T.createHTML(t) : t, e.style.pointerEvents = "none", e.style.position = "fixed", e.style.bottom = "14.7px", e.style.right = "14.7px", e.style.fontFamily = "sans-serif", e.style.display = "flex", e.style.justifyContent = "center", e.style.alignItems = "center", e.style.padding = "14.7px", e.style.gap = "14.7px", e.style.borderRadius = "4.7px", e.style.zIndex = "2147483647", e.style.opacity = "0", e.style.transition = "all 0.47s ease-in-out", e;
}
function N(e) {
    return new Promise((t)=>{
        document.documentElement ? (f() && (document.documentElement.appendChild(e), t()), t()) : globalThis.addEventListener("DOMContentLoaded", ()=>{
            f() && document.documentElement.appendChild(e), t();
        });
    });
}
var k = ()=>{
    let e;
    if (f()) {
        let t = F();
        e = N(t);
    }
    return {
        show: async ({ reloadButton: t = !1 } = {})=>{
            await e;
            let o = g();
            o.style.opacity = "1", t && (o.onclick = (r)=>{
                r.stopPropagation(), globalThis.location.reload();
            }, o.querySelector("span").classList.remove("hidden"), o.style.cursor = "pointer", o.style.pointerEvents = "all");
        },
        hide: async ()=>{
            await e;
            let t = g();
            t.style.opacity = "0";
        }
    };
};
var W = `${E}${module.id}__`, i, A = !1, M = k();
async function h() {
    c("Script Runtime - reloading"), A ? globalThis.location?.reload?.() : M.show({
        reloadButton: !0
    });
}
function R() {
    i?.disconnect(), i = l?.runtime.connect({
        name: W
    }), i.onDisconnect.addListener(()=>{
        h();
    }), i.onMessage.addListener((e)=>{
        e.__plasmo_cs_reload__ && h(), e.__plasmo_cs_active_tab__ && (A = !0);
    });
}
function j() {
    if (l?.runtime) try {
        R(), setInterval(R, 24e3);
    } catch  {
        return;
    }
}
j();
P(async (e)=>{
    c("Script runtime - on updated assets"), e.filter((o)=>o.envHash === n.envHash).some((o)=>L(module.bundle, o.id)) && (M.show(), l?.runtime ? i.postMessage({
        __plasmo_cs_changed__: !0
    }) : setTimeout(()=>{
        h();
    }, 4700));
});

},{}],"qdv1f":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "config", ()=>config);
const config = {
    matches: [
        "<all_urls>"
    ]
};
const API_BASE = "http://localhost:8000";
// \u2500\u2500\u2500 DOM Review Extraction (Simulated) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
function extractReviewsFromPage() {
    const reviews = [];
    // Try to find review-like elements on the page
    const selectors = [
        '[data-hook="review-body"]',
        ".review-text",
        ".review-content",
        '[class*="review"]',
        '[class*="comment"]',
        '[class*="feedback"]',
        '[itemprop="reviewBody"]',
        '[data-testid*="review"]'
    ];
    let reviewElements = Array.from(new Set(document.querySelectorAll(selectors.join(","))));
    // Fallback: if no specific review elements found, grab substantially long paragraphs
    if (reviewElements.length === 0) {
        const fallbackEls = Array.from(document.querySelectorAll("p, article, li > div, .text-content"));
        reviewElements = fallbackEls.filter((el)=>{
            const textLength = (el.textContent || "").trim().length;
            return textLength > 80 && textLength < 800; // Likely a review-sized chunk
        });
    }
    // If STILL no reviews found, generate simulated data for demo
    if (reviewElements.length === 0) {
        const demoReviews = [
            {
                product_id: "DEMO-001",
                review_text: "This product exceeded my expectations. Great build quality and fast shipping.",
                author_id: "user_real_42",
                account_age_days: 730,
                daily_post_velocity: 0.5
            },
            {
                product_id: "DEMO-001",
                review_text: "AMAZING INCREDIBLE BEST PRODUCT EVER!!! BUY NOW!!! 5 STARS!!!",
                author_id: "user_bot_99",
                account_age_days: 3,
                daily_post_velocity: 28.5
            },
            {
                product_id: "DEMO-001",
                review_text: "Decent quality for the price. Minor issues with the finish but overall satisfied.",
                author_id: "user_real_88",
                account_age_days: 1200,
                daily_post_velocity: 1.2
            }
        ];
        return demoReviews;
    }
    // Extract from real DOM elements
    reviewElements.forEach((el, i)=>{
        const text = el.textContent?.trim() || "";
        if (text.length > 20) {
            // Deterministic values based on text length/content to avoid badges rapidly changing on DOM updates
            const textSeed = text.length > 0 ? text.charCodeAt(0) + text.charCodeAt(text.length - 1) : 0;
            const seed = text.length + textSeed + i;
            reviews.push({
                product_id: `PAGE-${window.location.hostname}`,
                review_text: text.slice(0, 500),
                author_id: `user_${seed * 31 % 9999}`,
                account_age_days: seed * 47 % 1500 + 10,
                daily_post_velocity: parseFloat((seed * 17 % 60 / 10).toFixed(2))
            });
        }
    });
    return reviews;
}
// \u2500\u2500\u2500 Badge Injection \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
function createBadge(result, reviewEl) {
    const isGenuine = result.ai_trust_score >= 60;
    const badge = document.createElement("div");
    badge.className = "trust-engine-badge";
    badge.style.cssText = `
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    margin: 8px 0;
    border-radius: 10px;
    font-family: 'Inter', -apple-system, sans-serif;
    font-size: 13px;
    font-weight: 600;
    animation: trustFadeIn 0.3s ease;
    ${isGenuine ? "background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.4); color: #10b981;" : "background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.4); color: #ef4444;"}
  `;
    const icon = isGenuine ? "\u2705" : "\uD83D\uDEA8";
    const label = isGenuine ? "Genuine" : "Suspicious";
    badge.innerHTML = `
    <span>${icon}</span>
    <span>Trust: ${result.ai_trust_score}/100 \u2014 ${label}</span>
    <span style="font-size:11px; color:#94a3b8; margin-left:4px;">${result.flag_reason}</span>
    <button class="trust-engine-report" data-review-id="${result.id}"
      style="
        margin-left: 8px; padding: 4px 10px;
        background: rgba(99,102,241,0.2); color: #818cf8;
        border: 1px solid rgba(99,102,241,0.4); border-radius: 6px;
        font-size: 11px; cursor: pointer; font-weight: 600;
      "
    >Report</button>
  `;
    // Report button handler
    const reportBtn = badge.querySelector(".trust-engine-report");
    if (reportBtn) reportBtn.addEventListener("click", async (e)=>{
        e.preventDefault();
        const reviewId = e.target.getAttribute("data-review-id");
        try {
            await fetch(`${API_BASE}/api/report-inaccuracy`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    review_id: parseInt(reviewId)
                })
            });
            e.target.textContent = "\u2713 Reported";
            e.target.style.color = "#10b981";
        } catch  {
            e.target.textContent = "Error";
        }
    });
    return badge;
}
// \u2500\u2500\u2500 Scan & Inject \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
async function scanAndInject(reviews) {
    const results = [];
    for (const review of reviews)try {
        const res = await fetch(`${API_BASE}/api/scan-review`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(review)
        });
        if (res.ok) {
            const data = await res.json();
            results.push(data);
        }
    } catch (err) {
        console.error("[Trust Engine] Scan failed:", err);
    }
    return results;
}
// \u2500\u2500\u2500 Inject CSS Animation \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
function injectStyles() {
    if (document.querySelector("#trust-engine-styles")) return;
    const style = document.createElement("style");
    style.id = "trust-engine-styles";
    style.textContent = `
    @keyframes trustFadeIn {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .trust-engine-report:hover {
      background: rgba(99,102,241,0.4) !important;
    }
  `;
    document.head.appendChild(style);
}
// \u2500\u2500\u2500 Message Listener \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse)=>{
    if (msg.action === "scanReviews") {
        injectStyles();
        const reviews = extractReviewsFromPage();
        scanAndInject(reviews).then((results)=>{
            // Inject badges into page where possible
            const existingBadges = document.querySelectorAll(".trust-engine-badge");
            existingBadges.forEach((b)=>b.remove());
            let reviewEls = document.querySelectorAll('[data-hook="review-body"], .review-text, .review-content, [class*="review"], [class*="comment"], [class*="feedback"], [itemprop="reviewBody"], [data-testid*="review"]');
            if (reviewEls.length === 0) {
                // Fallback identical to extraction logic
                const fallbackEls = Array.from(document.querySelectorAll("p, article, li > div, .text-content"));
                const filtered = fallbackEls.filter((el)=>{
                    const textLength = (el.textContent || "").trim().length;
                    return textLength > 80 && textLength < 800;
                });
                // Convert back to NodeList-like for the loop below
                reviewEls = filtered;
            }
            results.forEach((result, i)=>{
                const targetEl = reviewEls[i] || null;
                const badge = createBadge(result, targetEl);
                if (targetEl) targetEl.parentElement?.insertBefore(badge, targetEl);
                else {
                    // No DOM target \u2014 append to body for demo
                    const container = document.createElement("div");
                    container.style.cssText = "position:fixed; bottom:20px; right:20px; z-index:99999; display:flex; flex-direction:column; gap:8px;";
                    container.className = "trust-engine-float";
                    container.appendChild(badge);
                    const existing = document.querySelector(".trust-engine-float");
                    if (existing) existing.appendChild(badge);
                    else document.body.appendChild(container);
                }
            });
            sendResponse({
                results
            });
        });
        return true // Keep channel open for async
        ;
    }
});

},{"@parcel/transformer-js/src/esmodule-helpers.js":"boKlo"}],"boKlo":[function(require,module,exports) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, "__esModule", {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === "default" || key === "__esModule" || dest.hasOwnProperty(key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}]},["7Tqo5","qdv1f"], "qdv1f", "parcelRequiree51a")

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUksSUFBRSxXQUFXLFNBQVMsUUFBTSxFQUFFO0FBQUMsSUFBSSxJQUFFLElBQUksV0FBVyxTQUFTLE9BQUssQ0FBQztBQUFFLElBQUksSUFBRSxJQUFJLElBQUksSUFBRyxJQUFFLENBQUEsSUFBRyxFQUFFLElBQUksSUFBRyxJQUFFLEVBQUUsT0FBTyxDQUFBLElBQUcsRUFBRSxXQUFXLFNBQU8sRUFBRSxTQUFTLE1BQU0sSUFBSSxDQUFBLElBQUcsRUFBRSxNQUFNLE1BQU0sT0FBTyxDQUFDLEdBQUUsQ0FBQyxHQUFFLEVBQUUsR0FBSSxDQUFBLENBQUMsQ0FBQyxFQUFFLEdBQUMsR0FBRSxDQUFBLEdBQUcsQ0FBQztBQUFHLElBQUksSUFBRSxFQUFFLGNBQWEsSUFBRSxJQUFJLEVBQUUsZ0JBQWMsSUFBSSxZQUFVLFFBQU8sSUFBRTtBQUFJLElBQUksSUFBRSxDQUFDLElBQUUsRUFBRSxFQUFDLEdBQUcsSUFBSSxRQUFRLElBQUksRUFBRSxPQUFPLElBQUcsUUFBTztBQUFHLElBQUksSUFBRSxDQUFDLEdBQUcsSUFBSSxRQUFRLE1BQU0scUJBQWtCLE9BQU8sSUFBRyxRQUFPLElBQUcsSUFBRSxDQUFDLEdBQUcsSUFBSSxFQUFFLHdCQUFvQixJQUFHLElBQUUsQ0FBQyxHQUFHLElBQUksRUFBRSx3QkFBb0IsSUFBRyxJQUFFLEdBQUUsSUFBRSxDQUFDLEdBQUcsSUFBSSxPQUFLLEVBQUUsQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDLEtBQUk7QUFBRyxJQUFJLElBQUU7SUFBQyxtQkFBa0I7SUFBSyxnQkFBZTtJQUFNLFdBQVU7SUFBTSxZQUFXO1FBQUM7S0FBaUI7SUFBQyxRQUFPO0lBQVksUUFBTztJQUFLLGlCQUFnQjtJQUFtRSxZQUFXO0lBQW1CLFdBQVU7SUFBbUIsV0FBVTtJQUFRLFVBQVM7SUFBTSxjQUFhO0FBQUk7QUFBRSxPQUFPLE9BQU8sZ0JBQWMsRUFBRTtBQUFTLFdBQVcsVUFBUTtJQUFDLE1BQUssRUFBRTtJQUFDLEtBQUk7UUFBQyxTQUFRLEVBQUU7SUFBTztBQUFDO0FBQUUsSUFBSSxJQUFFLE9BQU8sT0FBTztBQUFPLFNBQVMsRUFBRSxDQUFDO0lBQUUsRUFBRSxLQUFLLElBQUksRUFBQyxJQUFHLElBQUksQ0FBQyxNQUFJO1FBQUMsTUFBSyxPQUFPLE9BQU8sT0FBTyxDQUFDLEVBQUU7UUFBQyxrQkFBaUIsRUFBRTtRQUFDLG1CQUFrQixFQUFFO1FBQUMsUUFBTyxTQUFTLENBQUM7WUFBRSxJQUFJLENBQUMsaUJBQWlCLEtBQUssS0FBRyxZQUFXO1FBQUU7UUFBRSxTQUFRLFNBQVMsQ0FBQztZQUFFLElBQUksQ0FBQyxrQkFBa0IsS0FBSztRQUFFO0lBQUMsR0FBRSxPQUFPLE9BQU8sT0FBTyxDQUFDLEVBQUUsR0FBQyxLQUFLO0FBQUM7QUFBQyxPQUFPLE9BQU8sU0FBTztBQUFFLE9BQU8sT0FBTyxVQUFRLENBQUM7QUFBRSxJQUFJLElBQUUsV0FBVyxXQUFTLFdBQVcsVUFBUTtBQUFLLFNBQVM7SUFBSSxPQUFNLENBQUMsRUFBRSxRQUFNLEVBQUUsU0FBTyxZQUFVLGNBQVksRUFBRTtBQUFJO0FBQUMsU0FBUztJQUFJLE9BQU8sRUFBRSxRQUFNLFNBQVM7QUFBSTtBQUFDLElBQUksSUFBRTtBQUEyQixTQUFTLEVBQUUsQ0FBQyxFQUFDLENBQUM7SUFBRSxJQUFHLEVBQUMsU0FBUSxDQUFDLEVBQUMsR0FBQztJQUFFLE9BQU8sSUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBQyxDQUFDO0FBQUM7QUFBQyxTQUFTLEVBQUUsSUFBRSxHQUFHO0lBQUUsSUFBSSxJQUFFO0lBQUksT0FBTSxDQUFDLEVBQUUsRUFBRSxVQUFRLFNBQVMsYUFBVyxZQUFVLENBQUMsOEJBQThCLEtBQUssS0FBRyxRQUFNLEtBQUssR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO0FBQUE7QUFBQyxTQUFTLEVBQUUsQ0FBQztJQUFFLE9BQU8sRUFBRSxXQUFTLFlBQVUsRUFBRSw4QkFBNEIsRUFBRTtBQUFRO0FBQUMsU0FBUyxFQUFFLENBQUM7SUFBRSxJQUFHLE9BQU8sV0FBVyxZQUFVLEtBQUk7SUFBTyxJQUFJLElBQUUsSUFBSSxVQUFVO0lBQUssT0FBTyxFQUFFLGlCQUFpQixXQUFVLGVBQWUsQ0FBQztRQUFFLElBQUksSUFBRSxLQUFLLE1BQU0sRUFBRTtRQUFNLElBQUcsRUFBRSxTQUFPLFlBQVUsTUFBTSxFQUFFLEVBQUUsU0FBUSxFQUFFLFNBQU8sU0FBUSxLQUFJLElBQUksS0FBSyxFQUFFLFlBQVksS0FBSztZQUFDLElBQUksSUFBRSxFQUFFLGFBQVcsRUFBRTtZQUFNLEVBQUUsOEJBQTRCLEVBQUUsVUFBUSxDQUFDO0FBQ2hnRSxDQUFDLEdBQUMsSUFBRSxDQUFDOztBQUVMLENBQUMsR0FBQyxFQUFFLE1BQU0sS0FBSyxDQUFDO0FBQ2hCLENBQUM7UUFBRTtJQUFDLElBQUcsRUFBRSxpQkFBaUIsU0FBUSxJQUFHLEVBQUUsaUJBQWlCLFFBQU87UUFBSyxFQUFFLENBQUMscURBQXFELEVBQUUsRUFBRSxjQUFjLENBQUM7SUFBQyxJQUFHLEVBQUUsaUJBQWlCLFNBQVE7UUFBSyxFQUFFLENBQUMsb0VBQW9FLEVBQUUsRUFBRSxjQUFjLENBQUM7SUFBQyxJQUFHO0FBQUM7QUFBQyxJQUFJLElBQUU7QUFBcUIsU0FBUztJQUFJLElBQUksSUFBRSxXQUFXLFFBQVE7SUFBYSxJQUFHLE9BQU8sSUFBRSxLQUFJO0lBQU8sSUFBSSxJQUFFLFNBQVMsY0FBYywrQkFBK0IsU0FBUyxNQUFNLE1BQUssSUFBRSxJQUFFLENBQUMsQ0FBQyxHQUFHLFNBQU8sRUFBRSxDQUFDLFFBQVEsTUFBSyxNQUFJLEtBQUs7SUFBRSxPQUFPLE9BQU8sSUFBRSxNQUFJLEVBQUUsYUFBYSxLQUFHLENBQUMsYUFBYSxFQUFFLEVBQUUsQ0FBQyxFQUFDO1FBQUMsWUFBVyxDQUFBLElBQUc7SUFBQyxLQUFHLEtBQUs7QUFBQztBQUFDLElBQUksSUFBRTtBQUFJLFNBQVM7SUFBSSxPQUFPLFNBQVMsZUFBZTtBQUFFO0FBQUMsU0FBUztJQUFJLE9BQU0sQ0FBQztBQUFHO0FBQUMsU0FBUztJQUFJLElBQUksSUFBRSxTQUFTLGNBQWM7SUFBTyxFQUFFLEtBQUc7SUFBRSxJQUFJLElBQUUsQ0FBQzs7S0FFbHRCLEVBQUUsRUFBRTs7Ozs7OztLQU9KLEVBQUUsRUFBRTs7Ozs7Ozs7Ozs7Ozs7O0tBZUosRUFBRSxFQUFFOzs7O0tBSUosRUFBRSxFQUFFOzs7O0tBSUosRUFBRSxFQUFFOzs7O0tBSUosRUFBRSxFQUFFOzs7Ozs7Ozs7Ozs7RUFZUCxDQUFDO0lBQUMsT0FBTyxFQUFFLFlBQVUsSUFBRSxFQUFFLFdBQVcsS0FBRyxHQUFFLEVBQUUsTUFBTSxnQkFBYyxRQUFPLEVBQUUsTUFBTSxXQUFTLFNBQVEsRUFBRSxNQUFNLFNBQU8sVUFBUyxFQUFFLE1BQU0sUUFBTSxVQUFTLEVBQUUsTUFBTSxhQUFXLGNBQWEsRUFBRSxNQUFNLFVBQVEsUUFBTyxFQUFFLE1BQU0saUJBQWUsVUFBUyxFQUFFLE1BQU0sYUFBVyxVQUFTLEVBQUUsTUFBTSxVQUFRLFVBQVMsRUFBRSxNQUFNLE1BQUksVUFBUyxFQUFFLE1BQU0sZUFBYSxTQUFRLEVBQUUsTUFBTSxTQUFPLGNBQWEsRUFBRSxNQUFNLFVBQVEsS0FBSSxFQUFFLE1BQU0sYUFBVyx5QkFBd0I7QUFBQztBQUFDLFNBQVMsRUFBRSxDQUFDO0lBQUUsT0FBTyxJQUFJLFFBQVEsQ0FBQTtRQUFJLFNBQVMsa0JBQWlCLENBQUEsT0FBTSxDQUFBLFNBQVMsZ0JBQWdCLFlBQVksSUFBRyxHQUFFLEdBQUcsR0FBRSxJQUFHLFdBQVcsaUJBQWlCLG9CQUFtQjtZQUFLLE9BQUssU0FBUyxnQkFBZ0IsWUFBWSxJQUFHO1FBQUc7SUFBRTtBQUFFO0FBQUMsSUFBSSxJQUFFO0lBQUssSUFBSTtJQUFFLElBQUcsS0FBSTtRQUFDLElBQUksSUFBRTtRQUFJLElBQUUsRUFBRTtJQUFFO0lBQUMsT0FBTTtRQUFDLE1BQUssT0FBTSxFQUFDLGNBQWEsSUFBRSxDQUFDLENBQUMsRUFBQyxHQUFDLENBQUMsQ0FBQztZQUFJLE1BQU07WUFBRSxJQUFJLElBQUU7WUFBSSxFQUFFLE1BQU0sVUFBUSxLQUFJLEtBQUksQ0FBQSxFQUFFLFVBQVEsQ0FBQTtnQkFBSSxFQUFFLG1CQUFrQixXQUFXLFNBQVM7WUFBUSxHQUFFLEVBQUUsY0FBYyxRQUFRLFVBQVUsT0FBTyxXQUFVLEVBQUUsTUFBTSxTQUFPLFdBQVUsRUFBRSxNQUFNLGdCQUFjLEtBQUk7UUFBRTtRQUFFLE1BQUs7WUFBVSxNQUFNO1lBQUUsSUFBSSxJQUFFO1lBQUksRUFBRSxNQUFNLFVBQVE7UUFBRztJQUFDO0FBQUM7QUFBRSxJQUFJLElBQUUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxPQUFPLEdBQUcsRUFBRSxDQUFDLEVBQUMsR0FBRSxJQUFFLENBQUMsR0FBRSxJQUFFO0FBQUksZUFBZTtJQUFJLEVBQUUsK0JBQThCLElBQUUsV0FBVyxVQUFVLGFBQVcsRUFBRSxLQUFLO1FBQUMsY0FBYSxDQUFDO0lBQUM7QUFBRTtBQUFDLFNBQVM7SUFBSSxHQUFHLGNBQWEsSUFBRSxHQUFHLFFBQVEsUUFBUTtRQUFDLE1BQUs7SUFBQyxJQUFHLEVBQUUsYUFBYSxZQUFZO1FBQUs7SUFBRyxJQUFHLEVBQUUsVUFBVSxZQUFZLENBQUE7UUFBSSxFQUFFLHdCQUFzQixLQUFJLEVBQUUsNEJBQTJCLENBQUEsSUFBRSxDQUFDLENBQUE7SUFBRTtBQUFFO0FBQUMsU0FBUztJQUFJLElBQUcsR0FBRyxTQUFRLElBQUc7UUFBQyxLQUFJLFlBQVksR0FBRTtJQUFLLEVBQUMsT0FBSztRQUFDO0lBQU07QUFBQztBQUFDO0FBQUksRUFBRSxPQUFNO0lBQUksRUFBRSx1Q0FBc0MsRUFBRSxPQUFPLENBQUEsSUFBRyxFQUFFLFlBQVUsRUFBRSxTQUFTLEtBQUssQ0FBQSxJQUFHLEVBQUUsT0FBTyxRQUFPLEVBQUUsUUFBTyxDQUFBLEVBQUUsUUFBTyxHQUFHLFVBQVEsRUFBRSxZQUFZO1FBQUMsdUJBQXNCLENBQUM7SUFBQyxLQUFHLFdBQVc7UUFBSztJQUFHLEdBQUUsS0FBSTtBQUFFOzs7Ozs0Q0NsRGhsRDtBQUFOLE1BQU0sU0FBeUI7SUFDcEMsU0FBUztRQUFDO0tBQWE7QUFDekI7QUFFQSxNQUFNLFdBQVc7QUFrQmpCLCtFQUErRTtBQUMvRSxTQUFTO0lBQ1AsTUFBTSxVQUF3QixFQUFFO0lBRWhDLCtDQUErQztJQUMvQyxNQUFNLFlBQVk7UUFDaEI7UUFDQTtRQUNBO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtLQUNEO0lBRUQsSUFBSSxpQkFBaUIsTUFBTSxLQUFLLElBQUksSUFBSSxTQUFTLGlCQUFpQixVQUFVLEtBQUs7SUFFakYscUZBQXFGO0lBQ3JGLElBQUksZUFBZSxXQUFXLEdBQUc7UUFDL0IsTUFBTSxjQUFjLE1BQU0sS0FBSyxTQUFTLGlCQUFpQjtRQUN6RCxpQkFBaUIsWUFBWSxPQUFPLENBQUE7WUFDbEMsTUFBTSxhQUFhLEFBQUMsQ0FBQSxHQUFHLGVBQWUsRUFBQyxFQUFHLE9BQU87WUFDakQsT0FBTyxhQUFhLE1BQU0sYUFBYSxLQUFLLDhCQUE4QjtRQUM1RTtJQUNGO0lBRUEsOERBQThEO0lBQzlELElBQUksZUFBZSxXQUFXLEdBQUc7UUFDL0IsTUFBTSxjQUE0QjtZQUNoQztnQkFDRSxZQUFZO2dCQUNaLGFBQWE7Z0JBQ2IsV0FBVztnQkFDWCxrQkFBa0I7Z0JBQ2xCLHFCQUFxQjtZQUN2QjtZQUNBO2dCQUNFLFlBQVk7Z0JBQ1osYUFBYTtnQkFDYixXQUFXO2dCQUNYLGtCQUFrQjtnQkFDbEIscUJBQXFCO1lBQ3ZCO1lBQ0E7Z0JBQ0UsWUFBWTtnQkFDWixhQUFhO2dCQUNiLFdBQVc7Z0JBQ1gsa0JBQWtCO2dCQUNsQixxQkFBcUI7WUFDdkI7U0FDRDtRQUNELE9BQU87SUFDVDtJQUVBLGlDQUFpQztJQUNqQyxlQUFlLFFBQVEsQ0FBQyxJQUFJO1FBQzFCLE1BQU0sT0FBTyxHQUFHLGFBQWEsVUFBVTtRQUN2QyxJQUFJLEtBQUssU0FBUyxJQUFJO1lBQ3BCLG9HQUFvRztZQUNwRyxNQUFNLFdBQVcsS0FBSyxTQUFTLElBQUksS0FBSyxXQUFXLEtBQUssS0FBSyxXQUFXLEtBQUssU0FBUyxLQUFLO1lBQzNGLE1BQU0sT0FBTyxLQUFLLFNBQVMsV0FBVztZQUV0QyxRQUFRLEtBQUs7Z0JBQ1gsWUFBWSxDQUFDLEtBQUssRUFBRSxPQUFPLFNBQVMsU0FBUyxDQUFDO2dCQUM5QyxhQUFhLEtBQUssTUFBTSxHQUFHO2dCQUMzQixXQUFXLENBQUMsS0FBSyxFQUFFLEFBQUMsT0FBTyxLQUFNLEtBQUssQ0FBQztnQkFDdkMsa0JBQWtCLEFBQUMsT0FBTyxLQUFNLE9BQU87Z0JBQ3ZDLHFCQUFxQixXQUFXLEFBQUMsQ0FBQSxBQUFDLE9BQU8sS0FBTSxLQUFLLEVBQUMsRUFBRyxRQUFRO1lBQ2xFO1FBQ0Y7SUFDRjtJQUVBLE9BQU87QUFDVDtBQUVBLCtFQUErRTtBQUMvRSxTQUFTLFlBQVksTUFBa0IsRUFBRSxRQUF3QjtJQUMvRCxNQUFNLFlBQVksT0FBTyxrQkFBa0I7SUFDM0MsTUFBTSxRQUFRLFNBQVMsY0FBYztJQUVyQyxNQUFNLFlBQVk7SUFDbEIsTUFBTSxNQUFNLFVBQVUsQ0FBQzs7Ozs7Ozs7Ozs7SUFXckIsRUFBRSxZQUNFLCtGQUNBLDJGQUNIO0VBQ0gsQ0FBQztJQUVELE1BQU0sT0FBTyxZQUFZLE1BQU07SUFDL0IsTUFBTSxRQUFRLFlBQVksWUFBWTtJQUV0QyxNQUFNLFlBQVksQ0FBQztVQUNYLEVBQUUsS0FBSztpQkFDQSxFQUFFLE9BQU8sZUFBZSxPQUFPLEVBQUUsTUFBTTtrRUFDVSxFQUFFLE9BQU8sWUFBWTt3REFDL0IsRUFBRSxPQUFPLEdBQUc7Ozs7Ozs7O0VBUWxFLENBQUM7SUFFRCx3QkFBd0I7SUFDeEIsTUFBTSxZQUFZLE1BQU0sY0FBYztJQUN0QyxJQUFJLFdBQ0YsVUFBVSxpQkFBaUIsU0FBUyxPQUFPO1FBQ3pDLEVBQUU7UUFDRixNQUFNLFdBQVcsQUFBQyxFQUFFLE9BQXVCLGFBQWE7UUFDeEQsSUFBSTtZQUNGLE1BQU0sTUFBTSxDQUFDLEVBQUUsU0FBUyxzQkFBc0IsQ0FBQyxFQUFFO2dCQUMvQyxRQUFRO2dCQUNSLFNBQVM7b0JBQUUsZ0JBQWdCO2dCQUFtQjtnQkFDOUMsTUFBTSxLQUFLLFVBQVU7b0JBQUUsV0FBVyxTQUFTO2dCQUFXO1lBQ3hEO1lBQ0UsRUFBRSxPQUF1QixjQUFjO1lBQ3ZDLEVBQUUsT0FBdUIsTUFBTSxRQUFRO1FBQzNDLEVBQUUsT0FBTTtZQUNKLEVBQUUsT0FBdUIsY0FBYztRQUMzQztJQUNGO0lBR0YsT0FBTztBQUNUO0FBRUEsK0VBQStFO0FBQy9FLGVBQWUsY0FBYyxPQUFxQjtJQUNoRCxNQUFNLFVBQXdCLEVBQUU7SUFFaEMsS0FBSyxNQUFNLFVBQVUsUUFDbkIsSUFBSTtRQUNGLE1BQU0sTUFBTSxNQUFNLE1BQU0sQ0FBQyxFQUFFLFNBQVMsZ0JBQWdCLENBQUMsRUFBRTtZQUNyRCxRQUFRO1lBQ1IsU0FBUztnQkFBRSxnQkFBZ0I7WUFBbUI7WUFDOUMsTUFBTSxLQUFLLFVBQVU7UUFDdkI7UUFDQSxJQUFJLElBQUksSUFBSTtZQUNWLE1BQU0sT0FBTyxNQUFNLElBQUk7WUFDdkIsUUFBUSxLQUFLO1FBQ2Y7SUFDRixFQUFFLE9BQU8sS0FBSztRQUNaLFFBQVEsTUFBTSwrQkFBK0I7SUFDL0M7SUFHRixPQUFPO0FBQ1Q7QUFFQSwrRUFBK0U7QUFDL0UsU0FBUztJQUNQLElBQUksU0FBUyxjQUFjLHlCQUF5QjtJQUNwRCxNQUFNLFFBQVEsU0FBUyxjQUFjO0lBQ3JDLE1BQU0sS0FBSztJQUNYLE1BQU0sY0FBYyxDQUFDOzs7Ozs7OztFQVFyQixDQUFDO0lBQ0QsU0FBUyxLQUFLLFlBQVk7QUFDNUI7QUFFQSwrRUFBK0U7QUFDL0UsT0FBTyxRQUFRLFVBQVUsWUFBWSxDQUFDLEtBQUssU0FBUztJQUNsRCxJQUFJLElBQUksV0FBVyxlQUFlO1FBQ2hDO1FBQ0EsTUFBTSxVQUFVO1FBRWhCLGNBQWMsU0FBUyxLQUFLLENBQUM7WUFDM0IseUNBQXlDO1lBQ3pDLE1BQU0saUJBQWlCLFNBQVMsaUJBQWlCO1lBQ2pELGVBQWUsUUFBUSxDQUFDLElBQU0sRUFBRTtZQUVoQyxJQUFJLFlBQVksU0FBUyxpQkFDdkI7WUFHRixJQUFJLFVBQVUsV0FBVyxHQUFHO2dCQUN6Qix5Q0FBeUM7Z0JBQ3pDLE1BQU0sY0FBYyxNQUFNLEtBQUssU0FBUyxpQkFBaUI7Z0JBQ3pELE1BQU0sV0FBVyxZQUFZLE9BQU8sQ0FBQTtvQkFDbEMsTUFBTSxhQUFhLEFBQUMsQ0FBQSxHQUFHLGVBQWUsRUFBQyxFQUFHLE9BQU87b0JBQ2pELE9BQU8sYUFBYSxNQUFNLGFBQWE7Z0JBQ3pDO2dCQUNBLG1EQUFtRDtnQkFDbkQsWUFBWTtZQUNmO1lBRUEsUUFBUSxRQUFRLENBQUMsUUFBUTtnQkFDdkIsTUFBTSxXQUFXLFNBQVMsQ0FBQyxFQUFFLElBQUk7Z0JBQ2pDLE1BQU0sUUFBUSxZQUFZLFFBQVE7Z0JBQ2xDLElBQUksVUFDRixTQUFTLGVBQWUsYUFBYSxPQUFPO3FCQUN2QztvQkFDTCwwQ0FBMEM7b0JBQzFDLE1BQU0sWUFBWSxTQUFTLGNBQWM7b0JBQ3pDLFVBQVUsTUFBTSxVQUFVO29CQUMxQixVQUFVLFlBQVk7b0JBQ3RCLFVBQVUsWUFBWTtvQkFFdEIsTUFBTSxXQUFXLFNBQVMsY0FBYztvQkFDeEMsSUFBSSxVQUNGLFNBQVMsWUFBWTt5QkFFckIsU0FBUyxLQUFLLFlBQVk7Z0JBRTlCO1lBQ0Y7WUFFQSxhQUFhO2dCQUFFO1lBQVE7UUFDekI7UUFFQSxPQUFPLEtBQUssOEJBQThCOztJQUM1QztBQUNGOzs7QUMvUEEsUUFBUSxpQkFBaUIsU0FBVSxDQUFDO0lBQ2xDLE9BQU8sS0FBSyxFQUFFLGFBQWEsSUFBSTtRQUFDLFNBQVM7SUFBQztBQUM1QztBQUVBLFFBQVEsb0JBQW9CLFNBQVUsQ0FBQztJQUNyQyxPQUFPLGVBQWUsR0FBRyxjQUFjO1FBQUMsT0FBTztJQUFJO0FBQ3JEO0FBRUEsUUFBUSxZQUFZLFNBQVUsTUFBTSxFQUFFLElBQUk7SUFDeEMsT0FBTyxLQUFLLFFBQVEsUUFBUSxTQUFVLEdBQUc7UUFDdkMsSUFBSSxRQUFRLGFBQWEsUUFBUSxnQkFBZ0IsS0FBSyxlQUFlLE1BQ25FO1FBR0YsT0FBTyxlQUFlLE1BQU0sS0FBSztZQUMvQixZQUFZO1lBQ1osS0FBSztnQkFDSCxPQUFPLE1BQU0sQ0FBQyxJQUFJO1lBQ3BCO1FBQ0Y7SUFDRjtJQUVBLE9BQU87QUFDVDtBQUVBLFFBQVEsU0FBUyxTQUFVLElBQUksRUFBRSxRQUFRLEVBQUUsR0FBRztJQUM1QyxPQUFPLGVBQWUsTUFBTSxVQUFVO1FBQ3BDLFlBQVk7UUFDWixLQUFLO0lBQ1A7QUFDRiIsInNvdXJjZXMiOlsibm9kZV9tb2R1bGVzL0BwbGFzbW9ocS9wYXJjZWwtcnVudGltZS9kaXN0L3J1bnRpbWUtN2NjZWQ5YTAzODljNTZiNC5qcyIsInNyYy9jb250ZW50cy9zY2FubmVyLnRzIiwibm9kZV9tb2R1bGVzL0BwYXJjZWwvdHJhbnNmb3JtZXItanMvc3JjL2VzbW9kdWxlLWhlbHBlcnMuanMiXSwic291cmNlc0NvbnRlbnQiOlsidmFyIGQ9Z2xvYmFsVGhpcy5wcm9jZXNzPy5hcmd2fHxbXTt2YXIgeT0oKT0+Z2xvYmFsVGhpcy5wcm9jZXNzPy5lbnZ8fHt9O3ZhciBIPW5ldyBTZXQoZCksXz1lPT5ILmhhcyhlKSxHPWQuZmlsdGVyKGU9PmUuc3RhcnRzV2l0aChcIi0tXCIpJiZlLmluY2x1ZGVzKFwiPVwiKSkubWFwKGU9PmUuc3BsaXQoXCI9XCIpKS5yZWR1Y2UoKGUsW3Qsb10pPT4oZVt0XT1vLGUpLHt9KTt2YXIgWj1fKFwiLS1kcnktcnVuXCIpLHA9KCk9Pl8oXCItLXZlcmJvc2VcIil8fHkoKS5WRVJCT1NFPT09XCJ0cnVlXCIscT1wKCk7dmFyIHU9KGU9XCJcIiwuLi50KT0+Y29uc29sZS5sb2coZS5wYWRFbmQoOSksXCJ8XCIsLi4udCk7dmFyIHg9KC4uLmUpPT5jb25zb2xlLmVycm9yKFwiXFx1ezFGNTM0fSBFUlJPUlwiLnBhZEVuZCg5KSxcInxcIiwuLi5lKSx2PSguLi5lKT0+dShcIlxcdXsxRjUzNX0gSU5GT1wiLC4uLmUpLG09KC4uLmUpPT51KFwiXFx1ezFGN0UwfSBXQVJOXCIsLi4uZSksUz0wLGM9KC4uLmUpPT5wKCkmJnUoYFxcdXsxRjdFMX0gJHtTKyt9YCwuLi5lKTt2YXIgbj17XCJpc0NvbnRlbnRTY3JpcHRcIjp0cnVlLFwiaXNCYWNrZ3JvdW5kXCI6ZmFsc2UsXCJpc1JlYWN0XCI6ZmFsc2UsXCJydW50aW1lc1wiOltcInNjcmlwdC1ydW50aW1lXCJdLFwiaG9zdFwiOlwibG9jYWxob3N0XCIsXCJwb3J0XCI6MTgxNSxcImVudHJ5RmlsZVBhdGhcIjpcIkQ6XFxcXHRydXN0X2VuZ2luZV9oYWNrYXRob25cXFxcZXh0ZW5zaW9uXFxcXHNyY1xcXFxjb250ZW50c1xcXFxzY2FubmVyLnRzXCIsXCJidW5kbGVJZFwiOlwiNTRiYmRkZGRlYTQ0ZTIyOVwiLFwiZW52SGFzaFwiOlwiZTc5MmZiYmRhYTc4ZWU4NFwiLFwidmVyYm9zZVwiOlwiZmFsc2VcIixcInNlY3VyZVwiOmZhbHNlLFwic2VydmVyUG9ydFwiOjEwMTJ9O21vZHVsZS5idW5kbGUuSE1SX0JVTkRMRV9JRD1uLmJ1bmRsZUlkO2dsb2JhbFRoaXMucHJvY2Vzcz17YXJndjpbXSxlbnY6e1ZFUkJPU0U6bi52ZXJib3NlfX07dmFyIEQ9bW9kdWxlLmJ1bmRsZS5Nb2R1bGU7ZnVuY3Rpb24gSShlKXtELmNhbGwodGhpcyxlKSx0aGlzLmhvdD17ZGF0YTptb2R1bGUuYnVuZGxlLmhvdERhdGFbZV0sX2FjY2VwdENhbGxiYWNrczpbXSxfZGlzcG9zZUNhbGxiYWNrczpbXSxhY2NlcHQ6ZnVuY3Rpb24odCl7dGhpcy5fYWNjZXB0Q2FsbGJhY2tzLnB1c2godHx8ZnVuY3Rpb24oKXt9KX0sZGlzcG9zZTpmdW5jdGlvbih0KXt0aGlzLl9kaXNwb3NlQ2FsbGJhY2tzLnB1c2godCl9fSxtb2R1bGUuYnVuZGxlLmhvdERhdGFbZV09dm9pZCAwfW1vZHVsZS5idW5kbGUuTW9kdWxlPUk7bW9kdWxlLmJ1bmRsZS5ob3REYXRhPXt9O3ZhciBsPWdsb2JhbFRoaXMuYnJvd3Nlcnx8Z2xvYmFsVGhpcy5jaHJvbWV8fG51bGw7ZnVuY3Rpb24gYigpe3JldHVybiFuLmhvc3R8fG4uaG9zdD09PVwiMC4wLjAuMFwiP1wibG9jYWxob3N0XCI6bi5ob3N0fWZ1bmN0aW9uIEMoKXtyZXR1cm4gbi5wb3J0fHxsb2NhdGlvbi5wb3J0fXZhciBFPVwiX19wbGFzbW9fcnVudGltZV9zY3JpcHRfXCI7ZnVuY3Rpb24gTChlLHQpe2xldHttb2R1bGVzOm99PWU7cmV0dXJuIG8/ISFvW3RdOiExfWZ1bmN0aW9uIE8oZT1DKCkpe2xldCB0PWIoKTtyZXR1cm5gJHtuLnNlY3VyZXx8bG9jYXRpb24ucHJvdG9jb2w9PT1cImh0dHBzOlwiJiYhL2xvY2FsaG9zdHwxMjcuMC4wLjF8MC4wLjAuMC8udGVzdCh0KT9cIndzc1wiOlwid3NcIn06Ly8ke3R9OiR7ZX0vYH1mdW5jdGlvbiBCKGUpe3R5cGVvZiBlLm1lc3NhZ2U9PVwic3RyaW5nXCImJngoXCJbcGxhc21vL3BhcmNlbC1ydW50aW1lXTogXCIrZS5tZXNzYWdlKX1mdW5jdGlvbiBQKGUpe2lmKHR5cGVvZiBnbG9iYWxUaGlzLldlYlNvY2tldD5cInVcIilyZXR1cm47bGV0IHQ9bmV3IFdlYlNvY2tldChPKCkpO3JldHVybiB0LmFkZEV2ZW50TGlzdGVuZXIoXCJtZXNzYWdlXCIsYXN5bmMgZnVuY3Rpb24obyl7bGV0IHI9SlNPTi5wYXJzZShvLmRhdGEpO2lmKHIudHlwZT09PVwidXBkYXRlXCImJmF3YWl0IGUoci5hc3NldHMpLHIudHlwZT09PVwiZXJyb3JcIilmb3IobGV0IGEgb2Ygci5kaWFnbm9zdGljcy5hbnNpKXtsZXQgdz1hLmNvZGVmcmFtZXx8YS5zdGFjazttKFwiW3BsYXNtby9wYXJjZWwtcnVudGltZV06IFwiK2EubWVzc2FnZStgXG5gK3crYFxuXG5gK2EuaGludHMuam9pbihgXG5gKSl9fSksdC5hZGRFdmVudExpc3RlbmVyKFwiZXJyb3JcIixCKSx0LmFkZEV2ZW50TGlzdGVuZXIoXCJvcGVuXCIsKCk9Pnt2KGBbcGxhc21vL3BhcmNlbC1ydW50aW1lXTogQ29ubmVjdGVkIHRvIEhNUiBzZXJ2ZXIgZm9yICR7bi5lbnRyeUZpbGVQYXRofWApfSksdC5hZGRFdmVudExpc3RlbmVyKFwiY2xvc2VcIiwoKT0+e20oYFtwbGFzbW8vcGFyY2VsLXJ1bnRpbWVdOiBDb25uZWN0aW9uIHRvIHRoZSBITVIgc2VydmVyIGlzIGNsb3NlZCBmb3IgJHtuLmVudHJ5RmlsZVBhdGh9YCl9KSx0fXZhciBzPVwiX19wbGFzbW8tbG9hZGluZ19fXCI7ZnVuY3Rpb24gJCgpe2xldCBlPWdsb2JhbFRoaXMud2luZG93Py50cnVzdGVkVHlwZXM7aWYodHlwZW9mIGU+XCJ1XCIpcmV0dXJuO2xldCB0PWRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ21ldGFbbmFtZT1cInRydXN0ZWQtdHlwZXNcIl0nKT8uY29udGVudD8uc3BsaXQoXCIgXCIpLG89dD90W3Q/Lmxlbmd0aC0xXS5yZXBsYWNlKC87L2csXCJcIik6dm9pZCAwO3JldHVybiB0eXBlb2YgZTxcInVcIj9lLmNyZWF0ZVBvbGljeShvfHxgdHJ1c3RlZC1odG1sLSR7c31gLHtjcmVhdGVIVE1MOmE9PmF9KTp2b2lkIDB9dmFyIFQ9JCgpO2Z1bmN0aW9uIGcoKXtyZXR1cm4gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQocyl9ZnVuY3Rpb24gZigpe3JldHVybiFnKCl9ZnVuY3Rpb24gRigpe2xldCBlPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7ZS5pZD1zO2xldCB0PWBcbiAgPHN0eWxlPlxuICAgICMke3N9IHtcbiAgICAgIGJhY2tncm91bmQ6ICNmM2YzZjM7XG4gICAgICBjb2xvcjogIzMzMztcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICMzMzM7XG4gICAgICBib3gtc2hhZG93OiAjMzMzIDQuN3B4IDQuN3B4O1xuICAgIH1cblxuICAgICMke3N9OmhvdmVyIHtcbiAgICAgIGJhY2tncm91bmQ6ICNlM2UzZTM7XG4gICAgICBjb2xvcjogIzQ0NDtcbiAgICB9XG5cbiAgICBAa2V5ZnJhbWVzIHBsYXNtby1sb2FkaW5nLWFuaW1hdGUtc3ZnLWZpbGwge1xuICAgICAgMCUge1xuICAgICAgICBmaWxsOiB0cmFuc3BhcmVudDtcbiAgICAgIH1cbiAgICBcbiAgICAgIDEwMCUge1xuICAgICAgICBmaWxsOiAjMzMzO1xuICAgICAgfVxuICAgIH1cblxuICAgICMke3N9IC5zdmctZWxlbS0xIHtcbiAgICAgIGFuaW1hdGlvbjogcGxhc21vLWxvYWRpbmctYW5pbWF0ZS1zdmctZmlsbCAxLjQ3cyBjdWJpYy1iZXppZXIoMC40NywgMCwgMC43NDUsIDAuNzE1KSAwLjhzIGJvdGggaW5maW5pdGU7XG4gICAgfVxuXG4gICAgIyR7c30gLnN2Zy1lbGVtLTIge1xuICAgICAgYW5pbWF0aW9uOiBwbGFzbW8tbG9hZGluZy1hbmltYXRlLXN2Zy1maWxsIDEuNDdzIGN1YmljLWJlemllcigwLjQ3LCAwLCAwLjc0NSwgMC43MTUpIDAuOXMgYm90aCBpbmZpbml0ZTtcbiAgICB9XG4gICAgXG4gICAgIyR7c30gLnN2Zy1lbGVtLTMge1xuICAgICAgYW5pbWF0aW9uOiBwbGFzbW8tbG9hZGluZy1hbmltYXRlLXN2Zy1maWxsIDEuNDdzIGN1YmljLWJlemllcigwLjQ3LCAwLCAwLjc0NSwgMC43MTUpIDFzIGJvdGggaW5maW5pdGU7XG4gICAgfVxuXG4gICAgIyR7c30gLmhpZGRlbiB7XG4gICAgICBkaXNwbGF5OiBub25lO1xuICAgIH1cblxuICA8L3N0eWxlPlxuICBcbiAgPHN2ZyBoZWlnaHQ9XCIzMlwiIHdpZHRoPVwiMzJcIiB2aWV3Qm94PVwiMCAwIDI2NCAzNTRcIiBmaWxsPVwibm9uZVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIj5cbiAgICA8cGF0aCBkPVwiTTEzOS4yMjEgMjgyLjI0M0MxNTQuMjUyIDI4Mi4yNDMgMTY2LjkwMyAyOTQuODQ5IDE2MS4zMzggMzA4LjgxMkMxNTkuNDg5IDMxMy40NTQgMTU3LjE1IDMxNy45MTMgMTU0LjM0NyAzMjIuMTA5QzE0Ni40NjQgMzMzLjkwOSAxMzUuMjYgMzQzLjEwNyAxMjIuMTUxIDM0OC41MzhDMTA5LjA0MyAzNTMuOTY5IDk0LjYxODIgMzU1LjM5IDgwLjcwMjIgMzUyLjYyMUM2Ni43ODYxIDM0OS44NTIgNTQuMDAzNCAzNDMuMDE4IDQzLjk3MDUgMzMyLjk4M0MzMy45Mzc1IDMyMi45NDcgMjcuMTA1IDMxMC4xNjIgMjQuMzM2OSAyOTYuMjQyQzIxLjU2ODkgMjgyLjMyMyAyMi45ODk1IDI2Ny44OTUgMjguNDE5MyAyNTQuNzgzQzMzLjg0OTEgMjQxLjY3MSA0My4wNDQxIDIzMC40NjQgNTQuODQxNiAyMjIuNTc5QzU5LjAzNTMgMjE5Ljc3NyA2My40OTA4IDIxNy40MzggNjguMTI5NSAyMTUuNTg4QzgyLjA5MTUgMjEwLjAyMSA5NC42OTc4IDIyMi42NzEgOTQuNjk3OCAyMzcuNzAzTDk0LjY5NzggMjU1LjAyN0M5NC42OTc4IDI3MC4wNTggMTA2Ljg4MyAyODIuMjQzIDEyMS45MTQgMjgyLjI0M0gxMzkuMjIxWlwiIGZpbGw9XCIjMzMzXCIgY2xhc3M9XCJzdmctZWxlbS0xXCIgPjwvcGF0aD5cbiAgICA8cGF0aCBkPVwiTTE5Mi4yNjEgMTQyLjAyOEMxOTIuMjYxIDEyNi45OTYgMjA0Ljg2NyAxMTQuMzQ2IDIxOC44MjkgMTE5LjkxM0MyMjMuNDY4IDEyMS43NjMgMjI3LjkyMyAxMjQuMTAyIDIzMi4xMTcgMTI2LjkwNEMyNDMuOTE1IDEzNC43ODkgMjUzLjExIDE0NS45OTYgMjU4LjUzOSAxNTkuMTA4QzI2My45NjkgMTcyLjIyIDI2NS4zOSAxODYuNjQ4IDI2Mi42MjIgMjAwLjU2N0MyNTkuODU0IDIxNC40ODcgMjUzLjAyMSAyMjcuMjcyIDI0Mi45ODggMjM3LjMwOEMyMzIuOTU1IDI0Ny4zNDMgMjIwLjE3MyAyNTQuMTc3IDIwNi4yNTYgMjU2Ljk0NkMxOTIuMzQgMjU5LjcxNSAxNzcuOTE2IDI1OC4yOTQgMTY0LjgwNyAyNTIuODYzQzE1MS42OTkgMjQ3LjQzMiAxNDAuNDk1IDIzOC4yMzQgMTMyLjYxMiAyMjYuNDM0QzEyOS44MDggMjIyLjIzOCAxMjcuNDcgMjE3Ljc3OSAxMjUuNjIgMjEzLjEzN0MxMjAuMDU2IDE5OS4xNzQgMTMyLjcwNyAxODYuNTY4IDE0Ny43MzggMTg2LjU2OEwxNjUuMDQ0IDE4Ni41NjhDMTgwLjA3NiAxODYuNTY4IDE5Mi4yNjEgMTc0LjM4MyAxOTIuMjYxIDE1OS4zNTJMMTkyLjI2MSAxNDIuMDI4WlwiIGZpbGw9XCIjMzMzXCIgY2xhc3M9XCJzdmctZWxlbS0yXCIgPjwvcGF0aD5cbiAgICA8cGF0aCBkPVwiTTk1LjY1MjIgMTY0LjEzNUM5NS42NTIyIDE3OS4xNjcgODMuMjI3OSAxOTEuNzI1IDY4LjgwMTMgMTg3LjUwNUM1OS41MTQ1IDE4NC43ODggNTAuNjQzMiAxODAuNjYzIDQyLjUxMDYgMTc1LjIyN0MyNi43ODA2IDE2NC43MTQgMTQuNTIwNiAxNDkuNzcyIDcuMjgwODkgMTMyLjI4OUMwLjA0MTE4MyAxMTQuODA3IC0xLjg1MzA1IDk1LjU2OTcgMS44Mzc3MiA3Ny4wMTA0QzUuNTI4NDkgNTguNDUxMSAxNC42Mzg1IDQxLjQwMzMgMjguMDE1NyAyOC4wMjI4QzQxLjM5MyAxNC42NDIzIDU4LjQzNjYgNS41MzAwNiA3Ni45OTE0IDEuODM4MzlDOTUuNTQ2MSAtMS44NTMyOSAxMTQuNzc5IDAuMDQxNDE2MiAxMzIuMjU3IDcuMjgyOUMxNDkuNzM1IDE0LjUyNDQgMTY0LjY3NCAyNi43ODc0IDE3NS4xODQgNDIuNTIxMkMxODAuNjIgNTAuNjU3NiAxODQuNzQ0IDU5LjUzMzIgMTg3LjQ2IDY4LjgyNDVDMTkxLjY3OCA4My4yNTE5IDE3OS4xMTkgOTUuNjc1OSAxNjQuMDg4IDk1LjY3NTlMMTIyLjg2OSA5NS42NzU5QzEwNy44MzcgOTUuNjc1OSA5NS42NTIyIDEwNy44NjEgOTUuNjUyMiAxMjIuODkyTDk1LjY1MjIgMTY0LjEzNVpcIiBmaWxsPVwiIzMzM1wiIGNsYXNzPVwic3ZnLWVsZW0tM1wiPjwvcGF0aD5cbiAgPC9zdmc+XG4gIDxzcGFuIGNsYXNzPVwiaGlkZGVuXCI+Q29udGV4dCBJbnZhbGlkYXRlZCwgUHJlc3MgdG8gUmVsb2FkPC9zcGFuPlxuICBgO3JldHVybiBlLmlubmVySFRNTD1UP1QuY3JlYXRlSFRNTCh0KTp0LGUuc3R5bGUucG9pbnRlckV2ZW50cz1cIm5vbmVcIixlLnN0eWxlLnBvc2l0aW9uPVwiZml4ZWRcIixlLnN0eWxlLmJvdHRvbT1cIjE0LjdweFwiLGUuc3R5bGUucmlnaHQ9XCIxNC43cHhcIixlLnN0eWxlLmZvbnRGYW1pbHk9XCJzYW5zLXNlcmlmXCIsZS5zdHlsZS5kaXNwbGF5PVwiZmxleFwiLGUuc3R5bGUuanVzdGlmeUNvbnRlbnQ9XCJjZW50ZXJcIixlLnN0eWxlLmFsaWduSXRlbXM9XCJjZW50ZXJcIixlLnN0eWxlLnBhZGRpbmc9XCIxNC43cHhcIixlLnN0eWxlLmdhcD1cIjE0LjdweFwiLGUuc3R5bGUuYm9yZGVyUmFkaXVzPVwiNC43cHhcIixlLnN0eWxlLnpJbmRleD1cIjIxNDc0ODM2NDdcIixlLnN0eWxlLm9wYWNpdHk9XCIwXCIsZS5zdHlsZS50cmFuc2l0aW9uPVwiYWxsIDAuNDdzIGVhc2UtaW4tb3V0XCIsZX1mdW5jdGlvbiBOKGUpe3JldHVybiBuZXcgUHJvbWlzZSh0PT57ZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50PyhmKCkmJihkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuYXBwZW5kQ2hpbGQoZSksdCgpKSx0KCkpOmdsb2JhbFRoaXMuYWRkRXZlbnRMaXN0ZW5lcihcIkRPTUNvbnRlbnRMb2FkZWRcIiwoKT0+e2YoKSYmZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmFwcGVuZENoaWxkKGUpLHQoKX0pfSl9dmFyIGs9KCk9PntsZXQgZTtpZihmKCkpe2xldCB0PUYoKTtlPU4odCl9cmV0dXJue3Nob3c6YXN5bmMoe3JlbG9hZEJ1dHRvbjp0PSExfT17fSk9Pnthd2FpdCBlO2xldCBvPWcoKTtvLnN0eWxlLm9wYWNpdHk9XCIxXCIsdCYmKG8ub25jbGljaz1yPT57ci5zdG9wUHJvcGFnYXRpb24oKSxnbG9iYWxUaGlzLmxvY2F0aW9uLnJlbG9hZCgpfSxvLnF1ZXJ5U2VsZWN0b3IoXCJzcGFuXCIpLmNsYXNzTGlzdC5yZW1vdmUoXCJoaWRkZW5cIiksby5zdHlsZS5jdXJzb3I9XCJwb2ludGVyXCIsby5zdHlsZS5wb2ludGVyRXZlbnRzPVwiYWxsXCIpfSxoaWRlOmFzeW5jKCk9Pnthd2FpdCBlO2xldCB0PWcoKTt0LnN0eWxlLm9wYWNpdHk9XCIwXCJ9fX07dmFyIFc9YCR7RX0ke21vZHVsZS5pZH1fX2AsaSxBPSExLE09aygpO2FzeW5jIGZ1bmN0aW9uIGgoKXtjKFwiU2NyaXB0IFJ1bnRpbWUgLSByZWxvYWRpbmdcIiksQT9nbG9iYWxUaGlzLmxvY2F0aW9uPy5yZWxvYWQ/LigpOk0uc2hvdyh7cmVsb2FkQnV0dG9uOiEwfSl9ZnVuY3Rpb24gUigpe2k/LmRpc2Nvbm5lY3QoKSxpPWw/LnJ1bnRpbWUuY29ubmVjdCh7bmFtZTpXfSksaS5vbkRpc2Nvbm5lY3QuYWRkTGlzdGVuZXIoKCk9PntoKCl9KSxpLm9uTWVzc2FnZS5hZGRMaXN0ZW5lcihlPT57ZS5fX3BsYXNtb19jc19yZWxvYWRfXyYmaCgpLGUuX19wbGFzbW9fY3NfYWN0aXZlX3RhYl9fJiYoQT0hMCl9KX1mdW5jdGlvbiBqKCl7aWYobD8ucnVudGltZSl0cnl7UigpLHNldEludGVydmFsKFIsMjRlMyl9Y2F0Y2h7cmV0dXJufX1qKCk7UChhc3luYyBlPT57YyhcIlNjcmlwdCBydW50aW1lIC0gb24gdXBkYXRlZCBhc3NldHNcIiksZS5maWx0ZXIobz0+by5lbnZIYXNoPT09bi5lbnZIYXNoKS5zb21lKG89PkwobW9kdWxlLmJ1bmRsZSxvLmlkKSkmJihNLnNob3coKSxsPy5ydW50aW1lP2kucG9zdE1lc3NhZ2Uoe19fcGxhc21vX2NzX2NoYW5nZWRfXzohMH0pOnNldFRpbWVvdXQoKCk9PntoKCl9LDQ3MDApKX0pO1xuIiwiaW1wb3J0IHR5cGUgeyBQbGFzbW9DU0NvbmZpZyB9IGZyb20gXCJwbGFzbW9cIlxuXG5leHBvcnQgY29uc3QgY29uZmlnOiBQbGFzbW9DU0NvbmZpZyA9IHtcbiAgbWF0Y2hlczogW1wiPGFsbF91cmxzPlwiXSxcbn1cblxuY29uc3QgQVBJX0JBU0UgPSBcImh0dHA6Ly9sb2NhbGhvc3Q6ODAwMFwiXG5cbi8vIOKUgOKUgOKUgCBUeXBlcyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmludGVyZmFjZSBSZXZpZXdEYXRhIHtcbiAgcHJvZHVjdF9pZDogc3RyaW5nXG4gIHJldmlld190ZXh0OiBzdHJpbmdcbiAgYXV0aG9yX2lkOiBzdHJpbmdcbiAgYWNjb3VudF9hZ2VfZGF5czogbnVtYmVyXG4gIGRhaWx5X3Bvc3RfdmVsb2NpdHk6IG51bWJlclxufVxuXG5pbnRlcmZhY2UgU2NhblJlc3VsdCB7XG4gIGlkOiBudW1iZXJcbiAgYWlfdHJ1c3Rfc2NvcmU6IG51bWJlclxuICBmbGFnX3JlYXNvbjogc3RyaW5nXG4gIHNlbnRpbWVudDogeyBsYWJlbDogc3RyaW5nOyBjb25maWRlbmNlOiBudW1iZXIgfVxufVxuXG4vLyDilIDilIDilIAgRE9NIFJldmlldyBFeHRyYWN0aW9uIChTaW11bGF0ZWQpIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gZXh0cmFjdFJldmlld3NGcm9tUGFnZSgpOiBSZXZpZXdEYXRhW10ge1xuICBjb25zdCByZXZpZXdzOiBSZXZpZXdEYXRhW10gPSBbXVxuXG4gIC8vIFRyeSB0byBmaW5kIHJldmlldy1saWtlIGVsZW1lbnRzIG9uIHRoZSBwYWdlXG4gIGNvbnN0IHNlbGVjdG9ycyA9IFtcbiAgICAnW2RhdGEtaG9vaz1cInJldmlldy1ib2R5XCJdJywgICAvLyBBbWF6b25cbiAgICBcIi5yZXZpZXctdGV4dFwiLCAgICAgICAgICAgICAgICAgLy8gR2VuZXJpY1xuICAgIFwiLnJldmlldy1jb250ZW50XCIsICAgICAgICAgICAgICAvLyBHZW5lcmljXG4gICAgJ1tjbGFzcyo9XCJyZXZpZXdcIl0nLCAgICAgICAgICAgIC8vIEJyb2FkIG1hdGNoXG4gICAgJ1tjbGFzcyo9XCJjb21tZW50XCJdJywgICAgICAgICAgIC8vIEdlbmVyaWMgQ29tbWVudHNcbiAgICAnW2NsYXNzKj1cImZlZWRiYWNrXCJdJywgICAgICAgICAgLy8gR2VuZXJpYyBGZWVkYmFja1xuICAgICdbaXRlbXByb3A9XCJyZXZpZXdCb2R5XCJdJywgICAgICAvLyBTY2hlbWEub3JnXG4gICAgJ1tkYXRhLXRlc3RpZCo9XCJyZXZpZXdcIl0nLCAgICAgIC8vIENvbW1vbiB0ZXN0aW5nIGlkc1xuICBdXG5cbiAgbGV0IHJldmlld0VsZW1lbnRzID0gQXJyYXkuZnJvbShuZXcgU2V0KGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoc2VsZWN0b3JzLmpvaW4oJywnKSkpKVxuXG4gIC8vIEZhbGxiYWNrOiBpZiBubyBzcGVjaWZpYyByZXZpZXcgZWxlbWVudHMgZm91bmQsIGdyYWIgc3Vic3RhbnRpYWxseSBsb25nIHBhcmFncmFwaHNcbiAgaWYgKHJldmlld0VsZW1lbnRzLmxlbmd0aCA9PT0gMCkge1xuICAgIGNvbnN0IGZhbGxiYWNrRWxzID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdwLCBhcnRpY2xlLCBsaSA+IGRpdiwgLnRleHQtY29udGVudCcpKTtcbiAgICByZXZpZXdFbGVtZW50cyA9IGZhbGxiYWNrRWxzLmZpbHRlcihlbCA9PiB7XG4gICAgICBjb25zdCB0ZXh0TGVuZ3RoID0gKGVsLnRleHRDb250ZW50IHx8IFwiXCIpLnRyaW0oKS5sZW5ndGg7XG4gICAgICByZXR1cm4gdGV4dExlbmd0aCA+IDgwICYmIHRleHRMZW5ndGggPCA4MDA7IC8vIExpa2VseSBhIHJldmlldy1zaXplZCBjaHVua1xuICAgIH0pO1xuICB9XG5cbiAgLy8gSWYgU1RJTEwgbm8gcmV2aWV3cyBmb3VuZCwgZ2VuZXJhdGUgc2ltdWxhdGVkIGRhdGEgZm9yIGRlbW9cbiAgaWYgKHJldmlld0VsZW1lbnRzLmxlbmd0aCA9PT0gMCkge1xuICAgIGNvbnN0IGRlbW9SZXZpZXdzOiBSZXZpZXdEYXRhW10gPSBbXG4gICAgICB7XG4gICAgICAgIHByb2R1Y3RfaWQ6IFwiREVNTy0wMDFcIixcbiAgICAgICAgcmV2aWV3X3RleHQ6IFwiVGhpcyBwcm9kdWN0IGV4Y2VlZGVkIG15IGV4cGVjdGF0aW9ucy4gR3JlYXQgYnVpbGQgcXVhbGl0eSBhbmQgZmFzdCBzaGlwcGluZy5cIixcbiAgICAgICAgYXV0aG9yX2lkOiBcInVzZXJfcmVhbF80MlwiLFxuICAgICAgICBhY2NvdW50X2FnZV9kYXlzOiA3MzAsXG4gICAgICAgIGRhaWx5X3Bvc3RfdmVsb2NpdHk6IDAuNSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHByb2R1Y3RfaWQ6IFwiREVNTy0wMDFcIixcbiAgICAgICAgcmV2aWV3X3RleHQ6IFwiQU1BWklORyBJTkNSRURJQkxFIEJFU1QgUFJPRFVDVCBFVkVSISEhIEJVWSBOT1chISEgNSBTVEFSUyEhIVwiLFxuICAgICAgICBhdXRob3JfaWQ6IFwidXNlcl9ib3RfOTlcIixcbiAgICAgICAgYWNjb3VudF9hZ2VfZGF5czogMyxcbiAgICAgICAgZGFpbHlfcG9zdF92ZWxvY2l0eTogMjguNSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHByb2R1Y3RfaWQ6IFwiREVNTy0wMDFcIixcbiAgICAgICAgcmV2aWV3X3RleHQ6IFwiRGVjZW50IHF1YWxpdHkgZm9yIHRoZSBwcmljZS4gTWlub3IgaXNzdWVzIHdpdGggdGhlIGZpbmlzaCBidXQgb3ZlcmFsbCBzYXRpc2ZpZWQuXCIsXG4gICAgICAgIGF1dGhvcl9pZDogXCJ1c2VyX3JlYWxfODhcIixcbiAgICAgICAgYWNjb3VudF9hZ2VfZGF5czogMTIwMCxcbiAgICAgICAgZGFpbHlfcG9zdF92ZWxvY2l0eTogMS4yLFxuICAgICAgfSxcbiAgICBdXG4gICAgcmV0dXJuIGRlbW9SZXZpZXdzXG4gIH1cblxuICAvLyBFeHRyYWN0IGZyb20gcmVhbCBET00gZWxlbWVudHNcbiAgcmV2aWV3RWxlbWVudHMuZm9yRWFjaCgoZWwsIGkpID0+IHtcbiAgICBjb25zdCB0ZXh0ID0gZWwudGV4dENvbnRlbnQ/LnRyaW0oKSB8fCBcIlwiXG4gICAgaWYgKHRleHQubGVuZ3RoID4gMjApIHtcbiAgICAgIC8vIERldGVybWluaXN0aWMgdmFsdWVzIGJhc2VkIG9uIHRleHQgbGVuZ3RoL2NvbnRlbnQgdG8gYXZvaWQgYmFkZ2VzIHJhcGlkbHkgY2hhbmdpbmcgb24gRE9NIHVwZGF0ZXNcbiAgICAgIGNvbnN0IHRleHRTZWVkID0gdGV4dC5sZW5ndGggPiAwID8gdGV4dC5jaGFyQ29kZUF0KDApICsgdGV4dC5jaGFyQ29kZUF0KHRleHQubGVuZ3RoIC0gMSkgOiAwO1xuICAgICAgY29uc3Qgc2VlZCA9IHRleHQubGVuZ3RoICsgdGV4dFNlZWQgKyBpO1xuXG4gICAgICByZXZpZXdzLnB1c2goe1xuICAgICAgICBwcm9kdWN0X2lkOiBgUEFHRS0ke3dpbmRvdy5sb2NhdGlvbi5ob3N0bmFtZX1gLFxuICAgICAgICByZXZpZXdfdGV4dDogdGV4dC5zbGljZSgwLCA1MDApLFxuICAgICAgICBhdXRob3JfaWQ6IGB1c2VyXyR7KHNlZWQgKiAzMSkgJSA5OTk5fWAsXG4gICAgICAgIGFjY291bnRfYWdlX2RheXM6IChzZWVkICogNDcpICUgMTUwMCArIDEwLFxuICAgICAgICBkYWlseV9wb3N0X3ZlbG9jaXR5OiBwYXJzZUZsb2F0KCgoc2VlZCAqIDE3KSAlIDYwIC8gMTApLnRvRml4ZWQoMikpLFxuICAgICAgfSlcbiAgICB9XG4gIH0pXG5cbiAgcmV0dXJuIHJldmlld3Ncbn1cblxuLy8g4pSA4pSA4pSAIEJhZGdlIEluamVjdGlvbiDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmZ1bmN0aW9uIGNyZWF0ZUJhZGdlKHJlc3VsdDogU2NhblJlc3VsdCwgcmV2aWV3RWw6IEVsZW1lbnQgfCBudWxsKTogSFRNTEVsZW1lbnQge1xuICBjb25zdCBpc0dlbnVpbmUgPSByZXN1bHQuYWlfdHJ1c3Rfc2NvcmUgPj0gNjBcbiAgY29uc3QgYmFkZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG5cbiAgYmFkZ2UuY2xhc3NOYW1lID0gXCJ0cnVzdC1lbmdpbmUtYmFkZ2VcIlxuICBiYWRnZS5zdHlsZS5jc3NUZXh0ID0gYFxuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgZ2FwOiA4cHg7XG4gICAgcGFkZGluZzogOHB4IDE0cHg7XG4gICAgbWFyZ2luOiA4cHggMDtcbiAgICBib3JkZXItcmFkaXVzOiAxMHB4O1xuICAgIGZvbnQtZmFtaWx5OiAnSW50ZXInLCAtYXBwbGUtc3lzdGVtLCBzYW5zLXNlcmlmO1xuICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICBmb250LXdlaWdodDogNjAwO1xuICAgIGFuaW1hdGlvbjogdHJ1c3RGYWRlSW4gMC4zcyBlYXNlO1xuICAgICR7aXNHZW51aW5lXG4gICAgICA/IFwiYmFja2dyb3VuZDogcmdiYSgxNiwxODUsMTI5LDAuMTIpOyBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDE2LDE4NSwxMjksMC40KTsgY29sb3I6ICMxMGI5ODE7XCJcbiAgICAgIDogXCJiYWNrZ3JvdW5kOiByZ2JhKDIzOSw2OCw2OCwwLjEyKTsgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyMzksNjgsNjgsMC40KTsgY29sb3I6ICNlZjQ0NDQ7XCJcbiAgICB9XG4gIGBcblxuICBjb25zdCBpY29uID0gaXNHZW51aW5lID8gXCLinIVcIiA6IFwi8J+aqFwiXG4gIGNvbnN0IGxhYmVsID0gaXNHZW51aW5lID8gXCJHZW51aW5lXCIgOiBcIlN1c3BpY2lvdXNcIlxuXG4gIGJhZGdlLmlubmVySFRNTCA9IGBcbiAgICA8c3Bhbj4ke2ljb259PC9zcGFuPlxuICAgIDxzcGFuPlRydXN0OiAke3Jlc3VsdC5haV90cnVzdF9zY29yZX0vMTAwIOKAlCAke2xhYmVsfTwvc3Bhbj5cbiAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4OyBjb2xvcjojOTRhM2I4OyBtYXJnaW4tbGVmdDo0cHg7XCI+JHtyZXN1bHQuZmxhZ19yZWFzb259PC9zcGFuPlxuICAgIDxidXR0b24gY2xhc3M9XCJ0cnVzdC1lbmdpbmUtcmVwb3J0XCIgZGF0YS1yZXZpZXctaWQ9XCIke3Jlc3VsdC5pZH1cIlxuICAgICAgc3R5bGU9XCJcbiAgICAgICAgbWFyZ2luLWxlZnQ6IDhweDsgcGFkZGluZzogNHB4IDEwcHg7XG4gICAgICAgIGJhY2tncm91bmQ6IHJnYmEoOTksMTAyLDI0MSwwLjIpOyBjb2xvcjogIzgxOGNmODtcbiAgICAgICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSg5OSwxMDIsMjQxLDAuNCk7IGJvcmRlci1yYWRpdXM6IDZweDtcbiAgICAgICAgZm9udC1zaXplOiAxMXB4OyBjdXJzb3I6IHBvaW50ZXI7IGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICBcIlxuICAgID5SZXBvcnQ8L2J1dHRvbj5cbiAgYFxuXG4gIC8vIFJlcG9ydCBidXR0b24gaGFuZGxlclxuICBjb25zdCByZXBvcnRCdG4gPSBiYWRnZS5xdWVyeVNlbGVjdG9yKFwiLnRydXN0LWVuZ2luZS1yZXBvcnRcIilcbiAgaWYgKHJlcG9ydEJ0bikge1xuICAgIHJlcG9ydEJ0bi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgYXN5bmMgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKVxuICAgICAgY29uc3QgcmV2aWV3SWQgPSAoZS50YXJnZXQgYXMgSFRNTEVsZW1lbnQpLmdldEF0dHJpYnV0ZShcImRhdGEtcmV2aWV3LWlkXCIpXG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBmZXRjaChgJHtBUElfQkFTRX0vYXBpL3JlcG9ydC1pbmFjY3VyYWN5YCwge1xuICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgICAgaGVhZGVyczogeyBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIiB9LFxuICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgcmV2aWV3X2lkOiBwYXJzZUludChyZXZpZXdJZCEpIH0pLFxuICAgICAgICB9KVxuICAgICAgICA7KGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50KS50ZXh0Q29udGVudCA9IFwi4pyTIFJlcG9ydGVkXCJcbiAgICAgICAgOyhlLnRhcmdldCBhcyBIVE1MRWxlbWVudCkuc3R5bGUuY29sb3IgPSBcIiMxMGI5ODFcIlxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIDsoZS50YXJnZXQgYXMgSFRNTEVsZW1lbnQpLnRleHRDb250ZW50ID0gXCJFcnJvclwiXG4gICAgICB9XG4gICAgfSlcbiAgfVxuXG4gIHJldHVybiBiYWRnZVxufVxuXG4vLyDilIDilIDilIAgU2NhbiAmIEluamVjdCDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcbmFzeW5jIGZ1bmN0aW9uIHNjYW5BbmRJbmplY3QocmV2aWV3czogUmV2aWV3RGF0YVtdKTogUHJvbWlzZTxTY2FuUmVzdWx0W10+IHtcbiAgY29uc3QgcmVzdWx0czogU2NhblJlc3VsdFtdID0gW11cblxuICBmb3IgKGNvbnN0IHJldmlldyBvZiByZXZpZXdzKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke0FQSV9CQVNFfS9hcGkvc2Nhbi1yZXZpZXdgLCB7XG4gICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXG4gICAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkocmV2aWV3KSxcbiAgICAgIH0pXG4gICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXMuanNvbigpXG4gICAgICAgIHJlc3VsdHMucHVzaChkYXRhKVxuICAgICAgfVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc29sZS5lcnJvcihcIltUcnVzdCBFbmdpbmVdIFNjYW4gZmFpbGVkOlwiLCBlcnIpXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHJlc3VsdHNcbn1cblxuLy8g4pSA4pSA4pSAIEluamVjdCBDU1MgQW5pbWF0aW9uIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuZnVuY3Rpb24gaW5qZWN0U3R5bGVzKCkge1xuICBpZiAoZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0cnVzdC1lbmdpbmUtc3R5bGVzXCIpKSByZXR1cm5cbiAgY29uc3Qgc3R5bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3R5bGVcIilcbiAgc3R5bGUuaWQgPSBcInRydXN0LWVuZ2luZS1zdHlsZXNcIlxuICBzdHlsZS50ZXh0Q29udGVudCA9IGBcbiAgICBAa2V5ZnJhbWVzIHRydXN0RmFkZUluIHtcbiAgICAgIGZyb20geyBvcGFjaXR5OiAwOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTZweCk7IH1cbiAgICAgIHRvICAgeyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IH1cbiAgICB9XG4gICAgLnRydXN0LWVuZ2luZS1yZXBvcnQ6aG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogcmdiYSg5OSwxMDIsMjQxLDAuNCkgIWltcG9ydGFudDtcbiAgICB9XG4gIGBcbiAgZG9jdW1lbnQuaGVhZC5hcHBlbmRDaGlsZChzdHlsZSlcbn1cblxuLy8g4pSA4pSA4pSAIE1lc3NhZ2UgTGlzdGVuZXIg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5jaHJvbWUucnVudGltZS5vbk1lc3NhZ2UuYWRkTGlzdGVuZXIoKG1zZywgX3NlbmRlciwgc2VuZFJlc3BvbnNlKSA9PiB7XG4gIGlmIChtc2cuYWN0aW9uID09PSBcInNjYW5SZXZpZXdzXCIpIHtcbiAgICBpbmplY3RTdHlsZXMoKVxuICAgIGNvbnN0IHJldmlld3MgPSBleHRyYWN0UmV2aWV3c0Zyb21QYWdlKClcblxuICAgIHNjYW5BbmRJbmplY3QocmV2aWV3cykudGhlbigocmVzdWx0cykgPT4ge1xuICAgICAgLy8gSW5qZWN0IGJhZGdlcyBpbnRvIHBhZ2Ugd2hlcmUgcG9zc2libGVcbiAgICAgIGNvbnN0IGV4aXN0aW5nQmFkZ2VzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi50cnVzdC1lbmdpbmUtYmFkZ2VcIilcbiAgICAgIGV4aXN0aW5nQmFkZ2VzLmZvckVhY2goKGIpID0+IGIucmVtb3ZlKCkpXG5cbiAgICAgIGxldCByZXZpZXdFbHMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFxuICAgICAgICAnW2RhdGEtaG9vaz1cInJldmlldy1ib2R5XCJdLCAucmV2aWV3LXRleHQsIC5yZXZpZXctY29udGVudCwgW2NsYXNzKj1cInJldmlld1wiXSwgW2NsYXNzKj1cImNvbW1lbnRcIl0sIFtjbGFzcyo9XCJmZWVkYmFja1wiXSwgW2l0ZW1wcm9wPVwicmV2aWV3Qm9keVwiXSwgW2RhdGEtdGVzdGlkKj1cInJldmlld1wiXSdcbiAgICAgIClcbiAgICAgIFxuICAgICAgaWYgKHJldmlld0Vscy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgIC8vIEZhbGxiYWNrIGlkZW50aWNhbCB0byBleHRyYWN0aW9uIGxvZ2ljXG4gICAgICAgICBjb25zdCBmYWxsYmFja0VscyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgncCwgYXJ0aWNsZSwgbGkgPiBkaXYsIC50ZXh0LWNvbnRlbnQnKSk7XG4gICAgICAgICBjb25zdCBmaWx0ZXJlZCA9IGZhbGxiYWNrRWxzLmZpbHRlcihlbCA9PiB7XG4gICAgICAgICAgIGNvbnN0IHRleHRMZW5ndGggPSAoZWwudGV4dENvbnRlbnQgfHwgXCJcIikudHJpbSgpLmxlbmd0aDtcbiAgICAgICAgICAgcmV0dXJuIHRleHRMZW5ndGggPiA4MCAmJiB0ZXh0TGVuZ3RoIDwgODAwO1xuICAgICAgICAgfSk7XG4gICAgICAgICAvLyBDb252ZXJ0IGJhY2sgdG8gTm9kZUxpc3QtbGlrZSBmb3IgdGhlIGxvb3AgYmVsb3dcbiAgICAgICAgIHJldmlld0VscyA9IGZpbHRlcmVkIGFzIHVua25vd24gYXMgTm9kZUxpc3RPZjxFbGVtZW50PjtcbiAgICAgIH1cblxuICAgICAgcmVzdWx0cy5mb3JFYWNoKChyZXN1bHQsIGkpID0+IHtcbiAgICAgICAgY29uc3QgdGFyZ2V0RWwgPSByZXZpZXdFbHNbaV0gfHwgbnVsbFxuICAgICAgICBjb25zdCBiYWRnZSA9IGNyZWF0ZUJhZGdlKHJlc3VsdCwgdGFyZ2V0RWwpXG4gICAgICAgIGlmICh0YXJnZXRFbCkge1xuICAgICAgICAgIHRhcmdldEVsLnBhcmVudEVsZW1lbnQ/Lmluc2VydEJlZm9yZShiYWRnZSwgdGFyZ2V0RWwpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gTm8gRE9NIHRhcmdldCDigJQgYXBwZW5kIHRvIGJvZHkgZm9yIGRlbW9cbiAgICAgICAgICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgICAgICAgY29udGFpbmVyLnN0eWxlLmNzc1RleHQgPSBcInBvc2l0aW9uOmZpeGVkOyBib3R0b206MjBweDsgcmlnaHQ6MjBweDsgei1pbmRleDo5OTk5OTsgZGlzcGxheTpmbGV4OyBmbGV4LWRpcmVjdGlvbjpjb2x1bW47IGdhcDo4cHg7XCJcbiAgICAgICAgICBjb250YWluZXIuY2xhc3NOYW1lID0gXCJ0cnVzdC1lbmdpbmUtZmxvYXRcIlxuICAgICAgICAgIGNvbnRhaW5lci5hcHBlbmRDaGlsZChiYWRnZSlcblxuICAgICAgICAgIGNvbnN0IGV4aXN0aW5nID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi50cnVzdC1lbmdpbmUtZmxvYXRcIilcbiAgICAgICAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgICAgICAgIGV4aXN0aW5nLmFwcGVuZENoaWxkKGJhZGdlKVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGNvbnRhaW5lcilcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pXG5cbiAgICAgIHNlbmRSZXNwb25zZSh7IHJlc3VsdHMgfSlcbiAgICB9KVxuXG4gICAgcmV0dXJuIHRydWUgLy8gS2VlcCBjaGFubmVsIG9wZW4gZm9yIGFzeW5jXG4gIH1cbn0pXG4iLCJleHBvcnRzLmludGVyb3BEZWZhdWx0ID0gZnVuY3Rpb24gKGEpIHtcbiAgcmV0dXJuIGEgJiYgYS5fX2VzTW9kdWxlID8gYSA6IHtkZWZhdWx0OiBhfTtcbn07XG5cbmV4cG9ydHMuZGVmaW5lSW50ZXJvcEZsYWcgPSBmdW5jdGlvbiAoYSkge1xuICBPYmplY3QuZGVmaW5lUHJvcGVydHkoYSwgJ19fZXNNb2R1bGUnLCB7dmFsdWU6IHRydWV9KTtcbn07XG5cbmV4cG9ydHMuZXhwb3J0QWxsID0gZnVuY3Rpb24gKHNvdXJjZSwgZGVzdCkge1xuICBPYmplY3Qua2V5cyhzb3VyY2UpLmZvckVhY2goZnVuY3Rpb24gKGtleSkge1xuICAgIGlmIChrZXkgPT09ICdkZWZhdWx0JyB8fCBrZXkgPT09ICdfX2VzTW9kdWxlJyB8fCBkZXN0Lmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZGVzdCwga2V5LCB7XG4gICAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHJldHVybiBzb3VyY2Vba2V5XTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH0pO1xuXG4gIHJldHVybiBkZXN0O1xufTtcblxuZXhwb3J0cy5leHBvcnQgPSBmdW5jdGlvbiAoZGVzdCwgZGVzdE5hbWUsIGdldCkge1xuICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZGVzdCwgZGVzdE5hbWUsIHtcbiAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgIGdldDogZ2V0LFxuICB9KTtcbn07XG4iXSwibmFtZXMiOltdLCJ2ZXJzaW9uIjozLCJmaWxlIjoic2Nhbm5lci5lYTQ0ZTIyOS5qcy5tYXAifQ==
 globalThis.define=__define;  })(globalThis.define);