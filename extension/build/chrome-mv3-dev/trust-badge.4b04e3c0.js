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
})({"7rFaY":[function(require,module,exports) {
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
    "entryFilePath": "D:\\trust_engine_hackathon1\\extension\\contents\\trust-badge.ts",
    "bundleId": "afd64e364b04e3c0",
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

},{}],"2qoKc":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "config", ()=>config);
const config = {
    matches: [
        "https://*.amazon.com/*",
        "https://*.amazon.in/*",
        "https://*.amazon.co.uk/*",
        "https://*.flipkart.com/*",
        "https://*.myntra.com/*",
        "https://*.meesho.com/*"
    ],
    run_at: "document_idle"
};
let fadeMode = true // Default to enabled
;
let strictnessLevel = "normal";
// Track already-scanned elements to avoid duplicates
const scannedElementIds = new Set();
let autoScanDebounceTimer = null;
let mutationObserver = null;
let lastUrl = window.location.href;
// Load preferences
chrome.storage?.local?.get([
    "fadeMode",
    "strictnessLevel"
], (result)=>{
    fadeMode = result.fadeMode !== false // Default true
    ;
    strictnessLevel = result.strictnessLevel || "normal";
});
// Listen for preference changes
chrome.storage?.onChanged?.addListener((changes)=>{
    if (changes.fadeMode) {
        fadeMode = changes.fadeMode.newValue !== false;
        // Re-apply all badges with new mode
        document.querySelectorAll("[data-trust-engine-id]").forEach((el)=>{
            const htmlEl = el;
            if (fadeMode) {
                if (htmlEl.dataset.teSuspicious === "true") htmlEl.style.opacity = "0.3";
            } else htmlEl.style.opacity = "1";
        });
    }
    if (changes.strictnessLevel) strictnessLevel = changes.strictnessLevel.newValue || "normal";
});
// \u2500\u2500\u2500 Global Styles \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
function injectGlobalStyles() {
    if (document.getElementById("te-global-styles")) return;
    const style = document.createElement("style");
    style.id = "te-global-styles";
    style.textContent = `
    @keyframes teBadgeFadeIn {
      from { opacity: 0; transform: translateX(-10px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes tePulseGlow {
      0%, 100% { box-shadow: 0 0 4px rgba(0,255,136,0.2); }
      50% { box-shadow: 0 0 12px rgba(0,255,136,0.4); }
    }
    @keyframes teSummarySlide {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes teAutoScanPulse {
      0%, 100% { border-color: rgba(0,212,255,0.2); }
      50% { border-color: rgba(0,212,255,0.6); }
    }
    .te-fade-transition {
      transition: opacity 0.6s ease, max-height 0.4s ease, padding 0.4s ease;
    }
    .te-collapsed {
      max-height: 60px !important;
      overflow: hidden !important;
      position: relative;
    }
    .te-collapsed::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 30px;
      background: linear-gradient(transparent, rgba(20,20,30,0.8));
      pointer-events: none;
    }
    .te-auto-scanning {
      animation: teAutoScanPulse 1.5s ease-in-out infinite;
      border: 1px dashed rgba(0,212,255,0.3);
      border-radius: 4px;
    }
  `;
    document.head.appendChild(style);
}
// \u2500\u2500\u2500 Message Listeners \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
chrome.runtime.onMessage.addListener((message, sender, sendResponse)=>{
    if (message.type === "INJECT_BADGES") {
        injectGlobalStyles();
        const { results, reviews } = message;
        results.forEach((result, index)=>{
            const review = reviews[index];
            if (!review) return;
            const targetEl = document.querySelector(`[data-trust-engine-id="${review.elementId}"]`);
            if (!targetEl) return;
            // Track scanned element
            scannedElementIds.add(review.elementId);
            // Remove existing badge if re-scanning
            const existingBadge = targetEl.querySelector(".te-trust-badge");
            if (existingBadge) existingBadge.remove();
            const existingCollapse = targetEl.querySelector(".te-collapse-toggle");
            if (existingCollapse) existingCollapse.remove();
            // Create and inject badge
            const badge = createBadge({
                elementId: review.elementId,
                trust_score: result.trust_score,
                is_suspicious: result.is_suspicious,
                flag_reason: result.flag_reason,
                detailed_reason: result.detailed_reason || "",
                review_id: result.review_id,
                similarity_score: result.similarity_score || 0,
                is_template_bot: result.is_template_bot || false,
                is_burst_flagged: result.is_burst_flagged || false,
                model_confidence: result.model_confidence || 0,
                image_duplicate_flag: result.image_duplicate_flag || false
            });
            targetEl.style.position = "relative";
            targetEl.classList.add("te-fade-transition");
            targetEl.dataset.teSuspicious = String(result.is_suspicious);
            targetEl.insertBefore(badge, targetEl.firstChild);
            // \u2500\u2500 "The Fade" \u2500\u2500 Visual Diff Mode for Suspicious Reviews
            if (result.is_suspicious && fadeMode) {
                targetEl.style.opacity = "0.3";
                targetEl.classList.add("te-collapsed");
                // Add collapse toggle
                const toggle = document.createElement("div");
                toggle.className = "te-collapse-toggle";
                toggle.style.cssText = `
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 100;
          background: rgba(255,51,102,0.9);
          color: #fff;
          padding: 4px 14px;
          border-radius: 12px;
          font-size: 11px;
          font-family: 'Inter', -apple-system, sans-serif;
          cursor: pointer;
          font-weight: 600;
          letter-spacing: 0.3px;
          backdrop-filter: blur(8px);
          transition: all 0.2s;
        `;
                toggle.textContent = "\u26a0 Flagged \u2014 Show anyway";
                toggle.addEventListener("click", (e)=>{
                    e.stopPropagation();
                    if (targetEl.style.opacity === "0.3") {
                        targetEl.style.opacity = "1";
                        targetEl.classList.remove("te-collapsed");
                        toggle.textContent = "\u26a0 Collapse flagged review";
                        toggle.style.background = "rgba(255,51,102,0.5)";
                    } else {
                        targetEl.style.opacity = "0.3";
                        targetEl.classList.add("te-collapsed");
                        toggle.textContent = "\u26a0 Flagged \u2014 Show anyway";
                        toggle.style.background = "rgba(255,51,102,0.9)";
                    }
                });
                targetEl.appendChild(toggle);
            } else if (!result.is_suspicious) {
                // Genuine review: subtle green glow
                targetEl.style.borderLeft = "3px solid #00ff88";
                targetEl.style.opacity = "1";
            }
        });
        sendResponse({
            success: true,
            injected: results.length
        });
    }
    if (message.type === "INJECT_TRUTH_SUMMARY") {
        injectGlobalStyles();
        injectTruthSummary(message.data);
        sendResponse({
            success: true
        });
    }
    // v3.0: Start/stop auto-scan observer
    if (message.type === "START_AUTO_SCAN") {
        startMutationObserver();
        sendResponse({
            success: true
        });
    }
    if (message.type === "STOP_AUTO_SCAN") {
        stopMutationObserver();
        sendResponse({
            success: true
        });
    }
    return true;
});
// \u2500\u2500\u2500 Platform Detection Helpers \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
/**
 * Detect current platform from URL.
 */ function detectPlatform() {
    const url = window.location.href;
    if (/amazon\.(com|in|co\.uk)/.test(url)) return {
        platform: "amazon",
        productName: document.querySelector("#productTitle")?.textContent?.trim() || document.title.split(":")[0].trim()
    };
    else if (/flipkart\.com/.test(url)) return {
        platform: "flipkart",
        productName: document.querySelector("h1 span[class]")?.textContent?.trim() || document.querySelector('[class*="VU-ZEz"]')?.textContent?.trim() || document.querySelector("h1")?.textContent?.trim() || document.title.split("-")[0].trim()
    };
    else if (/myntra\.com/.test(url)) return {
        platform: "myntra",
        productName: document.querySelector(".pdp-name")?.textContent?.trim() || document.title.split("-")[0].trim()
    };
    else if (/meesho\.com/.test(url)) return {
        platform: "meesho",
        productName: document.querySelector('[class*="ProductDescription"] h1')?.textContent?.trim() || document.querySelector("h1")?.textContent?.trim() || document.title.split("-")[0].trim()
    };
    return {
        platform: "",
        productName: document.title
    };
}
// \u2500\u2500\u2500 MutationObserver Auto-Scan (v3.0) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
/**
 * Detects the platform-specific review container to observe for mutations.
 */ function getReviewContainerSelector() {
    const url = window.location.href;
    if (/amazon\.(com|in|co\.uk)/.test(url)) return '#cm-cr-dp-review-list, #reviewsMedley, [data-hook="top-customer-reviews-widget"]';
    else if (/flipkart\.com/.test(url)) // Flipkart: observe the review list parent or use broad selectors
    return '[class*="review"], [class*="Review"], [class*="col-9"], [class*="lQLKCP"]';
    else if (/myntra\.com/.test(url)) return '[class*="detailed-reviews"], [class*="user-review"], [class*="reviewList"]';
    else if (/meesho\.com/.test(url)) return '[class*="ProductReview"], [class*="review-section"], [class*="ReviewList"]';
    return "main, body";
}
/**
 * Detects new, unscanned review elements using structural matching.
 * v3.0: Uses the exact same multi-tier selector cascades as
 * popup.tsx > scrapeCurrentPage() and lib/scrapers/*.ts.
 */ function findNewReviewElements() {
    const url = window.location.href;
    let allReviewEls = [];
    /** Structural heuristic: check if a div looks like a review card. */ function isReviewCard(el, ratingSelectors) {
        const text = el.textContent?.trim() || "";
        if (text.length < 20 || text.length > 8000) return false;
        if (el.children.length < 2 || el.children.length > 20) return false;
        const hasRating = ratingSelectors.some((s)=>!!el.querySelector(s)) || Array.from(el.querySelectorAll("span, div")).some((c)=>/^[1-5](\.\d)?$/.test(c.textContent?.trim() || "") && c.children.length <= 1);
        const hasText = Array.from(el.querySelectorAll("div, p, span")).some((c)=>{
            const t = c.textContent?.trim() || "";
            return t.length > 20 && t.length < 3000 && c.children.length < 3;
        });
        return hasRating && hasText;
    }
    function dedupeAncestors(candidates) {
        return candidates.filter((c)=>!candidates.some((other)=>c !== other && c.contains(other)));
    }
    /** Find a section heading matching a pattern. */ function findSectionByHeading(pattern, tags = "h1, h2, h3, div[class] > span") {
        for (const h of document.querySelectorAll(tags))if (pattern.test(h.textContent?.trim() || "")) {
            let parent = h.closest("div[class]")?.parentElement || h.parentElement;
            for(let i = 0; i < 3 && parent; i++){
                if (parent.children.length > 3) return parent;
                parent = parent.parentElement;
            }
            return h.parentElement;
        }
        return null;
    }
    if (/amazon\.(com|in|co\.uk|de|fr|ca|co\.jp)/.test(url)) allReviewEls = Array.from(document.querySelectorAll('[data-hook="review"]'));
    else if (/flipkart\.com/.test(url)) {
        const FK_CARD = [
            '[data-testid="review-container"]',
            'div[class*="EPCmJX"]',
            'div[class*="EKFha-"]',
            'div[class*="_27M-vq"]'
        ];
        const FK_RATING = [
            '[class*="XQDdHH"]',
            '[class*="_3LWZlK"]',
            'div[class*="Gc-"] span',
            '[class*="hGSR34"]'
        ];
        for (const sel of FK_CARD){
            const els = document.querySelectorAll(sel);
            if (els.length > 0) {
                allReviewEls = Array.from(els);
                break;
            }
        }
        if (allReviewEls.length === 0) {
            const section = findSectionByHeading(/ratings?\s*[&]\s*reviews?/i);
            if (section) {
                allReviewEls = Array.from(section.querySelectorAll(":scope > div")).filter((el)=>isReviewCard(el, FK_RATING));
                if (allReviewEls.length === 0) allReviewEls = Array.from(section.querySelectorAll(":scope > div > div")).filter((el)=>isReviewCard(el, FK_RATING));
            }
        }
        if (allReviewEls.length === 0) {
            const candidates = [];
            document.querySelectorAll("div[class]").forEach((div)=>{
                if (isReviewCard(div, FK_RATING)) candidates.push(div);
            });
            allReviewEls = dedupeAncestors(candidates);
        }
    } else if (/myntra\.com/.test(url)) {
        const MY_CARD = [
            ".user-review",
            ".detailed-reviews-userReview",
            '[class*="userReview"]',
            '[class*="reviewDetails"]',
            '[class*="review-details"]',
            '[class*="ReviewCard"]'
        ];
        const MY_RATING = [
            ".user-review-starRating",
            '[class*="starRating"]',
            '[class*="star-rating"]',
            '[class*="ratingStar"]'
        ];
        for (const sel of MY_CARD){
            const els = document.querySelectorAll(sel);
            if (els.length > 0) {
                allReviewEls = Array.from(els);
                break;
            }
        }
        if (allReviewEls.length === 0) {
            const section = findSectionByHeading(/customer\s*reviews?|ratings?\s*[&]\s*reviews?/i, "h2, h3, div[class*='detailed-reviews']") || document.querySelector(".detailed-reviews") || document.querySelector('[class*="detailed-reviews"]');
            if (section) {
                const candidates = [];
                section.querySelectorAll("div").forEach((div)=>{
                    const hasRating = MY_RATING.some((s)=>!!div.querySelector(s));
                    const hasText = !!div.querySelector('[class*="reviewText"], [class*="review-body"], [class*="reviewBody"], p');
                    if (hasRating && hasText && div.children.length >= 2 && div.children.length <= 20) candidates.push(div);
                });
                allReviewEls = dedupeAncestors(candidates);
            }
        }
    } else if (/meesho\.com/.test(url)) {
        const ME_CARD = [
            '[class*="ReviewCard"]',
            '[class*="review-card"]',
            '[class*="ProductReview"] > div',
            '[class*="reviewContent"]',
            '[class*="ReviewList"] > div'
        ];
        const ME_RATING = [
            '[class*="star"]',
            '[class*="Star"]',
            '[class*="rating"]',
            '[class*="Rating"]',
            '[class*="Badge"]'
        ];
        for (const sel of ME_CARD){
            const els = document.querySelectorAll(sel);
            if (els.length > 0) {
                allReviewEls = Array.from(els).filter((el)=>(el.textContent?.trim() || "").length > 10 && el.children.length >= 2);
                if (allReviewEls.length > 0) break;
            }
        }
        if (allReviewEls.length === 0) {
            const section = findSectionByHeading(/^product\s*reviews?$|^customer\s*reviews?$/i, "h2, h3, p, span, div");
            if (section) {
                allReviewEls = Array.from(section.querySelectorAll(":scope > div")).filter((el)=>isReviewCard(el, ME_RATING));
                if (allReviewEls.length === 0) allReviewEls = Array.from(section.querySelectorAll(":scope > div > div")).filter((el)=>isReviewCard(el, ME_RATING));
            }
        }
        if (allReviewEls.length === 0) {
            const candidates = [];
            document.querySelectorAll("div[class]").forEach((div)=>{
                if (isReviewCard(div, ME_RATING)) candidates.push(div);
            });
            allReviewEls = dedupeAncestors(candidates);
        }
    }
    // Filter out already-scanned elements
    return allReviewEls.filter((el)=>{
        const existingId = el.getAttribute("data-trust-engine-id");
        return !existingId || !scannedElementIds.has(existingId);
    });
}
/**
 * Scrape a set of new review elements and send them to the backend for analysis.
 * v3.0: Uses platform-aware selectors matching lib/scrapers/*.ts.
 */ async function autoScanNewReviews(newElements) {
    if (newElements.length === 0) return;
    const { platform, productName } = detectPlatform();
    if (!platform) return;
    const url = window.location.href;
    // Platform-specific selector tables (same as popup.tsx consolidated scraper)
    const PLATFORM_SELECTORS = {
        amazon: {
            text: [
                '[data-hook="review-body"]'
            ],
            rating: [
                '[data-hook="review-star-rating"]',
                '[data-hook="cmps-review-star-rating"]'
            ],
            author: [
                ".a-profile-name"
            ],
            verified: [
                '[data-hook="avp-badge"]',
                ".a-color-state"
            ]
        },
        flipkart: {
            text: [
                '[class*="ZmyHeo"]',
                'div[class*="t-ZTKy"]',
                '[class*="qwjRop"]',
                '[class*="_6K-7Co"]'
            ],
            rating: [
                '[class*="XQDdHH"]',
                '[class*="_3LWZlK"]',
                'div[class*="Gc-"] span',
                '[class*="hGSR34"]'
            ],
            author: [
                '[class*="_2sc7ZR"]',
                'p[class*="_2sc7ZR"]',
                '[class*="_2NsLpG"]'
            ],
            verified: [
                '[class*="o9Xx3p"]',
                '[class*="certified"]',
                '[class*="Certified"]',
                '[class*="Verified"]'
            ]
        },
        myntra: {
            text: [
                ".user-review-body",
                ".user-review-reviewTextWrapper",
                '[class*="reviewText"]',
                '[class*="review-body"]',
                '[class*="reviewBody"]'
            ],
            rating: [
                ".user-review-starRating",
                '[class*="starRating"]',
                '[class*="star-rating"]',
                '[class*="ratingStar"]'
            ],
            author: [
                ".user-review-left .user-review-userInfo",
                '[class*="userName"]',
                '[class*="user-name"]',
                '[class*="reviewerName"]'
            ],
            verified: []
        },
        meesho: {
            text: [
                '[class*="ReviewText"]',
                '[class*="review-text"]',
                '[class*="Comment"]',
                '[class*="comment"]',
                '[class*="reviewContent"] p',
                'p[class*="Text"]'
            ],
            rating: [
                '[class*="RatingCount"]',
                '[class*="star-rating"]',
                '[class*="StarRating"]',
                '[class*="Badge"]',
                '[class*="rating"] span:first-child'
            ],
            author: [
                '[class*="ReviewerName"]',
                '[class*="reviewer-name"]',
                '[class*="userName"]',
                '[class*="UserName"]',
                '[class*="Name"]'
            ],
            verified: []
        }
    };
    const selectors = PLATFORM_SELECTORS[platform] || PLATFORM_SELECTORS.amazon;
    const reviews = [];
    newElements.forEach((el, i)=>{
        const uniqueId = `te-auto-${Date.now()}-${i}`;
        el.setAttribute("data-trust-engine-id", uniqueId);
        // Text: platform-aware selectors \u2192 structural fallback
        let text = "";
        for (const sel of selectors.text){
            const t = el.querySelector(sel)?.textContent?.trim();
            if (t && t.length > 5) {
                text = t;
                break;
            }
        }
        if (!text) text = Array.from(el.querySelectorAll("div, p, span")).filter((e)=>e.children.length < 3).map((e)=>e.textContent?.trim() || "").filter((t)=>t.length > 10 && t.length < 3000).sort((a, b)=>b.length - a.length)[0] || "";
        // Author: platform-aware selectors \u2192 structural fallback
        let author = "Anonymous";
        for (const sel of selectors.author){
            const at = el.querySelector(sel)?.textContent?.trim();
            if (at && at.length > 1 && at.length < 60 && !/^\d/.test(at) && !/^(READ|Helpful|Report|Yes|No|ago|day|month|Product)/i.test(at)) {
                author = at;
                break;
            }
        }
        // Star rating: platform-aware selectors \u2192 numeric fallback \u2192 star count
        let starRating = 3;
        for (const sel of selectors.rating){
            const rt = el.querySelector(sel)?.textContent?.trim();
            if (rt) {
                const parsed = parseFloat(rt.match(/[\d.]+/)?.[0] || "");
                if (parsed >= 1 && parsed <= 5) {
                    starRating = parsed;
                    break;
                }
            }
        }
        if (starRating === 3) for (const c of el.querySelectorAll("span, div")){
            const t = c.textContent?.trim() || "";
            if (/^[1-5](\.\d)?$/.test(t) && c.children.length <= 1) {
                starRating = parseFloat(t);
                break;
            }
        }
        if (starRating === 3) {
            const filledStars = el.querySelectorAll('[class*="star"][class*="filled"], [class*="Star"][class*="active"], svg[fill="currentColor"]');
            if (filledStars.length > 0 && filledStars.length <= 5) starRating = filledStars.length;
        }
        // Verified
        const isVerified = selectors.verified.length > 0 && selectors.verified.some((sel)=>!!el.querySelector(sel)?.textContent?.toLowerCase().includes("verified"));
        // Image URLs
        const imageUrls = [];
        el.querySelectorAll("img").forEach((img)=>{
            const src = img.src;
            if (src && !src.includes("avatar") && !src.includes("icon") && !src.includes("profile") && !src.includes("star") && !src.includes("sprite") && !src.includes("logo")) imageUrls.push(src);
        });
        if (text.length > 0) reviews.push({
            text,
            author,
            starRating,
            isVerified,
            elementId: uniqueId,
            imageUrls
        });
    });
    if (reviews.length === 0) return;
    // Show auto-scan indicator
    const indicator = showAutoScanIndicator(reviews.length);
    try {
        // Get strictness from storage
        const stored = await new Promise((resolve)=>{
            chrome.storage?.local?.get([
                "strictnessLevel"
            ], resolve);
        });
        const strictness = stored?.strictnessLevel || "normal";
        // Send to backend
        const response = await fetch("http://localhost:8000/api/scan-review", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                product_name: productName,
                platform,
                product_url: url.split("?")[0],
                strictness,
                reviews: reviews.map((r)=>({
                        text: r.text,
                        author: r.author,
                        star_rating: r.starRating,
                        is_verified: r.isVerified,
                        avg_review_length: r.text.length,
                        image_urls: r.imageUrls || []
                    }))
            })
        });
        if (response.ok) {
            const data = await response.json();
            // Inject badges for the new reviews
            data.results.forEach((result, index)=>{
                const review = reviews[index];
                if (!review) return;
                scannedElementIds.add(review.elementId);
                const targetEl = document.querySelector(`[data-trust-engine-id="${review.elementId}"]`);
                if (!targetEl) return;
                targetEl.classList.remove("te-auto-scanning");
                const badge = createBadge({
                    elementId: review.elementId,
                    trust_score: result.trust_score,
                    is_suspicious: result.is_suspicious,
                    flag_reason: result.flag_reason,
                    detailed_reason: result.detailed_reason || "",
                    review_id: result.review_id,
                    similarity_score: result.similarity_score || 0,
                    is_template_bot: result.is_template_bot || false,
                    is_burst_flagged: result.is_burst_flagged || false,
                    model_confidence: result.model_confidence || 0,
                    image_duplicate_flag: result.image_duplicate_flag || false
                });
                targetEl.style.position = "relative";
                targetEl.classList.add("te-fade-transition");
                targetEl.dataset.teSuspicious = String(result.is_suspicious);
                targetEl.insertBefore(badge, targetEl.firstChild);
                if (result.is_suspicious && fadeMode) {
                    targetEl.style.opacity = "0.3";
                    targetEl.classList.add("te-collapsed");
                } else if (!result.is_suspicious) {
                    targetEl.style.borderLeft = "3px solid #00ff88";
                    targetEl.style.opacity = "1";
                }
            });
            updateAutoScanIndicator(indicator, data.results.length, "success");
        }
    } catch (err) {
        console.error("[Trust Engine Auto-Scan] Error:", err);
        updateAutoScanIndicator(indicator, 0, "error");
    }
}
/**
 * Show a small toast-like indicator during auto-scan.
 */ function showAutoScanIndicator(count) {
    let indicator = document.getElementById("te-auto-scan-indicator");
    if (!indicator) {
        indicator = document.createElement("div");
        indicator.id = "te-auto-scan-indicator";
        indicator.style.cssText = `
      position: fixed; bottom: 20px; right: 20px; z-index: 99999;
      background: rgba(15,15,20,0.95); backdrop-filter: blur(12px);
      border: 1px solid rgba(0,212,255,0.3); border-radius: 12px;
      padding: 12px 18px; font-family: 'Inter', -apple-system, sans-serif;
      font-size: 12px; color: #e0e0e0; display: flex; align-items: center;
      gap: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.4);
      animation: teSummarySlide 0.3s ease;
    `;
        document.body.appendChild(indicator);
    }
    indicator.innerHTML = `
    <span style="font-size:16px;">\ud83d</span>
    <span>Auto-scanning <strong style="color:#00d4ff">${count}</strong> new reviews...</span>
  `;
    return indicator;
}
function updateAutoScanIndicator(indicator, count, status) {
    if (status === "success") indicator.innerHTML = `
      <span style="font-size:16px;">\u2705</span>
      <span>Auto-scanned <strong style="color:#00ff88">${count}</strong> reviews</span>
    `;
    else indicator.innerHTML = `
      <span style="font-size:16px;">\u26a0\ufe0f</span>
      <span style="color:#ff6688">Auto-scan failed \u2014 backend may be offline</span>
    `;
    setTimeout(()=>indicator.remove(), 3000);
}
/**
 * Start the MutationObserver to watch for new review DOM nodes.
 */ function startMutationObserver() {
    if (mutationObserver) return; // Already running
    injectGlobalStyles();
    const containerSelector = getReviewContainerSelector();
    const containers = document.querySelectorAll(containerSelector);
    const target = containers[0] || document.body;
    mutationObserver = new MutationObserver((mutations)=>{
        let hasNewNodes = false;
        for (const mutation of mutations){
            if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
                for (const node of mutation.addedNodes)if (node instanceof HTMLElement && !node.getAttribute("data-trust-engine-id")) {
                    hasNewNodes = true;
                    break;
                }
            }
            if (hasNewNodes) break;
        }
        if (hasNewNodes) {
            // v3.0: Debounce 1.2s (Flipkart/Meesho need slightly longer to render)
            if (autoScanDebounceTimer) clearTimeout(autoScanDebounceTimer);
            autoScanDebounceTimer = setTimeout(()=>{
                const newElements = findNewReviewElements();
                if (newElements.length > 0) {
                    console.log(`[Trust Engine] Auto-scan detected ${newElements.length} new reviews`);
                    autoScanNewReviews(newElements);
                }
            }, 1200);
        }
    });
    mutationObserver.observe(target, {
        childList: true,
        subtree: true
    });
    console.log("[Trust Engine] MutationObserver auto-scan started");
}
function stopMutationObserver() {
    if (mutationObserver) {
        mutationObserver.disconnect();
        mutationObserver = null;
        console.log("[Trust Engine] MutationObserver auto-scan stopped");
    }
}
// \u2500\u2500\u2500 SPA Navigation Detection (v3.0) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// Detects URL changes (e.g. Flipkart pagination, Meesho SPA navigation)
// and restarts the observer for the new page context.
function onUrlChange() {
    const currentUrl = window.location.href;
    if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;
        console.log("[Trust Engine] URL change detected, resetting auto-scan");
        scannedElementIds.clear();
        stopMutationObserver();
        setTimeout(()=>startMutationObserver(), 2000);
    }
}
// Listen for both popstate (back/forward) and pushState/replaceState
window.addEventListener("popstate", onUrlChange);
const originalPushState = history.pushState;
const originalReplaceState = history.replaceState;
history.pushState = function(...args) {
    originalPushState.apply(this, args);
    onUrlChange();
};
history.replaceState = function(...args) {
    originalReplaceState.apply(this, args);
    onUrlChange();
};
// \u2500\u2500\u2500 Auto-start MutationObserver \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// Start auto-scan after a short delay to let the page fully render
setTimeout(()=>{
    startMutationObserver();
}, 2000);
// \u2500\u2500\u2500 Badge Creation \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
/**
 * Create a Trust Badge DOM element \u2014 v3.1 with detailed explainability.
 *
 * Genuine: Compact emerald badge "\u2713 AI Verified Genuine"
 * Suspicious: Prominent crimson card with full detailed_reason paragraph
 */ function createBadge(data) {
    const badge = document.createElement("div");
    badge.className = "te-trust-badge";
    const isGenuine = !data.is_suspicious;
    const scorePercent = Math.round(data.trust_score * 100);
    // Build extra tags
    let extraTags = "";
    if (data.is_template_bot) extraTags += `<span style="background:rgba(255,170,0,0.15);color:#ffaa00;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">\ud83d TEMPLATE BOT</span>`;
    if (data.is_burst_flagged) extraTags += `<span style="background:rgba(138,43,226,0.15);color:#aa66ff;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">\u26a1 BURST</span>`;
    if (data.image_duplicate_flag) extraTags += `<span style="background:rgba(255,69,0,0.15);color:#ff6600;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">\ud83d IMG DUPE</span>`;
    // \u2500\u2500 Build the detailed reason card \u2014 ALWAYS VISIBLE for both types \u2500\u2500
    let detailCard = "";
    if (data.detailed_reason) {
        if (!isGenuine) // Suspicious: red-themed detail card
        detailCard = `
        <div class="te-detail-card" style="
          width: 100%;
          display: flex;
          flex-direction: column;
          padding: 10px 14px;
          margin-top: 8px;
          border-radius: 6px;
          border: 1px solid rgba(220, 50, 80, 0.25);
          background: rgba(255, 51, 102, 0.06);
          position: relative;
          overflow: hidden;
        ">
          <div style="
            position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
            background: linear-gradient(180deg, #ff3366, #ff6644);
            border-radius: 3px 0 0 3px;
          "></div>
          <div style="
            font-weight: 700;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #cc2952;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding-left: 6px;
          ">\u26a0\ufe0f AI Analysis \u2014 Why This Was Flagged</div>
          <p style="
            margin: 0;
            font-size: 12px;
            line-height: 1.6;
            color: #8b2040;
            padding-left: 6px;
          ">${data.detailed_reason}</p>
        </div>
      `;
        else // Genuine: green-themed detail card
        detailCard = `
        <div class="te-detail-card" style="
          width: 100%;
          display: flex;
          flex-direction: column;
          padding: 10px 14px;
          margin-top: 8px;
          border-radius: 6px;
          border: 1px solid rgba(0, 180, 100, 0.2);
          background: rgba(0, 255, 136, 0.05);
          position: relative;
          overflow: hidden;
        ">
          <div style="
            position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
            background: linear-gradient(180deg, #00ff88, #00d4ff);
            border-radius: 3px 0 0 3px;
          "></div>
          <div style="
            font-weight: 700;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #0a8a46;
            margin-bottom: 6px;
            display: flex;
            align-items: center;
            gap: 6px;
            padding-left: 6px;
          ">\ud83d AI Analysis \u2014 Why This Is Genuine</div>
          <p style="
            margin: 0;
            font-size: 12px;
            line-height: 1.6;
            color: #1a6b3f;
            padding-left: 6px;
          ">${data.detailed_reason}</p>
        </div>
      `;
    }
    badge.innerHTML = `
    <style>
      .te-trust-badge {
        width: 100%;
        display: flex;
        flex-direction: column;
        padding: 10px 14px;
        margin: 8px 0;
        border-radius: 8px;
        font-family: 'Inter', -apple-system, sans-serif;
        font-size: 13px;
        line-height: 1.4;
        animation: teBadgeFadeIn 0.4s ease;
        border-left: 4px solid;
        z-index: 50;
        position: relative;
        box-sizing: border-box;
        ${isGenuine ? `background: linear-gradient(90deg, rgba(0,255,136,0.08), rgba(0,255,136,0.02));
             border-left-color: #00ff88;
             color: #1a7a4a;` : `background: linear-gradient(90deg, rgba(255,51,102,0.08), rgba(255,51,102,0.02));
             border-left-color: #ff3366;
             color: #a83252;`}
      }
      .te-trust-badge .te-top-row {
        display: flex; align-items: center; gap: 8px; width: 100%;
      }
      .te-trust-badge .te-icon { font-size: 18px; flex-shrink: 0; }
      .te-trust-badge .te-content { flex: 1; min-width: 0; }
      .te-trust-badge .te-label { font-weight: 700; font-size: 13px; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
      .te-trust-badge .te-reason { font-size: 11px; opacity: 0.85; margin-top: 3px; line-height: 1.3; }
      .te-trust-badge .te-score-block { flex-shrink: 0; text-align: right; }
      .te-trust-badge .te-score {
        font-weight: 800; font-size: 14px;
        ${isGenuine ? "color: #00cc6a;" : "color: #ff3366;"}
      }
      .te-trust-badge .te-confidence {
        font-size: 9px; color: #888; display: block; text-align: right;
      }
      .te-trust-badge .te-actions {
        display: flex; align-items: center; gap: 6px; margin-top: 6px;
      }
      .te-trust-badge .te-report-btn {
        background: none; border: 1px solid rgba(128,128,128,0.3);
        border-radius: 4px; padding: 2px 6px; font-size: 10px;
        color: #888; cursor: pointer; transition: all 0.2s;
        font-family: 'Inter', -apple-system, sans-serif;
      }
      .te-trust-badge .te-report-btn:hover {
        border-color: #ffaa00; color: #ffaa00;
      }
    </style>
    <div class="te-top-row">
      <span class="te-icon">${isGenuine ? "\u2705" : "\uD83D\uDEA8"}</span>
      <div class="te-content">
        <div class="te-label">
          ${isGenuine ? "\u2713 AI Verified Genuine" : "\u26a0 Suspicious Review"}
          ${extraTags}
        </div>
        ${!isGenuine ? `<div class="te-reason">${data.flag_reason}</div>` : ""}
      </div>
      <div class="te-score-block">
        <span class="te-score">${scorePercent}%</span>
        <span class="te-confidence">conf: ${Math.round(data.model_confidence * 100)}%</span>
      </div>
    </div>
    ${detailCard}
    <div class="te-actions">
      <button class="te-report-btn" data-review-id="${data.review_id}">Report</button>
    </div>
  `;
    // Report button handler
    const reportBtn = badge.querySelector(".te-report-btn");
    if (reportBtn) reportBtn.addEventListener("click", async (e)=>{
        e.stopPropagation();
        try {
            const response = await fetch(`http://localhost:8000/api/reviews/${data.review_id}/report`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                }
            });
            if (response.ok) {
                reportBtn.textContent = "Reported \u2713";
                reportBtn.style.color = "#00ff88";
                reportBtn.style.borderColor = "#00ff88";
                reportBtn.disabled = true;
            }
        } catch  {
            reportBtn.textContent = "Failed";
            reportBtn.style.color = "#ff3366";
        }
    });
    return badge;
}
/**
 * Inject the Truth Summary banner at the top of the reviews section.
 */ function injectTruthSummary(data) {
    // Remove existing summary
    const existing = document.getElementById("te-truth-summary");
    if (existing) existing.remove();
    const banner = document.createElement("div");
    banner.id = "te-truth-summary";
    banner.style.cssText = `
    background: linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,200,255,0.06));
    border: 1px solid rgba(0,255,136,0.2);
    border-radius: 12px;
    padding: 16px 20px;
    margin: 16px 0;
    font-family: 'Inter', -apple-system, sans-serif;
    animation: teSummarySlide 0.5s ease;
    position: relative;
  `;
    const filteredPct = data.total_reviews > 0 ? Math.round(data.suspicious_count / data.total_reviews * 100) : 0;
    banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <span style="font-size:20px;">\ud83d\ufe0f</span>
      <span style="font-weight:800;font-size:14px;color:#00cc6a;">Trust Engine AI Summary</span>
      <span style="font-size:10px;background:rgba(0,255,136,0.15);color:#00cc6a;padding:2px 8px;border-radius:10px;font-weight:600;">
        ${filteredPct}% filtered
      </span>
    </div>
    <p style="font-size:13px;line-height:1.6;color:#333;margin:0;">
      ${data.summary}
    </p>
    <div style="display:flex;gap:16px;margin-top:10px;font-size:11px;color:#888;">
      <span>\ud83d ${data.total_reviews} total reviews</span>
      <span>\u2705 ${data.genuine_count} genuine</span>
      <span>\ud83d ${data.suspicious_count} suspicious</span>
    </div>
    <button id="te-dismiss-summary" style="
      position:absolute;top:8px;right:12px;background:none;border:none;
      color:#888;font-size:16px;cursor:pointer;padding:4px;
    ">\u2715</button>
  `;
    // Dismiss button
    banner.querySelector("#te-dismiss-summary")?.addEventListener("click", ()=>{
        banner.style.animation = "none";
        banner.style.opacity = "0";
        banner.style.transform = "translateY(-10px)";
        banner.style.transition = "all 0.3s ease";
        setTimeout(()=>banner.remove(), 300);
    });
    // Find the reviews section and inject at top
    const reviewsSection = document.querySelector("#cm-cr-dp-review-list") || // Amazon
    document.querySelector('[class*="ProductReview"]') || // Meesho
    document.querySelector('[class*="reviews"]') || // Flipkart
    document.querySelector('[class*="review"]') || // Generic
    document.querySelector("main");
    if (reviewsSection) reviewsSection.insertBefore(banner, reviewsSection.firstChild);
    else document.body.insertBefore(banner, document.body.firstChild);
}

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

},{}]},["7rFaY","2qoKc"], "2qoKc", "parcelRequiree51a")

//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUksSUFBRSxXQUFXLFNBQVMsUUFBTSxFQUFFO0FBQUMsSUFBSSxJQUFFLElBQUksV0FBVyxTQUFTLE9BQUssQ0FBQztBQUFFLElBQUksSUFBRSxJQUFJLElBQUksSUFBRyxJQUFFLENBQUEsSUFBRyxFQUFFLElBQUksSUFBRyxJQUFFLEVBQUUsT0FBTyxDQUFBLElBQUcsRUFBRSxXQUFXLFNBQU8sRUFBRSxTQUFTLE1BQU0sSUFBSSxDQUFBLElBQUcsRUFBRSxNQUFNLE1BQU0sT0FBTyxDQUFDLEdBQUUsQ0FBQyxHQUFFLEVBQUUsR0FBSSxDQUFBLENBQUMsQ0FBQyxFQUFFLEdBQUMsR0FBRSxDQUFBLEdBQUcsQ0FBQztBQUFHLElBQUksSUFBRSxFQUFFLGNBQWEsSUFBRSxJQUFJLEVBQUUsZ0JBQWMsSUFBSSxZQUFVLFFBQU8sSUFBRTtBQUFJLElBQUksSUFBRSxDQUFDLElBQUUsRUFBRSxFQUFDLEdBQUcsSUFBSSxRQUFRLElBQUksRUFBRSxPQUFPLElBQUcsUUFBTztBQUFHLElBQUksSUFBRSxDQUFDLEdBQUcsSUFBSSxRQUFRLE1BQU0scUJBQWtCLE9BQU8sSUFBRyxRQUFPLElBQUcsSUFBRSxDQUFDLEdBQUcsSUFBSSxFQUFFLHdCQUFvQixJQUFHLElBQUUsQ0FBQyxHQUFHLElBQUksRUFBRSx3QkFBb0IsSUFBRyxJQUFFLEdBQUUsSUFBRSxDQUFDLEdBQUcsSUFBSSxPQUFLLEVBQUUsQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDLEtBQUk7QUFBRyxJQUFJLElBQUU7SUFBQyxtQkFBa0I7SUFBSyxnQkFBZTtJQUFNLFdBQVU7SUFBTSxZQUFXO1FBQUM7S0FBaUI7SUFBQyxRQUFPO0lBQVksUUFBTztJQUFLLGlCQUFnQjtJQUFtRSxZQUFXO0lBQW1CLFdBQVU7SUFBbUIsV0FBVTtJQUFRLFVBQVM7SUFBTSxjQUFhO0FBQUk7QUFBRSxPQUFPLE9BQU8sZ0JBQWMsRUFBRTtBQUFTLFdBQVcsVUFBUTtJQUFDLE1BQUssRUFBRTtJQUFDLEtBQUk7UUFBQyxTQUFRLEVBQUU7SUFBTztBQUFDO0FBQUUsSUFBSSxJQUFFLE9BQU8sT0FBTztBQUFPLFNBQVMsRUFBRSxDQUFDO0lBQUUsRUFBRSxLQUFLLElBQUksRUFBQyxJQUFHLElBQUksQ0FBQyxNQUFJO1FBQUMsTUFBSyxPQUFPLE9BQU8sT0FBTyxDQUFDLEVBQUU7UUFBQyxrQkFBaUIsRUFBRTtRQUFDLG1CQUFrQixFQUFFO1FBQUMsUUFBTyxTQUFTLENBQUM7WUFBRSxJQUFJLENBQUMsaUJBQWlCLEtBQUssS0FBRyxZQUFXO1FBQUU7UUFBRSxTQUFRLFNBQVMsQ0FBQztZQUFFLElBQUksQ0FBQyxrQkFBa0IsS0FBSztRQUFFO0lBQUMsR0FBRSxPQUFPLE9BQU8sT0FBTyxDQUFDLEVBQUUsR0FBQyxLQUFLO0FBQUM7QUFBQyxPQUFPLE9BQU8sU0FBTztBQUFFLE9BQU8sT0FBTyxVQUFRLENBQUM7QUFBRSxJQUFJLElBQUUsV0FBVyxXQUFTLFdBQVcsVUFBUTtBQUFLLFNBQVM7SUFBSSxPQUFNLENBQUMsRUFBRSxRQUFNLEVBQUUsU0FBTyxZQUFVLGNBQVksRUFBRTtBQUFJO0FBQUMsU0FBUztJQUFJLE9BQU8sRUFBRSxRQUFNLFNBQVM7QUFBSTtBQUFDLElBQUksSUFBRTtBQUEyQixTQUFTLEVBQUUsQ0FBQyxFQUFDLENBQUM7SUFBRSxJQUFHLEVBQUMsU0FBUSxDQUFDLEVBQUMsR0FBQztJQUFFLE9BQU8sSUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsR0FBQyxDQUFDO0FBQUM7QUFBQyxTQUFTLEVBQUUsSUFBRSxHQUFHO0lBQUUsSUFBSSxJQUFFO0lBQUksT0FBTSxDQUFDLEVBQUUsRUFBRSxVQUFRLFNBQVMsYUFBVyxZQUFVLENBQUMsOEJBQThCLEtBQUssS0FBRyxRQUFNLEtBQUssR0FBRyxFQUFFLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDO0FBQUE7QUFBQyxTQUFTLEVBQUUsQ0FBQztJQUFFLE9BQU8sRUFBRSxXQUFTLFlBQVUsRUFBRSw4QkFBNEIsRUFBRTtBQUFRO0FBQUMsU0FBUyxFQUFFLENBQUM7SUFBRSxJQUFHLE9BQU8sV0FBVyxZQUFVLEtBQUk7SUFBTyxJQUFJLElBQUUsSUFBSSxVQUFVO0lBQUssT0FBTyxFQUFFLGlCQUFpQixXQUFVLGVBQWUsQ0FBQztRQUFFLElBQUksSUFBRSxLQUFLLE1BQU0sRUFBRTtRQUFNLElBQUcsRUFBRSxTQUFPLFlBQVUsTUFBTSxFQUFFLEVBQUUsU0FBUSxFQUFFLFNBQU8sU0FBUSxLQUFJLElBQUksS0FBSyxFQUFFLFlBQVksS0FBSztZQUFDLElBQUksSUFBRSxFQUFFLGFBQVcsRUFBRTtZQUFNLEVBQUUsOEJBQTRCLEVBQUUsVUFBUSxDQUFDO0FBQ2hnRSxDQUFDLEdBQUMsSUFBRSxDQUFDOztBQUVMLENBQUMsR0FBQyxFQUFFLE1BQU0sS0FBSyxDQUFDO0FBQ2hCLENBQUM7UUFBRTtJQUFDLElBQUcsRUFBRSxpQkFBaUIsU0FBUSxJQUFHLEVBQUUsaUJBQWlCLFFBQU87UUFBSyxFQUFFLENBQUMscURBQXFELEVBQUUsRUFBRSxjQUFjLENBQUM7SUFBQyxJQUFHLEVBQUUsaUJBQWlCLFNBQVE7UUFBSyxFQUFFLENBQUMsb0VBQW9FLEVBQUUsRUFBRSxjQUFjLENBQUM7SUFBQyxJQUFHO0FBQUM7QUFBQyxJQUFJLElBQUU7QUFBcUIsU0FBUztJQUFJLElBQUksSUFBRSxXQUFXLFFBQVE7SUFBYSxJQUFHLE9BQU8sSUFBRSxLQUFJO0lBQU8sSUFBSSxJQUFFLFNBQVMsY0FBYywrQkFBK0IsU0FBUyxNQUFNLE1BQUssSUFBRSxJQUFFLENBQUMsQ0FBQyxHQUFHLFNBQU8sRUFBRSxDQUFDLFFBQVEsTUFBSyxNQUFJLEtBQUs7SUFBRSxPQUFPLE9BQU8sSUFBRSxNQUFJLEVBQUUsYUFBYSxLQUFHLENBQUMsYUFBYSxFQUFFLEVBQUUsQ0FBQyxFQUFDO1FBQUMsWUFBVyxDQUFBLElBQUc7SUFBQyxLQUFHLEtBQUs7QUFBQztBQUFDLElBQUksSUFBRTtBQUFJLFNBQVM7SUFBSSxPQUFPLFNBQVMsZUFBZTtBQUFFO0FBQUMsU0FBUztJQUFJLE9BQU0sQ0FBQztBQUFHO0FBQUMsU0FBUztJQUFJLElBQUksSUFBRSxTQUFTLGNBQWM7SUFBTyxFQUFFLEtBQUc7SUFBRSxJQUFJLElBQUUsQ0FBQzs7S0FFbHRCLEVBQUUsRUFBRTs7Ozs7OztLQU9KLEVBQUUsRUFBRTs7Ozs7Ozs7Ozs7Ozs7O0tBZUosRUFBRSxFQUFFOzs7O0tBSUosRUFBRSxFQUFFOzs7O0tBSUosRUFBRSxFQUFFOzs7O0tBSUosRUFBRSxFQUFFOzs7Ozs7Ozs7Ozs7RUFZUCxDQUFDO0lBQUMsT0FBTyxFQUFFLFlBQVUsSUFBRSxFQUFFLFdBQVcsS0FBRyxHQUFFLEVBQUUsTUFBTSxnQkFBYyxRQUFPLEVBQUUsTUFBTSxXQUFTLFNBQVEsRUFBRSxNQUFNLFNBQU8sVUFBUyxFQUFFLE1BQU0sUUFBTSxVQUFTLEVBQUUsTUFBTSxhQUFXLGNBQWEsRUFBRSxNQUFNLFVBQVEsUUFBTyxFQUFFLE1BQU0saUJBQWUsVUFBUyxFQUFFLE1BQU0sYUFBVyxVQUFTLEVBQUUsTUFBTSxVQUFRLFVBQVMsRUFBRSxNQUFNLE1BQUksVUFBUyxFQUFFLE1BQU0sZUFBYSxTQUFRLEVBQUUsTUFBTSxTQUFPLGNBQWEsRUFBRSxNQUFNLFVBQVEsS0FBSSxFQUFFLE1BQU0sYUFBVyx5QkFBd0I7QUFBQztBQUFDLFNBQVMsRUFBRSxDQUFDO0lBQUUsT0FBTyxJQUFJLFFBQVEsQ0FBQTtRQUFJLFNBQVMsa0JBQWlCLENBQUEsT0FBTSxDQUFBLFNBQVMsZ0JBQWdCLFlBQVksSUFBRyxHQUFFLEdBQUcsR0FBRSxJQUFHLFdBQVcsaUJBQWlCLG9CQUFtQjtZQUFLLE9BQUssU0FBUyxnQkFBZ0IsWUFBWSxJQUFHO1FBQUc7SUFBRTtBQUFFO0FBQUMsSUFBSSxJQUFFO0lBQUssSUFBSTtJQUFFLElBQUcsS0FBSTtRQUFDLElBQUksSUFBRTtRQUFJLElBQUUsRUFBRTtJQUFFO0lBQUMsT0FBTTtRQUFDLE1BQUssT0FBTSxFQUFDLGNBQWEsSUFBRSxDQUFDLENBQUMsRUFBQyxHQUFDLENBQUMsQ0FBQztZQUFJLE1BQU07WUFBRSxJQUFJLElBQUU7WUFBSSxFQUFFLE1BQU0sVUFBUSxLQUFJLEtBQUksQ0FBQSxFQUFFLFVBQVEsQ0FBQTtnQkFBSSxFQUFFLG1CQUFrQixXQUFXLFNBQVM7WUFBUSxHQUFFLEVBQUUsY0FBYyxRQUFRLFVBQVUsT0FBTyxXQUFVLEVBQUUsTUFBTSxTQUFPLFdBQVUsRUFBRSxNQUFNLGdCQUFjLEtBQUk7UUFBRTtRQUFFLE1BQUs7WUFBVSxNQUFNO1lBQUUsSUFBSSxJQUFFO1lBQUksRUFBRSxNQUFNLFVBQVE7UUFBRztJQUFDO0FBQUM7QUFBRSxJQUFJLElBQUUsQ0FBQyxFQUFFLEVBQUUsRUFBRSxPQUFPLEdBQUcsRUFBRSxDQUFDLEVBQUMsR0FBRSxJQUFFLENBQUMsR0FBRSxJQUFFO0FBQUksZUFBZTtJQUFJLEVBQUUsK0JBQThCLElBQUUsV0FBVyxVQUFVLGFBQVcsRUFBRSxLQUFLO1FBQUMsY0FBYSxDQUFDO0lBQUM7QUFBRTtBQUFDLFNBQVM7SUFBSSxHQUFHLGNBQWEsSUFBRSxHQUFHLFFBQVEsUUFBUTtRQUFDLE1BQUs7SUFBQyxJQUFHLEVBQUUsYUFBYSxZQUFZO1FBQUs7SUFBRyxJQUFHLEVBQUUsVUFBVSxZQUFZLENBQUE7UUFBSSxFQUFFLHdCQUFzQixLQUFJLEVBQUUsNEJBQTJCLENBQUEsSUFBRSxDQUFDLENBQUE7SUFBRTtBQUFFO0FBQUMsU0FBUztJQUFJLElBQUcsR0FBRyxTQUFRLElBQUc7UUFBQyxLQUFJLFlBQVksR0FBRTtJQUFLLEVBQUMsT0FBSztRQUFDO0lBQU07QUFBQztBQUFDO0FBQUksRUFBRSxPQUFNO0lBQUksRUFBRSx1Q0FBc0MsRUFBRSxPQUFPLENBQUEsSUFBRyxFQUFFLFlBQVUsRUFBRSxTQUFTLEtBQUssQ0FBQSxJQUFHLEVBQUUsT0FBTyxRQUFPLEVBQUUsUUFBTyxDQUFBLEVBQUUsUUFBTyxHQUFHLFVBQVEsRUFBRSxZQUFZO1FBQUMsdUJBQXNCLENBQUM7SUFBQyxLQUFHLFdBQVc7UUFBSztJQUFHLEdBQUUsS0FBSTtBQUFFOzs7Ozs0Q0NsRGhsRDtBQUFOLE1BQU0sU0FBeUI7SUFDcEMsU0FBUztRQUNQO1FBQ0E7UUFDQTtRQUNBO1FBQ0E7UUFDQTtLQUNEO0lBQ0QsUUFBUTtBQUNWO0FBa0NBLElBQUksV0FBVyxLQUFLLHFCQUFxQjs7QUFDekMsSUFBSSxrQkFBbUQ7QUFFdkQscURBQXFEO0FBQ3JELE1BQU0sb0JBQW9CLElBQUk7QUFDOUIsSUFBSSx3QkFBOEQ7QUFDbEUsSUFBSSxtQkFBNEM7QUFDaEQsSUFBSSxVQUFVLE9BQU8sU0FBUztBQUU5QixtQkFBbUI7QUFDbkIsT0FBTyxTQUFTLE9BQU8sSUFBSTtJQUFDO0lBQVk7Q0FBa0IsRUFBRSxDQUFDO0lBQzNELFdBQVcsT0FBTyxhQUFhLE1BQU0sZUFBZTs7SUFDcEQsa0JBQWtCLE9BQU8sbUJBQW1CO0FBQzlDO0FBRUEsZ0NBQWdDO0FBQ2hDLE9BQU8sU0FBUyxXQUFXLFlBQVksQ0FBQztJQUN0QyxJQUFJLFFBQVEsVUFBVTtRQUNwQixXQUFXLFFBQVEsU0FBUyxhQUFhO1FBQ3pDLG9DQUFvQztRQUNwQyxTQUFTLGlCQUFpQiwwQkFBMEIsUUFBUSxDQUFDO1lBQzNELE1BQU0sU0FBUztZQUNmLElBQUksVUFDRjtnQkFBQSxJQUFJLE9BQU8sUUFBUSxpQkFBaUIsUUFDbEMsT0FBTyxNQUFNLFVBQVU7WUFDekIsT0FFQSxPQUFPLE1BQU0sVUFBVTtRQUUzQjtJQUNGO0lBQ0EsSUFBSSxRQUFRLGlCQUNWLGtCQUFrQixRQUFRLGdCQUFnQixZQUFZO0FBRTFEO0FBRUEsK0VBQStFO0FBRS9FLFNBQVM7SUFDUCxJQUFJLFNBQVMsZUFBZSxxQkFBcUI7SUFFakQsTUFBTSxRQUFRLFNBQVMsY0FBYztJQUNyQyxNQUFNLEtBQUs7SUFDWCxNQUFNLGNBQWMsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztFQXdDckIsQ0FBQztJQUNELFNBQVMsS0FBSyxZQUFZO0FBQzVCO0FBRUEsaUZBQWlGO0FBRWpGLE9BQU8sUUFBUSxVQUFVLFlBQVksQ0FBQyxTQUFTLFFBQVE7SUFDckQsSUFBSSxRQUFRLFNBQVMsaUJBQWlCO1FBQ3BDO1FBQ0EsTUFBTSxFQUFFLE9BQU8sRUFBRSxPQUFPLEVBQUUsR0FBRztRQUU3QixRQUFRLFFBQVEsQ0FBQyxRQUFhO1lBQzVCLE1BQU0sU0FBUyxPQUFPLENBQUMsTUFBTTtZQUM3QixJQUFJLENBQUMsUUFBUTtZQUViLE1BQU0sV0FBVyxTQUFTLGNBQ3hCLENBQUMsdUJBQXVCLEVBQUUsT0FBTyxVQUFVLEVBQUUsQ0FBQztZQUVoRCxJQUFJLENBQUMsVUFBVTtZQUVmLHdCQUF3QjtZQUN4QixrQkFBa0IsSUFBSSxPQUFPO1lBRTdCLHVDQUF1QztZQUN2QyxNQUFNLGdCQUFnQixTQUFTLGNBQWM7WUFDN0MsSUFBSSxlQUFlLGNBQWM7WUFDakMsTUFBTSxtQkFBbUIsU0FBUyxjQUFjO1lBQ2hELElBQUksa0JBQWtCLGlCQUFpQjtZQUV2QywwQkFBMEI7WUFDMUIsTUFBTSxRQUFRLFlBQVk7Z0JBQ3hCLFdBQVcsT0FBTztnQkFDbEIsYUFBYSxPQUFPO2dCQUNwQixlQUFlLE9BQU87Z0JBQ3RCLGFBQWEsT0FBTztnQkFDcEIsaUJBQWlCLE9BQU8sbUJBQW1CO2dCQUMzQyxXQUFXLE9BQU87Z0JBQ2xCLGtCQUFrQixPQUFPLG9CQUFvQjtnQkFDN0MsaUJBQWlCLE9BQU8sbUJBQW1CO2dCQUMzQyxrQkFBa0IsT0FBTyxvQkFBb0I7Z0JBQzdDLGtCQUFrQixPQUFPLG9CQUFvQjtnQkFDN0Msc0JBQXNCLE9BQU8sd0JBQXdCO1lBQ3ZEO1lBRUEsU0FBUyxNQUFNLFdBQVc7WUFDMUIsU0FBUyxVQUFVLElBQUk7WUFDdkIsU0FBUyxRQUFRLGVBQWUsT0FBTyxPQUFPO1lBQzlDLFNBQVMsYUFBYSxPQUFPLFNBQVM7WUFFdEMsMkRBQTJEO1lBQzNELElBQUksT0FBTyxpQkFBaUIsVUFBVTtnQkFDcEMsU0FBUyxNQUFNLFVBQVU7Z0JBQ3pCLFNBQVMsVUFBVSxJQUFJO2dCQUV2QixzQkFBc0I7Z0JBQ3RCLE1BQU0sU0FBUyxTQUFTLGNBQWM7Z0JBQ3RDLE9BQU8sWUFBWTtnQkFDbkIsT0FBTyxNQUFNLFVBQVUsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFpQnhCLENBQUM7Z0JBQ0QsT0FBTyxjQUFjO2dCQUNyQixPQUFPLGlCQUFpQixTQUFTLENBQUM7b0JBQ2hDLEVBQUU7b0JBQ0YsSUFBSSxTQUFTLE1BQU0sWUFBWSxPQUFPO3dCQUNwQyxTQUFTLE1BQU0sVUFBVTt3QkFDekIsU0FBUyxVQUFVLE9BQU87d0JBQzFCLE9BQU8sY0FBYzt3QkFDckIsT0FBTyxNQUFNLGFBQWE7b0JBQzVCLE9BQU87d0JBQ0wsU0FBUyxNQUFNLFVBQVU7d0JBQ3pCLFNBQVMsVUFBVSxJQUFJO3dCQUN2QixPQUFPLGNBQWM7d0JBQ3JCLE9BQU8sTUFBTSxhQUFhO29CQUM1QjtnQkFDRjtnQkFDQSxTQUFTLFlBQVk7WUFDdkIsT0FBTyxJQUFJLENBQUMsT0FBTyxlQUFlO2dCQUNoQyxvQ0FBb0M7Z0JBQ3BDLFNBQVMsTUFBTSxhQUFhO2dCQUM1QixTQUFTLE1BQU0sVUFBVTtZQUMzQjtRQUNGO1FBRUEsYUFBYTtZQUFFLFNBQVM7WUFBTSxVQUFVLFFBQVE7UUFBTztJQUN6RDtJQUVBLElBQUksUUFBUSxTQUFTLHdCQUF3QjtRQUMzQztRQUNBLG1CQUFtQixRQUFRO1FBQzNCLGFBQWE7WUFBRSxTQUFTO1FBQUs7SUFDL0I7SUFFQSxzQ0FBc0M7SUFDdEMsSUFBSSxRQUFRLFNBQVMsbUJBQW1CO1FBQ3RDO1FBQ0EsYUFBYTtZQUFFLFNBQVM7UUFBSztJQUMvQjtJQUVBLElBQUksUUFBUSxTQUFTLGtCQUFrQjtRQUNyQztRQUNBLGFBQWE7WUFBRSxTQUFTO1FBQUs7SUFDL0I7SUFFQSxPQUFPO0FBQ1Q7QUFHQSwrRUFBK0U7QUFFL0U7O0NBRUMsR0FDRCxTQUFTO0lBQ1AsTUFBTSxNQUFNLE9BQU8sU0FBUztJQUU1QixJQUFJLDBCQUEwQixLQUFLLE1BQ2pDLE9BQU87UUFDTCxVQUFVO1FBQ1YsYUFBYSxTQUFTLGNBQWMsa0JBQWtCLGFBQWEsVUFDakUsU0FBUyxNQUFNLE1BQU0sSUFBSSxDQUFDLEVBQUUsQ0FBQztJQUNqQztTQUNLLElBQUksZ0JBQWdCLEtBQUssTUFDOUIsT0FBTztRQUNMLFVBQVU7UUFDVixhQUNFLFNBQVMsY0FBYyxtQkFBbUIsYUFBYSxVQUN2RCxTQUFTLGNBQWMsc0JBQXNCLGFBQWEsVUFDMUQsU0FBUyxjQUFjLE9BQU8sYUFBYSxVQUMzQyxTQUFTLE1BQU0sTUFBTSxJQUFJLENBQUMsRUFBRSxDQUFDO0lBQ2pDO1NBQ0ssSUFBSSxjQUFjLEtBQUssTUFDNUIsT0FBTztRQUNMLFVBQVU7UUFDVixhQUFhLFNBQVMsY0FBYyxjQUFjLGFBQWEsVUFDN0QsU0FBUyxNQUFNLE1BQU0sSUFBSSxDQUFDLEVBQUUsQ0FBQztJQUNqQztTQUNLLElBQUksY0FBYyxLQUFLLE1BQzVCLE9BQU87UUFDTCxVQUFVO1FBQ1YsYUFDRSxTQUFTLGNBQWMscUNBQXFDLGFBQWEsVUFDekUsU0FBUyxjQUFjLE9BQU8sYUFBYSxVQUMzQyxTQUFTLE1BQU0sTUFBTSxJQUFJLENBQUMsRUFBRSxDQUFDO0lBQ2pDO0lBRUYsT0FBTztRQUFFLFVBQVU7UUFBSSxhQUFhLFNBQVM7SUFBTTtBQUNyRDtBQUdBLDhFQUE4RTtBQUU5RTs7Q0FFQyxHQUNELFNBQVM7SUFDUCxNQUFNLE1BQU0sT0FBTyxTQUFTO0lBRTVCLElBQUksMEJBQTBCLEtBQUssTUFDakMsT0FBTztTQUNGLElBQUksZ0JBQWdCLEtBQUssTUFDOUIsa0VBQWtFO0lBQ2xFLE9BQU87U0FDRixJQUFJLGNBQWMsS0FBSyxNQUM1QixPQUFPO1NBQ0YsSUFBSSxjQUFjLEtBQUssTUFDNUIsT0FBTztJQUVULE9BQU87QUFDVDtBQUVBOzs7O0NBSUMsR0FDRCxTQUFTO0lBQ1AsTUFBTSxNQUFNLE9BQU8sU0FBUztJQUM1QixJQUFJLGVBQTBCLEVBQUU7SUFFaEMsbUVBQW1FLEdBQ25FLFNBQVMsYUFBYSxFQUFXLEVBQUUsZUFBeUI7UUFDMUQsTUFBTSxPQUFPLEdBQUcsYUFBYSxVQUFVO1FBQ3ZDLElBQUksS0FBSyxTQUFTLE1BQU0sS0FBSyxTQUFTLE1BQU0sT0FBTztRQUNuRCxJQUFJLEdBQUcsU0FBUyxTQUFTLEtBQUssR0FBRyxTQUFTLFNBQVMsSUFBSSxPQUFPO1FBQzlELE1BQU0sWUFBWSxnQkFBZ0IsS0FBSyxDQUFBLElBQUssQ0FBQyxDQUFDLEdBQUcsY0FBYyxPQUM3RCxNQUFNLEtBQUssR0FBRyxpQkFBaUIsY0FBYyxLQUFLLENBQUEsSUFBSyxpQkFBaUIsS0FBSyxFQUFFLGFBQWEsVUFBVSxPQUFPLEVBQUUsU0FBUyxVQUFVO1FBQ3BJLE1BQU0sVUFBVSxNQUFNLEtBQUssR0FBRyxpQkFBaUIsaUJBQzVDLEtBQUssQ0FBQTtZQUFPLE1BQU0sSUFBSSxFQUFFLGFBQWEsVUFBVTtZQUFJLE9BQU8sRUFBRSxTQUFTLE1BQU0sRUFBRSxTQUFTLFFBQVEsRUFBRSxTQUFTLFNBQVM7UUFBRTtRQUN2SCxPQUFPLGFBQWE7SUFDdEI7SUFFQSxTQUFTLGdCQUFnQixVQUFxQjtRQUM1QyxPQUFPLFdBQVcsT0FBTyxDQUFBLElBQUssQ0FBQyxXQUFXLEtBQUssQ0FBQSxRQUFTLE1BQU0sU0FBUyxFQUFFLFNBQVM7SUFDcEY7SUFFQSwrQ0FBK0MsR0FDL0MsU0FBUyxxQkFBcUIsT0FBZSxFQUFFLE9BQU8sK0JBQStCO1FBQ25GLEtBQUssTUFBTSxLQUFLLFNBQVMsaUJBQWlCLE1BQ3hDLElBQUksUUFBUSxLQUFLLEVBQUUsYUFBYSxVQUFVLEtBQUs7WUFDN0MsSUFBSSxTQUFTLEVBQUUsUUFBUSxlQUFlLGlCQUFpQixFQUFFO1lBQ3pELElBQUssSUFBSSxJQUFJLEdBQUcsSUFBSSxLQUFLLFFBQVEsSUFBSztnQkFDcEMsSUFBSSxPQUFPLFNBQVMsU0FBUyxHQUFHLE9BQU87Z0JBQ3ZDLFNBQVMsT0FBTztZQUNsQjtZQUNBLE9BQU8sRUFBRTtRQUNYO1FBRUYsT0FBTztJQUNUO0lBRUEsSUFBSSwwQ0FBMEMsS0FBSyxNQUNqRCxlQUFlLE1BQU0sS0FBSyxTQUFTLGlCQUFpQjtTQUUvQyxJQUFJLGdCQUFnQixLQUFLLE1BQU07UUFDcEMsTUFBTSxVQUFVO1lBQUM7WUFBb0M7WUFBd0I7WUFBd0I7U0FBd0I7UUFDN0gsTUFBTSxZQUFZO1lBQUM7WUFBcUI7WUFBc0I7WUFBMEI7U0FBb0I7UUFFNUcsS0FBSyxNQUFNLE9BQU8sUUFBUztZQUN6QixNQUFNLE1BQU0sU0FBUyxpQkFBaUI7WUFDdEMsSUFBSSxJQUFJLFNBQVMsR0FBRztnQkFBRSxlQUFlLE1BQU0sS0FBSztnQkFBTTtZQUFNO1FBQzlEO1FBQ0EsSUFBSSxhQUFhLFdBQVcsR0FBRztZQUM3QixNQUFNLFVBQVUscUJBQXFCO1lBQ3JDLElBQUksU0FBUztnQkFDWCxlQUFlLE1BQU0sS0FBSyxRQUFRLGlCQUFpQixpQkFBaUIsT0FBTyxDQUFBLEtBQU0sYUFBYSxJQUFJO2dCQUNsRyxJQUFJLGFBQWEsV0FBVyxHQUMxQixlQUFlLE1BQU0sS0FBSyxRQUFRLGlCQUFpQix1QkFBdUIsT0FBTyxDQUFBLEtBQU0sYUFBYSxJQUFJO1lBRTVHO1FBQ0Y7UUFDQSxJQUFJLGFBQWEsV0FBVyxHQUFHO1lBQzdCLE1BQU0sYUFBd0IsRUFBRTtZQUNoQyxTQUFTLGlCQUFpQixjQUFjLFFBQVEsQ0FBQTtnQkFBUyxJQUFJLGFBQWEsS0FBSyxZQUFZLFdBQVcsS0FBSztZQUFLO1lBQ2hILGVBQWUsZ0JBQWdCO1FBQ2pDO0lBRUYsT0FBTyxJQUFJLGNBQWMsS0FBSyxNQUFNO1FBQ2xDLE1BQU0sVUFBVTtZQUFDO1lBQWdCO1lBQWdDO1lBQXlCO1lBQTRCO1lBQTZCO1NBQXdCO1FBQzNLLE1BQU0sWUFBWTtZQUFDO1lBQTJCO1lBQXlCO1lBQTBCO1NBQXdCO1FBRXpILEtBQUssTUFBTSxPQUFPLFFBQVM7WUFDekIsTUFBTSxNQUFNLFNBQVMsaUJBQWlCO1lBQ3RDLElBQUksSUFBSSxTQUFTLEdBQUc7Z0JBQUUsZUFBZSxNQUFNLEtBQUs7Z0JBQU07WUFBTTtRQUM5RDtRQUNBLElBQUksYUFBYSxXQUFXLEdBQUc7WUFDN0IsTUFBTSxVQUFVLHFCQUFxQixrREFBa0QsNkNBQ3JGLFNBQVMsY0FBYyx3QkFBd0IsU0FBUyxjQUFjO1lBQ3hFLElBQUksU0FBUztnQkFDWCxNQUFNLGFBQXdCLEVBQUU7Z0JBQ2hDLFFBQVEsaUJBQWlCLE9BQU8sUUFBUSxDQUFBO29CQUN0QyxNQUFNLFlBQVksVUFBVSxLQUFLLENBQUEsSUFBSyxDQUFDLENBQUMsSUFBSSxjQUFjO29CQUMxRCxNQUFNLFVBQVUsQ0FBQyxDQUFDLElBQUksY0FBYztvQkFDcEMsSUFBSSxhQUFhLFdBQVcsSUFBSSxTQUFTLFVBQVUsS0FBSyxJQUFJLFNBQVMsVUFBVSxJQUFJLFdBQVcsS0FBSztnQkFDckc7Z0JBQ0EsZUFBZSxnQkFBZ0I7WUFDakM7UUFDRjtJQUVGLE9BQU8sSUFBSSxjQUFjLEtBQUssTUFBTTtRQUNsQyxNQUFNLFVBQVU7WUFBQztZQUF5QjtZQUEwQjtZQUFrQztZQUE0QjtTQUE4QjtRQUNoSyxNQUFNLFlBQVk7WUFBQztZQUFtQjtZQUFtQjtZQUFxQjtZQUFxQjtTQUFtQjtRQUV0SCxLQUFLLE1BQU0sT0FBTyxRQUFTO1lBQ3pCLE1BQU0sTUFBTSxTQUFTLGlCQUFpQjtZQUN0QyxJQUFJLElBQUksU0FBUyxHQUFHO2dCQUNsQixlQUFlLE1BQU0sS0FBSyxLQUFLLE9BQU8sQ0FBQSxLQUFNLEFBQUMsQ0FBQSxHQUFHLGFBQWEsVUFBVSxFQUFDLEVBQUcsU0FBUyxNQUFNLEdBQUcsU0FBUyxVQUFVO2dCQUNoSCxJQUFJLGFBQWEsU0FBUyxHQUFHO1lBQy9CO1FBQ0Y7UUFDQSxJQUFJLGFBQWEsV0FBVyxHQUFHO1lBQzdCLE1BQU0sVUFBVSxxQkFBcUIsK0NBQStDO1lBQ3BGLElBQUksU0FBUztnQkFDWCxlQUFlLE1BQU0sS0FBSyxRQUFRLGlCQUFpQixpQkFBaUIsT0FBTyxDQUFBLEtBQU0sYUFBYSxJQUFJO2dCQUNsRyxJQUFJLGFBQWEsV0FBVyxHQUMxQixlQUFlLE1BQU0sS0FBSyxRQUFRLGlCQUFpQix1QkFBdUIsT0FBTyxDQUFBLEtBQU0sYUFBYSxJQUFJO1lBRTVHO1FBQ0Y7UUFDQSxJQUFJLGFBQWEsV0FBVyxHQUFHO1lBQzdCLE1BQU0sYUFBd0IsRUFBRTtZQUNoQyxTQUFTLGlCQUFpQixjQUFjLFFBQVEsQ0FBQTtnQkFBUyxJQUFJLGFBQWEsS0FBSyxZQUFZLFdBQVcsS0FBSztZQUFLO1lBQ2hILGVBQWUsZ0JBQWdCO1FBQ2pDO0lBQ0Y7SUFFQSxzQ0FBc0M7SUFDdEMsT0FBTyxhQUFhLE9BQU8sQ0FBQztRQUMxQixNQUFNLGFBQWEsR0FBRyxhQUFhO1FBQ25DLE9BQU8sQ0FBQyxjQUFjLENBQUMsa0JBQWtCLElBQUk7SUFDL0M7QUFDRjtBQUVBOzs7Q0FHQyxHQUNELGVBQWUsbUJBQW1CLFdBQXNCO0lBQ3RELElBQUksWUFBWSxXQUFXLEdBQUc7SUFFOUIsTUFBTSxFQUFFLFFBQVEsRUFBRSxXQUFXLEVBQUUsR0FBRztJQUNsQyxJQUFJLENBQUMsVUFBVTtJQUVmLE1BQU0sTUFBTSxPQUFPLFNBQVM7SUFFNUIsNkVBQTZFO0lBQzdFLE1BQU0scUJBRUQ7UUFDSCxRQUFRO1lBQ04sTUFBTTtnQkFBQzthQUE0QjtZQUNuQyxRQUFRO2dCQUFDO2dCQUFvQzthQUF3QztZQUNyRixRQUFRO2dCQUFDO2FBQWtCO1lBQzNCLFVBQVU7Z0JBQUM7Z0JBQTJCO2FBQWlCO1FBQ3pEO1FBQ0EsVUFBVTtZQUNSLE1BQU07Z0JBQUM7Z0JBQXFCO2dCQUF3QjtnQkFBcUI7YUFBcUI7WUFDOUYsUUFBUTtnQkFBQztnQkFBcUI7Z0JBQXNCO2dCQUEwQjthQUFvQjtZQUNsRyxRQUFRO2dCQUFDO2dCQUFzQjtnQkFBdUI7YUFBcUI7WUFDM0UsVUFBVTtnQkFBQztnQkFBcUI7Z0JBQXdCO2dCQUF3QjthQUFzQjtRQUN4RztRQUNBLFFBQVE7WUFDTixNQUFNO2dCQUFDO2dCQUFxQjtnQkFBa0M7Z0JBQXlCO2dCQUEwQjthQUF3QjtZQUN6SSxRQUFRO2dCQUFDO2dCQUEyQjtnQkFBeUI7Z0JBQTBCO2FBQXdCO1lBQy9HLFFBQVE7Z0JBQUM7Z0JBQTJDO2dCQUF1QjtnQkFBd0I7YUFBMEI7WUFDN0gsVUFBVSxFQUFFO1FBQ2Q7UUFDQSxRQUFRO1lBQ04sTUFBTTtnQkFBQztnQkFBeUI7Z0JBQTBCO2dCQUFzQjtnQkFBc0I7Z0JBQThCO2FBQW1CO1lBQ3ZKLFFBQVE7Z0JBQUM7Z0JBQTBCO2dCQUEwQjtnQkFBeUI7Z0JBQW9CO2FBQXFDO1lBQy9JLFFBQVE7Z0JBQUM7Z0JBQTJCO2dCQUE0QjtnQkFBdUI7Z0JBQXVCO2FBQWtCO1lBQ2hJLFVBQVUsRUFBRTtRQUNkO0lBQ0Y7SUFFQSxNQUFNLFlBQVksa0JBQWtCLENBQUMsU0FBUyxJQUFJLG1CQUFtQjtJQUVyRSxNQUFNLFVBQWlCLEVBQUU7SUFDekIsWUFBWSxRQUFRLENBQUMsSUFBSTtRQUN2QixNQUFNLFdBQVcsQ0FBQyxRQUFRLEVBQUUsS0FBSyxNQUFNLENBQUMsRUFBRSxFQUFFLENBQUM7UUFDN0MsR0FBRyxhQUFhLHdCQUF3QjtRQUV4Qyx1REFBdUQ7UUFDdkQsSUFBSSxPQUFPO1FBQ1gsS0FBSyxNQUFNLE9BQU8sVUFBVSxLQUFNO1lBQ2hDLE1BQU0sSUFBSSxHQUFHLGNBQWMsTUFBTSxhQUFhO1lBQzlDLElBQUksS0FBSyxFQUFFLFNBQVMsR0FBRztnQkFBRSxPQUFPO2dCQUFHO1lBQU07UUFDM0M7UUFDQSxJQUFJLENBQUMsTUFDSCxPQUFPLE1BQU0sS0FBSyxHQUFHLGlCQUFpQixpQkFDbkMsT0FBTyxDQUFBLElBQUssRUFBRSxTQUFTLFNBQVMsR0FDaEMsSUFBSSxDQUFDLElBQU0sRUFBRSxhQUFhLFVBQVUsSUFDcEMsT0FBTyxDQUFDLElBQU0sRUFBRSxTQUFTLE1BQU0sRUFBRSxTQUFTLE1BQzFDLEtBQUssQ0FBQyxHQUFHLElBQU0sRUFBRSxTQUFTLEVBQUUsT0FBTyxDQUFDLEVBQUUsSUFBSTtRQUcvQyx5REFBeUQ7UUFDekQsSUFBSSxTQUFTO1FBQ2IsS0FBSyxNQUFNLE9BQU8sVUFBVSxPQUFRO1lBQ2xDLE1BQU0sS0FBSyxHQUFHLGNBQWMsTUFBTSxhQUFhO1lBQy9DLElBQUksTUFBTSxHQUFHLFNBQVMsS0FBSyxHQUFHLFNBQVMsTUFBTSxDQUFDLE1BQU0sS0FBSyxPQUNyRCxDQUFDLHVEQUF1RCxLQUFLLEtBQUs7Z0JBQ3BFLFNBQVM7Z0JBQUk7WUFDZjtRQUNGO1FBRUEsd0VBQXdFO1FBQ3hFLElBQUksYUFBYTtRQUNqQixLQUFLLE1BQU0sT0FBTyxVQUFVLE9BQVE7WUFDbEMsTUFBTSxLQUFLLEdBQUcsY0FBYyxNQUFNLGFBQWE7WUFDL0MsSUFBSSxJQUFJO2dCQUNOLE1BQU0sU0FBUyxXQUFXLEdBQUcsTUFBTSxXQUFXLENBQUMsRUFBRSxJQUFJO2dCQUNyRCxJQUFJLFVBQVUsS0FBSyxVQUFVLEdBQUc7b0JBQUUsYUFBYTtvQkFBUTtnQkFBTTtZQUMvRDtRQUNGO1FBQ0EsSUFBSSxlQUFlLEdBQ2pCLEtBQUssTUFBTSxLQUFLLEdBQUcsaUJBQWlCLGFBQWM7WUFDaEQsTUFBTSxJQUFJLEVBQUUsYUFBYSxVQUFVO1lBQ25DLElBQUksaUJBQWlCLEtBQUssTUFBTSxFQUFFLFNBQVMsVUFBVSxHQUFHO2dCQUN0RCxhQUFhLFdBQVc7Z0JBQUk7WUFDOUI7UUFDRjtRQUVGLElBQUksZUFBZSxHQUFHO1lBQ3BCLE1BQU0sY0FBYyxHQUFHLGlCQUNyQjtZQUVGLElBQUksWUFBWSxTQUFTLEtBQUssWUFBWSxVQUFVLEdBQUcsYUFBYSxZQUFZO1FBQ2xGO1FBRUEsV0FBVztRQUNYLE1BQU0sYUFBYSxVQUFVLFNBQVMsU0FBUyxLQUM3QyxVQUFVLFNBQVMsS0FBSyxDQUFBLE1BQU8sQ0FBQyxDQUFDLEdBQUcsY0FBYyxNQUFNLGFBQWEsY0FBYyxTQUFTO1FBRTlGLGFBQWE7UUFDYixNQUFNLFlBQXNCLEVBQUU7UUFDOUIsR0FBRyxpQkFBaUIsT0FBTyxRQUFRLENBQUM7WUFDbEMsTUFBTSxNQUFNLEFBQUMsSUFBeUI7WUFDdEMsSUFBSSxPQUFPLENBQUMsSUFBSSxTQUFTLGFBQWEsQ0FBQyxJQUFJLFNBQVMsV0FDaEQsQ0FBQyxJQUFJLFNBQVMsY0FBYyxDQUFDLElBQUksU0FBUyxXQUMxQyxDQUFDLElBQUksU0FBUyxhQUFhLENBQUMsSUFBSSxTQUFTLFNBQzNDLFVBQVUsS0FBSztRQUVuQjtRQUVBLElBQUksS0FBSyxTQUFTLEdBQ2hCLFFBQVEsS0FBSztZQUFFO1lBQU07WUFBUTtZQUFZO1lBQVksV0FBVztZQUFVO1FBQVU7SUFFeEY7SUFFQSxJQUFJLFFBQVEsV0FBVyxHQUFHO0lBRTFCLDJCQUEyQjtJQUMzQixNQUFNLFlBQVksc0JBQXNCLFFBQVE7SUFFaEQsSUFBSTtRQUNGLDhCQUE4QjtRQUM5QixNQUFNLFNBQVMsTUFBTSxJQUFJLFFBQWEsQ0FBQztZQUNyQyxPQUFPLFNBQVMsT0FBTyxJQUFJO2dCQUFDO2FBQWtCLEVBQUU7UUFDbEQ7UUFDQSxNQUFNLGFBQWEsUUFBUSxtQkFBbUI7UUFFOUMsa0JBQWtCO1FBQ2xCLE1BQU0sV0FBVyxNQUFNLE1BQU0seUNBQXlDO1lBQ3BFLFFBQVE7WUFDUixTQUFTO2dCQUFFLGdCQUFnQjtZQUFtQjtZQUM5QyxNQUFNLEtBQUssVUFBVTtnQkFDbkIsY0FBYztnQkFDZDtnQkFDQSxhQUFhLElBQUksTUFBTSxJQUFJLENBQUMsRUFBRTtnQkFDOUI7Z0JBQ0EsU0FBUyxRQUFRLElBQUksQ0FBQyxJQUFZLENBQUE7d0JBQ2hDLE1BQU0sRUFBRTt3QkFDUixRQUFRLEVBQUU7d0JBQ1YsYUFBYSxFQUFFO3dCQUNmLGFBQWEsRUFBRTt3QkFDZixtQkFBbUIsRUFBRSxLQUFLO3dCQUMxQixZQUFZLEVBQUUsYUFBYSxFQUFFO29CQUMvQixDQUFBO1lBQ0Y7UUFDRjtRQUVBLElBQUksU0FBUyxJQUFJO1lBQ2YsTUFBTSxPQUFPLE1BQU0sU0FBUztZQUU1QixvQ0FBb0M7WUFDcEMsS0FBSyxRQUFRLFFBQVEsQ0FBQyxRQUFhO2dCQUNqQyxNQUFNLFNBQVMsT0FBTyxDQUFDLE1BQU07Z0JBQzdCLElBQUksQ0FBQyxRQUFRO2dCQUNiLGtCQUFrQixJQUFJLE9BQU87Z0JBRTdCLE1BQU0sV0FBVyxTQUFTLGNBQ3hCLENBQUMsdUJBQXVCLEVBQUUsT0FBTyxVQUFVLEVBQUUsQ0FBQztnQkFFaEQsSUFBSSxDQUFDLFVBQVU7Z0JBRWYsU0FBUyxVQUFVLE9BQU87Z0JBRTFCLE1BQU0sUUFBUSxZQUFZO29CQUN4QixXQUFXLE9BQU87b0JBQ2xCLGFBQWEsT0FBTztvQkFDcEIsZUFBZSxPQUFPO29CQUN0QixhQUFhLE9BQU87b0JBQ3BCLGlCQUFpQixPQUFPLG1CQUFtQjtvQkFDM0MsV0FBVyxPQUFPO29CQUNsQixrQkFBa0IsT0FBTyxvQkFBb0I7b0JBQzdDLGlCQUFpQixPQUFPLG1CQUFtQjtvQkFDM0Msa0JBQWtCLE9BQU8sb0JBQW9CO29CQUM3QyxrQkFBa0IsT0FBTyxvQkFBb0I7b0JBQzdDLHNCQUFzQixPQUFPLHdCQUF3QjtnQkFDdkQ7Z0JBRUEsU0FBUyxNQUFNLFdBQVc7Z0JBQzFCLFNBQVMsVUFBVSxJQUFJO2dCQUN2QixTQUFTLFFBQVEsZUFBZSxPQUFPLE9BQU87Z0JBQzlDLFNBQVMsYUFBYSxPQUFPLFNBQVM7Z0JBRXRDLElBQUksT0FBTyxpQkFBaUIsVUFBVTtvQkFDcEMsU0FBUyxNQUFNLFVBQVU7b0JBQ3pCLFNBQVMsVUFBVSxJQUFJO2dCQUN6QixPQUFPLElBQUksQ0FBQyxPQUFPLGVBQWU7b0JBQ2hDLFNBQVMsTUFBTSxhQUFhO29CQUM1QixTQUFTLE1BQU0sVUFBVTtnQkFDM0I7WUFDRjtZQUVBLHdCQUF3QixXQUFXLEtBQUssUUFBUSxRQUFRO1FBQzFEO0lBQ0YsRUFBRSxPQUFPLEtBQUs7UUFDWixRQUFRLE1BQU0sbUNBQW1DO1FBQ2pELHdCQUF3QixXQUFXLEdBQUc7SUFDeEM7QUFDRjtBQUVBOztDQUVDLEdBQ0QsU0FBUyxzQkFBc0IsS0FBYTtJQUMxQyxJQUFJLFlBQVksU0FBUyxlQUFlO0lBQ3hDLElBQUksQ0FBQyxXQUFXO1FBQ2QsWUFBWSxTQUFTLGNBQWM7UUFDbkMsVUFBVSxLQUFLO1FBQ2YsVUFBVSxNQUFNLFVBQVUsQ0FBQzs7Ozs7Ozs7SUFRM0IsQ0FBQztRQUNELFNBQVMsS0FBSyxZQUFZO0lBQzVCO0lBQ0EsVUFBVSxZQUFZLENBQUM7O3NEQUU2QixFQUFFLE1BQU07RUFDNUQsQ0FBQztJQUNELE9BQU87QUFDVDtBQUVBLFNBQVMsd0JBQXdCLFNBQXlCLEVBQUUsS0FBYSxFQUFFLE1BQTJCO0lBQ3BHLElBQUksV0FBVyxXQUNiLFVBQVUsWUFBWSxDQUFDOzt1REFFNEIsRUFBRSxNQUFNO0lBQzNELENBQUM7U0FFRCxVQUFVLFlBQVksQ0FBQzs7O0lBR3ZCLENBQUM7SUFFSCxXQUFXLElBQU0sVUFBVSxVQUFVO0FBQ3ZDO0FBRUE7O0NBRUMsR0FDRCxTQUFTO0lBQ1AsSUFBSSxrQkFBa0IsUUFBTyxrQkFBa0I7SUFFL0M7SUFFQSxNQUFNLG9CQUFvQjtJQUMxQixNQUFNLGFBQWEsU0FBUyxpQkFBaUI7SUFDN0MsTUFBTSxTQUFTLFVBQVUsQ0FBQyxFQUFFLElBQUksU0FBUztJQUV6QyxtQkFBbUIsSUFBSSxpQkFBaUIsQ0FBQztRQUN2QyxJQUFJLGNBQWM7UUFFbEIsS0FBSyxNQUFNLFlBQVksVUFBVztZQUNoQyxJQUFJLFNBQVMsU0FBUyxlQUFlLFNBQVMsV0FBVyxTQUFTLEdBQUc7Z0JBQ25FLEtBQUssTUFBTSxRQUFRLFNBQVMsV0FDMUIsSUFBSSxnQkFBZ0IsZUFBZSxDQUFDLEtBQUssYUFBYSx5QkFBeUI7b0JBQzdFLGNBQWM7b0JBQ2Q7Z0JBQ0Y7WUFFSjtZQUNBLElBQUksYUFBYTtRQUNuQjtRQUVBLElBQUksYUFBYTtZQUNmLHVFQUF1RTtZQUN2RSxJQUFJLHVCQUF1QixhQUFhO1lBQ3hDLHdCQUF3QixXQUFXO2dCQUNqQyxNQUFNLGNBQWM7Z0JBQ3BCLElBQUksWUFBWSxTQUFTLEdBQUc7b0JBQzFCLFFBQVEsSUFBSSxDQUFDLGtDQUFrQyxFQUFFLFlBQVksT0FBTyxZQUFZLENBQUM7b0JBQ2pGLG1CQUFtQjtnQkFDckI7WUFDRixHQUFHO1FBQ0w7SUFDRjtJQUVBLGlCQUFpQixRQUFRLFFBQVE7UUFDL0IsV0FBVztRQUNYLFNBQVM7SUFDWDtJQUVBLFFBQVEsSUFBSTtBQUNkO0FBRUEsU0FBUztJQUNQLElBQUksa0JBQWtCO1FBQ3BCLGlCQUFpQjtRQUNqQixtQkFBbUI7UUFDbkIsUUFBUSxJQUFJO0lBQ2Q7QUFDRjtBQUVBLCtFQUErRTtBQUMvRSx3RUFBd0U7QUFDeEUsc0RBQXNEO0FBRXRELFNBQVM7SUFDUCxNQUFNLGFBQWEsT0FBTyxTQUFTO0lBQ25DLElBQUksZUFBZSxTQUFTO1FBQzFCLFVBQVU7UUFDVixRQUFRLElBQUk7UUFDWixrQkFBa0I7UUFDbEI7UUFDQSxXQUFXLElBQU0seUJBQXlCO0lBQzVDO0FBQ0Y7QUFFQSxxRUFBcUU7QUFDckUsT0FBTyxpQkFBaUIsWUFBWTtBQUNwQyxNQUFNLG9CQUFvQixRQUFRO0FBQ2xDLE1BQU0sdUJBQXVCLFFBQVE7QUFDckMsUUFBUSxZQUFZLFNBQVUsR0FBRyxJQUFJO0lBQ25DLGtCQUFrQixNQUFNLElBQUksRUFBRTtJQUM5QjtBQUNGO0FBQ0EsUUFBUSxlQUFlLFNBQVUsR0FBRyxJQUFJO0lBQ3RDLHFCQUFxQixNQUFNLElBQUksRUFBRTtJQUNqQztBQUNGO0FBRUEsaUZBQWlGO0FBRWpGLG1FQUFtRTtBQUNuRSxXQUFXO0lBQ1Q7QUFDRixHQUFHO0FBR0gsaUZBQWlGO0FBRWpGOzs7OztDQUtDLEdBQ0QsU0FBUyxZQUFZLElBQWU7SUFDbEMsTUFBTSxRQUFRLFNBQVMsY0FBYztJQUNyQyxNQUFNLFlBQVk7SUFFbEIsTUFBTSxZQUFZLENBQUMsS0FBSztJQUN4QixNQUFNLGVBQWUsS0FBSyxNQUFNLEtBQUssY0FBYztJQUVuRCxtQkFBbUI7SUFDbkIsSUFBSSxZQUFZO0lBQ2hCLElBQUksS0FBSyxpQkFDUCxhQUFhLENBQUMsbUtBQW1LLENBQUM7SUFFcEwsSUFBSSxLQUFLLGtCQUNQLGFBQWEsQ0FBQyw0SkFBNEosQ0FBQztJQUU3SyxJQUFJLEtBQUssc0JBQ1AsYUFBYSxDQUFDLDhKQUE4SixDQUFDO0lBRy9LLHVFQUF1RTtJQUN2RSxJQUFJLGFBQWE7SUFDakIsSUFBSSxLQUFLO1FBQ1AsSUFBSSxDQUFDLFdBQ0gscUNBQXFDO1FBQ3JDLGFBQWEsQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1lBb0NSLEVBQUUsS0FBSyxnQkFBZ0I7O01BRTdCLENBQUM7YUFFRCxvQ0FBb0M7UUFDcEMsYUFBYSxDQUFDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7WUFvQ1IsRUFBRSxLQUFLLGdCQUFnQjs7TUFFN0IsQ0FBQzs7SUFJTCxNQUFNLFlBQVksQ0FBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFpQmIsRUFBRSxZQUNFLENBQUM7OzRCQUVlLENBQUMsR0FDakIsQ0FBQzs7NEJBRWUsQ0FBQyxDQUNwQjs7Ozs7Ozs7Ozs7O1FBWUQsRUFBRSxZQUFZLG9CQUFvQixrQkFBa0I7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7NEJBbUJoQyxFQUFFLFlBQVksTUFBTSxlQUFLOzs7VUFHM0MsRUFBRSxZQUFZLDBCQUEwQixzQkFBc0I7VUFDOUQsRUFBRSxVQUFVOztRQUVkLEVBQUUsQ0FBQyxZQUFZLENBQUMsdUJBQXVCLEVBQUUsS0FBSyxZQUFZLE1BQU0sQ0FBQyxHQUFHLEdBQUc7OzsrQkFHaEQsRUFBRSxhQUFhOzBDQUNKLEVBQUUsS0FBSyxNQUFNLEtBQUssbUJBQW1CLEtBQUs7OztJQUdoRixFQUFFLFdBQVc7O29EQUVtQyxFQUFFLEtBQUssVUFBVTs7RUFFbkUsQ0FBQztJQUVELHdCQUF3QjtJQUN4QixNQUFNLFlBQVksTUFBTSxjQUFjO0lBQ3RDLElBQUksV0FDRixVQUFVLGlCQUFpQixTQUFTLE9BQU87UUFDekMsRUFBRTtRQUNGLElBQUk7WUFDRixNQUFNLFdBQVcsTUFBTSxNQUNyQixDQUFDLGtDQUFrQyxFQUFFLEtBQUssVUFBVSxPQUFPLENBQUMsRUFDNUQ7Z0JBQUUsUUFBUTtnQkFBUyxTQUFTO29CQUFFLGdCQUFnQjtnQkFBbUI7WUFBRTtZQUVyRSxJQUFJLFNBQVMsSUFBSTtnQkFDZixVQUFVLGNBQWM7Z0JBQ3hCLFVBQVUsTUFBTSxRQUFRO2dCQUN4QixVQUFVLE1BQU0sY0FBYztnQkFDOUIsVUFBVSxXQUFXO1lBQ3ZCO1FBQ0YsRUFBRSxPQUFNO1lBQ04sVUFBVSxjQUFjO1lBQ3hCLFVBQVUsTUFBTSxRQUFRO1FBQzFCO0lBQ0Y7SUFHRixPQUFPO0FBQ1Q7QUFFQTs7Q0FFQyxHQUNELFNBQVMsbUJBQW1CLElBQXNCO0lBQ2hELDBCQUEwQjtJQUMxQixNQUFNLFdBQVcsU0FBUyxlQUFlO0lBQ3pDLElBQUksVUFBVSxTQUFTO0lBRXZCLE1BQU0sU0FBUyxTQUFTLGNBQWM7SUFDdEMsT0FBTyxLQUFLO0lBQ1osT0FBTyxNQUFNLFVBQVUsQ0FBQzs7Ozs7Ozs7O0VBU3hCLENBQUM7SUFFRCxNQUFNLGNBQWMsS0FBSyxnQkFBZ0IsSUFDckMsS0FBSyxNQUFNLEFBQUMsS0FBSyxtQkFBbUIsS0FBSyxnQkFBaUIsT0FDMUQ7SUFFSixPQUFPLFlBQVksQ0FBQzs7Ozs7UUFLZCxFQUFFLFlBQVk7Ozs7TUFJaEIsRUFBRSxLQUFLLFFBQVE7OztlQUdOLEVBQUUsS0FBSyxjQUFjO2NBQ3RCLEVBQUUsS0FBSyxjQUFjO2VBQ3BCLEVBQUUsS0FBSyxpQkFBaUI7Ozs7OztFQU1yQyxDQUFDO0lBRUQsaUJBQWlCO0lBQ2pCLE9BQU8sY0FBYyx3QkFBd0IsaUJBQWlCLFNBQVM7UUFDckUsT0FBTyxNQUFNLFlBQVk7UUFDekIsT0FBTyxNQUFNLFVBQVU7UUFDdkIsT0FBTyxNQUFNLFlBQVk7UUFDekIsT0FBTyxNQUFNLGFBQWE7UUFDMUIsV0FBVyxJQUFNLE9BQU8sVUFBVTtJQUNwQztJQUVBLDZDQUE2QztJQUM3QyxNQUFNLGlCQUNKLFNBQVMsY0FBYyw0QkFBNEIsU0FBUztJQUM1RCxTQUFTLGNBQWMsK0JBQStCLFNBQVM7SUFDL0QsU0FBUyxjQUFjLHlCQUE2QixXQUFXO0lBQy9ELFNBQVMsY0FBYyx3QkFBOEIsVUFBVTtJQUMvRCxTQUFTLGNBQWM7SUFFekIsSUFBSSxnQkFDRixlQUFlLGFBQWEsUUFBUSxlQUFlO1NBRW5ELFNBQVMsS0FBSyxhQUFhLFFBQVEsU0FBUyxLQUFLO0FBRXJEOzs7QUM5aENBLFFBQVEsaUJBQWlCLFNBQVUsQ0FBQztJQUNsQyxPQUFPLEtBQUssRUFBRSxhQUFhLElBQUk7UUFBQyxTQUFTO0lBQUM7QUFDNUM7QUFFQSxRQUFRLG9CQUFvQixTQUFVLENBQUM7SUFDckMsT0FBTyxlQUFlLEdBQUcsY0FBYztRQUFDLE9BQU87SUFBSTtBQUNyRDtBQUVBLFFBQVEsWUFBWSxTQUFVLE1BQU0sRUFBRSxJQUFJO0lBQ3hDLE9BQU8sS0FBSyxRQUFRLFFBQVEsU0FBVSxHQUFHO1FBQ3ZDLElBQUksUUFBUSxhQUFhLFFBQVEsZ0JBQWdCLEtBQUssZUFBZSxNQUNuRTtRQUdGLE9BQU8sZUFBZSxNQUFNLEtBQUs7WUFDL0IsWUFBWTtZQUNaLEtBQUs7Z0JBQ0gsT0FBTyxNQUFNLENBQUMsSUFBSTtZQUNwQjtRQUNGO0lBQ0Y7SUFFQSxPQUFPO0FBQ1Q7QUFFQSxRQUFRLFNBQVMsU0FBVSxJQUFJLEVBQUUsUUFBUSxFQUFFLEdBQUc7SUFDNUMsT0FBTyxlQUFlLE1BQU0sVUFBVTtRQUNwQyxZQUFZO1FBQ1osS0FBSztJQUNQO0FBQ0YiLCJzb3VyY2VzIjpbIm5vZGVfbW9kdWxlcy9AcGxhc21vaHEvcGFyY2VsLXJ1bnRpbWUvZGlzdC9ydW50aW1lLTgzNjc5NTk0MjVhM2Q5NzIuanMiLCJjb250ZW50cy90cnVzdC1iYWRnZS50cyIsIm5vZGVfbW9kdWxlcy9AcGFyY2VsL3RyYW5zZm9ybWVyLWpzL3NyYy9lc21vZHVsZS1oZWxwZXJzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbInZhciBkPWdsb2JhbFRoaXMucHJvY2Vzcz8uYXJndnx8W107dmFyIHk9KCk9Pmdsb2JhbFRoaXMucHJvY2Vzcz8uZW52fHx7fTt2YXIgSD1uZXcgU2V0KGQpLF89ZT0+SC5oYXMoZSksRz1kLmZpbHRlcihlPT5lLnN0YXJ0c1dpdGgoXCItLVwiKSYmZS5pbmNsdWRlcyhcIj1cIikpLm1hcChlPT5lLnNwbGl0KFwiPVwiKSkucmVkdWNlKChlLFt0LG9dKT0+KGVbdF09byxlKSx7fSk7dmFyIFo9XyhcIi0tZHJ5LXJ1blwiKSxwPSgpPT5fKFwiLS12ZXJib3NlXCIpfHx5KCkuVkVSQk9TRT09PVwidHJ1ZVwiLHE9cCgpO3ZhciB1PShlPVwiXCIsLi4udCk9PmNvbnNvbGUubG9nKGUucGFkRW5kKDkpLFwifFwiLC4uLnQpO3ZhciB4PSguLi5lKT0+Y29uc29sZS5lcnJvcihcIlxcdXsxRjUzNH0gRVJST1JcIi5wYWRFbmQoOSksXCJ8XCIsLi4uZSksdj0oLi4uZSk9PnUoXCJcXHV7MUY1MzV9IElORk9cIiwuLi5lKSxtPSguLi5lKT0+dShcIlxcdXsxRjdFMH0gV0FSTlwiLC4uLmUpLFM9MCxjPSguLi5lKT0+cCgpJiZ1KGBcXHV7MUY3RTF9ICR7UysrfWAsLi4uZSk7dmFyIG49e1wiaXNDb250ZW50U2NyaXB0XCI6dHJ1ZSxcImlzQmFja2dyb3VuZFwiOmZhbHNlLFwiaXNSZWFjdFwiOmZhbHNlLFwicnVudGltZXNcIjpbXCJzY3JpcHQtcnVudGltZVwiXSxcImhvc3RcIjpcImxvY2FsaG9zdFwiLFwicG9ydFwiOjE4MTUsXCJlbnRyeUZpbGVQYXRoXCI6XCJEOlxcXFx0cnVzdF9lbmdpbmVfaGFja2F0aG9uMVxcXFxleHRlbnNpb25cXFxcY29udGVudHNcXFxcdHJ1c3QtYmFkZ2UudHNcIixcImJ1bmRsZUlkXCI6XCJhZmQ2NGUzNjRiMDRlM2MwXCIsXCJlbnZIYXNoXCI6XCJlNzkyZmJiZGFhNzhlZTg0XCIsXCJ2ZXJib3NlXCI6XCJmYWxzZVwiLFwic2VjdXJlXCI6ZmFsc2UsXCJzZXJ2ZXJQb3J0XCI6MTAxMn07bW9kdWxlLmJ1bmRsZS5ITVJfQlVORExFX0lEPW4uYnVuZGxlSWQ7Z2xvYmFsVGhpcy5wcm9jZXNzPXthcmd2OltdLGVudjp7VkVSQk9TRTpuLnZlcmJvc2V9fTt2YXIgRD1tb2R1bGUuYnVuZGxlLk1vZHVsZTtmdW5jdGlvbiBJKGUpe0QuY2FsbCh0aGlzLGUpLHRoaXMuaG90PXtkYXRhOm1vZHVsZS5idW5kbGUuaG90RGF0YVtlXSxfYWNjZXB0Q2FsbGJhY2tzOltdLF9kaXNwb3NlQ2FsbGJhY2tzOltdLGFjY2VwdDpmdW5jdGlvbih0KXt0aGlzLl9hY2NlcHRDYWxsYmFja3MucHVzaCh0fHxmdW5jdGlvbigpe30pfSxkaXNwb3NlOmZ1bmN0aW9uKHQpe3RoaXMuX2Rpc3Bvc2VDYWxsYmFja3MucHVzaCh0KX19LG1vZHVsZS5idW5kbGUuaG90RGF0YVtlXT12b2lkIDB9bW9kdWxlLmJ1bmRsZS5Nb2R1bGU9STttb2R1bGUuYnVuZGxlLmhvdERhdGE9e307dmFyIGw9Z2xvYmFsVGhpcy5icm93c2VyfHxnbG9iYWxUaGlzLmNocm9tZXx8bnVsbDtmdW5jdGlvbiBiKCl7cmV0dXJuIW4uaG9zdHx8bi5ob3N0PT09XCIwLjAuMC4wXCI/XCJsb2NhbGhvc3RcIjpuLmhvc3R9ZnVuY3Rpb24gQygpe3JldHVybiBuLnBvcnR8fGxvY2F0aW9uLnBvcnR9dmFyIEU9XCJfX3BsYXNtb19ydW50aW1lX3NjcmlwdF9cIjtmdW5jdGlvbiBMKGUsdCl7bGV0e21vZHVsZXM6b309ZTtyZXR1cm4gbz8hIW9bdF06ITF9ZnVuY3Rpb24gTyhlPUMoKSl7bGV0IHQ9YigpO3JldHVybmAke24uc2VjdXJlfHxsb2NhdGlvbi5wcm90b2NvbD09PVwiaHR0cHM6XCImJiEvbG9jYWxob3N0fDEyNy4wLjAuMXwwLjAuMC4wLy50ZXN0KHQpP1wid3NzXCI6XCJ3c1wifTovLyR7dH06JHtlfS9gfWZ1bmN0aW9uIEIoZSl7dHlwZW9mIGUubWVzc2FnZT09XCJzdHJpbmdcIiYmeChcIltwbGFzbW8vcGFyY2VsLXJ1bnRpbWVdOiBcIitlLm1lc3NhZ2UpfWZ1bmN0aW9uIFAoZSl7aWYodHlwZW9mIGdsb2JhbFRoaXMuV2ViU29ja2V0PlwidVwiKXJldHVybjtsZXQgdD1uZXcgV2ViU29ja2V0KE8oKSk7cmV0dXJuIHQuYWRkRXZlbnRMaXN0ZW5lcihcIm1lc3NhZ2VcIixhc3luYyBmdW5jdGlvbihvKXtsZXQgcj1KU09OLnBhcnNlKG8uZGF0YSk7aWYoci50eXBlPT09XCJ1cGRhdGVcIiYmYXdhaXQgZShyLmFzc2V0cyksci50eXBlPT09XCJlcnJvclwiKWZvcihsZXQgYSBvZiByLmRpYWdub3N0aWNzLmFuc2kpe2xldCB3PWEuY29kZWZyYW1lfHxhLnN0YWNrO20oXCJbcGxhc21vL3BhcmNlbC1ydW50aW1lXTogXCIrYS5tZXNzYWdlK2BcbmArdytgXG5cbmArYS5oaW50cy5qb2luKGBcbmApKX19KSx0LmFkZEV2ZW50TGlzdGVuZXIoXCJlcnJvclwiLEIpLHQuYWRkRXZlbnRMaXN0ZW5lcihcIm9wZW5cIiwoKT0+e3YoYFtwbGFzbW8vcGFyY2VsLXJ1bnRpbWVdOiBDb25uZWN0ZWQgdG8gSE1SIHNlcnZlciBmb3IgJHtuLmVudHJ5RmlsZVBhdGh9YCl9KSx0LmFkZEV2ZW50TGlzdGVuZXIoXCJjbG9zZVwiLCgpPT57bShgW3BsYXNtby9wYXJjZWwtcnVudGltZV06IENvbm5lY3Rpb24gdG8gdGhlIEhNUiBzZXJ2ZXIgaXMgY2xvc2VkIGZvciAke24uZW50cnlGaWxlUGF0aH1gKX0pLHR9dmFyIHM9XCJfX3BsYXNtby1sb2FkaW5nX19cIjtmdW5jdGlvbiAkKCl7bGV0IGU9Z2xvYmFsVGhpcy53aW5kb3c/LnRydXN0ZWRUeXBlcztpZih0eXBlb2YgZT5cInVcIilyZXR1cm47bGV0IHQ9ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignbWV0YVtuYW1lPVwidHJ1c3RlZC10eXBlc1wiXScpPy5jb250ZW50Py5zcGxpdChcIiBcIiksbz10P3RbdD8ubGVuZ3RoLTFdLnJlcGxhY2UoLzsvZyxcIlwiKTp2b2lkIDA7cmV0dXJuIHR5cGVvZiBlPFwidVwiP2UuY3JlYXRlUG9saWN5KG98fGB0cnVzdGVkLWh0bWwtJHtzfWAse2NyZWF0ZUhUTUw6YT0+YX0pOnZvaWQgMH12YXIgVD0kKCk7ZnVuY3Rpb24gZygpe3JldHVybiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChzKX1mdW5jdGlvbiBmKCl7cmV0dXJuIWcoKX1mdW5jdGlvbiBGKCl7bGV0IGU9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKTtlLmlkPXM7bGV0IHQ9YFxuICA8c3R5bGU+XG4gICAgIyR7c30ge1xuICAgICAgYmFja2dyb3VuZDogI2YzZjNmMztcbiAgICAgIGNvbG9yOiAjMzMzO1xuICAgICAgYm9yZGVyOiAxcHggc29saWQgIzMzMztcbiAgICAgIGJveC1zaGFkb3c6ICMzMzMgNC43cHggNC43cHg7XG4gICAgfVxuXG4gICAgIyR7c306aG92ZXIge1xuICAgICAgYmFja2dyb3VuZDogI2UzZTNlMztcbiAgICAgIGNvbG9yOiAjNDQ0O1xuICAgIH1cblxuICAgIEBrZXlmcmFtZXMgcGxhc21vLWxvYWRpbmctYW5pbWF0ZS1zdmctZmlsbCB7XG4gICAgICAwJSB7XG4gICAgICAgIGZpbGw6IHRyYW5zcGFyZW50O1xuICAgICAgfVxuICAgIFxuICAgICAgMTAwJSB7XG4gICAgICAgIGZpbGw6ICMzMzM7XG4gICAgICB9XG4gICAgfVxuXG4gICAgIyR7c30gLnN2Zy1lbGVtLTEge1xuICAgICAgYW5pbWF0aW9uOiBwbGFzbW8tbG9hZGluZy1hbmltYXRlLXN2Zy1maWxsIDEuNDdzIGN1YmljLWJlemllcigwLjQ3LCAwLCAwLjc0NSwgMC43MTUpIDAuOHMgYm90aCBpbmZpbml0ZTtcbiAgICB9XG5cbiAgICAjJHtzfSAuc3ZnLWVsZW0tMiB7XG4gICAgICBhbmltYXRpb246IHBsYXNtby1sb2FkaW5nLWFuaW1hdGUtc3ZnLWZpbGwgMS40N3MgY3ViaWMtYmV6aWVyKDAuNDcsIDAsIDAuNzQ1LCAwLjcxNSkgMC45cyBib3RoIGluZmluaXRlO1xuICAgIH1cbiAgICBcbiAgICAjJHtzfSAuc3ZnLWVsZW0tMyB7XG4gICAgICBhbmltYXRpb246IHBsYXNtby1sb2FkaW5nLWFuaW1hdGUtc3ZnLWZpbGwgMS40N3MgY3ViaWMtYmV6aWVyKDAuNDcsIDAsIDAuNzQ1LCAwLjcxNSkgMXMgYm90aCBpbmZpbml0ZTtcbiAgICB9XG5cbiAgICAjJHtzfSAuaGlkZGVuIHtcbiAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgfVxuXG4gIDwvc3R5bGU+XG4gIFxuICA8c3ZnIGhlaWdodD1cIjMyXCIgd2lkdGg9XCIzMlwiIHZpZXdCb3g9XCIwIDAgMjY0IDM1NFwiIGZpbGw9XCJub25lXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiPlxuICAgIDxwYXRoIGQ9XCJNMTM5LjIyMSAyODIuMjQzQzE1NC4yNTIgMjgyLjI0MyAxNjYuOTAzIDI5NC44NDkgMTYxLjMzOCAzMDguODEyQzE1OS40ODkgMzEzLjQ1NCAxNTcuMTUgMzE3LjkxMyAxNTQuMzQ3IDMyMi4xMDlDMTQ2LjQ2NCAzMzMuOTA5IDEzNS4yNiAzNDMuMTA3IDEyMi4xNTEgMzQ4LjUzOEMxMDkuMDQzIDM1My45NjkgOTQuNjE4MiAzNTUuMzkgODAuNzAyMiAzNTIuNjIxQzY2Ljc4NjEgMzQ5Ljg1MiA1NC4wMDM0IDM0My4wMTggNDMuOTcwNSAzMzIuOTgzQzMzLjkzNzUgMzIyLjk0NyAyNy4xMDUgMzEwLjE2MiAyNC4zMzY5IDI5Ni4yNDJDMjEuNTY4OSAyODIuMzIzIDIyLjk4OTUgMjY3Ljg5NSAyOC40MTkzIDI1NC43ODNDMzMuODQ5MSAyNDEuNjcxIDQzLjA0NDEgMjMwLjQ2NCA1NC44NDE2IDIyMi41NzlDNTkuMDM1MyAyMTkuNzc3IDYzLjQ5MDggMjE3LjQzOCA2OC4xMjk1IDIxNS41ODhDODIuMDkxNSAyMTAuMDIxIDk0LjY5NzggMjIyLjY3MSA5NC42OTc4IDIzNy43MDNMOTQuNjk3OCAyNTUuMDI3Qzk0LjY5NzggMjcwLjA1OCAxMDYuODgzIDI4Mi4yNDMgMTIxLjkxNCAyODIuMjQzSDEzOS4yMjFaXCIgZmlsbD1cIiMzMzNcIiBjbGFzcz1cInN2Zy1lbGVtLTFcIiA+PC9wYXRoPlxuICAgIDxwYXRoIGQ9XCJNMTkyLjI2MSAxNDIuMDI4QzE5Mi4yNjEgMTI2Ljk5NiAyMDQuODY3IDExNC4zNDYgMjE4LjgyOSAxMTkuOTEzQzIyMy40NjggMTIxLjc2MyAyMjcuOTIzIDEyNC4xMDIgMjMyLjExNyAxMjYuOTA0QzI0My45MTUgMTM0Ljc4OSAyNTMuMTEgMTQ1Ljk5NiAyNTguNTM5IDE1OS4xMDhDMjYzLjk2OSAxNzIuMjIgMjY1LjM5IDE4Ni42NDggMjYyLjYyMiAyMDAuNTY3QzI1OS44NTQgMjE0LjQ4NyAyNTMuMDIxIDIyNy4yNzIgMjQyLjk4OCAyMzcuMzA4QzIzMi45NTUgMjQ3LjM0MyAyMjAuMTczIDI1NC4xNzcgMjA2LjI1NiAyNTYuOTQ2QzE5Mi4zNCAyNTkuNzE1IDE3Ny45MTYgMjU4LjI5NCAxNjQuODA3IDI1Mi44NjNDMTUxLjY5OSAyNDcuNDMyIDE0MC40OTUgMjM4LjIzNCAxMzIuNjEyIDIyNi40MzRDMTI5LjgwOCAyMjIuMjM4IDEyNy40NyAyMTcuNzc5IDEyNS42MiAyMTMuMTM3QzEyMC4wNTYgMTk5LjE3NCAxMzIuNzA3IDE4Ni41NjggMTQ3LjczOCAxODYuNTY4TDE2NS4wNDQgMTg2LjU2OEMxODAuMDc2IDE4Ni41NjggMTkyLjI2MSAxNzQuMzgzIDE5Mi4yNjEgMTU5LjM1MkwxOTIuMjYxIDE0Mi4wMjhaXCIgZmlsbD1cIiMzMzNcIiBjbGFzcz1cInN2Zy1lbGVtLTJcIiA+PC9wYXRoPlxuICAgIDxwYXRoIGQ9XCJNOTUuNjUyMiAxNjQuMTM1Qzk1LjY1MjIgMTc5LjE2NyA4My4yMjc5IDE5MS43MjUgNjguODAxMyAxODcuNTA1QzU5LjUxNDUgMTg0Ljc4OCA1MC42NDMyIDE4MC42NjMgNDIuNTEwNiAxNzUuMjI3QzI2Ljc4MDYgMTY0LjcxNCAxNC41MjA2IDE0OS43NzIgNy4yODA4OSAxMzIuMjg5QzAuMDQxMTgzIDExNC44MDcgLTEuODUzMDUgOTUuNTY5NyAxLjgzNzcyIDc3LjAxMDRDNS41Mjg0OSA1OC40NTExIDE0LjYzODUgNDEuNDAzMyAyOC4wMTU3IDI4LjAyMjhDNDEuMzkzIDE0LjY0MjMgNTguNDM2NiA1LjUzMDA2IDc2Ljk5MTQgMS44MzgzOUM5NS41NDYxIC0xLjg1MzI5IDExNC43NzkgMC4wNDE0MTYyIDEzMi4yNTcgNy4yODI5QzE0OS43MzUgMTQuNTI0NCAxNjQuNjc0IDI2Ljc4NzQgMTc1LjE4NCA0Mi41MjEyQzE4MC42MiA1MC42NTc2IDE4NC43NDQgNTkuNTMzMiAxODcuNDYgNjguODI0NUMxOTEuNjc4IDgzLjI1MTkgMTc5LjExOSA5NS42NzU5IDE2NC4wODggOTUuNjc1OUwxMjIuODY5IDk1LjY3NTlDMTA3LjgzNyA5NS42NzU5IDk1LjY1MjIgMTA3Ljg2MSA5NS42NTIyIDEyMi44OTJMOTUuNjUyMiAxNjQuMTM1WlwiIGZpbGw9XCIjMzMzXCIgY2xhc3M9XCJzdmctZWxlbS0zXCI+PC9wYXRoPlxuICA8L3N2Zz5cbiAgPHNwYW4gY2xhc3M9XCJoaWRkZW5cIj5Db250ZXh0IEludmFsaWRhdGVkLCBQcmVzcyB0byBSZWxvYWQ8L3NwYW4+XG4gIGA7cmV0dXJuIGUuaW5uZXJIVE1MPVQ/VC5jcmVhdGVIVE1MKHQpOnQsZS5zdHlsZS5wb2ludGVyRXZlbnRzPVwibm9uZVwiLGUuc3R5bGUucG9zaXRpb249XCJmaXhlZFwiLGUuc3R5bGUuYm90dG9tPVwiMTQuN3B4XCIsZS5zdHlsZS5yaWdodD1cIjE0LjdweFwiLGUuc3R5bGUuZm9udEZhbWlseT1cInNhbnMtc2VyaWZcIixlLnN0eWxlLmRpc3BsYXk9XCJmbGV4XCIsZS5zdHlsZS5qdXN0aWZ5Q29udGVudD1cImNlbnRlclwiLGUuc3R5bGUuYWxpZ25JdGVtcz1cImNlbnRlclwiLGUuc3R5bGUucGFkZGluZz1cIjE0LjdweFwiLGUuc3R5bGUuZ2FwPVwiMTQuN3B4XCIsZS5zdHlsZS5ib3JkZXJSYWRpdXM9XCI0LjdweFwiLGUuc3R5bGUuekluZGV4PVwiMjE0NzQ4MzY0N1wiLGUuc3R5bGUub3BhY2l0eT1cIjBcIixlLnN0eWxlLnRyYW5zaXRpb249XCJhbGwgMC40N3MgZWFzZS1pbi1vdXRcIixlfWZ1bmN0aW9uIE4oZSl7cmV0dXJuIG5ldyBQcm9taXNlKHQ9Pntkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ/KGYoKSYmKGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5hcHBlbmRDaGlsZChlKSx0KCkpLHQoKSk6Z2xvYmFsVGhpcy5hZGRFdmVudExpc3RlbmVyKFwiRE9NQ29udGVudExvYWRlZFwiLCgpPT57ZigpJiZkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuYXBwZW5kQ2hpbGQoZSksdCgpfSl9KX12YXIgaz0oKT0+e2xldCBlO2lmKGYoKSl7bGV0IHQ9RigpO2U9Tih0KX1yZXR1cm57c2hvdzphc3luYyh7cmVsb2FkQnV0dG9uOnQ9ITF9PXt9KT0+e2F3YWl0IGU7bGV0IG89ZygpO28uc3R5bGUub3BhY2l0eT1cIjFcIix0JiYoby5vbmNsaWNrPXI9PntyLnN0b3BQcm9wYWdhdGlvbigpLGdsb2JhbFRoaXMubG9jYXRpb24ucmVsb2FkKCl9LG8ucXVlcnlTZWxlY3RvcihcInNwYW5cIikuY2xhc3NMaXN0LnJlbW92ZShcImhpZGRlblwiKSxvLnN0eWxlLmN1cnNvcj1cInBvaW50ZXJcIixvLnN0eWxlLnBvaW50ZXJFdmVudHM9XCJhbGxcIil9LGhpZGU6YXN5bmMoKT0+e2F3YWl0IGU7bGV0IHQ9ZygpO3Quc3R5bGUub3BhY2l0eT1cIjBcIn19fTt2YXIgVz1gJHtFfSR7bW9kdWxlLmlkfV9fYCxpLEE9ITEsTT1rKCk7YXN5bmMgZnVuY3Rpb24gaCgpe2MoXCJTY3JpcHQgUnVudGltZSAtIHJlbG9hZGluZ1wiKSxBP2dsb2JhbFRoaXMubG9jYXRpb24/LnJlbG9hZD8uKCk6TS5zaG93KHtyZWxvYWRCdXR0b246ITB9KX1mdW5jdGlvbiBSKCl7aT8uZGlzY29ubmVjdCgpLGk9bD8ucnVudGltZS5jb25uZWN0KHtuYW1lOld9KSxpLm9uRGlzY29ubmVjdC5hZGRMaXN0ZW5lcigoKT0+e2goKX0pLGkub25NZXNzYWdlLmFkZExpc3RlbmVyKGU9PntlLl9fcGxhc21vX2NzX3JlbG9hZF9fJiZoKCksZS5fX3BsYXNtb19jc19hY3RpdmVfdGFiX18mJihBPSEwKX0pfWZ1bmN0aW9uIGooKXtpZihsPy5ydW50aW1lKXRyeXtSKCksc2V0SW50ZXJ2YWwoUiwyNGUzKX1jYXRjaHtyZXR1cm59fWooKTtQKGFzeW5jIGU9PntjKFwiU2NyaXB0IHJ1bnRpbWUgLSBvbiB1cGRhdGVkIGFzc2V0c1wiKSxlLmZpbHRlcihvPT5vLmVudkhhc2g9PT1uLmVudkhhc2gpLnNvbWUobz0+TChtb2R1bGUuYnVuZGxlLG8uaWQpKSYmKE0uc2hvdygpLGw/LnJ1bnRpbWU/aS5wb3N0TWVzc2FnZSh7X19wbGFzbW9fY3NfY2hhbmdlZF9fOiEwfSk6c2V0VGltZW91dCgoKT0+e2goKX0sNDcwMCkpfSk7XG4iLCJpbXBvcnQgdHlwZSB7IFBsYXNtb0NTQ29uZmlnIH0gZnJvbSBcInBsYXNtb1wiXG5cbmV4cG9ydCBjb25zdCBjb25maWc6IFBsYXNtb0NTQ29uZmlnID0ge1xuICBtYXRjaGVzOiBbXG4gICAgXCJodHRwczovLyouYW1hem9uLmNvbS8qXCIsXG4gICAgXCJodHRwczovLyouYW1hem9uLmluLypcIixcbiAgICBcImh0dHBzOi8vKi5hbWF6b24uY28udWsvKlwiLFxuICAgIFwiaHR0cHM6Ly8qLmZsaXBrYXJ0LmNvbS8qXCIsXG4gICAgXCJodHRwczovLyoubXludHJhLmNvbS8qXCIsXG4gICAgXCJodHRwczovLyoubWVlc2hvLmNvbS8qXCIsXG4gIF0sXG4gIHJ1bl9hdDogXCJkb2N1bWVudF9pZGxlXCIsXG59XG5cbi8qKlxuICogVHJ1c3QgQmFkZ2UgQ29udGVudCBTY3JpcHQgdjMuMFxuICogLSBUcnVzdCBiYWRnZXMgZm9yIGdlbnVpbmUgcmV2aWV3c1xuICogLSBcIlRoZSBGYWRlXCIgdmlzdWFsIG1vZGUgZm9yIHN1c3BpY2lvdXMgcmV2aWV3c1xuICogLSBTSEFQIGV4cGxhbmF0aW9uIGluamVjdGlvblxuICogLSBUcnV0aCBTdW1tYXJ5IGJhbm5lciBpbmplY3Rpb25cbiAqIC0gTXV0YXRpb25PYnNlcnZlciBhdXRvLXNjYW4gb24gcGFnaW5hdGlvbiAvIFwiTG9hZCBNb3JlXCJcbiAqIC0gSW1hZ2UgZHVwbGljYXRlIGJhZGdlc1xuICogLSBTUEEgbmF2aWdhdGlvbiBkZXRlY3Rpb24gdmlhIHBvcHN0YXRlXG4gKi9cblxuaW50ZXJmYWNlIEJhZGdlRGF0YSB7XG4gIGVsZW1lbnRJZDogc3RyaW5nXG4gIHRydXN0X3Njb3JlOiBudW1iZXJcbiAgaXNfc3VzcGljaW91czogYm9vbGVhblxuICBmbGFnX3JlYXNvbjogc3RyaW5nXG4gIGRldGFpbGVkX3JlYXNvbjogc3RyaW5nXG4gIHJldmlld19pZDogc3RyaW5nXG4gIHNpbWlsYXJpdHlfc2NvcmU6IG51bWJlclxuICBpc190ZW1wbGF0ZV9ib3Q6IGJvb2xlYW5cbiAgaXNfYnVyc3RfZmxhZ2dlZDogYm9vbGVhblxuICBtb2RlbF9jb25maWRlbmNlOiBudW1iZXJcbiAgaW1hZ2VfZHVwbGljYXRlX2ZsYWc/OiBib29sZWFuXG59XG5cbmludGVyZmFjZSBUcnV0aFN1bW1hcnlEYXRhIHtcbiAgc3VtbWFyeTogc3RyaW5nXG4gIHRvdGFsX3Jldmlld3M6IG51bWJlclxuICBnZW51aW5lX2NvdW50OiBudW1iZXJcbiAgc3VzcGljaW91c19jb3VudDogbnVtYmVyXG59XG5cbmxldCBmYWRlTW9kZSA9IHRydWUgLy8gRGVmYXVsdCB0byBlbmFibGVkXG5sZXQgc3RyaWN0bmVzc0xldmVsOiBcImxlbmllbnRcIiB8IFwibm9ybWFsXCIgfCBcInN0cmljdFwiID0gXCJub3JtYWxcIlxuXG4vLyBUcmFjayBhbHJlYWR5LXNjYW5uZWQgZWxlbWVudHMgdG8gYXZvaWQgZHVwbGljYXRlc1xuY29uc3Qgc2Nhbm5lZEVsZW1lbnRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKVxubGV0IGF1dG9TY2FuRGVib3VuY2VUaW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0VGltZW91dD4gfCBudWxsID0gbnVsbFxubGV0IG11dGF0aW9uT2JzZXJ2ZXI6IE11dGF0aW9uT2JzZXJ2ZXIgfCBudWxsID0gbnVsbFxubGV0IGxhc3RVcmwgPSB3aW5kb3cubG9jYXRpb24uaHJlZlxuXG4vLyBMb2FkIHByZWZlcmVuY2VzXG5jaHJvbWUuc3RvcmFnZT8ubG9jYWw/LmdldChbXCJmYWRlTW9kZVwiLCBcInN0cmljdG5lc3NMZXZlbFwiXSwgKHJlc3VsdCkgPT4ge1xuICBmYWRlTW9kZSA9IHJlc3VsdC5mYWRlTW9kZSAhPT0gZmFsc2UgLy8gRGVmYXVsdCB0cnVlXG4gIHN0cmljdG5lc3NMZXZlbCA9IHJlc3VsdC5zdHJpY3RuZXNzTGV2ZWwgfHwgXCJub3JtYWxcIlxufSlcblxuLy8gTGlzdGVuIGZvciBwcmVmZXJlbmNlIGNoYW5nZXNcbmNocm9tZS5zdG9yYWdlPy5vbkNoYW5nZWQ/LmFkZExpc3RlbmVyKChjaGFuZ2VzKSA9PiB7XG4gIGlmIChjaGFuZ2VzLmZhZGVNb2RlKSB7XG4gICAgZmFkZU1vZGUgPSBjaGFuZ2VzLmZhZGVNb2RlLm5ld1ZhbHVlICE9PSBmYWxzZVxuICAgIC8vIFJlLWFwcGx5IGFsbCBiYWRnZXMgd2l0aCBuZXcgbW9kZVxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJbZGF0YS10cnVzdC1lbmdpbmUtaWRdXCIpLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBjb25zdCBodG1sRWwgPSBlbCBhcyBIVE1MRWxlbWVudFxuICAgICAgaWYgKGZhZGVNb2RlKSB7XG4gICAgICAgIGlmIChodG1sRWwuZGF0YXNldC50ZVN1c3BpY2lvdXMgPT09IFwidHJ1ZVwiKSB7XG4gICAgICAgICAgaHRtbEVsLnN0eWxlLm9wYWNpdHkgPSBcIjAuM1wiXG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGh0bWxFbC5zdHlsZS5vcGFjaXR5ID0gXCIxXCJcbiAgICAgIH1cbiAgICB9KVxuICB9XG4gIGlmIChjaGFuZ2VzLnN0cmljdG5lc3NMZXZlbCkge1xuICAgIHN0cmljdG5lc3NMZXZlbCA9IGNoYW5nZXMuc3RyaWN0bmVzc0xldmVsLm5ld1ZhbHVlIHx8IFwibm9ybWFsXCJcbiAgfVxufSlcblxuLy8g4pSA4pSA4pSAIEdsb2JhbCBTdHlsZXMg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG5cbmZ1bmN0aW9uIGluamVjdEdsb2JhbFN0eWxlcygpIHtcbiAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidGUtZ2xvYmFsLXN0eWxlc1wiKSkgcmV0dXJuXG5cbiAgY29uc3Qgc3R5bGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3R5bGVcIilcbiAgc3R5bGUuaWQgPSBcInRlLWdsb2JhbC1zdHlsZXNcIlxuICBzdHlsZS50ZXh0Q29udGVudCA9IGBcbiAgICBAa2V5ZnJhbWVzIHRlQmFkZ2VGYWRlSW4ge1xuICAgICAgZnJvbSB7IG9wYWNpdHk6IDA7IHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtMTBweCk7IH1cbiAgICAgIHRvIHsgb3BhY2l0eTogMTsgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDApOyB9XG4gICAgfVxuICAgIEBrZXlmcmFtZXMgdGVQdWxzZUdsb3cge1xuICAgICAgMCUsIDEwMCUgeyBib3gtc2hhZG93OiAwIDAgNHB4IHJnYmEoMCwyNTUsMTM2LDAuMik7IH1cbiAgICAgIDUwJSB7IGJveC1zaGFkb3c6IDAgMCAxMnB4IHJnYmEoMCwyNTUsMTM2LDAuNCk7IH1cbiAgICB9XG4gICAgQGtleWZyYW1lcyB0ZVN1bW1hcnlTbGlkZSB7XG4gICAgICBmcm9tIHsgb3BhY2l0eTogMDsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0yMHB4KTsgfVxuICAgICAgdG8geyBvcGFjaXR5OiAxOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoMCk7IH1cbiAgICB9XG4gICAgQGtleWZyYW1lcyB0ZUF1dG9TY2FuUHVsc2Uge1xuICAgICAgMCUsIDEwMCUgeyBib3JkZXItY29sb3I6IHJnYmEoMCwyMTIsMjU1LDAuMik7IH1cbiAgICAgIDUwJSB7IGJvcmRlci1jb2xvcjogcmdiYSgwLDIxMiwyNTUsMC42KTsgfVxuICAgIH1cbiAgICAudGUtZmFkZS10cmFuc2l0aW9uIHtcbiAgICAgIHRyYW5zaXRpb246IG9wYWNpdHkgMC42cyBlYXNlLCBtYXgtaGVpZ2h0IDAuNHMgZWFzZSwgcGFkZGluZyAwLjRzIGVhc2U7XG4gICAgfVxuICAgIC50ZS1jb2xsYXBzZWQge1xuICAgICAgbWF4LWhlaWdodDogNjBweCAhaW1wb3J0YW50O1xuICAgICAgb3ZlcmZsb3c6IGhpZGRlbiAhaW1wb3J0YW50O1xuICAgICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIH1cbiAgICAudGUtY29sbGFwc2VkOjphZnRlciB7XG4gICAgICBjb250ZW50OiAnJztcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIGJvdHRvbTogMDtcbiAgICAgIGxlZnQ6IDA7XG4gICAgICByaWdodDogMDtcbiAgICAgIGhlaWdodDogMzBweDtcbiAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCh0cmFuc3BhcmVudCwgcmdiYSgyMCwyMCwzMCwwLjgpKTtcbiAgICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIH1cbiAgICAudGUtYXV0by1zY2FubmluZyB7XG4gICAgICBhbmltYXRpb246IHRlQXV0b1NjYW5QdWxzZSAxLjVzIGVhc2UtaW4tb3V0IGluZmluaXRlO1xuICAgICAgYm9yZGVyOiAxcHggZGFzaGVkIHJnYmEoMCwyMTIsMjU1LDAuMyk7XG4gICAgICBib3JkZXItcmFkaXVzOiA0cHg7XG4gICAgfVxuICBgXG4gIGRvY3VtZW50LmhlYWQuYXBwZW5kQ2hpbGQoc3R5bGUpXG59XG5cbi8vIOKUgOKUgOKUgCBNZXNzYWdlIExpc3RlbmVycyDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcblxuY2hyb21lLnJ1bnRpbWUub25NZXNzYWdlLmFkZExpc3RlbmVyKChtZXNzYWdlLCBzZW5kZXIsIHNlbmRSZXNwb25zZSkgPT4ge1xuICBpZiAobWVzc2FnZS50eXBlID09PSBcIklOSkVDVF9CQURHRVNcIikge1xuICAgIGluamVjdEdsb2JhbFN0eWxlcygpXG4gICAgY29uc3QgeyByZXN1bHRzLCByZXZpZXdzIH0gPSBtZXNzYWdlXG5cbiAgICByZXN1bHRzLmZvckVhY2goKHJlc3VsdDogYW55LCBpbmRleDogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCByZXZpZXcgPSByZXZpZXdzW2luZGV4XVxuICAgICAgaWYgKCFyZXZpZXcpIHJldHVyblxuXG4gICAgICBjb25zdCB0YXJnZXRFbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAgIGBbZGF0YS10cnVzdC1lbmdpbmUtaWQ9XCIke3Jldmlldy5lbGVtZW50SWR9XCJdYFxuICAgICAgKSBhcyBIVE1MRWxlbWVudFxuICAgICAgaWYgKCF0YXJnZXRFbCkgcmV0dXJuXG5cbiAgICAgIC8vIFRyYWNrIHNjYW5uZWQgZWxlbWVudFxuICAgICAgc2Nhbm5lZEVsZW1lbnRJZHMuYWRkKHJldmlldy5lbGVtZW50SWQpXG5cbiAgICAgIC8vIFJlbW92ZSBleGlzdGluZyBiYWRnZSBpZiByZS1zY2FubmluZ1xuICAgICAgY29uc3QgZXhpc3RpbmdCYWRnZSA9IHRhcmdldEVsLnF1ZXJ5U2VsZWN0b3IoXCIudGUtdHJ1c3QtYmFkZ2VcIilcbiAgICAgIGlmIChleGlzdGluZ0JhZGdlKSBleGlzdGluZ0JhZGdlLnJlbW92ZSgpXG4gICAgICBjb25zdCBleGlzdGluZ0NvbGxhcHNlID0gdGFyZ2V0RWwucXVlcnlTZWxlY3RvcihcIi50ZS1jb2xsYXBzZS10b2dnbGVcIilcbiAgICAgIGlmIChleGlzdGluZ0NvbGxhcHNlKSBleGlzdGluZ0NvbGxhcHNlLnJlbW92ZSgpXG5cbiAgICAgIC8vIENyZWF0ZSBhbmQgaW5qZWN0IGJhZGdlXG4gICAgICBjb25zdCBiYWRnZSA9IGNyZWF0ZUJhZGdlKHtcbiAgICAgICAgZWxlbWVudElkOiByZXZpZXcuZWxlbWVudElkLFxuICAgICAgICB0cnVzdF9zY29yZTogcmVzdWx0LnRydXN0X3Njb3JlLFxuICAgICAgICBpc19zdXNwaWNpb3VzOiByZXN1bHQuaXNfc3VzcGljaW91cyxcbiAgICAgICAgZmxhZ19yZWFzb246IHJlc3VsdC5mbGFnX3JlYXNvbixcbiAgICAgICAgZGV0YWlsZWRfcmVhc29uOiByZXN1bHQuZGV0YWlsZWRfcmVhc29uIHx8IFwiXCIsXG4gICAgICAgIHJldmlld19pZDogcmVzdWx0LnJldmlld19pZCxcbiAgICAgICAgc2ltaWxhcml0eV9zY29yZTogcmVzdWx0LnNpbWlsYXJpdHlfc2NvcmUgfHwgMCxcbiAgICAgICAgaXNfdGVtcGxhdGVfYm90OiByZXN1bHQuaXNfdGVtcGxhdGVfYm90IHx8IGZhbHNlLFxuICAgICAgICBpc19idXJzdF9mbGFnZ2VkOiByZXN1bHQuaXNfYnVyc3RfZmxhZ2dlZCB8fCBmYWxzZSxcbiAgICAgICAgbW9kZWxfY29uZmlkZW5jZTogcmVzdWx0Lm1vZGVsX2NvbmZpZGVuY2UgfHwgMCxcbiAgICAgICAgaW1hZ2VfZHVwbGljYXRlX2ZsYWc6IHJlc3VsdC5pbWFnZV9kdXBsaWNhdGVfZmxhZyB8fCBmYWxzZSxcbiAgICAgIH0pXG5cbiAgICAgIHRhcmdldEVsLnN0eWxlLnBvc2l0aW9uID0gXCJyZWxhdGl2ZVwiXG4gICAgICB0YXJnZXRFbC5jbGFzc0xpc3QuYWRkKFwidGUtZmFkZS10cmFuc2l0aW9uXCIpXG4gICAgICB0YXJnZXRFbC5kYXRhc2V0LnRlU3VzcGljaW91cyA9IFN0cmluZyhyZXN1bHQuaXNfc3VzcGljaW91cylcbiAgICAgIHRhcmdldEVsLmluc2VydEJlZm9yZShiYWRnZSwgdGFyZ2V0RWwuZmlyc3RDaGlsZClcblxuICAgICAgLy8g4pSA4pSAIFwiVGhlIEZhZGVcIiDilIDilIAgVmlzdWFsIERpZmYgTW9kZSBmb3IgU3VzcGljaW91cyBSZXZpZXdzXG4gICAgICBpZiAocmVzdWx0LmlzX3N1c3BpY2lvdXMgJiYgZmFkZU1vZGUpIHtcbiAgICAgICAgdGFyZ2V0RWwuc3R5bGUub3BhY2l0eSA9IFwiMC4zXCJcbiAgICAgICAgdGFyZ2V0RWwuY2xhc3NMaXN0LmFkZChcInRlLWNvbGxhcHNlZFwiKVxuXG4gICAgICAgIC8vIEFkZCBjb2xsYXBzZSB0b2dnbGVcbiAgICAgICAgY29uc3QgdG9nZ2xlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICAgICAgICB0b2dnbGUuY2xhc3NOYW1lID0gXCJ0ZS1jb2xsYXBzZS10b2dnbGVcIlxuICAgICAgICB0b2dnbGUuc3R5bGUuY3NzVGV4dCA9IGBcbiAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgYm90dG9tOiA0cHg7XG4gICAgICAgICAgbGVmdDogNTAlO1xuICAgICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgICAgICAgICB6LWluZGV4OiAxMDA7XG4gICAgICAgICAgYmFja2dyb3VuZDogcmdiYSgyNTUsNTEsMTAyLDAuOSk7XG4gICAgICAgICAgY29sb3I6ICNmZmY7XG4gICAgICAgICAgcGFkZGluZzogNHB4IDE0cHg7XG4gICAgICAgICAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICAgICAgICBmb250LXNpemU6IDExcHg7XG4gICAgICAgICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIC1hcHBsZS1zeXN0ZW0sIHNhbnMtc2VyaWY7XG4gICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgICAgICAgbGV0dGVyLXNwYWNpbmc6IDAuM3B4O1xuICAgICAgICAgIGJhY2tkcm9wLWZpbHRlcjogYmx1cig4cHgpO1xuICAgICAgICAgIHRyYW5zaXRpb246IGFsbCAwLjJzO1xuICAgICAgICBgXG4gICAgICAgIHRvZ2dsZS50ZXh0Q29udGVudCA9IFwi4pqgIEZsYWdnZWQg4oCUIFNob3cgYW55d2F5XCJcbiAgICAgICAgdG9nZ2xlLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZSkgPT4ge1xuICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKClcbiAgICAgICAgICBpZiAodGFyZ2V0RWwuc3R5bGUub3BhY2l0eSA9PT0gXCIwLjNcIikge1xuICAgICAgICAgICAgdGFyZ2V0RWwuc3R5bGUub3BhY2l0eSA9IFwiMVwiXG4gICAgICAgICAgICB0YXJnZXRFbC5jbGFzc0xpc3QucmVtb3ZlKFwidGUtY29sbGFwc2VkXCIpXG4gICAgICAgICAgICB0b2dnbGUudGV4dENvbnRlbnQgPSBcIuKaoCBDb2xsYXBzZSBmbGFnZ2VkIHJldmlld1wiXG4gICAgICAgICAgICB0b2dnbGUuc3R5bGUuYmFja2dyb3VuZCA9IFwicmdiYSgyNTUsNTEsMTAyLDAuNSlcIlxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0YXJnZXRFbC5zdHlsZS5vcGFjaXR5ID0gXCIwLjNcIlxuICAgICAgICAgICAgdGFyZ2V0RWwuY2xhc3NMaXN0LmFkZChcInRlLWNvbGxhcHNlZFwiKVxuICAgICAgICAgICAgdG9nZ2xlLnRleHRDb250ZW50ID0gXCLimqAgRmxhZ2dlZCDigJQgU2hvdyBhbnl3YXlcIlxuICAgICAgICAgICAgdG9nZ2xlLnN0eWxlLmJhY2tncm91bmQgPSBcInJnYmEoMjU1LDUxLDEwMiwwLjkpXCJcbiAgICAgICAgICB9XG4gICAgICAgIH0pXG4gICAgICAgIHRhcmdldEVsLmFwcGVuZENoaWxkKHRvZ2dsZSlcbiAgICAgIH0gZWxzZSBpZiAoIXJlc3VsdC5pc19zdXNwaWNpb3VzKSB7XG4gICAgICAgIC8vIEdlbnVpbmUgcmV2aWV3OiBzdWJ0bGUgZ3JlZW4gZ2xvd1xuICAgICAgICB0YXJnZXRFbC5zdHlsZS5ib3JkZXJMZWZ0ID0gXCIzcHggc29saWQgIzAwZmY4OFwiXG4gICAgICAgIHRhcmdldEVsLnN0eWxlLm9wYWNpdHkgPSBcIjFcIlxuICAgICAgfVxuICAgIH0pXG5cbiAgICBzZW5kUmVzcG9uc2UoeyBzdWNjZXNzOiB0cnVlLCBpbmplY3RlZDogcmVzdWx0cy5sZW5ndGggfSlcbiAgfVxuXG4gIGlmIChtZXNzYWdlLnR5cGUgPT09IFwiSU5KRUNUX1RSVVRIX1NVTU1BUllcIikge1xuICAgIGluamVjdEdsb2JhbFN0eWxlcygpXG4gICAgaW5qZWN0VHJ1dGhTdW1tYXJ5KG1lc3NhZ2UuZGF0YSlcbiAgICBzZW5kUmVzcG9uc2UoeyBzdWNjZXNzOiB0cnVlIH0pXG4gIH1cblxuICAvLyB2My4wOiBTdGFydC9zdG9wIGF1dG8tc2NhbiBvYnNlcnZlclxuICBpZiAobWVzc2FnZS50eXBlID09PSBcIlNUQVJUX0FVVE9fU0NBTlwiKSB7XG4gICAgc3RhcnRNdXRhdGlvbk9ic2VydmVyKClcbiAgICBzZW5kUmVzcG9uc2UoeyBzdWNjZXNzOiB0cnVlIH0pXG4gIH1cblxuICBpZiAobWVzc2FnZS50eXBlID09PSBcIlNUT1BfQVVUT19TQ0FOXCIpIHtcbiAgICBzdG9wTXV0YXRpb25PYnNlcnZlcigpXG4gICAgc2VuZFJlc3BvbnNlKHsgc3VjY2VzczogdHJ1ZSB9KVxuICB9XG5cbiAgcmV0dXJuIHRydWVcbn0pXG5cblxuLy8g4pSA4pSA4pSAIFBsYXRmb3JtIERldGVjdGlvbiBIZWxwZXJzIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuXG4vKipcbiAqIERldGVjdCBjdXJyZW50IHBsYXRmb3JtIGZyb20gVVJMLlxuICovXG5mdW5jdGlvbiBkZXRlY3RQbGF0Zm9ybSgpOiB7IHBsYXRmb3JtOiBzdHJpbmc7IHByb2R1Y3ROYW1lOiBzdHJpbmcgfSB7XG4gIGNvbnN0IHVybCA9IHdpbmRvdy5sb2NhdGlvbi5ocmVmXG5cbiAgaWYgKC9hbWF6b25cXC4oY29tfGlufGNvXFwudWspLy50ZXN0KHVybCkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGxhdGZvcm06IFwiYW1hem9uXCIsXG4gICAgICBwcm9kdWN0TmFtZTogZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNwcm9kdWN0VGl0bGVcIik/LnRleHRDb250ZW50Py50cmltKCkgfHxcbiAgICAgICAgZG9jdW1lbnQudGl0bGUuc3BsaXQoXCI6XCIpWzBdLnRyaW0oKSxcbiAgICB9XG4gIH0gZWxzZSBpZiAoL2ZsaXBrYXJ0XFwuY29tLy50ZXN0KHVybCkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGxhdGZvcm06IFwiZmxpcGthcnRcIixcbiAgICAgIHByb2R1Y3ROYW1lOlxuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiaDEgc3BhbltjbGFzc11cIik/LnRleHRDb250ZW50Py50cmltKCkgfHxcbiAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2NsYXNzKj1cIlZVLVpFelwiXScpPy50ZXh0Q29udGVudD8udHJpbSgpIHx8XG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJoMVwiKT8udGV4dENvbnRlbnQ/LnRyaW0oKSB8fFxuICAgICAgICBkb2N1bWVudC50aXRsZS5zcGxpdChcIi1cIilbMF0udHJpbSgpLFxuICAgIH1cbiAgfSBlbHNlIGlmICgvbXludHJhXFwuY29tLy50ZXN0KHVybCkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGxhdGZvcm06IFwibXludHJhXCIsXG4gICAgICBwcm9kdWN0TmFtZTogZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wZHAtbmFtZVwiKT8udGV4dENvbnRlbnQ/LnRyaW0oKSB8fFxuICAgICAgICBkb2N1bWVudC50aXRsZS5zcGxpdChcIi1cIilbMF0udHJpbSgpLFxuICAgIH1cbiAgfSBlbHNlIGlmICgvbWVlc2hvXFwuY29tLy50ZXN0KHVybCkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcGxhdGZvcm06IFwibWVlc2hvXCIsXG4gICAgICBwcm9kdWN0TmFtZTpcbiAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2NsYXNzKj1cIlByb2R1Y3REZXNjcmlwdGlvblwiXSBoMScpPy50ZXh0Q29udGVudD8udHJpbSgpIHx8XG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCJoMVwiKT8udGV4dENvbnRlbnQ/LnRyaW0oKSB8fFxuICAgICAgICBkb2N1bWVudC50aXRsZS5zcGxpdChcIi1cIilbMF0udHJpbSgpLFxuICAgIH1cbiAgfVxuICByZXR1cm4geyBwbGF0Zm9ybTogXCJcIiwgcHJvZHVjdE5hbWU6IGRvY3VtZW50LnRpdGxlIH1cbn1cblxuXG4vLyDilIDilIDilIAgTXV0YXRpb25PYnNlcnZlciBBdXRvLVNjYW4gKHYzLjApIOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgOKUgFxuXG4vKipcbiAqIERldGVjdHMgdGhlIHBsYXRmb3JtLXNwZWNpZmljIHJldmlldyBjb250YWluZXIgdG8gb2JzZXJ2ZSBmb3IgbXV0YXRpb25zLlxuICovXG5mdW5jdGlvbiBnZXRSZXZpZXdDb250YWluZXJTZWxlY3RvcigpOiBzdHJpbmcge1xuICBjb25zdCB1cmwgPSB3aW5kb3cubG9jYXRpb24uaHJlZlxuXG4gIGlmICgvYW1hem9uXFwuKGNvbXxpbnxjb1xcLnVrKS8udGVzdCh1cmwpKSB7XG4gICAgcmV0dXJuICcjY20tY3ItZHAtcmV2aWV3LWxpc3QsICNyZXZpZXdzTWVkbGV5LCBbZGF0YS1ob29rPVwidG9wLWN1c3RvbWVyLXJldmlld3Mtd2lkZ2V0XCJdJ1xuICB9IGVsc2UgaWYgKC9mbGlwa2FydFxcLmNvbS8udGVzdCh1cmwpKSB7XG4gICAgLy8gRmxpcGthcnQ6IG9ic2VydmUgdGhlIHJldmlldyBsaXN0IHBhcmVudCBvciB1c2UgYnJvYWQgc2VsZWN0b3JzXG4gICAgcmV0dXJuICdbY2xhc3MqPVwicmV2aWV3XCJdLCBbY2xhc3MqPVwiUmV2aWV3XCJdLCBbY2xhc3MqPVwiY29sLTlcIl0sIFtjbGFzcyo9XCJsUUxLQ1BcIl0nXG4gIH0gZWxzZSBpZiAoL215bnRyYVxcLmNvbS8udGVzdCh1cmwpKSB7XG4gICAgcmV0dXJuICdbY2xhc3MqPVwiZGV0YWlsZWQtcmV2aWV3c1wiXSwgW2NsYXNzKj1cInVzZXItcmV2aWV3XCJdLCBbY2xhc3MqPVwicmV2aWV3TGlzdFwiXSdcbiAgfSBlbHNlIGlmICgvbWVlc2hvXFwuY29tLy50ZXN0KHVybCkpIHtcbiAgICByZXR1cm4gJ1tjbGFzcyo9XCJQcm9kdWN0UmV2aWV3XCJdLCBbY2xhc3MqPVwicmV2aWV3LXNlY3Rpb25cIl0sIFtjbGFzcyo9XCJSZXZpZXdMaXN0XCJdJ1xuICB9XG4gIHJldHVybiBcIm1haW4sIGJvZHlcIlxufVxuXG4vKipcbiAqIERldGVjdHMgbmV3LCB1bnNjYW5uZWQgcmV2aWV3IGVsZW1lbnRzIHVzaW5nIHN0cnVjdHVyYWwgbWF0Y2hpbmcuXG4gKiB2My4wOiBVc2VzIHRoZSBleGFjdCBzYW1lIG11bHRpLXRpZXIgc2VsZWN0b3IgY2FzY2FkZXMgYXNcbiAqIHBvcHVwLnRzeCA+IHNjcmFwZUN1cnJlbnRQYWdlKCkgYW5kIGxpYi9zY3JhcGVycy8qLnRzLlxuICovXG5mdW5jdGlvbiBmaW5kTmV3UmV2aWV3RWxlbWVudHMoKTogRWxlbWVudFtdIHtcbiAgY29uc3QgdXJsID0gd2luZG93LmxvY2F0aW9uLmhyZWZcbiAgbGV0IGFsbFJldmlld0VsczogRWxlbWVudFtdID0gW11cblxuICAvKiogU3RydWN0dXJhbCBoZXVyaXN0aWM6IGNoZWNrIGlmIGEgZGl2IGxvb2tzIGxpa2UgYSByZXZpZXcgY2FyZC4gKi9cbiAgZnVuY3Rpb24gaXNSZXZpZXdDYXJkKGVsOiBFbGVtZW50LCByYXRpbmdTZWxlY3RvcnM6IHN0cmluZ1tdKTogYm9vbGVhbiB7XG4gICAgY29uc3QgdGV4dCA9IGVsLnRleHRDb250ZW50Py50cmltKCkgfHwgXCJcIlxuICAgIGlmICh0ZXh0Lmxlbmd0aCA8IDIwIHx8IHRleHQubGVuZ3RoID4gODAwMCkgcmV0dXJuIGZhbHNlXG4gICAgaWYgKGVsLmNoaWxkcmVuLmxlbmd0aCA8IDIgfHwgZWwuY2hpbGRyZW4ubGVuZ3RoID4gMjApIHJldHVybiBmYWxzZVxuICAgIGNvbnN0IGhhc1JhdGluZyA9IHJhdGluZ1NlbGVjdG9ycy5zb21lKHMgPT4gISFlbC5xdWVyeVNlbGVjdG9yKHMpKSB8fFxuICAgICAgQXJyYXkuZnJvbShlbC5xdWVyeVNlbGVjdG9yQWxsKFwic3BhbiwgZGl2XCIpKS5zb21lKGMgPT4gL15bMS01XShcXC5cXGQpPyQvLnRlc3QoYy50ZXh0Q29udGVudD8udHJpbSgpIHx8IFwiXCIpICYmIGMuY2hpbGRyZW4ubGVuZ3RoIDw9IDEpXG4gICAgY29uc3QgaGFzVGV4dCA9IEFycmF5LmZyb20oZWwucXVlcnlTZWxlY3RvckFsbChcImRpdiwgcCwgc3BhblwiKSlcbiAgICAgIC5zb21lKGMgPT4geyBjb25zdCB0ID0gYy50ZXh0Q29udGVudD8udHJpbSgpIHx8IFwiXCI7IHJldHVybiB0Lmxlbmd0aCA+IDIwICYmIHQubGVuZ3RoIDwgMzAwMCAmJiBjLmNoaWxkcmVuLmxlbmd0aCA8IDMgfSlcbiAgICByZXR1cm4gaGFzUmF0aW5nICYmIGhhc1RleHRcbiAgfVxuXG4gIGZ1bmN0aW9uIGRlZHVwZUFuY2VzdG9ycyhjYW5kaWRhdGVzOiBFbGVtZW50W10pOiBFbGVtZW50W10ge1xuICAgIHJldHVybiBjYW5kaWRhdGVzLmZpbHRlcihjID0+ICFjYW5kaWRhdGVzLnNvbWUob3RoZXIgPT4gYyAhPT0gb3RoZXIgJiYgYy5jb250YWlucyhvdGhlcikpKVxuICB9XG5cbiAgLyoqIEZpbmQgYSBzZWN0aW9uIGhlYWRpbmcgbWF0Y2hpbmcgYSBwYXR0ZXJuLiAqL1xuICBmdW5jdGlvbiBmaW5kU2VjdGlvbkJ5SGVhZGluZyhwYXR0ZXJuOiBSZWdFeHAsIHRhZ3MgPSBcImgxLCBoMiwgaDMsIGRpdltjbGFzc10gPiBzcGFuXCIpOiBFbGVtZW50IHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBoIG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwodGFncykpIHtcbiAgICAgIGlmIChwYXR0ZXJuLnRlc3QoaC50ZXh0Q29udGVudD8udHJpbSgpIHx8IFwiXCIpKSB7XG4gICAgICAgIGxldCBwYXJlbnQgPSBoLmNsb3Nlc3QoXCJkaXZbY2xhc3NdXCIpPy5wYXJlbnRFbGVtZW50IHx8IGgucGFyZW50RWxlbWVudFxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDMgJiYgcGFyZW50OyBpKyspIHtcbiAgICAgICAgICBpZiAocGFyZW50LmNoaWxkcmVuLmxlbmd0aCA+IDMpIHJldHVybiBwYXJlbnRcbiAgICAgICAgICBwYXJlbnQgPSBwYXJlbnQucGFyZW50RWxlbWVudFxuICAgICAgICB9XG4gICAgICAgIHJldHVybiBoLnBhcmVudEVsZW1lbnRcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGxcbiAgfVxuXG4gIGlmICgvYW1hem9uXFwuKGNvbXxpbnxjb1xcLnVrfGRlfGZyfGNhfGNvXFwuanApLy50ZXN0KHVybCkpIHtcbiAgICBhbGxSZXZpZXdFbHMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLWhvb2s9XCJyZXZpZXdcIl0nKSlcblxuICB9IGVsc2UgaWYgKC9mbGlwa2FydFxcLmNvbS8udGVzdCh1cmwpKSB7XG4gICAgY29uc3QgRktfQ0FSRCA9IFsnW2RhdGEtdGVzdGlkPVwicmV2aWV3LWNvbnRhaW5lclwiXScsICdkaXZbY2xhc3MqPVwiRVBDbUpYXCJdJywgJ2RpdltjbGFzcyo9XCJFS0ZoYS1cIl0nLCAnZGl2W2NsYXNzKj1cIl8yN00tdnFcIl0nXVxuICAgIGNvbnN0IEZLX1JBVElORyA9IFsnW2NsYXNzKj1cIlhRRGRISFwiXScsICdbY2xhc3MqPVwiXzNMV1psS1wiXScsICdkaXZbY2xhc3MqPVwiR2MtXCJdIHNwYW4nLCAnW2NsYXNzKj1cImhHU1IzNFwiXSddXG5cbiAgICBmb3IgKGNvbnN0IHNlbCBvZiBGS19DQVJEKSB7XG4gICAgICBjb25zdCBlbHMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKHNlbClcbiAgICAgIGlmIChlbHMubGVuZ3RoID4gMCkgeyBhbGxSZXZpZXdFbHMgPSBBcnJheS5mcm9tKGVscyk7IGJyZWFrIH1cbiAgICB9XG4gICAgaWYgKGFsbFJldmlld0Vscy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IHNlY3Rpb24gPSBmaW5kU2VjdGlvbkJ5SGVhZGluZygvcmF0aW5ncz9cXHMqWyZdXFxzKnJldmlld3M/L2kpXG4gICAgICBpZiAoc2VjdGlvbikge1xuICAgICAgICBhbGxSZXZpZXdFbHMgPSBBcnJheS5mcm9tKHNlY3Rpb24ucXVlcnlTZWxlY3RvckFsbChcIjpzY29wZSA+IGRpdlwiKSkuZmlsdGVyKGVsID0+IGlzUmV2aWV3Q2FyZChlbCwgRktfUkFUSU5HKSlcbiAgICAgICAgaWYgKGFsbFJldmlld0Vscy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgICBhbGxSZXZpZXdFbHMgPSBBcnJheS5mcm9tKHNlY3Rpb24ucXVlcnlTZWxlY3RvckFsbChcIjpzY29wZSA+IGRpdiA+IGRpdlwiKSkuZmlsdGVyKGVsID0+IGlzUmV2aWV3Q2FyZChlbCwgRktfUkFUSU5HKSlcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYWxsUmV2aWV3RWxzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3QgY2FuZGlkYXRlczogRWxlbWVudFtdID0gW11cbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJkaXZbY2xhc3NdXCIpLmZvckVhY2goZGl2ID0+IHsgaWYgKGlzUmV2aWV3Q2FyZChkaXYsIEZLX1JBVElORykpIGNhbmRpZGF0ZXMucHVzaChkaXYpIH0pXG4gICAgICBhbGxSZXZpZXdFbHMgPSBkZWR1cGVBbmNlc3RvcnMoY2FuZGlkYXRlcylcbiAgICB9XG5cbiAgfSBlbHNlIGlmICgvbXludHJhXFwuY29tLy50ZXN0KHVybCkpIHtcbiAgICBjb25zdCBNWV9DQVJEID0gWycudXNlci1yZXZpZXcnLCAnLmRldGFpbGVkLXJldmlld3MtdXNlclJldmlldycsICdbY2xhc3MqPVwidXNlclJldmlld1wiXScsICdbY2xhc3MqPVwicmV2aWV3RGV0YWlsc1wiXScsICdbY2xhc3MqPVwicmV2aWV3LWRldGFpbHNcIl0nLCAnW2NsYXNzKj1cIlJldmlld0NhcmRcIl0nXVxuICAgIGNvbnN0IE1ZX1JBVElORyA9IFsnLnVzZXItcmV2aWV3LXN0YXJSYXRpbmcnLCAnW2NsYXNzKj1cInN0YXJSYXRpbmdcIl0nLCAnW2NsYXNzKj1cInN0YXItcmF0aW5nXCJdJywgJ1tjbGFzcyo9XCJyYXRpbmdTdGFyXCJdJ11cblxuICAgIGZvciAoY29uc3Qgc2VsIG9mIE1ZX0NBUkQpIHtcbiAgICAgIGNvbnN0IGVscyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoc2VsKVxuICAgICAgaWYgKGVscy5sZW5ndGggPiAwKSB7IGFsbFJldmlld0VscyA9IEFycmF5LmZyb20oZWxzKTsgYnJlYWsgfVxuICAgIH1cbiAgICBpZiAoYWxsUmV2aWV3RWxzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3Qgc2VjdGlvbiA9IGZpbmRTZWN0aW9uQnlIZWFkaW5nKC9jdXN0b21lclxccypyZXZpZXdzP3xyYXRpbmdzP1xccypbJl1cXHMqcmV2aWV3cz8vaSwgXCJoMiwgaDMsIGRpdltjbGFzcyo9J2RldGFpbGVkLXJldmlld3MnXVwiKSB8fFxuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmRldGFpbGVkLXJldmlld3NcIikgfHwgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2NsYXNzKj1cImRldGFpbGVkLXJldmlld3NcIl0nKVxuICAgICAgaWYgKHNlY3Rpb24pIHtcbiAgICAgICAgY29uc3QgY2FuZGlkYXRlczogRWxlbWVudFtdID0gW11cbiAgICAgICAgc2VjdGlvbi5xdWVyeVNlbGVjdG9yQWxsKFwiZGl2XCIpLmZvckVhY2goZGl2ID0+IHtcbiAgICAgICAgICBjb25zdCBoYXNSYXRpbmcgPSBNWV9SQVRJTkcuc29tZShzID0+ICEhZGl2LnF1ZXJ5U2VsZWN0b3IocykpXG4gICAgICAgICAgY29uc3QgaGFzVGV4dCA9ICEhZGl2LnF1ZXJ5U2VsZWN0b3IoJ1tjbGFzcyo9XCJyZXZpZXdUZXh0XCJdLCBbY2xhc3MqPVwicmV2aWV3LWJvZHlcIl0sIFtjbGFzcyo9XCJyZXZpZXdCb2R5XCJdLCBwJylcbiAgICAgICAgICBpZiAoaGFzUmF0aW5nICYmIGhhc1RleHQgJiYgZGl2LmNoaWxkcmVuLmxlbmd0aCA+PSAyICYmIGRpdi5jaGlsZHJlbi5sZW5ndGggPD0gMjApIGNhbmRpZGF0ZXMucHVzaChkaXYpXG4gICAgICAgIH0pXG4gICAgICAgIGFsbFJldmlld0VscyA9IGRlZHVwZUFuY2VzdG9ycyhjYW5kaWRhdGVzKVxuICAgICAgfVxuICAgIH1cblxuICB9IGVsc2UgaWYgKC9tZWVzaG9cXC5jb20vLnRlc3QodXJsKSkge1xuICAgIGNvbnN0IE1FX0NBUkQgPSBbJ1tjbGFzcyo9XCJSZXZpZXdDYXJkXCJdJywgJ1tjbGFzcyo9XCJyZXZpZXctY2FyZFwiXScsICdbY2xhc3MqPVwiUHJvZHVjdFJldmlld1wiXSA+IGRpdicsICdbY2xhc3MqPVwicmV2aWV3Q29udGVudFwiXScsICdbY2xhc3MqPVwiUmV2aWV3TGlzdFwiXSA+IGRpdiddXG4gICAgY29uc3QgTUVfUkFUSU5HID0gWydbY2xhc3MqPVwic3RhclwiXScsICdbY2xhc3MqPVwiU3RhclwiXScsICdbY2xhc3MqPVwicmF0aW5nXCJdJywgJ1tjbGFzcyo9XCJSYXRpbmdcIl0nLCAnW2NsYXNzKj1cIkJhZGdlXCJdJ11cblxuICAgIGZvciAoY29uc3Qgc2VsIG9mIE1FX0NBUkQpIHtcbiAgICAgIGNvbnN0IGVscyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoc2VsKVxuICAgICAgaWYgKGVscy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGFsbFJldmlld0VscyA9IEFycmF5LmZyb20oZWxzKS5maWx0ZXIoZWwgPT4gKGVsLnRleHRDb250ZW50Py50cmltKCkgfHwgXCJcIikubGVuZ3RoID4gMTAgJiYgZWwuY2hpbGRyZW4ubGVuZ3RoID49IDIpXG4gICAgICAgIGlmIChhbGxSZXZpZXdFbHMubGVuZ3RoID4gMCkgYnJlYWtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGFsbFJldmlld0Vscy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IHNlY3Rpb24gPSBmaW5kU2VjdGlvbkJ5SGVhZGluZygvXnByb2R1Y3RcXHMqcmV2aWV3cz8kfF5jdXN0b21lclxccypyZXZpZXdzPyQvaSwgXCJoMiwgaDMsIHAsIHNwYW4sIGRpdlwiKVxuICAgICAgaWYgKHNlY3Rpb24pIHtcbiAgICAgICAgYWxsUmV2aWV3RWxzID0gQXJyYXkuZnJvbShzZWN0aW9uLnF1ZXJ5U2VsZWN0b3JBbGwoXCI6c2NvcGUgPiBkaXZcIikpLmZpbHRlcihlbCA9PiBpc1Jldmlld0NhcmQoZWwsIE1FX1JBVElORykpXG4gICAgICAgIGlmIChhbGxSZXZpZXdFbHMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgYWxsUmV2aWV3RWxzID0gQXJyYXkuZnJvbShzZWN0aW9uLnF1ZXJ5U2VsZWN0b3JBbGwoXCI6c2NvcGUgPiBkaXYgPiBkaXZcIikpLmZpbHRlcihlbCA9PiBpc1Jldmlld0NhcmQoZWwsIE1FX1JBVElORykpXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGFsbFJldmlld0Vscy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnN0IGNhbmRpZGF0ZXM6IEVsZW1lbnRbXSA9IFtdXG4gICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiZGl2W2NsYXNzXVwiKS5mb3JFYWNoKGRpdiA9PiB7IGlmIChpc1Jldmlld0NhcmQoZGl2LCBNRV9SQVRJTkcpKSBjYW5kaWRhdGVzLnB1c2goZGl2KSB9KVxuICAgICAgYWxsUmV2aWV3RWxzID0gZGVkdXBlQW5jZXN0b3JzKGNhbmRpZGF0ZXMpXG4gICAgfVxuICB9XG5cbiAgLy8gRmlsdGVyIG91dCBhbHJlYWR5LXNjYW5uZWQgZWxlbWVudHNcbiAgcmV0dXJuIGFsbFJldmlld0Vscy5maWx0ZXIoKGVsKSA9PiB7XG4gICAgY29uc3QgZXhpc3RpbmdJZCA9IGVsLmdldEF0dHJpYnV0ZShcImRhdGEtdHJ1c3QtZW5naW5lLWlkXCIpXG4gICAgcmV0dXJuICFleGlzdGluZ0lkIHx8ICFzY2FubmVkRWxlbWVudElkcy5oYXMoZXhpc3RpbmdJZClcbiAgfSlcbn1cblxuLyoqXG4gKiBTY3JhcGUgYSBzZXQgb2YgbmV3IHJldmlldyBlbGVtZW50cyBhbmQgc2VuZCB0aGVtIHRvIHRoZSBiYWNrZW5kIGZvciBhbmFseXNpcy5cbiAqIHYzLjA6IFVzZXMgcGxhdGZvcm0tYXdhcmUgc2VsZWN0b3JzIG1hdGNoaW5nIGxpYi9zY3JhcGVycy8qLnRzLlxuICovXG5hc3luYyBmdW5jdGlvbiBhdXRvU2Nhbk5ld1Jldmlld3MobmV3RWxlbWVudHM6IEVsZW1lbnRbXSkge1xuICBpZiAobmV3RWxlbWVudHMubGVuZ3RoID09PSAwKSByZXR1cm5cblxuICBjb25zdCB7IHBsYXRmb3JtLCBwcm9kdWN0TmFtZSB9ID0gZGV0ZWN0UGxhdGZvcm0oKVxuICBpZiAoIXBsYXRmb3JtKSByZXR1cm5cblxuICBjb25zdCB1cmwgPSB3aW5kb3cubG9jYXRpb24uaHJlZlxuXG4gIC8vIFBsYXRmb3JtLXNwZWNpZmljIHNlbGVjdG9yIHRhYmxlcyAoc2FtZSBhcyBwb3B1cC50c3ggY29uc29saWRhdGVkIHNjcmFwZXIpXG4gIGNvbnN0IFBMQVRGT1JNX1NFTEVDVE9SUzogUmVjb3JkPHN0cmluZywge1xuICAgIHRleHQ6IHN0cmluZ1tdLCByYXRpbmc6IHN0cmluZ1tdLCBhdXRob3I6IHN0cmluZ1tdLCB2ZXJpZmllZDogc3RyaW5nW11cbiAgfT4gPSB7XG4gICAgYW1hem9uOiB7XG4gICAgICB0ZXh0OiBbJ1tkYXRhLWhvb2s9XCJyZXZpZXctYm9keVwiXSddLFxuICAgICAgcmF0aW5nOiBbJ1tkYXRhLWhvb2s9XCJyZXZpZXctc3Rhci1yYXRpbmdcIl0nLCAnW2RhdGEtaG9vaz1cImNtcHMtcmV2aWV3LXN0YXItcmF0aW5nXCJdJ10sXG4gICAgICBhdXRob3I6IFsnLmEtcHJvZmlsZS1uYW1lJ10sXG4gICAgICB2ZXJpZmllZDogWydbZGF0YS1ob29rPVwiYXZwLWJhZGdlXCJdJywgJy5hLWNvbG9yLXN0YXRlJ10sXG4gICAgfSxcbiAgICBmbGlwa2FydDoge1xuICAgICAgdGV4dDogWydbY2xhc3MqPVwiWm15SGVvXCJdJywgJ2RpdltjbGFzcyo9XCJ0LVpUS3lcIl0nLCAnW2NsYXNzKj1cInF3alJvcFwiXScsICdbY2xhc3MqPVwiXzZLLTdDb1wiXSddLFxuICAgICAgcmF0aW5nOiBbJ1tjbGFzcyo9XCJYUURkSEhcIl0nLCAnW2NsYXNzKj1cIl8zTFdabEtcIl0nLCAnZGl2W2NsYXNzKj1cIkdjLVwiXSBzcGFuJywgJ1tjbGFzcyo9XCJoR1NSMzRcIl0nXSxcbiAgICAgIGF1dGhvcjogWydbY2xhc3MqPVwiXzJzYzdaUlwiXScsICdwW2NsYXNzKj1cIl8yc2M3WlJcIl0nLCAnW2NsYXNzKj1cIl8yTnNMcEdcIl0nXSxcbiAgICAgIHZlcmlmaWVkOiBbJ1tjbGFzcyo9XCJvOVh4M3BcIl0nLCAnW2NsYXNzKj1cImNlcnRpZmllZFwiXScsICdbY2xhc3MqPVwiQ2VydGlmaWVkXCJdJywgJ1tjbGFzcyo9XCJWZXJpZmllZFwiXSddLFxuICAgIH0sXG4gICAgbXludHJhOiB7XG4gICAgICB0ZXh0OiBbJy51c2VyLXJldmlldy1ib2R5JywgJy51c2VyLXJldmlldy1yZXZpZXdUZXh0V3JhcHBlcicsICdbY2xhc3MqPVwicmV2aWV3VGV4dFwiXScsICdbY2xhc3MqPVwicmV2aWV3LWJvZHlcIl0nLCAnW2NsYXNzKj1cInJldmlld0JvZHlcIl0nXSxcbiAgICAgIHJhdGluZzogWycudXNlci1yZXZpZXctc3RhclJhdGluZycsICdbY2xhc3MqPVwic3RhclJhdGluZ1wiXScsICdbY2xhc3MqPVwic3Rhci1yYXRpbmdcIl0nLCAnW2NsYXNzKj1cInJhdGluZ1N0YXJcIl0nXSxcbiAgICAgIGF1dGhvcjogWycudXNlci1yZXZpZXctbGVmdCAudXNlci1yZXZpZXctdXNlckluZm8nLCAnW2NsYXNzKj1cInVzZXJOYW1lXCJdJywgJ1tjbGFzcyo9XCJ1c2VyLW5hbWVcIl0nLCAnW2NsYXNzKj1cInJldmlld2VyTmFtZVwiXSddLFxuICAgICAgdmVyaWZpZWQ6IFtdLFxuICAgIH0sXG4gICAgbWVlc2hvOiB7XG4gICAgICB0ZXh0OiBbJ1tjbGFzcyo9XCJSZXZpZXdUZXh0XCJdJywgJ1tjbGFzcyo9XCJyZXZpZXctdGV4dFwiXScsICdbY2xhc3MqPVwiQ29tbWVudFwiXScsICdbY2xhc3MqPVwiY29tbWVudFwiXScsICdbY2xhc3MqPVwicmV2aWV3Q29udGVudFwiXSBwJywgJ3BbY2xhc3MqPVwiVGV4dFwiXSddLFxuICAgICAgcmF0aW5nOiBbJ1tjbGFzcyo9XCJSYXRpbmdDb3VudFwiXScsICdbY2xhc3MqPVwic3Rhci1yYXRpbmdcIl0nLCAnW2NsYXNzKj1cIlN0YXJSYXRpbmdcIl0nLCAnW2NsYXNzKj1cIkJhZGdlXCJdJywgJ1tjbGFzcyo9XCJyYXRpbmdcIl0gc3BhbjpmaXJzdC1jaGlsZCddLFxuICAgICAgYXV0aG9yOiBbJ1tjbGFzcyo9XCJSZXZpZXdlck5hbWVcIl0nLCAnW2NsYXNzKj1cInJldmlld2VyLW5hbWVcIl0nLCAnW2NsYXNzKj1cInVzZXJOYW1lXCJdJywgJ1tjbGFzcyo9XCJVc2VyTmFtZVwiXScsICdbY2xhc3MqPVwiTmFtZVwiXSddLFxuICAgICAgdmVyaWZpZWQ6IFtdLFxuICAgIH0sXG4gIH1cblxuICBjb25zdCBzZWxlY3RvcnMgPSBQTEFURk9STV9TRUxFQ1RPUlNbcGxhdGZvcm1dIHx8IFBMQVRGT1JNX1NFTEVDVE9SUy5hbWF6b25cblxuICBjb25zdCByZXZpZXdzOiBhbnlbXSA9IFtdXG4gIG5ld0VsZW1lbnRzLmZvckVhY2goKGVsLCBpKSA9PiB7XG4gICAgY29uc3QgdW5pcXVlSWQgPSBgdGUtYXV0by0ke0RhdGUubm93KCl9LSR7aX1gXG4gICAgZWwuc2V0QXR0cmlidXRlKFwiZGF0YS10cnVzdC1lbmdpbmUtaWRcIiwgdW5pcXVlSWQpXG5cbiAgICAvLyBUZXh0OiBwbGF0Zm9ybS1hd2FyZSBzZWxlY3RvcnMg4oaSIHN0cnVjdHVyYWwgZmFsbGJhY2tcbiAgICBsZXQgdGV4dCA9IFwiXCJcbiAgICBmb3IgKGNvbnN0IHNlbCBvZiBzZWxlY3RvcnMudGV4dCkge1xuICAgICAgY29uc3QgdCA9IGVsLnF1ZXJ5U2VsZWN0b3Ioc2VsKT8udGV4dENvbnRlbnQ/LnRyaW0oKVxuICAgICAgaWYgKHQgJiYgdC5sZW5ndGggPiA1KSB7IHRleHQgPSB0OyBicmVhayB9XG4gICAgfVxuICAgIGlmICghdGV4dCkge1xuICAgICAgdGV4dCA9IEFycmF5LmZyb20oZWwucXVlcnlTZWxlY3RvckFsbChcImRpdiwgcCwgc3BhblwiKSlcbiAgICAgICAgLmZpbHRlcihlID0+IGUuY2hpbGRyZW4ubGVuZ3RoIDwgMylcbiAgICAgICAgLm1hcCgoZSkgPT4gZS50ZXh0Q29udGVudD8udHJpbSgpIHx8IFwiXCIpXG4gICAgICAgIC5maWx0ZXIoKHQpID0+IHQubGVuZ3RoID4gMTAgJiYgdC5sZW5ndGggPCAzMDAwKVxuICAgICAgICAuc29ydCgoYSwgYikgPT4gYi5sZW5ndGggLSBhLmxlbmd0aClbMF0gfHwgXCJcIlxuICAgIH1cblxuICAgIC8vIEF1dGhvcjogcGxhdGZvcm0tYXdhcmUgc2VsZWN0b3JzIOKGkiBzdHJ1Y3R1cmFsIGZhbGxiYWNrXG4gICAgbGV0IGF1dGhvciA9IFwiQW5vbnltb3VzXCJcbiAgICBmb3IgKGNvbnN0IHNlbCBvZiBzZWxlY3RvcnMuYXV0aG9yKSB7XG4gICAgICBjb25zdCBhdCA9IGVsLnF1ZXJ5U2VsZWN0b3Ioc2VsKT8udGV4dENvbnRlbnQ/LnRyaW0oKVxuICAgICAgaWYgKGF0ICYmIGF0Lmxlbmd0aCA+IDEgJiYgYXQubGVuZ3RoIDwgNjAgJiYgIS9eXFxkLy50ZXN0KGF0KSAmJlxuICAgICAgICAgICEvXihSRUFEfEhlbHBmdWx8UmVwb3J0fFllc3xOb3xhZ298ZGF5fG1vbnRofFByb2R1Y3QpL2kudGVzdChhdCkpIHtcbiAgICAgICAgYXV0aG9yID0gYXQ7IGJyZWFrXG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3RhciByYXRpbmc6IHBsYXRmb3JtLWF3YXJlIHNlbGVjdG9ycyDihpIgbnVtZXJpYyBmYWxsYmFjayDihpIgc3RhciBjb3VudFxuICAgIGxldCBzdGFyUmF0aW5nID0gM1xuICAgIGZvciAoY29uc3Qgc2VsIG9mIHNlbGVjdG9ycy5yYXRpbmcpIHtcbiAgICAgIGNvbnN0IHJ0ID0gZWwucXVlcnlTZWxlY3RvcihzZWwpPy50ZXh0Q29udGVudD8udHJpbSgpXG4gICAgICBpZiAocnQpIHtcbiAgICAgICAgY29uc3QgcGFyc2VkID0gcGFyc2VGbG9hdChydC5tYXRjaCgvW1xcZC5dKy8pPy5bMF0gfHwgXCJcIilcbiAgICAgICAgaWYgKHBhcnNlZCA+PSAxICYmIHBhcnNlZCA8PSA1KSB7IHN0YXJSYXRpbmcgPSBwYXJzZWQ7IGJyZWFrIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHN0YXJSYXRpbmcgPT09IDMpIHtcbiAgICAgIGZvciAoY29uc3QgYyBvZiBlbC5xdWVyeVNlbGVjdG9yQWxsKFwic3BhbiwgZGl2XCIpKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjLnRleHRDb250ZW50Py50cmltKCkgfHwgXCJcIlxuICAgICAgICBpZiAoL15bMS01XShcXC5cXGQpPyQvLnRlc3QodCkgJiYgYy5jaGlsZHJlbi5sZW5ndGggPD0gMSkge1xuICAgICAgICAgIHN0YXJSYXRpbmcgPSBwYXJzZUZsb2F0KHQpOyBicmVha1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChzdGFyUmF0aW5nID09PSAzKSB7XG4gICAgICBjb25zdCBmaWxsZWRTdGFycyA9IGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXG4gICAgICAgICdbY2xhc3MqPVwic3RhclwiXVtjbGFzcyo9XCJmaWxsZWRcIl0sIFtjbGFzcyo9XCJTdGFyXCJdW2NsYXNzKj1cImFjdGl2ZVwiXSwgc3ZnW2ZpbGw9XCJjdXJyZW50Q29sb3JcIl0nXG4gICAgICApXG4gICAgICBpZiAoZmlsbGVkU3RhcnMubGVuZ3RoID4gMCAmJiBmaWxsZWRTdGFycy5sZW5ndGggPD0gNSkgc3RhclJhdGluZyA9IGZpbGxlZFN0YXJzLmxlbmd0aFxuICAgIH1cblxuICAgIC8vIFZlcmlmaWVkXG4gICAgY29uc3QgaXNWZXJpZmllZCA9IHNlbGVjdG9ycy52ZXJpZmllZC5sZW5ndGggPiAwICYmXG4gICAgICBzZWxlY3RvcnMudmVyaWZpZWQuc29tZShzZWwgPT4gISFlbC5xdWVyeVNlbGVjdG9yKHNlbCk/LnRleHRDb250ZW50Py50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKFwidmVyaWZpZWRcIikpXG5cbiAgICAvLyBJbWFnZSBVUkxzXG4gICAgY29uc3QgaW1hZ2VVcmxzOiBzdHJpbmdbXSA9IFtdXG4gICAgZWwucXVlcnlTZWxlY3RvckFsbChcImltZ1wiKS5mb3JFYWNoKChpbWcpID0+IHtcbiAgICAgIGNvbnN0IHNyYyA9IChpbWcgYXMgSFRNTEltYWdlRWxlbWVudCkuc3JjXG4gICAgICBpZiAoc3JjICYmICFzcmMuaW5jbHVkZXMoXCJhdmF0YXJcIikgJiYgIXNyYy5pbmNsdWRlcyhcImljb25cIikgJiZcbiAgICAgICAgICAhc3JjLmluY2x1ZGVzKFwicHJvZmlsZVwiKSAmJiAhc3JjLmluY2x1ZGVzKFwic3RhclwiKSAmJlxuICAgICAgICAgICFzcmMuaW5jbHVkZXMoXCJzcHJpdGVcIikgJiYgIXNyYy5pbmNsdWRlcyhcImxvZ29cIikpIHtcbiAgICAgICAgaW1hZ2VVcmxzLnB1c2goc3JjKVxuICAgICAgfVxuICAgIH0pXG5cbiAgICBpZiAodGV4dC5sZW5ndGggPiAwKSB7XG4gICAgICByZXZpZXdzLnB1c2goeyB0ZXh0LCBhdXRob3IsIHN0YXJSYXRpbmcsIGlzVmVyaWZpZWQsIGVsZW1lbnRJZDogdW5pcXVlSWQsIGltYWdlVXJscyB9KVxuICAgIH1cbiAgfSlcblxuICBpZiAocmV2aWV3cy5sZW5ndGggPT09IDApIHJldHVyblxuXG4gIC8vIFNob3cgYXV0by1zY2FuIGluZGljYXRvclxuICBjb25zdCBpbmRpY2F0b3IgPSBzaG93QXV0b1NjYW5JbmRpY2F0b3IocmV2aWV3cy5sZW5ndGgpXG5cbiAgdHJ5IHtcbiAgICAvLyBHZXQgc3RyaWN0bmVzcyBmcm9tIHN0b3JhZ2VcbiAgICBjb25zdCBzdG9yZWQgPSBhd2FpdCBuZXcgUHJvbWlzZTxhbnk+KChyZXNvbHZlKSA9PiB7XG4gICAgICBjaHJvbWUuc3RvcmFnZT8ubG9jYWw/LmdldChbXCJzdHJpY3RuZXNzTGV2ZWxcIl0sIHJlc29sdmUpXG4gICAgfSlcbiAgICBjb25zdCBzdHJpY3RuZXNzID0gc3RvcmVkPy5zdHJpY3RuZXNzTGV2ZWwgfHwgXCJub3JtYWxcIlxuXG4gICAgLy8gU2VuZCB0byBiYWNrZW5kXG4gICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBmZXRjaChcImh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9hcGkvc2Nhbi1yZXZpZXdcIiwge1xuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSxcbiAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgcHJvZHVjdF9uYW1lOiBwcm9kdWN0TmFtZSxcbiAgICAgICAgcGxhdGZvcm0sXG4gICAgICAgIHByb2R1Y3RfdXJsOiB1cmwuc3BsaXQoXCI/XCIpWzBdLFxuICAgICAgICBzdHJpY3RuZXNzLFxuICAgICAgICByZXZpZXdzOiByZXZpZXdzLm1hcCgocjogYW55KSA9PiAoe1xuICAgICAgICAgIHRleHQ6IHIudGV4dCxcbiAgICAgICAgICBhdXRob3I6IHIuYXV0aG9yLFxuICAgICAgICAgIHN0YXJfcmF0aW5nOiByLnN0YXJSYXRpbmcsXG4gICAgICAgICAgaXNfdmVyaWZpZWQ6IHIuaXNWZXJpZmllZCxcbiAgICAgICAgICBhdmdfcmV2aWV3X2xlbmd0aDogci50ZXh0Lmxlbmd0aCxcbiAgICAgICAgICBpbWFnZV91cmxzOiByLmltYWdlVXJscyB8fCBbXSxcbiAgICAgICAgfSkpLFxuICAgICAgfSksXG4gICAgfSlcblxuICAgIGlmIChyZXNwb25zZS5vaykge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKVxuXG4gICAgICAvLyBJbmplY3QgYmFkZ2VzIGZvciB0aGUgbmV3IHJldmlld3NcbiAgICAgIGRhdGEucmVzdWx0cy5mb3JFYWNoKChyZXN1bHQ6IGFueSwgaW5kZXg6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCByZXZpZXcgPSByZXZpZXdzW2luZGV4XVxuICAgICAgICBpZiAoIXJldmlldykgcmV0dXJuXG4gICAgICAgIHNjYW5uZWRFbGVtZW50SWRzLmFkZChyZXZpZXcuZWxlbWVudElkKVxuXG4gICAgICAgIGNvbnN0IHRhcmdldEVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcbiAgICAgICAgICBgW2RhdGEtdHJ1c3QtZW5naW5lLWlkPVwiJHtyZXZpZXcuZWxlbWVudElkfVwiXWBcbiAgICAgICAgKSBhcyBIVE1MRWxlbWVudFxuICAgICAgICBpZiAoIXRhcmdldEVsKSByZXR1cm5cblxuICAgICAgICB0YXJnZXRFbC5jbGFzc0xpc3QucmVtb3ZlKFwidGUtYXV0by1zY2FubmluZ1wiKVxuXG4gICAgICAgIGNvbnN0IGJhZGdlID0gY3JlYXRlQmFkZ2Uoe1xuICAgICAgICAgIGVsZW1lbnRJZDogcmV2aWV3LmVsZW1lbnRJZCxcbiAgICAgICAgICB0cnVzdF9zY29yZTogcmVzdWx0LnRydXN0X3Njb3JlLFxuICAgICAgICAgIGlzX3N1c3BpY2lvdXM6IHJlc3VsdC5pc19zdXNwaWNpb3VzLFxuICAgICAgICAgIGZsYWdfcmVhc29uOiByZXN1bHQuZmxhZ19yZWFzb24sXG4gICAgICAgICAgZGV0YWlsZWRfcmVhc29uOiByZXN1bHQuZGV0YWlsZWRfcmVhc29uIHx8IFwiXCIsXG4gICAgICAgICAgcmV2aWV3X2lkOiByZXN1bHQucmV2aWV3X2lkLFxuICAgICAgICAgIHNpbWlsYXJpdHlfc2NvcmU6IHJlc3VsdC5zaW1pbGFyaXR5X3Njb3JlIHx8IDAsXG4gICAgICAgICAgaXNfdGVtcGxhdGVfYm90OiByZXN1bHQuaXNfdGVtcGxhdGVfYm90IHx8IGZhbHNlLFxuICAgICAgICAgIGlzX2J1cnN0X2ZsYWdnZWQ6IHJlc3VsdC5pc19idXJzdF9mbGFnZ2VkIHx8IGZhbHNlLFxuICAgICAgICAgIG1vZGVsX2NvbmZpZGVuY2U6IHJlc3VsdC5tb2RlbF9jb25maWRlbmNlIHx8IDAsXG4gICAgICAgICAgaW1hZ2VfZHVwbGljYXRlX2ZsYWc6IHJlc3VsdC5pbWFnZV9kdXBsaWNhdGVfZmxhZyB8fCBmYWxzZSxcbiAgICAgICAgfSlcblxuICAgICAgICB0YXJnZXRFbC5zdHlsZS5wb3NpdGlvbiA9IFwicmVsYXRpdmVcIlxuICAgICAgICB0YXJnZXRFbC5jbGFzc0xpc3QuYWRkKFwidGUtZmFkZS10cmFuc2l0aW9uXCIpXG4gICAgICAgIHRhcmdldEVsLmRhdGFzZXQudGVTdXNwaWNpb3VzID0gU3RyaW5nKHJlc3VsdC5pc19zdXNwaWNpb3VzKVxuICAgICAgICB0YXJnZXRFbC5pbnNlcnRCZWZvcmUoYmFkZ2UsIHRhcmdldEVsLmZpcnN0Q2hpbGQpXG5cbiAgICAgICAgaWYgKHJlc3VsdC5pc19zdXNwaWNpb3VzICYmIGZhZGVNb2RlKSB7XG4gICAgICAgICAgdGFyZ2V0RWwuc3R5bGUub3BhY2l0eSA9IFwiMC4zXCJcbiAgICAgICAgICB0YXJnZXRFbC5jbGFzc0xpc3QuYWRkKFwidGUtY29sbGFwc2VkXCIpXG4gICAgICAgIH0gZWxzZSBpZiAoIXJlc3VsdC5pc19zdXNwaWNpb3VzKSB7XG4gICAgICAgICAgdGFyZ2V0RWwuc3R5bGUuYm9yZGVyTGVmdCA9IFwiM3B4IHNvbGlkICMwMGZmODhcIlxuICAgICAgICAgIHRhcmdldEVsLnN0eWxlLm9wYWNpdHkgPSBcIjFcIlxuICAgICAgICB9XG4gICAgICB9KVxuXG4gICAgICB1cGRhdGVBdXRvU2NhbkluZGljYXRvcihpbmRpY2F0b3IsIGRhdGEucmVzdWx0cy5sZW5ndGgsIFwic3VjY2Vzc1wiKVxuICAgIH1cbiAgfSBjYXRjaCAoZXJyKSB7XG4gICAgY29uc29sZS5lcnJvcihcIltUcnVzdCBFbmdpbmUgQXV0by1TY2FuXSBFcnJvcjpcIiwgZXJyKVxuICAgIHVwZGF0ZUF1dG9TY2FuSW5kaWNhdG9yKGluZGljYXRvciwgMCwgXCJlcnJvclwiKVxuICB9XG59XG5cbi8qKlxuICogU2hvdyBhIHNtYWxsIHRvYXN0LWxpa2UgaW5kaWNhdG9yIGR1cmluZyBhdXRvLXNjYW4uXG4gKi9cbmZ1bmN0aW9uIHNob3dBdXRvU2NhbkluZGljYXRvcihjb3VudDogbnVtYmVyKTogSFRNTERpdkVsZW1lbnQge1xuICBsZXQgaW5kaWNhdG9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ0ZS1hdXRvLXNjYW4taW5kaWNhdG9yXCIpIGFzIEhUTUxEaXZFbGVtZW50XG4gIGlmICghaW5kaWNhdG9yKSB7XG4gICAgaW5kaWNhdG9yID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICAgIGluZGljYXRvci5pZCA9IFwidGUtYXV0by1zY2FuLWluZGljYXRvclwiXG4gICAgaW5kaWNhdG9yLnN0eWxlLmNzc1RleHQgPSBgXG4gICAgICBwb3NpdGlvbjogZml4ZWQ7IGJvdHRvbTogMjBweDsgcmlnaHQ6IDIwcHg7IHotaW5kZXg6IDk5OTk5O1xuICAgICAgYmFja2dyb3VuZDogcmdiYSgxNSwxNSwyMCwwLjk1KTsgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEycHgpO1xuICAgICAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgwLDIxMiwyNTUsMC4zKTsgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICAgIHBhZGRpbmc6IDEycHggMThweDsgZm9udC1mYW1pbHk6ICdJbnRlcicsIC1hcHBsZS1zeXN0ZW0sIHNhbnMtc2VyaWY7XG4gICAgICBmb250LXNpemU6IDEycHg7IGNvbG9yOiAjZTBlMGUwOyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZ2FwOiAxMHB4OyBib3gtc2hhZG93OiAwIDRweCAyMHB4IHJnYmEoMCwwLDAsMC40KTtcbiAgICAgIGFuaW1hdGlvbjogdGVTdW1tYXJ5U2xpZGUgMC4zcyBlYXNlO1xuICAgIGBcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGluZGljYXRvcilcbiAgfVxuICBpbmRpY2F0b3IuaW5uZXJIVE1MID0gYFxuICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjE2cHg7XCI+8J+UhDwvc3Bhbj5cbiAgICA8c3Bhbj5BdXRvLXNjYW5uaW5nIDxzdHJvbmcgc3R5bGU9XCJjb2xvcjojMDBkNGZmXCI+JHtjb3VudH08L3N0cm9uZz4gbmV3IHJldmlld3MuLi48L3NwYW4+XG4gIGBcbiAgcmV0dXJuIGluZGljYXRvclxufVxuXG5mdW5jdGlvbiB1cGRhdGVBdXRvU2NhbkluZGljYXRvcihpbmRpY2F0b3I6IEhUTUxEaXZFbGVtZW50LCBjb3VudDogbnVtYmVyLCBzdGF0dXM6IFwic3VjY2Vzc1wiIHwgXCJlcnJvclwiKSB7XG4gIGlmIChzdGF0dXMgPT09IFwic3VjY2Vzc1wiKSB7XG4gICAgaW5kaWNhdG9yLmlubmVySFRNTCA9IGBcbiAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjE2cHg7XCI+4pyFPC9zcGFuPlxuICAgICAgPHNwYW4+QXV0by1zY2FubmVkIDxzdHJvbmcgc3R5bGU9XCJjb2xvcjojMDBmZjg4XCI+JHtjb3VudH08L3N0cm9uZz4gcmV2aWV3czwvc3Bhbj5cbiAgICBgXG4gIH0gZWxzZSB7XG4gICAgaW5kaWNhdG9yLmlubmVySFRNTCA9IGBcbiAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjE2cHg7XCI+4pqg77iPPC9zcGFuPlxuICAgICAgPHNwYW4gc3R5bGU9XCJjb2xvcjojZmY2Njg4XCI+QXV0by1zY2FuIGZhaWxlZCDigJQgYmFja2VuZCBtYXkgYmUgb2ZmbGluZTwvc3Bhbj5cbiAgICBgXG4gIH1cbiAgc2V0VGltZW91dCgoKSA9PiBpbmRpY2F0b3IucmVtb3ZlKCksIDMwMDApXG59XG5cbi8qKlxuICogU3RhcnQgdGhlIE11dGF0aW9uT2JzZXJ2ZXIgdG8gd2F0Y2ggZm9yIG5ldyByZXZpZXcgRE9NIG5vZGVzLlxuICovXG5mdW5jdGlvbiBzdGFydE11dGF0aW9uT2JzZXJ2ZXIoKSB7XG4gIGlmIChtdXRhdGlvbk9ic2VydmVyKSByZXR1cm4gLy8gQWxyZWFkeSBydW5uaW5nXG5cbiAgaW5qZWN0R2xvYmFsU3R5bGVzKClcblxuICBjb25zdCBjb250YWluZXJTZWxlY3RvciA9IGdldFJldmlld0NvbnRhaW5lclNlbGVjdG9yKClcbiAgY29uc3QgY29udGFpbmVycyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoY29udGFpbmVyU2VsZWN0b3IpXG4gIGNvbnN0IHRhcmdldCA9IGNvbnRhaW5lcnNbMF0gfHwgZG9jdW1lbnQuYm9keVxuXG4gIG11dGF0aW9uT2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcigobXV0YXRpb25zKSA9PiB7XG4gICAgbGV0IGhhc05ld05vZGVzID0gZmFsc2VcblxuICAgIGZvciAoY29uc3QgbXV0YXRpb24gb2YgbXV0YXRpb25zKSB7XG4gICAgICBpZiAobXV0YXRpb24udHlwZSA9PT0gXCJjaGlsZExpc3RcIiAmJiBtdXRhdGlvbi5hZGRlZE5vZGVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgZm9yIChjb25zdCBub2RlIG9mIG11dGF0aW9uLmFkZGVkTm9kZXMpIHtcbiAgICAgICAgICBpZiAobm9kZSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmICFub2RlLmdldEF0dHJpYnV0ZShcImRhdGEtdHJ1c3QtZW5naW5lLWlkXCIpKSB7XG4gICAgICAgICAgICBoYXNOZXdOb2RlcyA9IHRydWVcbiAgICAgICAgICAgIGJyZWFrXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoaGFzTmV3Tm9kZXMpIGJyZWFrXG4gICAgfVxuXG4gICAgaWYgKGhhc05ld05vZGVzKSB7XG4gICAgICAvLyB2My4wOiBEZWJvdW5jZSAxLjJzIChGbGlwa2FydC9NZWVzaG8gbmVlZCBzbGlnaHRseSBsb25nZXIgdG8gcmVuZGVyKVxuICAgICAgaWYgKGF1dG9TY2FuRGVib3VuY2VUaW1lcikgY2xlYXJUaW1lb3V0KGF1dG9TY2FuRGVib3VuY2VUaW1lcilcbiAgICAgIGF1dG9TY2FuRGVib3VuY2VUaW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBjb25zdCBuZXdFbGVtZW50cyA9IGZpbmROZXdSZXZpZXdFbGVtZW50cygpXG4gICAgICAgIGlmIChuZXdFbGVtZW50cy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgY29uc29sZS5sb2coYFtUcnVzdCBFbmdpbmVdIEF1dG8tc2NhbiBkZXRlY3RlZCAke25ld0VsZW1lbnRzLmxlbmd0aH0gbmV3IHJldmlld3NgKVxuICAgICAgICAgIGF1dG9TY2FuTmV3UmV2aWV3cyhuZXdFbGVtZW50cylcbiAgICAgICAgfVxuICAgICAgfSwgMTIwMClcbiAgICB9XG4gIH0pXG5cbiAgbXV0YXRpb25PYnNlcnZlci5vYnNlcnZlKHRhcmdldCwge1xuICAgIGNoaWxkTGlzdDogdHJ1ZSxcbiAgICBzdWJ0cmVlOiB0cnVlLFxuICB9KVxuXG4gIGNvbnNvbGUubG9nKFwiW1RydXN0IEVuZ2luZV0gTXV0YXRpb25PYnNlcnZlciBhdXRvLXNjYW4gc3RhcnRlZFwiKVxufVxuXG5mdW5jdGlvbiBzdG9wTXV0YXRpb25PYnNlcnZlcigpIHtcbiAgaWYgKG11dGF0aW9uT2JzZXJ2ZXIpIHtcbiAgICBtdXRhdGlvbk9ic2VydmVyLmRpc2Nvbm5lY3QoKVxuICAgIG11dGF0aW9uT2JzZXJ2ZXIgPSBudWxsXG4gICAgY29uc29sZS5sb2coXCJbVHJ1c3QgRW5naW5lXSBNdXRhdGlvbk9ic2VydmVyIGF1dG8tc2NhbiBzdG9wcGVkXCIpXG4gIH1cbn1cblxuLy8g4pSA4pSA4pSAIFNQQSBOYXZpZ2F0aW9uIERldGVjdGlvbiAodjMuMCkg4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSA4pSAXG4vLyBEZXRlY3RzIFVSTCBjaGFuZ2VzIChlLmcuIEZsaXBrYXJ0IHBhZ2luYXRpb24sIE1lZXNobyBTUEEgbmF2aWdhdGlvbilcbi8vIGFuZCByZXN0YXJ0cyB0aGUgb2JzZXJ2ZXIgZm9yIHRoZSBuZXcgcGFnZSBjb250ZXh0LlxuXG5mdW5jdGlvbiBvblVybENoYW5nZSgpIHtcbiAgY29uc3QgY3VycmVudFVybCA9IHdpbmRvdy5sb2NhdGlvbi5ocmVmXG4gIGlmIChjdXJyZW50VXJsICE9PSBsYXN0VXJsKSB7XG4gICAgbGFzdFVybCA9IGN1cnJlbnRVcmxcbiAgICBjb25zb2xlLmxvZyhcIltUcnVzdCBFbmdpbmVdIFVSTCBjaGFuZ2UgZGV0ZWN0ZWQsIHJlc2V0dGluZyBhdXRvLXNjYW5cIilcbiAgICBzY2FubmVkRWxlbWVudElkcy5jbGVhcigpXG4gICAgc3RvcE11dGF0aW9uT2JzZXJ2ZXIoKVxuICAgIHNldFRpbWVvdXQoKCkgPT4gc3RhcnRNdXRhdGlvbk9ic2VydmVyKCksIDIwMDApXG4gIH1cbn1cblxuLy8gTGlzdGVuIGZvciBib3RoIHBvcHN0YXRlIChiYWNrL2ZvcndhcmQpIGFuZCBwdXNoU3RhdGUvcmVwbGFjZVN0YXRlXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcInBvcHN0YXRlXCIsIG9uVXJsQ2hhbmdlKVxuY29uc3Qgb3JpZ2luYWxQdXNoU3RhdGUgPSBoaXN0b3J5LnB1c2hTdGF0ZVxuY29uc3Qgb3JpZ2luYWxSZXBsYWNlU3RhdGUgPSBoaXN0b3J5LnJlcGxhY2VTdGF0ZVxuaGlzdG9yeS5wdXNoU3RhdGUgPSBmdW5jdGlvbiAoLi4uYXJncykge1xuICBvcmlnaW5hbFB1c2hTdGF0ZS5hcHBseSh0aGlzLCBhcmdzKVxuICBvblVybENoYW5nZSgpXG59XG5oaXN0b3J5LnJlcGxhY2VTdGF0ZSA9IGZ1bmN0aW9uICguLi5hcmdzKSB7XG4gIG9yaWdpbmFsUmVwbGFjZVN0YXRlLmFwcGx5KHRoaXMsIGFyZ3MpXG4gIG9uVXJsQ2hhbmdlKClcbn1cblxuLy8g4pSA4pSA4pSAIEF1dG8tc3RhcnQgTXV0YXRpb25PYnNlcnZlciDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcblxuLy8gU3RhcnQgYXV0by1zY2FuIGFmdGVyIGEgc2hvcnQgZGVsYXkgdG8gbGV0IHRoZSBwYWdlIGZ1bGx5IHJlbmRlclxuc2V0VGltZW91dCgoKSA9PiB7XG4gIHN0YXJ0TXV0YXRpb25PYnNlcnZlcigpXG59LCAyMDAwKVxuXG5cbi8vIOKUgOKUgOKUgCBCYWRnZSBDcmVhdGlvbiDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIDilIBcblxuLyoqXG4gKiBDcmVhdGUgYSBUcnVzdCBCYWRnZSBET00gZWxlbWVudCDigJQgdjMuMSB3aXRoIGRldGFpbGVkIGV4cGxhaW5hYmlsaXR5LlxuICpcbiAqIEdlbnVpbmU6IENvbXBhY3QgZW1lcmFsZCBiYWRnZSBcIuKckyBBSSBWZXJpZmllZCBHZW51aW5lXCJcbiAqIFN1c3BpY2lvdXM6IFByb21pbmVudCBjcmltc29uIGNhcmQgd2l0aCBmdWxsIGRldGFpbGVkX3JlYXNvbiBwYXJhZ3JhcGhcbiAqL1xuZnVuY3Rpb24gY3JlYXRlQmFkZ2UoZGF0YTogQmFkZ2VEYXRhKTogSFRNTERpdkVsZW1lbnQge1xuICBjb25zdCBiYWRnZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbiAgYmFkZ2UuY2xhc3NOYW1lID0gXCJ0ZS10cnVzdC1iYWRnZVwiXG5cbiAgY29uc3QgaXNHZW51aW5lID0gIWRhdGEuaXNfc3VzcGljaW91c1xuICBjb25zdCBzY29yZVBlcmNlbnQgPSBNYXRoLnJvdW5kKGRhdGEudHJ1c3Rfc2NvcmUgKiAxMDApXG5cbiAgLy8gQnVpbGQgZXh0cmEgdGFnc1xuICBsZXQgZXh0cmFUYWdzID0gXCJcIlxuICBpZiAoZGF0YS5pc190ZW1wbGF0ZV9ib3QpIHtcbiAgICBleHRyYVRhZ3MgKz0gYDxzcGFuIHN0eWxlPVwiYmFja2dyb3VuZDpyZ2JhKDI1NSwxNzAsMCwwLjE1KTtjb2xvcjojZmZhYTAwO3BhZGRpbmc6MXB4IDZweDtib3JkZXItcmFkaXVzOjNweDtmb250LXNpemU6OXB4O2ZvbnQtd2VpZ2h0OjcwMDttYXJnaW4tbGVmdDo0cHg7XCI+8J+UhCBURU1QTEFURSBCT1Q8L3NwYW4+YFxuICB9XG4gIGlmIChkYXRhLmlzX2J1cnN0X2ZsYWdnZWQpIHtcbiAgICBleHRyYVRhZ3MgKz0gYDxzcGFuIHN0eWxlPVwiYmFja2dyb3VuZDpyZ2JhKDEzOCw0MywyMjYsMC4xNSk7Y29sb3I6I2FhNjZmZjtwYWRkaW5nOjFweCA2cHg7Ym9yZGVyLXJhZGl1czozcHg7Zm9udC1zaXplOjlweDtmb250LXdlaWdodDo3MDA7bWFyZ2luLWxlZnQ6NHB4O1wiPuKaoSBCVVJTVDwvc3Bhbj5gXG4gIH1cbiAgaWYgKGRhdGEuaW1hZ2VfZHVwbGljYXRlX2ZsYWcpIHtcbiAgICBleHRyYVRhZ3MgKz0gYDxzcGFuIHN0eWxlPVwiYmFja2dyb3VuZDpyZ2JhKDI1NSw2OSwwLDAuMTUpO2NvbG9yOiNmZjY2MDA7cGFkZGluZzoxcHggNnB4O2JvcmRlci1yYWRpdXM6M3B4O2ZvbnQtc2l6ZTo5cHg7Zm9udC13ZWlnaHQ6NzAwO21hcmdpbi1sZWZ0OjRweDtcIj7wn5O3IElNRyBEVVBFPC9zcGFuPmBcbiAgfVxuXG4gIC8vIOKUgOKUgCBCdWlsZCB0aGUgZGV0YWlsZWQgcmVhc29uIGNhcmQg4oCUIEFMV0FZUyBWSVNJQkxFIGZvciBib3RoIHR5cGVzIOKUgOKUgFxuICBsZXQgZGV0YWlsQ2FyZCA9IFwiXCJcbiAgaWYgKGRhdGEuZGV0YWlsZWRfcmVhc29uKSB7XG4gICAgaWYgKCFpc0dlbnVpbmUpIHtcbiAgICAgIC8vIFN1c3BpY2lvdXM6IHJlZC10aGVtZWQgZGV0YWlsIGNhcmRcbiAgICAgIGRldGFpbENhcmQgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0ZS1kZXRhaWwtY2FyZFwiIHN0eWxlPVwiXG4gICAgICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgICAgIHBhZGRpbmc6IDEwcHggMTRweDtcbiAgICAgICAgICBtYXJnaW4tdG9wOiA4cHg7XG4gICAgICAgICAgYm9yZGVyLXJhZGl1czogNnB4O1xuICAgICAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjIwLCA1MCwgODAsIDAuMjUpO1xuICAgICAgICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LCA1MSwgMTAyLCAwLjA2KTtcbiAgICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgICAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgICAgICAgXCI+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cIlxuICAgICAgICAgICAgcG9zaXRpb246IGFic29sdXRlOyBsZWZ0OiAwOyB0b3A6IDA7IGJvdHRvbTogMDsgd2lkdGg6IDNweDtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxODBkZWcsICNmZjMzNjYsICNmZjY2NDQpO1xuICAgICAgICAgICAgYm9yZGVyLXJhZGl1czogM3B4IDAgMCAzcHg7XG4gICAgICAgICAgXCI+PC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cIlxuICAgICAgICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTBweDtcbiAgICAgICAgICAgIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XG4gICAgICAgICAgICBsZXR0ZXItc3BhY2luZzogMC41cHg7XG4gICAgICAgICAgICBjb2xvcjogI2NjMjk1MjtcbiAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDZweDtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgICAgICAgZ2FwOiA2cHg7XG4gICAgICAgICAgICBwYWRkaW5nLWxlZnQ6IDZweDtcbiAgICAgICAgICBcIj7imqDvuI8gQUkgQW5hbHlzaXMg4oCUIFdoeSBUaGlzIFdhcyBGbGFnZ2VkPC9kaXY+XG4gICAgICAgICAgPHAgc3R5bGU9XCJcbiAgICAgICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICAgICAgICAgIGxpbmUtaGVpZ2h0OiAxLjY7XG4gICAgICAgICAgICBjb2xvcjogIzhiMjA0MDtcbiAgICAgICAgICAgIHBhZGRpbmctbGVmdDogNnB4O1xuICAgICAgICAgIFwiPiR7ZGF0YS5kZXRhaWxlZF9yZWFzb259PC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gR2VudWluZTogZ3JlZW4tdGhlbWVkIGRldGFpbCBjYXJkXG4gICAgICBkZXRhaWxDYXJkID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwidGUtZGV0YWlsLWNhcmRcIiBzdHlsZT1cIlxuICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICBwYWRkaW5nOiAxMHB4IDE0cHg7XG4gICAgICAgICAgbWFyZ2luLXRvcDogOHB4O1xuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDZweDtcbiAgICAgICAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDAsIDE4MCwgMTAwLCAwLjIpO1xuICAgICAgICAgIGJhY2tncm91bmQ6IHJnYmEoMCwgMjU1LCAxMzYsIDAuMDUpO1xuICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgICBcIj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiXG4gICAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7IGxlZnQ6IDA7IHRvcDogMDsgYm90dG9tOiAwOyB3aWR0aDogM3B4O1xuICAgICAgICAgICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDE4MGRlZywgIzAwZmY4OCwgIzAwZDRmZik7XG4gICAgICAgICAgICBib3JkZXItcmFkaXVzOiAzcHggMCAwIDNweDtcbiAgICAgICAgICBcIj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiXG4gICAgICAgICAgICBmb250LXdlaWdodDogNzAwO1xuICAgICAgICAgICAgZm9udC1zaXplOiAxMHB4O1xuICAgICAgICAgICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICAgICAgICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDtcbiAgICAgICAgICAgIGNvbG9yOiAjMGE4YTQ2O1xuICAgICAgICAgICAgbWFyZ2luLWJvdHRvbTogNnB4O1xuICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgICAgICBnYXA6IDZweDtcbiAgICAgICAgICAgIHBhZGRpbmctbGVmdDogNnB4O1xuICAgICAgICAgIFwiPvCflKwgQUkgQW5hbHlzaXMg4oCUIFdoeSBUaGlzIElzIEdlbnVpbmU8L2Rpdj5cbiAgICAgICAgICA8cCBzdHlsZT1cIlxuICAgICAgICAgICAgbWFyZ2luOiAwO1xuICAgICAgICAgICAgZm9udC1zaXplOiAxMnB4O1xuICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDEuNjtcbiAgICAgICAgICAgIGNvbG9yOiAjMWE2YjNmO1xuICAgICAgICAgICAgcGFkZGluZy1sZWZ0OiA2cHg7XG4gICAgICAgICAgXCI+JHtkYXRhLmRldGFpbGVkX3JlYXNvbn08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYFxuICAgIH1cbiAgfVxuXG4gIGJhZGdlLmlubmVySFRNTCA9IGBcbiAgICA8c3R5bGU+XG4gICAgICAudGUtdHJ1c3QtYmFkZ2Uge1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgcGFkZGluZzogMTBweCAxNHB4O1xuICAgICAgICBtYXJnaW46IDhweCAwO1xuICAgICAgICBib3JkZXItcmFkaXVzOiA4cHg7XG4gICAgICAgIGZvbnQtZmFtaWx5OiAnSW50ZXInLCAtYXBwbGUtc3lzdGVtLCBzYW5zLXNlcmlmO1xuICAgICAgICBmb250LXNpemU6IDEzcHg7XG4gICAgICAgIGxpbmUtaGVpZ2h0OiAxLjQ7XG4gICAgICAgIGFuaW1hdGlvbjogdGVCYWRnZUZhZGVJbiAwLjRzIGVhc2U7XG4gICAgICAgIGJvcmRlci1sZWZ0OiA0cHggc29saWQ7XG4gICAgICAgIHotaW5kZXg6IDUwO1xuICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgICAgICR7aXNHZW51aW5lXG4gICAgICAgICAgPyBgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCByZ2JhKDAsMjU1LDEzNiwwLjA4KSwgcmdiYSgwLDI1NSwxMzYsMC4wMikpO1xuICAgICAgICAgICAgIGJvcmRlci1sZWZ0LWNvbG9yOiAjMDBmZjg4O1xuICAgICAgICAgICAgIGNvbG9yOiAjMWE3YTRhO2BcbiAgICAgICAgICA6IGBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHJnYmEoMjU1LDUxLDEwMiwwLjA4KSwgcmdiYSgyNTUsNTEsMTAyLDAuMDIpKTtcbiAgICAgICAgICAgICBib3JkZXItbGVmdC1jb2xvcjogI2ZmMzM2NjtcbiAgICAgICAgICAgICBjb2xvcjogI2E4MzI1MjtgXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC50ZS10cnVzdC1iYWRnZSAudGUtdG9wLXJvdyB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogOHB4OyB3aWR0aDogMTAwJTtcbiAgICAgIH1cbiAgICAgIC50ZS10cnVzdC1iYWRnZSAudGUtaWNvbiB7IGZvbnQtc2l6ZTogMThweDsgZmxleC1zaHJpbms6IDA7IH1cbiAgICAgIC50ZS10cnVzdC1iYWRnZSAudGUtY29udGVudCB7IGZsZXg6IDE7IG1pbi13aWR0aDogMDsgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1sYWJlbCB7IGZvbnQtd2VpZ2h0OiA3MDA7IGZvbnQtc2l6ZTogMTNweDsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZmxleC13cmFwOiB3cmFwOyBnYXA6IDRweDsgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1yZWFzb24geyBmb250LXNpemU6IDExcHg7IG9wYWNpdHk6IDAuODU7IG1hcmdpbi10b3A6IDNweDsgbGluZS1oZWlnaHQ6IDEuMzsgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1zY29yZS1ibG9jayB7IGZsZXgtc2hyaW5rOiAwOyB0ZXh0LWFsaWduOiByaWdodDsgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1zY29yZSB7XG4gICAgICAgIGZvbnQtd2VpZ2h0OiA4MDA7IGZvbnQtc2l6ZTogMTRweDtcbiAgICAgICAgJHtpc0dlbnVpbmUgPyAnY29sb3I6ICMwMGNjNmE7JyA6ICdjb2xvcjogI2ZmMzM2NjsnfVxuICAgICAgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1jb25maWRlbmNlIHtcbiAgICAgICAgZm9udC1zaXplOiA5cHg7IGNvbG9yOiAjODg4OyBkaXNwbGF5OiBibG9jazsgdGV4dC1hbGlnbjogcmlnaHQ7XG4gICAgICB9XG4gICAgICAudGUtdHJ1c3QtYmFkZ2UgLnRlLWFjdGlvbnMge1xuICAgICAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDsgbWFyZ2luLXRvcDogNnB4O1xuICAgICAgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1yZXBvcnQtYnRuIHtcbiAgICAgICAgYmFja2dyb3VuZDogbm9uZTsgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxMjgsMTI4LDEyOCwwLjMpO1xuICAgICAgICBib3JkZXItcmFkaXVzOiA0cHg7IHBhZGRpbmc6IDJweCA2cHg7IGZvbnQtc2l6ZTogMTBweDtcbiAgICAgICAgY29sb3I6ICM4ODg7IGN1cnNvcjogcG9pbnRlcjsgdHJhbnNpdGlvbjogYWxsIDAuMnM7XG4gICAgICAgIGZvbnQtZmFtaWx5OiAnSW50ZXInLCAtYXBwbGUtc3lzdGVtLCBzYW5zLXNlcmlmO1xuICAgICAgfVxuICAgICAgLnRlLXRydXN0LWJhZGdlIC50ZS1yZXBvcnQtYnRuOmhvdmVyIHtcbiAgICAgICAgYm9yZGVyLWNvbG9yOiAjZmZhYTAwOyBjb2xvcjogI2ZmYWEwMDtcbiAgICAgIH1cbiAgICA8L3N0eWxlPlxuICAgIDxkaXYgY2xhc3M9XCJ0ZS10b3Atcm93XCI+XG4gICAgICA8c3BhbiBjbGFzcz1cInRlLWljb25cIj4ke2lzR2VudWluZSA/IFwi4pyFXCIgOiBcIvCfmqhcIn08L3NwYW4+XG4gICAgICA8ZGl2IGNsYXNzPVwidGUtY29udGVudFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidGUtbGFiZWxcIj5cbiAgICAgICAgICAke2lzR2VudWluZSA/IFwi4pyTIEFJIFZlcmlmaWVkIEdlbnVpbmVcIiA6IFwi4pqgIFN1c3BpY2lvdXMgUmV2aWV3XCJ9XG4gICAgICAgICAgJHtleHRyYVRhZ3N9XG4gICAgICAgIDwvZGl2PlxuICAgICAgICAkeyFpc0dlbnVpbmUgPyBgPGRpdiBjbGFzcz1cInRlLXJlYXNvblwiPiR7ZGF0YS5mbGFnX3JlYXNvbn08L2Rpdj5gIDogXCJcIn1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInRlLXNjb3JlLWJsb2NrXCI+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidGUtc2NvcmVcIj4ke3Njb3JlUGVyY2VudH0lPC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cInRlLWNvbmZpZGVuY2VcIj5jb25mOiAke01hdGgucm91bmQoZGF0YS5tb2RlbF9jb25maWRlbmNlICogMTAwKX0lPC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICAgJHtkZXRhaWxDYXJkfVxuICAgIDxkaXYgY2xhc3M9XCJ0ZS1hY3Rpb25zXCI+XG4gICAgICA8YnV0dG9uIGNsYXNzPVwidGUtcmVwb3J0LWJ0blwiIGRhdGEtcmV2aWV3LWlkPVwiJHtkYXRhLnJldmlld19pZH1cIj5SZXBvcnQ8L2J1dHRvbj5cbiAgICA8L2Rpdj5cbiAgYFxuXG4gIC8vIFJlcG9ydCBidXR0b24gaGFuZGxlclxuICBjb25zdCByZXBvcnRCdG4gPSBiYWRnZS5xdWVyeVNlbGVjdG9yKFwiLnRlLXJlcG9ydC1idG5cIikgYXMgSFRNTEJ1dHRvbkVsZW1lbnRcbiAgaWYgKHJlcG9ydEJ0bikge1xuICAgIHJlcG9ydEJ0bi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgYXN5bmMgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKClcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXG4gICAgICAgICAgYGh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9hcGkvcmV2aWV3cy8ke2RhdGEucmV2aWV3X2lkfS9yZXBvcnRgLFxuICAgICAgICAgIHsgbWV0aG9kOiBcIlBBVENIXCIsIGhlYWRlcnM6IHsgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSB9XG4gICAgICAgIClcbiAgICAgICAgaWYgKHJlc3BvbnNlLm9rKSB7XG4gICAgICAgICAgcmVwb3J0QnRuLnRleHRDb250ZW50ID0gXCJSZXBvcnRlZCDinJNcIlxuICAgICAgICAgIHJlcG9ydEJ0bi5zdHlsZS5jb2xvciA9IFwiIzAwZmY4OFwiXG4gICAgICAgICAgcmVwb3J0QnRuLnN0eWxlLmJvcmRlckNvbG9yID0gXCIjMDBmZjg4XCJcbiAgICAgICAgICByZXBvcnRCdG4uZGlzYWJsZWQgPSB0cnVlXG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXBvcnRCdG4udGV4dENvbnRlbnQgPSBcIkZhaWxlZFwiXG4gICAgICAgIHJlcG9ydEJ0bi5zdHlsZS5jb2xvciA9IFwiI2ZmMzM2NlwiXG4gICAgICB9XG4gICAgfSlcbiAgfVxuXG4gIHJldHVybiBiYWRnZVxufVxuXG4vKipcbiAqIEluamVjdCB0aGUgVHJ1dGggU3VtbWFyeSBiYW5uZXIgYXQgdGhlIHRvcCBvZiB0aGUgcmV2aWV3cyBzZWN0aW9uLlxuICovXG5mdW5jdGlvbiBpbmplY3RUcnV0aFN1bW1hcnkoZGF0YTogVHJ1dGhTdW1tYXJ5RGF0YSkge1xuICAvLyBSZW1vdmUgZXhpc3Rpbmcgc3VtbWFyeVxuICBjb25zdCBleGlzdGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwidGUtdHJ1dGgtc3VtbWFyeVwiKVxuICBpZiAoZXhpc3RpbmcpIGV4aXN0aW5nLnJlbW92ZSgpXG5cbiAgY29uc3QgYmFubmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICBiYW5uZXIuaWQgPSBcInRlLXRydXRoLXN1bW1hcnlcIlxuICBiYW5uZXIuc3R5bGUuY3NzVGV4dCA9IGBcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCByZ2JhKDAsMjU1LDEzNiwwLjA4KSwgcmdiYSgwLDIwMCwyNTUsMC4wNikpO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMCwyNTUsMTM2LDAuMik7XG4gICAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgICBwYWRkaW5nOiAxNnB4IDIwcHg7XG4gICAgbWFyZ2luOiAxNnB4IDA7XG4gICAgZm9udC1mYW1pbHk6ICdJbnRlcicsIC1hcHBsZS1zeXN0ZW0sIHNhbnMtc2VyaWY7XG4gICAgYW5pbWF0aW9uOiB0ZVN1bW1hcnlTbGlkZSAwLjVzIGVhc2U7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBgXG5cbiAgY29uc3QgZmlsdGVyZWRQY3QgPSBkYXRhLnRvdGFsX3Jldmlld3MgPiAwXG4gICAgPyBNYXRoLnJvdW5kKChkYXRhLnN1c3BpY2lvdXNfY291bnQgLyBkYXRhLnRvdGFsX3Jldmlld3MpICogMTAwKVxuICAgIDogMFxuXG4gIGJhbm5lci5pbm5lckhUTUwgPSBgXG4gICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEwcHg7bWFyZ2luLWJvdHRvbTo4cHg7XCI+XG4gICAgICA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToyMHB4O1wiPvCfm6HvuI88L3NwYW4+XG4gICAgICA8c3BhbiBzdHlsZT1cImZvbnQtd2VpZ2h0OjgwMDtmb250LXNpemU6MTRweDtjb2xvcjojMDBjYzZhO1wiPlRydXN0IEVuZ2luZSBBSSBTdW1tYXJ5PC9zcGFuPlxuICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTBweDtiYWNrZ3JvdW5kOnJnYmEoMCwyNTUsMTM2LDAuMTUpO2NvbG9yOiMwMGNjNmE7cGFkZGluZzoycHggOHB4O2JvcmRlci1yYWRpdXM6MTBweDtmb250LXdlaWdodDo2MDA7XCI+XG4gICAgICAgICR7ZmlsdGVyZWRQY3R9JSBmaWx0ZXJlZFxuICAgICAgPC9zcGFuPlxuICAgIDwvZGl2PlxuICAgIDxwIHN0eWxlPVwiZm9udC1zaXplOjEzcHg7bGluZS1oZWlnaHQ6MS42O2NvbG9yOiMzMzM7bWFyZ2luOjA7XCI+XG4gICAgICAke2RhdGEuc3VtbWFyeX1cbiAgICA8L3A+XG4gICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtnYXA6MTZweDttYXJnaW4tdG9wOjEwcHg7Zm9udC1zaXplOjExcHg7Y29sb3I6Izg4ODtcIj5cbiAgICAgIDxzcGFuPvCfk4ogJHtkYXRhLnRvdGFsX3Jldmlld3N9IHRvdGFsIHJldmlld3M8L3NwYW4+XG4gICAgICA8c3Bhbj7inIUgJHtkYXRhLmdlbnVpbmVfY291bnR9IGdlbnVpbmU8L3NwYW4+XG4gICAgICA8c3Bhbj7wn5qoICR7ZGF0YS5zdXNwaWNpb3VzX2NvdW50fSBzdXNwaWNpb3VzPC9zcGFuPlxuICAgIDwvZGl2PlxuICAgIDxidXR0b24gaWQ9XCJ0ZS1kaXNtaXNzLXN1bW1hcnlcIiBzdHlsZT1cIlxuICAgICAgcG9zaXRpb246YWJzb2x1dGU7dG9wOjhweDtyaWdodDoxMnB4O2JhY2tncm91bmQ6bm9uZTtib3JkZXI6bm9uZTtcbiAgICAgIGNvbG9yOiM4ODg7Zm9udC1zaXplOjE2cHg7Y3Vyc29yOnBvaW50ZXI7cGFkZGluZzo0cHg7XG4gICAgXCI+4pyVPC9idXR0b24+XG4gIGBcblxuICAvLyBEaXNtaXNzIGJ1dHRvblxuICBiYW5uZXIucXVlcnlTZWxlY3RvcihcIiN0ZS1kaXNtaXNzLXN1bW1hcnlcIik/LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gICAgYmFubmVyLnN0eWxlLmFuaW1hdGlvbiA9IFwibm9uZVwiXG4gICAgYmFubmVyLnN0eWxlLm9wYWNpdHkgPSBcIjBcIlxuICAgIGJhbm5lci5zdHlsZS50cmFuc2Zvcm0gPSBcInRyYW5zbGF0ZVkoLTEwcHgpXCJcbiAgICBiYW5uZXIuc3R5bGUudHJhbnNpdGlvbiA9IFwiYWxsIDAuM3MgZWFzZVwiXG4gICAgc2V0VGltZW91dCgoKSA9PiBiYW5uZXIucmVtb3ZlKCksIDMwMClcbiAgfSlcblxuICAvLyBGaW5kIHRoZSByZXZpZXdzIHNlY3Rpb24gYW5kIGluamVjdCBhdCB0b3BcbiAgY29uc3QgcmV2aWV3c1NlY3Rpb24gPVxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY20tY3ItZHAtcmV2aWV3LWxpc3RcIikgfHwgLy8gQW1hem9uXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignW2NsYXNzKj1cIlByb2R1Y3RSZXZpZXdcIl0nKSB8fCAvLyBNZWVzaG9cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdbY2xhc3MqPVwicmV2aWV3c1wiXScpIHx8ICAgICAvLyBGbGlwa2FydFxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ1tjbGFzcyo9XCJyZXZpZXdcIl0nKSB8fCAgICAgICAvLyBHZW5lcmljXG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIm1haW5cIilcblxuICBpZiAocmV2aWV3c1NlY3Rpb24pIHtcbiAgICByZXZpZXdzU2VjdGlvbi5pbnNlcnRCZWZvcmUoYmFubmVyLCByZXZpZXdzU2VjdGlvbi5maXJzdENoaWxkKVxuICB9IGVsc2Uge1xuICAgIGRvY3VtZW50LmJvZHkuaW5zZXJ0QmVmb3JlKGJhbm5lciwgZG9jdW1lbnQuYm9keS5maXJzdENoaWxkKVxuICB9XG59XG4iLCJleHBvcnRzLmludGVyb3BEZWZhdWx0ID0gZnVuY3Rpb24gKGEpIHtcbiAgcmV0dXJuIGEgJiYgYS5fX2VzTW9kdWxlID8gYSA6IHtkZWZhdWx0OiBhfTtcbn07XG5cbmV4cG9ydHMuZGVmaW5lSW50ZXJvcEZsYWcgPSBmdW5jdGlvbiAoYSkge1xuICBPYmplY3QuZGVmaW5lUHJvcGVydHkoYSwgJ19fZXNNb2R1bGUnLCB7dmFsdWU6IHRydWV9KTtcbn07XG5cbmV4cG9ydHMuZXhwb3J0QWxsID0gZnVuY3Rpb24gKHNvdXJjZSwgZGVzdCkge1xuICBPYmplY3Qua2V5cyhzb3VyY2UpLmZvckVhY2goZnVuY3Rpb24gKGtleSkge1xuICAgIGlmIChrZXkgPT09ICdkZWZhdWx0JyB8fCBrZXkgPT09ICdfX2VzTW9kdWxlJyB8fCBkZXN0Lmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZGVzdCwga2V5LCB7XG4gICAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHJldHVybiBzb3VyY2Vba2V5XTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH0pO1xuXG4gIHJldHVybiBkZXN0O1xufTtcblxuZXhwb3J0cy5leHBvcnQgPSBmdW5jdGlvbiAoZGVzdCwgZGVzdE5hbWUsIGdldCkge1xuICBPYmplY3QuZGVmaW5lUHJvcGVydHkoZGVzdCwgZGVzdE5hbWUsIHtcbiAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgIGdldDogZ2V0LFxuICB9KTtcbn07XG4iXSwibmFtZXMiOltdLCJ2ZXJzaW9uIjozLCJmaWxlIjoidHJ1c3QtYmFkZ2UuNGIwNGUzYzAuanMubWFwIn0=
 globalThis.define=__define;  })(globalThis.define);