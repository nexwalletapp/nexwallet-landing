(() => {
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  const copy = {
    en: {
      eyebrow: 'TURN TASKS INTO REWARDS',
      h1a: 'Small tasks.',
      h1b: 'Big rewards.',
      sub: 'Tasks + friends. Two ways to grow your wallet.',
      earnLabel: 'EARN UP TO',
      earnNote: 'daily task rewards*',
      taskChip: 'Do tasks. Earn rewards.',
      referralLabel: 'Referral earning',
      referralLabelShort: 'Referral',
      inviteTitle: 'Invite friends',
      inviteSub: 'Invite friends → earn referral reward 0.5%*',
      disclaimer: '*Rewards vary. Earnings aren’t guaranteed. Rates may change.',
      artCaption: 'Your next earning move starts with one invite.',
      stepsKicker: '01 / YOUR NEXT MOVE',
      stepsTitle: 'Ready. Set. Earn.',
      step1Title: 'Download',
      step1Body: 'Get Nexwallet on Android and open your invite.',
      step2Title: 'Sign up & bind wallet',
      step2Body: 'Create your account and link payout details.',
      step3Title: 'Do tasks. Earn.',
      step3Body: 'Complete tasks and invite friends for bonuses.',
      whyKicker: '02 / MORE REASONS TO JOIN',
      whyTitle: 'Why choose Nexwallet?',
      why1Title: 'Trusted protection.',
      why1Body: 'Built for a stable, reliable earning experience you can count on.',
      why2Title: 'Quick experience.',
      why2Body: 'Smooth task flow. Simple ways to earn and invite.',
      why3Title: 'More ways. More rewards.',
      why3Body: 'Tasks and referrals — grow your wallet on your schedule.',
      footerTag: 'Small tasks. Big rewards.',
      madeFor: 'Made for Android',
      channel: 'Official channel',
      dlTitle: 'Download & earn now',
      dlSub: 'Android · APK',
      dlToast: 'Download started — Nexwallet.apk',
      refReady: 'Your referral link',
      refCopy: 'Copy link',
      refCopied: 'Referral link copied.',
      refNote: 'Friend opens this link, then downloads the APK from this page.',
      inviteBanner: 'Invite link opened. Download the APK to continue.',
      supportToast: 'Support chat coming soon (demo).',
    },
    ur: {
      eyebrow: 'ٹاسک سے انعام',
      h1a: 'چھوٹے ٹاسک۔',
      h1b: 'بڑی کمائی۔',
      sub: 'ٹاسک + دوست۔ والیٹ بڑھانے کے دو طریقے۔',
      earnLabel: 'کمائیں تک',
      earnNote: 'روزانہ ٹاسک انعام*',
      taskChip: 'ٹاسک کریں۔ انعام لیں۔',
      referralLabel: 'ریفرل کمائی',
      referralLabelShort: 'ریفرل',
      inviteTitle: 'دوستوں کو مدعو کریں',
      inviteSub: 'دوست بلائیں → 0.5% ریفرل انعام*',
      disclaimer: '*انعامات مختلف ہو سکتے ہیں۔ آمدنی کی ضمانت نہیں۔ شرح بدل سکتی ہے۔',
      artCaption: 'آپ کی اگلی کمائی ایک دعوت سے شروع ہوتی ہے۔',
      stepsKicker: '01 / اگلا قدم',
      stepsTitle: 'تیار۔ شروع۔ کمائیں۔',
      step1Title: 'ڈاؤن لوڈ',
      step1Body: 'اینڈرائیڈ پر Nexwallet لیں اور دعوت کھولیں۔',
      step2Title: 'سائن اپ اور والیٹ',
      step2Body: 'اکاؤنٹ بنائیں اور ادائیگی تفصیل جوڑیں۔',
      step3Title: 'ٹاسک کریں۔ کمائیں۔',
      step3Body: 'ٹاسک مکمل کریں اور دوستوں سے بونس لیں۔',
      whyKicker: '02 / اور وجوہات',
      whyTitle: 'Nexwallet کیوں؟',
      why1Title: 'بھروسہ مند تحفظ۔',
      why1Body: 'مستحکم اور قابل اعتماد کمائی کا تجربہ۔',
      why2Title: 'تیز تجربہ۔',
      why2Body: 'آسان ٹاسک فلو۔ سادہ کمائی اور دعوت۔',
      why3Title: 'زیادہ طریقے۔ زیادہ انعام۔',
      why3Body: 'ٹاسک اور ریفرل — اپنے وقت پر والیٹ بڑھائیں۔',
      footerTag: 'چھوٹے ٹاسک۔ بڑی کمائی۔',
      madeFor: 'اینڈرائیڈ کے لیے',
      channel: 'آفیشل چینل',
      dlTitle: 'ڈاؤن لوڈ کریں اور کمائیں',
      dlSub: 'اینڈرائیڈ · APK',
      dlToast: 'ڈاؤن لوڈ شروع — Nexwallet.apk',
      refReady: 'آپ کا ریفرل لنک',
      refCopy: 'لنک کاپی',
      refCopied: 'ریفرل لنک کاپی ہو گیا۔',
      refNote: 'دوست یہ لنک کھولے، پھر اسی صفحے سے APK ڈاؤن لوڈ کرے۔',
      inviteBanner: 'دعوت لنک کھل گیا۔ جاری رکھنے کے لیے APK ڈاؤن لوڈ کریں۔',
      supportToast: 'سپورٹ چیٹ جلد (ڈیمو)۔',
    },
  };

  let lang = 'en';

  function applyLang(next) {
    lang = next;
    const dict = copy[lang];
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] != null) el.textContent = dict[key];
    });

    const enBtn = document.getElementById('lang-en');
    const urBtn = document.getElementById('lang-ur');
    if (enBtn && urBtn) {
      enBtn.setAttribute('aria-pressed', String(lang === 'en'));
      urBtn.setAttribute('aria-pressed', String(lang === 'ur'));
    }

    const banner = document.getElementById('invite-banner');
    if (banner && !banner.hidden) banner.textContent = dict.inviteBanner;
  }

  function onDownload() {
    toast(copy[lang].dlToast);
  }

  function landingBase() {
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    let href = url.toString();
    if (href.endsWith('/index.html')) href = href.slice(0, -10);
    if (!href.endsWith('/')) href += '/';
    return href;
  }

  function myReferralCode() {
    const key = 'nx_ref_code';
    let code = '';
    try { code = localStorage.getItem(key) || ''; } catch (_) {}
    if (!/^NX[A-Z0-9]{6}$/.test(code)) {
      code = 'NX' + Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0').slice(0, 6);
      try { localStorage.setItem(key, code); } catch (_) {}
    }
    return code;
  }

  function myReferralLink() {
    return landingBase() + '?ref=' + encodeURIComponent(myReferralCode());
  }

  function captureInvite() {
    const ref = new URLSearchParams(window.location.search).get('ref');
    if (!ref) return;
    try { localStorage.setItem('nx_invited_by', ref); } catch (_) {}
    const banner = document.getElementById('invite-banner');
    if (banner) {
      banner.hidden = false;
      banner.textContent = copy[lang].inviteBanner;
    }
  }

  function showReferralLink() {
    const panel = document.getElementById('referral-share');
    const input = document.getElementById('referral-link');
    const card = document.getElementById('referral-card');
    if (!panel || !input || !card) return;
    input.value = myReferralLink();
    panel.hidden = false;
    card.setAttribute('aria-expanded', 'true');
  }

  async function copyReferralLink() {
    const input = document.getElementById('referral-link');
    const link = myReferralLink();
    if (input) input.value = link;
    try {
      await navigator.clipboard.writeText(link);
      toast(copy[lang].refCopied);
    } catch (_) {
      input?.select();
      toast(copy[lang].refCopied);
    }
  }

  document.getElementById('lang-en')?.addEventListener('click', () => applyLang('en'));
  document.getElementById('lang-ur')?.addEventListener('click', () => applyLang('ur'));

  document.getElementById('download-btn')?.addEventListener('click', onDownload);
  document.getElementById('hero-download')?.addEventListener('click', onDownload);
  document.getElementById('referral-card')?.addEventListener('click', showReferralLink);
  document.getElementById('referral-copy')?.addEventListener('click', copyReferralLink);

  document.getElementById('support-btn')?.addEventListener('click', () => {
    toast(copy[lang].supportToast);
  });

  applyLang('en');
  captureInvite();
})();
