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
      dlSub: 'Android · Preview',
      dlToast: 'Preview download — real APK host comes later.',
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
      inviteSub: 'دوستوں کو بلائیں → ریفرل انعام 0.5%* کمائیں',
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
      dlSub: 'اینڈرائیڈ · پریویو',
      dlToast: 'پریویو ڈاؤن لوڈ — اصل APK میزبانی بعد میں۔',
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
  }

  function onDownload() {
    toast(copy[lang].dlToast);
  }

  document.getElementById('lang-en')?.addEventListener('click', () => applyLang('en'));
  document.getElementById('lang-ur')?.addEventListener('click', () => applyLang('ur'));

  document.getElementById('download-btn')?.addEventListener('click', onDownload);
  document.getElementById('hero-download')?.addEventListener('click', onDownload);

  document.getElementById('support-btn')?.addEventListener('click', () => {
    toast(copy[lang].supportToast);
  });

  applyLang('en');
})();
