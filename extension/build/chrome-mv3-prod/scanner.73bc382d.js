var e,t;"function"==typeof(e=globalThis.define)&&(t=e,e=null),function(t,r,n,o,i){var a="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},l="function"==typeof a[o]&&a[o],s=l.cache||{},u="undefined"!=typeof module&&"function"==typeof module.require&&module.require.bind(module);function d(e,r){if(!s[e]){if(!t[e]){var n="function"==typeof a[o]&&a[o];if(!r&&n)return n(e,!0);if(l)return l(e,!0);if(u&&"string"==typeof e)return u(e);var i=Error("Cannot find module '"+e+"'");throw i.code="MODULE_NOT_FOUND",i}p.resolve=function(r){var n=t[e][1][r];return null!=n?n:r},p.cache={};var c=s[e]=new d.Module(e);t[e][0].call(c.exports,p,c,c.exports,this)}return s[e].exports;function p(e){var t=p.resolve(e);return!1===t?{}:d(t)}}d.isParcelRequire=!0,d.Module=function(e){this.id=e,this.bundle=d,this.exports={}},d.modules=t,d.cache=s,d.parent=l,d.register=function(e,r){t[e]=[function(e,t){t.exports=r},{}]},Object.defineProperty(d,"root",{get:function(){return a[o]}}),a[o]=d;for(var c=0;c<r.length;c++)d(r[c]);if(n){var p=d(n);"object"==typeof exports&&"undefined"!=typeof module?module.exports=p:"function"==typeof e&&e.amd?e(function(){return p}):i&&(this[i]=p)}}({iZYYG:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"config",()=>o);let o={matches:["<all_urls>"]},i="http://localhost:8000";async function a(e){let t=[];for(let r of e)try{let e=await fetch(`${i}/api/scan-review`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});if(e.ok){let r=await e.json();t.push(r)}}catch(e){console.error("[Trust Engine] Scan failed:",e)}return t}chrome.runtime.onMessage.addListener((e,t,r)=>{if("scanReviews"===e.action){!function(){if(document.querySelector("#trust-engine-styles"))return;let e=document.createElement("style");e.id="trust-engine-styles",e.textContent=`
    @keyframes trustFadeIn {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .trust-engine-report:hover {
      background: rgba(99,102,241,0.4) !important;
    }
  `,document.head.appendChild(e)}();let e=function(){let e=[],t=Array.from(new Set(document.querySelectorAll('[data-hook="review-body"],.review-text,.review-content,[class*="review"]')));return 0===t.length?[{product_id:"DEMO-001",review_text:"This product exceeded my expectations. Great build quality and fast shipping.",author_id:"user_real_42",account_age_days:730,daily_post_velocity:.5},{product_id:"DEMO-001",review_text:"AMAZING INCREDIBLE BEST PRODUCT EVER!!! BUY NOW!!! 5 STARS!!!",author_id:"user_bot_99",account_age_days:3,daily_post_velocity:28.5},{product_id:"DEMO-001",review_text:"Decent quality for the price. Minor issues with the finish but overall satisfied.",author_id:"user_real_88",account_age_days:1200,daily_post_velocity:1.2}]:(t.forEach((t,r)=>{let n=t.textContent?.trim()||"";n.length>10&&e.push({product_id:`PAGE-${window.location.hostname}`,review_text:n.slice(0,500),author_id:`author_${r}_${Date.now()}`,account_age_days:Math.floor(1e3*Math.random())+30,daily_post_velocity:parseFloat((5*Math.random()).toFixed(2))})}),e)}();return a(e).then(e=>{let t=document.querySelectorAll(".trust-engine-badge");t.forEach(e=>e.remove());let n=document.querySelectorAll('[data-hook="review-body"], .review-text, .review-content');e.forEach((e,t)=>{let r=n[t]||null,o=function(e,t){let r=e.ai_trust_score>=60,n=document.createElement("div");n.className="trust-engine-badge",n.style.cssText=`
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
    ${r?"background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.4); color: #10b981;":"background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.4); color: #ef4444;"}
  `,n.innerHTML=`
    <span>${r?"\u2705":"\uD83D\uDEA8"}</span>
    <span>Trust: ${e.ai_trust_score}/100 \u2014 ${r?"Genuine":"Suspicious"}</span>
    <span style="font-size:11px; color:#94a3b8; margin-left:4px;">${e.flag_reason}</span>
    <button class="trust-engine-report" data-review-id="${e.id}"
      style="
        margin-left: 8px; padding: 4px 10px;
        background: rgba(99,102,241,0.2); color: #818cf8;
        border: 1px solid rgba(99,102,241,0.4); border-radius: 6px;
        font-size: 11px; cursor: pointer; font-weight: 600;
      "
    >Report</button>
  `;let o=n.querySelector(".trust-engine-report");return o&&o.addEventListener("click",async e=>{e.preventDefault();let t=e.target.getAttribute("data-review-id");try{await fetch(`${i}/api/report-inaccuracy`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({review_id:parseInt(t)})}),e.target.textContent="\u2713 Reported",e.target.style.color="#10b981"}catch{e.target.textContent="Error"}}),n}(e,0);if(r)r.parentElement?.insertBefore(o,r);else{let e=document.createElement("div");e.style.cssText="position:fixed; bottom:20px; right:20px; z-index:99999; display:flex; flex-direction:column; gap:8px;",e.className="trust-engine-float",e.appendChild(o);let t=document.querySelector(".trust-engine-float");t?t.appendChild(o):document.body.appendChild(e)}}),r({results:e})}),!0}})},{"@parcel/transformer-js/src/esmodule-helpers.js":"fRZO2"}],fRZO2:[function(e,t,r){r.interopDefault=function(e){return e&&e.__esModule?e:{default:e}},r.defineInteropFlag=function(e){Object.defineProperty(e,"__esModule",{value:!0})},r.exportAll=function(e,t){return Object.keys(e).forEach(function(r){"default"===r||"__esModule"===r||t.hasOwnProperty(r)||Object.defineProperty(t,r,{enumerable:!0,get:function(){return e[r]}})}),t},r.export=function(e,t,r){Object.defineProperty(e,t,{enumerable:!0,get:r})}},{}]},["iZYYG"],"iZYYG","parcelRequiree51a"),globalThis.define=t;