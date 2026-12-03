const header=document.querySelector('.site-header');
const toggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('.nav-links');
const dropdownButtons=document.querySelectorAll('.nav-link-button');
const year=document.querySelector('[data-year]');
if(year) year.textContent=new Date().getFullYear();
const setHeader=()=>header?.classList.toggle('scrolled',window.scrollY>16); setHeader(); window.addEventListener('scroll',setHeader,{passive:true});
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕':'☰';});}
dropdownButtons.forEach(btn=>btn.addEventListener('click',()=>{if(matchMedia('(max-width: 960px)').matches){const parent=btn.closest('.dropdown');const open=parent.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));}}));
document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!e.target.closest('.site-header')){nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');if(toggle)toggle.textContent='☰';}});
const dlg=document.querySelector('#lightbox');const dlgImg=dlg?.querySelector('img');
document.querySelectorAll('[data-lightbox]').forEach(b=>b.addEventListener('click',()=>{if(dlg&&dlgImg){dlgImg.src=b.dataset.lightbox;dlgImg.alt=b.querySelector('img')?.alt||'Studio photo';dlg.showModal();}}));
dlg?.querySelector('.lightbox-close')?.addEventListener('click',()=>dlg.close());dlg?.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});


// Load YouTube only when the visitor plays the studio tour.
const tourLink = document.querySelector('[data-play-tour]');
tourLink?.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (location.protocol === 'file:') return;
  event.preventDefault();
  const player = document.createElement('iframe');
  player.title = 'Time 2 Talk studio preview';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.src = 'https://www.youtube-nocookie.com/embed/tIGvbc1iJkM?autoplay=1&playsinline=1&rel=0';
  tourLink.replaceWith(player);
  player.focus();
});

// Booking quote calculator
(()=>{
  const calc=document.querySelector('[data-booking-calculator]');
  if(!calc) return;
  const R={studio:2000,post:2000,host:1500,advance:1000};
  const q=s=>calc.querySelector(s);
  const hours=q('#studio-hours'), post=q('#add-post'), postHours=q('#post-hours'), host=q('#add-host');
  const postWrap=q('[data-post-hours-wrap]');
  const studioLine=q('[data-studio-line]'), postLine=q('[data-post-line]'), hostLine=q('[data-host-line]');
  const totalEl=q('[data-total]'), advanceEl=q('[data-advance]'), balanceEl=q('[data-balance]'), summary=q('[data-summary]');
  const formLink=q('[data-booking-form]'), waLink=q('[data-whatsapp-quote]'), copyBtn=q('[data-copy-summary]');
  const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
  const safeNum=(v,min=0)=>Math.max(min,Number.parseFloat(v)||0);
  function update(){
    const h=safeNum(hours.value,1);
    const ph=post.checked?safeNum(postHours.value,1):0;
    const studioCost=h*R.studio;
    const postCost=ph*R.post;
    const hostCost=host.checked?h*R.host:0;
    const total=studioCost+postCost+hostCost;
    const balance=Math.max(0,total-R.advance);
    postWrap?.classList.toggle('show',post.checked);
    studioLine.textContent=`${h} hr × ${money(R.studio)}`;
    postLine.textContent=post.checked?`${ph} hr × ${money(R.post)}`:'Not selected';
    hostLine.textContent=host.checked?`${h} hr × ${money(R.host)}`:'Not selected';
    totalEl.textContent=money(total); advanceEl.textContent=money(R.advance); balanceEl.textContent=money(balance);
    const lines=[
      'Time 2 Talk — Studio Quote',
      `Studio: ${h} hr × ${money(R.studio)} = ${money(studioCost)}`,
      post.checked?`Post-production: ${ph} hr × ${money(R.post)} = ${money(postCost)}\nIncludes 1 premium trailer, 1 long-form video and 3 high-impact short videos.\nDelivery within 7 working days.`:'Post-production: Not selected',
      host.checked?`Host: ${h} hr × ${money(R.host)} = ${money(hostCost)}`:'Host: Not selected',
      `Estimated total: ${money(total)}`,
      `Advance to confirm booking: ${money(R.advance)}`,
      `Estimated balance after advance: ${money(balance)}`
    ];
    summary.textContent=lines.join('\n');
    if(waLink) waLink.href=`https://wa.me/919625669469?text=${encodeURIComponent(lines.join('\n'))}`;
  }
  calc.querySelectorAll('[data-stepper]').forEach(stepper=>{
    const input=stepper.querySelector('input');
    stepper.querySelectorAll('[data-step]').forEach(btn=>btn.addEventListener('click',()=>{
      const delta=Number(btn.dataset.step)||0;
      const min=Number(input.min)||0;
      const max=Number(input.max)||Infinity;
      const step=Number(input.step)||1;
      const current=Number(input.value)||min;
      const next=Math.min(max,Math.max(min,current+(delta*step)));
      input.value=String(next);
      input.dispatchEvent(new Event('input',{bubbles:true}));
    }));
  });
  [hours,post,postHours,host].forEach(el=>el?.addEventListener('input',update));
  [post,host].forEach(el=>el?.addEventListener('change',update));
  copyBtn?.addEventListener('click',async()=>{
    const original=copyBtn.textContent;
    try{await navigator.clipboard.writeText(summary.textContent);copyBtn.textContent='Copied';}
    catch(e){
      const ta=document.createElement('textarea');ta.value=summary.textContent;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();copyBtn.textContent='Copied';
    }
    setTimeout(()=>copyBtn.textContent=original,1500);
  });
  update();
})();

/* Time 2 Talk: consent-based secondary outbound-click measurement.
 * WhatsApp clicks and booking-form opens are not confirmed leads.
 * These public IDs are identifiers, not credentials. No form fields, quote
 * contents, phone numbers, or destination query strings are sent as parameters.
 */
;(function () {
  'use strict';

  var config = {
    tagId: 'AW-17870067222',
    whatsAppLabel: 'o6RCCIvZ9Z8dEJasjslC',
    bookingFormLabel: 'Qo57CI7Z9Z8dEJasjslC'
  };

  function validLabel(value) {
    return /^[A-Za-z0-9_-]+$/.test(value) && value.indexOf('REPLACE_') === -1;
  }
  if (!/^AW-\d+$/.test(config.tagId) ||
      !validLabel(config.whatsAppLabel) || !validLabel(config.bookingFormLabel) ||
      window.__t2tAdsTrackingInstalled) return;
  window.__t2tAdsTrackingInstalled = true;

  var storageKey = 't2t_ad_measurement_consent_v1';
  var consentDuration = 180 * 24 * 60 * 60 * 1000;
  var measurementAllowed = false;
  var tagStarted = false;
  var gtag;
  var denied = {
    ad_storage: 'denied', ad_user_data: 'denied',
    ad_personalization: 'denied', analytics_storage: 'denied'
  };

  function storedChoice() {
    try {
      var value = JSON.parse(window.localStorage.getItem(storageKey));
      if (value && value.expires > Date.now() &&
          (value.choice === 'allow' || value.choice === 'decline')) return value.choice;
    } catch (_) { /* Without storage, ask again on the next page. */ }
    return null;
  }

  function startMeasurement() {
    measurementAllowed = true;
    if (tagStarted) return;
    tagStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    gtag = window.gtag;
    gtag('consent', 'default', denied);
    gtag('consent', 'update', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'denied', analytics_storage: 'denied'
    });
    gtag('js', new Date());
    gtag('config', config.tagId, { allow_ad_personalization_signals: false });
    // No Google request is made until this opt-in-only function loads the tag.
    // A configuration/page request is not a conversion. Earlier clicks are not replayed.
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(config.tagId);
    document.head.appendChild(tag);
  }

  function clearMeasurementCookies() {
    document.cookie.split(';').forEach(function (cookie) {
      var name = cookie.split('=')[0].trim();
      if (!/^_gcl_/.test(name)) return;
      ['', '; Domain=' + window.location.hostname, '; Domain=.' + window.location.hostname]
        .forEach(function (domain) {
          ['/', '/time2talk/'].forEach(function (path) {
            document.cookie = name + '=; Max-Age=0; Path=' + path + domain + '; SameSite=Lax';
          });
        });
    });
  }

  var style = document.createElement('style');
  style.textContent = '#t2t-ad-consent{position:fixed;z-index:9999;left:16px;bottom:16px;box-sizing:border-box;width:calc(100% - 32px);max-width:520px;max-height:calc(100vh - 32px);overflow:auto;background:#171b22;color:#f7f7f7;border:1px solid #737c8b;border-radius:12px;padding:18px;box-shadow:0 8px 32px #0007;font:14px/1.5 system-ui,sans-serif}' +
    '#t2t-ad-consent[hidden],#t2t-ad-cookie-settings[hidden]{display:none!important}' +
    '#t2t-ad-consent h2{font:600 18px/1.3 system-ui,sans-serif;margin:0 0 8px;color:inherit}' +
    '#t2t-ad-consent p{font:inherit;margin:0 0 10px;color:inherit}' +
    '#t2t-ad-consent details{margin:8px 0 12px}#t2t-ad-consent summary{cursor:pointer;text-decoration:underline}' +
    '#t2t-ad-consent a{color:#a7d7ff;text-decoration:underline}' +
    '#t2t-ad-consent .t2t-consent-actions{display:flex;gap:10px}' +
    '#t2t-ad-consent button{flex:1;min-height:44px;margin:0;padding:9px 12px;border:1px solid #bcc6d6;border-radius:7px;background:#f5f7fb;color:#111927;font:600 14px system-ui,sans-serif;cursor:pointer}' +
    '#t2t-ad-cookie-settings{position:fixed;z-index:9998;left:12px;bottom:12px;min-height:36px;padding:7px 10px;border:1px solid #737c8b;border-radius:6px;background:#171b22;color:#f7f7f7;font:12px system-ui,sans-serif;cursor:pointer}' +
    '#t2t-ad-consent button:focus-visible,#t2t-ad-consent summary:focus-visible,#t2t-ad-cookie-settings:focus-visible{outline:3px solid #79c5ff;outline-offset:3px}';
  document.head.appendChild(style);

  var notice = document.createElement('section');
  notice.id = 't2t-ad-consent';
  notice.setAttribute('role', 'region');
  notice.setAttribute('aria-labelledby', 't2t-ad-consent-title');
  notice.setAttribute('tabindex', '-1');
  notice.innerHTML = '<h2 id="t2t-ad-consent-title">Help us measure our ads</h2>' +
    '<p>Allow Google Ads measurement cookies to help us understand which ads lead to WhatsApp clicks and booking-form opens. You can use the website and contact us either way.</p>' +
    '<details><summary>What is measured?</summary><p>If you allow, Google receives ad-click identifiers, page and browser information, and these button-click events. We do not send your form answers or WhatsApp quotation text through this tracking. Clicks do not confirm an enquiry or booking. Ad personalisation is disabled.</p>' +
    '<p>We remember your choice on this browser for 180 days. Use Cookie settings to change it. Changing your choice stops future measurement; it does not erase data already sent. External Google Forms and WhatsApp services have their own privacy practices.</p>' +
    '<p><a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a></p></details>' +
    '<div class="t2t-consent-actions"><button type="button" data-t2t-consent="allow">Allow</button><button type="button" data-t2t-consent="decline">Decline</button></div>';
  document.body.appendChild(notice);

  var settings = document.createElement('button');
  settings.id = 't2t-ad-cookie-settings';
  settings.type = 'button';
  settings.textContent = 'Cookie settings';
  settings.setAttribute('aria-controls', notice.id);
  document.body.appendChild(settings);

  function showNotice(show) {
    notice.hidden = !show;
    settings.hidden = show;
  }
  settings.addEventListener('click', function () { showNotice(true); notice.focus(); });
  function choose(choice) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ choice: choice, expires: Date.now() + consentDuration }));
    } catch (_) { /* The choice still applies to this page. */ }
    showNotice(false);
    if (choice === 'allow') {
      startMeasurement();
    } else {
      measurementAllowed = false;
      clearMeasurementCookies();
      if (tagStarted) {
        gtag('consent', 'update', denied);
        // Reload removes an already loaded Google library. Decline is persisted first.
        window.location.reload();
      }
    }
  }
  notice.querySelector('[data-t2t-consent="allow"]').addEventListener('click', function () { choose('allow'); });
  notice.querySelector('[data-t2t-consent="decline"]').addEventListener('click', function () { choose('decline'); });
  var choice = storedChoice();
  showNotice(choice === null);
  if (choice === 'allow') startMeasurement();

  function conversionLabel(url) {
    // Restrict measurement to this studio's phone number and booking form.
    if (url.protocol !== 'https:') return null;
    if (url.hostname === 'wa.me' && /^\/919625669469\/?$/.test(url.pathname)) {
      return config.whatsAppLabel;
    }
    if (url.hostname === 'forms.gle' && /^\/zNXDq7gsFujoEmTh9\/?$/.test(url.pathname)) {
      return config.bookingFormLabel;
    }
    if (url.hostname === 'docs.google.com' &&
        url.pathname === '/forms/d/e/1FAIpQLSe6EWCXLBPGlRa0idmuOV1LDSgetRyigm3NGY7_aW5bJ6cLsg/viewform') {
      return config.bookingFormLabel;
    }
    return null;
  }

  function trackClick(event) {
    if (!measurementAllowed || event.defaultPrevented ||
        (event.type === 'click' && event.button !== 0) ||
        (event.type === 'auxclick' && event.button !== 1)) return;

    var origin = event.target;
    if (origin && origin.nodeType === 3) origin = origin.parentElement;
    var link = origin && origin.closest ? origin.closest('a[href]') : null;
    if (!link || link.hasAttribute('download')) return;
    var url;
    try { url = new URL(link.href, document.baseURI); } catch (_) { return; }
    var label = conversionLabel(url);
    if (!label) return;

    var params = { send_to: config.tagId + '/' + label };
    var target = (link.getAttribute('target') || '').toLowerCase();
    var sameTab = event.type === 'click' && event.button === 0 &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
      (!target || target === '_self') && event.cancelable;

    if (sameTab) {
      // Capture the current, possibly dynamically calculated quote URL.
      // Preserve navigation if the tag is blocked, slow, or fails to load.
      event.preventDefault();
      var navigated = false;
      var timer;
      function navigate() {
        if (navigated) return;
        navigated = true;
        window.clearTimeout(timer);
        window.location.assign(url.href);
      }
      params.event_callback = navigate;
      params.event_timeout = 900;
      timer = window.setTimeout(navigate, 1000);
      try { gtag('event', 'conversion', params); } catch (_) { navigate(); }
    } else {
      // Let the browser preserve new-tab, keyboard-modifier and middle-click behavior.
      // No window.open call: avoids popup blocking and unexpected extra tabs.
      try { gtag('event', 'conversion', params); } catch (_) { /* Navigation continues. */ }
    }
  }

  document.addEventListener('click', trackClick);
  document.addEventListener('auxclick', trackClick);
}());
