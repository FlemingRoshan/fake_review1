var e,t;"function"==typeof(e=globalThis.define)&&(t=e,e=null),function(t,r,s,i,o){var a="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},n="function"==typeof a[i]&&a[i],l=n.cache||{},c="undefined"!=typeof module&&"function"==typeof module.require&&module.require.bind(module);function d(e,r){if(!l[e]){if(!t[e]){var s="function"==typeof a[i]&&a[i];if(!r&&s)return s(e,!0);if(n)return n(e,!0);if(c&&"string"==typeof e)return c(e);var o=Error("Cannot find module '"+e+"'");throw o.code="MODULE_NOT_FOUND",o}u.resolve=function(r){var s=t[e][1][r];return null!=s?s:r},u.cache={};var p=l[e]=new d.Module(e);t[e][0].call(p.exports,u,p,p.exports,this)}return l[e].exports;function u(e){var t=u.resolve(e);return!1===t?{}:d(t)}}d.isParcelRequire=!0,d.Module=function(e){this.id=e,this.bundle=d,this.exports={}},d.modules=t,d.cache=l,d.parent=n,d.register=function(e,r){t[e]=[function(e,t){t.exports=r},{}]},Object.defineProperty(d,"root",{get:function(){return a[i]}}),a[i]=d;for(var p=0;p<r.length;p++)d(r[p]);if(s){var u=d(s);"object"==typeof exports&&"undefined"!=typeof module?module.exports=u:"function"==typeof e&&e.amd?e(function(){return u}):o&&(this[o]=u)}}({aL8Dz:[function(e,t,r){var s=e("@parcel/transformer-js/src/esmodule-helpers.js");s.defineInteropFlag(r),s.export(r,"config",()=>i);let i={matches:["https://*.amazon.com/*","https://*.amazon.in/*","https://*.amazon.co.uk/*","https://*.flipkart.com/*","https://*.myntra.com/*","https://*.meesho.com/*"],run_at:"document_idle"},o=!0,a=new Set,n=null,l=null,c=window.location.href;function d(){if(document.getElementById("te-global-styles"))return;let e=document.createElement("style");e.id="te-global-styles",e.textContent=`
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
  `,document.head.appendChild(e)}async function p(e){var t;let r;if(0===e.length)return;let{platform:s,productName:i}=function(){let e=window.location.href;return/amazon\.(com|in|co\.uk)/.test(e)?{platform:"amazon",productName:document.querySelector("#productTitle")?.textContent?.trim()||document.title.split(":")[0].trim()}:/flipkart\.com/.test(e)?{platform:"flipkart",productName:document.querySelector("h1 span[class]")?.textContent?.trim()||document.querySelector('[class*="VU-ZEz"]')?.textContent?.trim()||document.querySelector("h1")?.textContent?.trim()||document.title.split("-")[0].trim()}:/myntra\.com/.test(e)?{platform:"myntra",productName:document.querySelector(".pdp-name")?.textContent?.trim()||document.title.split("-")[0].trim()}:/meesho\.com/.test(e)?{platform:"meesho",productName:document.querySelector('[class*="ProductDescription"] h1')?.textContent?.trim()||document.querySelector("h1")?.textContent?.trim()||document.title.split("-")[0].trim()}:{platform:"",productName:document.title}}();if(!s)return;let n=window.location.href,l={amazon:{text:['[data-hook="review-body"]'],rating:['[data-hook="review-star-rating"]','[data-hook="cmps-review-star-rating"]'],author:[".a-profile-name"],verified:['[data-hook="avp-badge"]',".a-color-state"]},flipkart:{text:['[class*="ZmyHeo"]','div[class*="t-ZTKy"]','[class*="qwjRop"]','[class*="_6K-7Co"]'],rating:['[class*="XQDdHH"]','[class*="_3LWZlK"]','div[class*="Gc-"] span','[class*="hGSR34"]'],author:['[class*="_2sc7ZR"]','p[class*="_2sc7ZR"]','[class*="_2NsLpG"]'],verified:['[class*="o9Xx3p"]','[class*="certified"]','[class*="Certified"]','[class*="Verified"]']},myntra:{text:[".user-review-body",".user-review-reviewTextWrapper",'[class*="reviewText"]','[class*="review-body"]','[class*="reviewBody"]'],rating:[".user-review-starRating",'[class*="starRating"]','[class*="star-rating"]','[class*="ratingStar"]'],author:[".user-review-left .user-review-userInfo",'[class*="userName"]','[class*="user-name"]','[class*="reviewerName"]'],verified:[]},meesho:{text:['[class*="ReviewText"]','[class*="review-text"]','[class*="Comment"]','[class*="comment"]','[class*="reviewContent"] p','p[class*="Text"]'],rating:['[class*="RatingCount"]','[class*="star-rating"]','[class*="StarRating"]','[class*="Badge"]','[class*="rating"] span:first-child'],author:['[class*="ReviewerName"]','[class*="reviewer-name"]','[class*="userName"]','[class*="UserName"]','[class*="Name"]'],verified:[]}},c=l[s]||l.amazon,d=[];if(e.forEach((e,t)=>{let r=`te-auto-${Date.now()}-${t}`;e.setAttribute("data-trust-engine-id",r);let s="";for(let t of c.text){let r=e.querySelector(t)?.textContent?.trim();if(r&&r.length>5){s=r;break}}s||(s=Array.from(e.querySelectorAll("div, p, span")).filter(e=>e.children.length<3).map(e=>e.textContent?.trim()||"").filter(e=>e.length>10&&e.length<3e3).sort((e,t)=>t.length-e.length)[0]||"");let i="Anonymous";for(let t of c.author){let r=e.querySelector(t)?.textContent?.trim();if(r&&r.length>1&&r.length<60&&!/^\d/.test(r)&&!/^(READ|Helpful|Report|Yes|No|ago|day|month|Product)/i.test(r)){i=r;break}}let o=3;for(let t of c.rating){let r=e.querySelector(t)?.textContent?.trim();if(r){let e=parseFloat(r.match(/[\d.]+/)?.[0]||"");if(e>=1&&e<=5){o=e;break}}}if(3===o)for(let t of e.querySelectorAll("span, div")){let e=t.textContent?.trim()||"";if(/^[1-5](\.\d)?$/.test(e)&&t.children.length<=1){o=parseFloat(e);break}}if(3===o){let t=e.querySelectorAll('[class*="star"][class*="filled"], [class*="Star"][class*="active"], svg[fill="currentColor"]');t.length>0&&t.length<=5&&(o=t.length)}let a=c.verified.length>0&&c.verified.some(t=>!!e.querySelector(t)?.textContent?.toLowerCase().includes("verified")),n=[];e.querySelectorAll("img").forEach(e=>{let t=e.src;!t||t.includes("avatar")||t.includes("icon")||t.includes("profile")||t.includes("star")||t.includes("sprite")||t.includes("logo")||n.push(t)}),s.length>0&&d.push({text:s,author:i,starRating:o,isVerified:a,elementId:r,imageUrls:n})}),0===d.length)return;let p=(t=d.length,(r=document.getElementById("te-auto-scan-indicator"))||((r=document.createElement("div")).id="te-auto-scan-indicator",r.style.cssText=`
      position: fixed; bottom: 20px; right: 20px; z-index: 99999;
      background: rgba(15,15,20,0.95); backdrop-filter: blur(12px);
      border: 1px solid rgba(0,212,255,0.3); border-radius: 12px;
      padding: 12px 18px; font-family: 'Inter', -apple-system, sans-serif;
      font-size: 12px; color: #e0e0e0; display: flex; align-items: center;
      gap: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.4);
      animation: teSummarySlide 0.3s ease;
    `,document.body.appendChild(r)),r.innerHTML=`
    <span style="font-size:16px;">\ud83d</span>
    <span>Auto-scanning <strong style="color:#00d4ff">${t}</strong> new reviews...</span>
  `,r);try{let e=await new Promise(e=>{chrome.storage?.local?.get(["strictnessLevel"],e)}),t=e?.strictnessLevel||"normal",r=await fetch("http://localhost:8000/api/scan-review",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({product_name:i,platform:s,product_url:n.split("?")[0],strictness:t,reviews:d.map(e=>({text:e.text,author:e.author,star_rating:e.starRating,is_verified:e.isVerified,avg_review_length:e.text.length,image_urls:e.imageUrls||[]}))})});if(r.ok){let e=await r.json();e.results.forEach((e,t)=>{let r=d[t];if(!r)return;a.add(r.elementId);let s=document.querySelector(`[data-trust-engine-id="${r.elementId}"]`);if(!s)return;s.classList.remove("te-auto-scanning");let i=x({elementId:r.elementId,trust_score:e.trust_score,is_suspicious:e.is_suspicious,flag_reason:e.flag_reason,detailed_reason:e.detailed_reason||"",review_id:e.review_id,similarity_score:e.similarity_score||0,is_template_bot:e.is_template_bot||!1,is_burst_flagged:e.is_burst_flagged||!1,model_confidence:e.model_confidence||0,image_duplicate_flag:e.image_duplicate_flag||!1});s.style.position="relative",s.classList.add("te-fade-transition"),s.dataset.teSuspicious=String(e.is_suspicious),s.insertBefore(i,s.firstChild),e.is_suspicious&&o?(s.style.opacity="0.3",s.classList.add("te-collapsed")):e.is_suspicious||(s.style.borderLeft="3px solid #00ff88",s.style.opacity="1")}),u(p,e.results.length,"success")}}catch(e){console.error("[Trust Engine Auto-Scan] Error:",e),u(p,0,"error")}}function u(e,t,r){"success"===r?e.innerHTML=`
      <span style="font-size:16px;">\u2705</span>
      <span>Auto-scanned <strong style="color:#00ff88">${t}</strong> reviews</span>
    `:e.innerHTML=`
      <span style="font-size:16px;">\u26a0\ufe0f</span>
      <span style="color:#ff6688">Auto-scan failed \u2014 backend may be offline</span>
    `,setTimeout(()=>e.remove(),3e3)}function f(){if(l)return;d();let e=function(){let e=window.location.href;return/amazon\.(com|in|co\.uk)/.test(e)?'#cm-cr-dp-review-list, #reviewsMedley, [data-hook="top-customer-reviews-widget"]':/flipkart\.com/.test(e)?'[class*="review"], [class*="Review"], [class*="col-9"], [class*="lQLKCP"]':/myntra\.com/.test(e)?'[class*="detailed-reviews"], [class*="user-review"], [class*="reviewList"]':/meesho\.com/.test(e)?'[class*="ProductReview"], [class*="review-section"], [class*="ReviewList"]':"main, body"}(),t=document.querySelectorAll(e),r=t[0]||document.body;(l=new MutationObserver(e=>{let t=!1;for(let r of e){if("childList"===r.type&&r.addedNodes.length>0){for(let e of r.addedNodes)if(e instanceof HTMLElement&&!e.getAttribute("data-trust-engine-id")){t=!0;break}}if(t)break}t&&(n&&clearTimeout(n),n=setTimeout(()=>{let e=function(){let e=window.location.href,t=[];function r(e,t){let r=e.textContent?.trim()||"";if(r.length<20||r.length>8e3||e.children.length<2||e.children.length>20)return!1;let s=t.some(t=>!!e.querySelector(t))||Array.from(e.querySelectorAll("span, div")).some(e=>/^[1-5](\.\d)?$/.test(e.textContent?.trim()||"")&&e.children.length<=1),i=Array.from(e.querySelectorAll("div, p, span")).some(e=>{let t=e.textContent?.trim()||"";return t.length>20&&t.length<3e3&&e.children.length<3});return s&&i}function s(e){return e.filter(t=>!e.some(e=>t!==e&&t.contains(e)))}function i(e,t="h1, h2, h3, div[class] > span"){for(let r of document.querySelectorAll(t))if(e.test(r.textContent?.trim()||"")){let e=r.closest("div[class]")?.parentElement||r.parentElement;for(let t=0;t<3&&e;t++){if(e.children.length>3)return e;e=e.parentElement}return r.parentElement}return null}if(/amazon\.(com|in|co\.uk|de|fr|ca|co\.jp)/.test(e))t=Array.from(document.querySelectorAll('[data-hook="review"]'));else if(/flipkart\.com/.test(e)){let e=['[class*="XQDdHH"]','[class*="_3LWZlK"]','div[class*="Gc-"] span','[class*="hGSR34"]'];for(let e of['[data-testid="review-container"]','div[class*="EPCmJX"]','div[class*="EKFha-"]','div[class*="_27M-vq"]']){let r=document.querySelectorAll(e);if(r.length>0){t=Array.from(r);break}}if(0===t.length){let s=i(/ratings?\s*[&]\s*reviews?/i);s&&0===(t=Array.from(s.querySelectorAll(":scope > div")).filter(t=>r(t,e))).length&&(t=Array.from(s.querySelectorAll(":scope > div > div")).filter(t=>r(t,e)))}if(0===t.length){let i=[];document.querySelectorAll("div[class]").forEach(t=>{r(t,e)&&i.push(t)}),t=s(i)}}else if(/myntra\.com/.test(e)){let e=[".user-review-starRating",'[class*="starRating"]','[class*="star-rating"]','[class*="ratingStar"]'];for(let e of[".user-review",".detailed-reviews-userReview",'[class*="userReview"]','[class*="reviewDetails"]','[class*="review-details"]','[class*="ReviewCard"]']){let r=document.querySelectorAll(e);if(r.length>0){t=Array.from(r);break}}if(0===t.length){let r=i(/customer\s*reviews?|ratings?\s*[&]\s*reviews?/i,"h2, h3, div[class*='detailed-reviews']")||document.querySelector(".detailed-reviews")||document.querySelector('[class*="detailed-reviews"]');if(r){let i=[];r.querySelectorAll("div").forEach(t=>{let r=e.some(e=>!!t.querySelector(e)),s=!!t.querySelector('[class*="reviewText"], [class*="review-body"], [class*="reviewBody"], p');r&&s&&t.children.length>=2&&t.children.length<=20&&i.push(t)}),t=s(i)}}}else if(/meesho\.com/.test(e)){let e=['[class*="star"]','[class*="Star"]','[class*="rating"]','[class*="Rating"]','[class*="Badge"]'];for(let e of['[class*="ReviewCard"]','[class*="review-card"]','[class*="ProductReview"] > div','[class*="reviewContent"]','[class*="ReviewList"] > div']){let r=document.querySelectorAll(e);if(r.length>0&&(t=Array.from(r).filter(e=>(e.textContent?.trim()||"").length>10&&e.children.length>=2)).length>0)break}if(0===t.length){let s=i(/^product\s*reviews?$|^customer\s*reviews?$/i,"h2, h3, p, span, div");s&&0===(t=Array.from(s.querySelectorAll(":scope > div")).filter(t=>r(t,e))).length&&(t=Array.from(s.querySelectorAll(":scope > div > div")).filter(t=>r(t,e)))}if(0===t.length){let i=[];document.querySelectorAll("div[class]").forEach(t=>{r(t,e)&&i.push(t)}),t=s(i)}}return t.filter(e=>{let t=e.getAttribute("data-trust-engine-id");return!t||!a.has(t)})}();e.length>0&&(console.log(`[Trust Engine] Auto-scan detected ${e.length} new reviews`),p(e))},1200))})).observe(r,{childList:!0,subtree:!0}),console.log("[Trust Engine] MutationObserver auto-scan started")}function g(){l&&(l.disconnect(),l=null,console.log("[Trust Engine] MutationObserver auto-scan stopped"))}function m(){let e=window.location.href;e!==c&&(c=e,console.log("[Trust Engine] URL change detected, resetting auto-scan"),a.clear(),g(),setTimeout(()=>f(),2e3))}chrome.storage?.local?.get(["fadeMode","strictnessLevel"],e=>{o=!1!==e.fadeMode,e.strictnessLevel}),chrome.storage?.onChanged?.addListener(e=>{e.fadeMode&&(o=!1!==e.fadeMode.newValue,document.querySelectorAll("[data-trust-engine-id]").forEach(e=>{o?"true"===e.dataset.teSuspicious&&(e.style.opacity="0.3"):e.style.opacity="1"})),e.strictnessLevel&&e.strictnessLevel.newValue}),chrome.runtime.onMessage.addListener((e,t,r)=>{if("INJECT_BADGES"===e.type){d();let{results:t,reviews:s}=e;t.forEach((e,t)=>{let r=s[t];if(!r)return;let i=document.querySelector(`[data-trust-engine-id="${r.elementId}"]`);if(!i)return;a.add(r.elementId);let n=i.querySelector(".te-trust-badge");n&&n.remove();let l=i.querySelector(".te-collapse-toggle");l&&l.remove();let c=x({elementId:r.elementId,trust_score:e.trust_score,is_suspicious:e.is_suspicious,flag_reason:e.flag_reason,detailed_reason:e.detailed_reason||"",review_id:e.review_id,similarity_score:e.similarity_score||0,is_template_bot:e.is_template_bot||!1,is_burst_flagged:e.is_burst_flagged||!1,model_confidence:e.model_confidence||0,image_duplicate_flag:e.image_duplicate_flag||!1});if(i.style.position="relative",i.classList.add("te-fade-transition"),i.dataset.teSuspicious=String(e.is_suspicious),i.insertBefore(c,i.firstChild),e.is_suspicious&&o){i.style.opacity="0.3",i.classList.add("te-collapsed");let e=document.createElement("div");e.className="te-collapse-toggle",e.style.cssText=`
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
        `,e.textContent="\u26a0 Flagged \u2014 Show anyway",e.addEventListener("click",t=>{t.stopPropagation(),"0.3"===i.style.opacity?(i.style.opacity="1",i.classList.remove("te-collapsed"),e.textContent="\u26a0 Collapse flagged review",e.style.background="rgba(255,51,102,0.5)"):(i.style.opacity="0.3",i.classList.add("te-collapsed"),e.textContent="\u26a0 Flagged \u2014 Show anyway",e.style.background="rgba(255,51,102,0.9)")}),i.appendChild(e)}else e.is_suspicious||(i.style.borderLeft="3px solid #00ff88",i.style.opacity="1")}),r({success:!0,injected:t.length})}return"INJECT_TRUTH_SUMMARY"===e.type&&(d(),function(e){let t=document.getElementById("te-truth-summary");t&&t.remove();let r=document.createElement("div");r.id="te-truth-summary",r.style.cssText=`
    background: linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,200,255,0.06));
    border: 1px solid rgba(0,255,136,0.2);
    border-radius: 12px;
    padding: 16px 20px;
    margin: 16px 0;
    font-family: 'Inter', -apple-system, sans-serif;
    animation: teSummarySlide 0.5s ease;
    position: relative;
  `;let s=e.total_reviews>0?Math.round(e.suspicious_count/e.total_reviews*100):0;r.innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
      <span style="font-size:20px;">\ud83d\ufe0f</span>
      <span style="font-weight:800;font-size:14px;color:#00cc6a;">Trust Engine AI Summary</span>
      <span style="font-size:10px;background:rgba(0,255,136,0.15);color:#00cc6a;padding:2px 8px;border-radius:10px;font-weight:600;">
        ${s}% filtered
      </span>
    </div>
    <p style="font-size:13px;line-height:1.6;color:#333;margin:0;">
      ${e.summary}
    </p>
    <div style="display:flex;gap:16px;margin-top:10px;font-size:11px;color:#888;">
      <span>\ud83d ${e.total_reviews} total reviews</span>
      <span>\u2705 ${e.genuine_count} genuine</span>
      <span>\ud83d ${e.suspicious_count} suspicious</span>
    </div>
    <button id="te-dismiss-summary" style="
      position:absolute;top:8px;right:12px;background:none;border:none;
      color:#888;font-size:16px;cursor:pointer;padding:4px;
    ">\u2715</button>
  `,r.querySelector("#te-dismiss-summary")?.addEventListener("click",()=>{r.style.animation="none",r.style.opacity="0",r.style.transform="translateY(-10px)",r.style.transition="all 0.3s ease",setTimeout(()=>r.remove(),300)});let i=document.querySelector("#cm-cr-dp-review-list")||document.querySelector('[class*="ProductReview"]')||document.querySelector('[class*="reviews"]')||document.querySelector('[class*="review"]')||document.querySelector("main");i?i.insertBefore(r,i.firstChild):document.body.insertBefore(r,document.body.firstChild)}(e.data),r({success:!0})),"START_AUTO_SCAN"===e.type&&(f(),r({success:!0})),"STOP_AUTO_SCAN"===e.type&&(g(),r({success:!0})),!0}),window.addEventListener("popstate",m);let y=history.pushState,h=history.replaceState;function x(e){let t=document.createElement("div");t.className="te-trust-badge";let r=!e.is_suspicious,s=Math.round(100*e.trust_score),i="";e.is_template_bot&&(i+=`<span style="background:rgba(255,170,0,0.15);color:#ffaa00;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">\ud83d TEMPLATE BOT</span>`),e.is_burst_flagged&&(i+=`<span style="background:rgba(138,43,226,0.15);color:#aa66ff;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">\u26a1 BURST</span>`),e.image_duplicate_flag&&(i+=`<span style="background:rgba(255,69,0,0.15);color:#ff6600;padding:1px 6px;border-radius:3px;font-size:9px;font-weight:700;margin-left:4px;">\ud83d IMG DUPE</span>`);let o="";e.detailed_reason&&(o=r?`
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
          ">${e.detailed_reason}</p>
        </div>
      `:`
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
          ">${e.detailed_reason}</p>
        </div>
      `),t.innerHTML=`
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
        ${r?`background: linear-gradient(90deg, rgba(0,255,136,0.08), rgba(0,255,136,0.02));
             border-left-color: #00ff88;
             color: #1a7a4a;`:`background: linear-gradient(90deg, rgba(255,51,102,0.08), rgba(255,51,102,0.02));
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
        ${r?"color: #00cc6a;":"color: #ff3366;"}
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
      <span class="te-icon">${r?"\u2705":"\uD83D\uDEA8"}</span>
      <div class="te-content">
        <div class="te-label">
          ${r?"\u2713 AI Verified Genuine":"\u26a0 Suspicious Review"}
          ${i}
        </div>
        ${r?"":`<div class="te-reason">${e.flag_reason}</div>`}
      </div>
      <div class="te-score-block">
        <span class="te-score">${s}%</span>
        <span class="te-confidence">conf: ${Math.round(100*e.model_confidence)}%</span>
      </div>
    </div>
    ${o}
    <div class="te-actions">
      <button class="te-report-btn" data-review-id="${e.review_id}">Report</button>
    </div>
  `;let a=t.querySelector(".te-report-btn");return a&&a.addEventListener("click",async t=>{t.stopPropagation();try{let t=await fetch(`http://localhost:8000/api/reviews/${e.review_id}/report`,{method:"PATCH",headers:{"Content-Type":"application/json"}});t.ok&&(a.textContent="Reported \u2713",a.style.color="#00ff88",a.style.borderColor="#00ff88",a.disabled=!0)}catch{a.textContent="Failed",a.style.color="#ff3366"}}),t}history.pushState=function(...e){y.apply(this,e),m()},history.replaceState=function(...e){h.apply(this,e),m()},setTimeout(()=>{f()},2e3)},{"@parcel/transformer-js/src/esmodule-helpers.js":"fRZO2"}],fRZO2:[function(e,t,r){r.interopDefault=function(e){return e&&e.__esModule?e:{default:e}},r.defineInteropFlag=function(e){Object.defineProperty(e,"__esModule",{value:!0})},r.exportAll=function(e,t){return Object.keys(e).forEach(function(r){"default"===r||"__esModule"===r||t.hasOwnProperty(r)||Object.defineProperty(t,r,{enumerable:!0,get:function(){return e[r]}})}),t},r.export=function(e,t,r){Object.defineProperty(e,t,{enumerable:!0,get:r})}},{}]},["aL8Dz"],"aL8Dz","parcelRequiree51a"),globalThis.define=t;