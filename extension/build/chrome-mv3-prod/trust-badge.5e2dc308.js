var e,t;"function"==typeof(e=globalThis.define)&&(t=e,e=null),function(t,r,o,n,i){var a="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},s="function"==typeof a[n]&&a[n],l=s.cache||{},d="undefined"!=typeof module&&"function"==typeof module.require&&module.require.bind(module);function f(e,r){if(!l[e]){if(!t[e]){var o="function"==typeof a[n]&&a[n];if(!r&&o)return o(e,!0);if(s)return s(e,!0);if(d&&"string"==typeof e)return d(e);var i=Error("Cannot find module '"+e+"'");throw i.code="MODULE_NOT_FOUND",i}c.resolve=function(r){var o=t[e][1][r];return null!=o?o:r},c.cache={};var u=l[e]=new f.Module(e);t[e][0].call(u.exports,c,u,u.exports,this)}return l[e].exports;function c(e){var t=c.resolve(e);return!1===t?{}:f(t)}}f.isParcelRequire=!0,f.Module=function(e){this.id=e,this.bundle=f,this.exports={}},f.modules=t,f.cache=l,f.parent=s,f.register=function(e,r){t[e]=[function(e,t){t.exports=r},{}]},Object.defineProperty(f,"root",{get:function(){return a[n]}}),a[n]=f;for(var u=0;u<r.length;u++)f(r[u]);if(o){var c=f(o);"object"==typeof exports&&"undefined"!=typeof module?module.exports=c:"function"==typeof e&&e.amd?e(function(){return c}):i&&(this[i]=c)}}({aL8Dz:[function(e,t,r){var o=e("@parcel/transformer-js/src/esmodule-helpers.js");o.defineInteropFlag(r),o.export(r,"config",()=>n);let n={matches:["https://*.amazon.com/*","https://*.amazon.in/*","https://*.amazon.co.uk/*","https://*.flipkart.com/*","https://*.myntra.com/*"],run_at:"document_idle"};chrome.runtime.onMessage.addListener((e,t,r)=>{if("INJECT_BADGES"===e.type){let{results:t,reviews:o}=e;t.forEach((e,t)=>{let r=o[t];if(!r)return;let n=document.querySelector(`[data-trust-engine-id="${r.elementId}"]`);if(!n)return;let i=n.querySelector(".te-trust-badge");i&&i.remove();let a=function(e){let t=document.createElement("div");t.className="te-trust-badge";let r=!e.is_suspicious,o=Math.round(100*e.trust_score);t.innerHTML=`
    <style>
      .te-trust-badge {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        margin: 8px 0;
        border-radius: 8px;
        font-family: 'Inter', -apple-system, sans-serif;
        font-size: 13px;
        line-height: 1.4;
        animation: teBadgeFadeIn 0.4s ease;
        border-left: 4px solid;
        ${r?`background: linear-gradient(90deg, rgba(0,255,136,0.08), rgba(0,255,136,0.02));
             border-left-color: #00ff88;
             color: #1a7a4a;`:`background: linear-gradient(90deg, rgba(255,51,102,0.08), rgba(255,51,102,0.02));
             border-left-color: #ff3366;
             color: #a83252;`}
      }
      .te-trust-badge .te-icon {
        font-size: 18px;
        flex-shrink: 0;
      }
      .te-trust-badge .te-content {
        flex: 1;
      }
      .te-trust-badge .te-label {
        font-weight: 700;
        font-size: 13px;
      }
      .te-trust-badge .te-reason {
        font-size: 11px;
        opacity: 0.8;
        margin-top: 2px;
      }
      .te-trust-badge .te-score {
        font-weight: 800;
        font-size: 14px;
        ${r?"color: #00cc6a;":"color: #ff3366;"}
      }
      .te-trust-badge .te-report-btn {
        background: none;
        border: 1px solid rgba(128,128,128,0.3);
        border-radius: 4px;
        padding: 2px 6px;
        font-size: 10px;
        color: #888;
        cursor: pointer;
        margin-left: 8px;
        transition: all 0.2s;
      }
      .te-trust-badge .te-report-btn:hover {
        border-color: #ffaa00;
        color: #ffaa00;
      }
      @keyframes teBadgeFadeIn {
        from { opacity: 0; transform: translateX(-10px); }
        to { opacity: 1; transform: translateX(0); }
      }
    </style>
    <span class="te-icon">${r?"\u2705":"\uD83D\uDEA8"}</span>
    <div class="te-content">
      <div class="te-label">${r?"Genuine Review":"Suspicious Review"}</div>
      ${r?"":`<div class="te-reason">Reason: ${e.flag_reason}</div>`}
    </div>
    <span class="te-score">${o}%</span>
    <button class="te-report-btn" data-review-id="${e.review_id}">Report</button>
  `;let n=t.querySelector(".te-report-btn");return n&&n.addEventListener("click",async t=>{t.stopPropagation();try{let t=await fetch(`http://localhost:8000/api/reviews/${e.review_id}/report`,{method:"PATCH",headers:{"Content-Type":"application/json"}});t.ok&&(n.textContent="Reported \u2713",n.style.color="#00ff88",n.style.borderColor="#00ff88",n.disabled=!0)}catch{n.textContent="Failed",n.style.color="#ff3366"}}),t}({elementId:r.elementId,trust_score:e.trust_score,is_suspicious:e.is_suspicious,flag_reason:e.flag_reason,review_id:e.review_id});n.style.position="relative",n.insertBefore(a,n.firstChild)}),r({success:!0,injected:t.length})}return!0})},{"@parcel/transformer-js/src/esmodule-helpers.js":"fRZO2"}],fRZO2:[function(e,t,r){r.interopDefault=function(e){return e&&e.__esModule?e:{default:e}},r.defineInteropFlag=function(e){Object.defineProperty(e,"__esModule",{value:!0})},r.exportAll=function(e,t){return Object.keys(e).forEach(function(r){"default"===r||"__esModule"===r||t.hasOwnProperty(r)||Object.defineProperty(t,r,{enumerable:!0,get:function(){return e[r]}})}),t},r.export=function(e,t,r){Object.defineProperty(e,t,{enumerable:!0,get:r})}},{}]},["aL8Dz"],"aL8Dz","parcelRequiree51a"),globalThis.define=t;