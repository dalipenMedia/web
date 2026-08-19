(() => {
  'use strict';

  const copy = {
    en: {
      loading: 'Loading template…', unavailable: 'Template unavailable',
      error: 'This template may have been removed or the link is incomplete.',
      browse: 'Explore Kolay', badge: 'VIDEO TEMPLATE', eyebrow: 'MAKE IT YOURS',
      description: 'Add your photos, create the video and share it with friends.',
      share: 'Share template', shared: 'Link copied', createTitle: 'Create with Kolay',
      createSubtitle: 'Open the app and use this template', create: 'Create now'
    },
    zh: {
      loading: '正在加载模板…', unavailable: '模板暂不可用',
      error: '模板可能已下架，或分享链接不完整。', browse: '浏览 Kolay',
      badge: '视频模板', eyebrow: '创作你的同款',
      description: '替换为你的照片，几分钟完成视频并分享给朋友。',
      share: '分享模板', shared: '链接已复制', createTitle: '使用 Kolay 创作',
      createSubtitle: '打开 App 并使用这个模板', create: '创作同款'
    },
    hi: {
      loading: 'टेम्पलेट लोड हो रहा है…', unavailable: 'टेम्पलेट उपलब्ध नहीं है',
      error: 'यह टेम्पलेट हटाया गया हो सकता है या लिंक अधूरा है।', browse: 'Kolay देखें',
      badge: 'वीडियो टेम्पलेट', eyebrow: 'इसे अपना बनाएं',
      description: 'अपनी फ़ोटो जोड़ें, वीडियो बनाएं और दोस्तों के साथ शेयर करें।',
      share: 'टेम्पलेट शेयर करें', shared: 'लिंक कॉपी हुआ', createTitle: 'Kolay से बनाएं',
      createSubtitle: 'ऐप खोलकर इस टेम्पलेट का उपयोग करें', create: 'अभी बनाएं'
    },
    pt: {
      loading: 'Carregando modelo…', unavailable: 'Modelo indisponível',
      error: 'Este modelo pode ter sido removido ou o link está incompleto.', browse: 'Explorar Kolay',
      badge: 'MODELO DE VÍDEO', eyebrow: 'FAÇA DO SEU JEITO',
      description: 'Adicione suas fotos, crie o vídeo e compartilhe com amigos.',
      share: 'Compartilhar modelo', shared: 'Link copiado', createTitle: 'Criar com Kolay',
      createSubtitle: 'Abra o app e use este modelo', create: 'Criar agora'
    }
  };

  const pathLocale = location.pathname.split('/').filter(Boolean)[0];
  const locale = copy[pathLocale] ? pathLocale : 'en';
  const t = copy[locale];
  document.documentElement.lang = locale;

  const params = new URLSearchParams(location.search);
  const tid = params.get('tid') || '';
  const validTid = /^[A-Za-z0-9_-]{3,128}$/.test(tid);
  const $ = (id) => document.getElementById(id);

  $('loading-text').textContent = t.loading;
  $('error-title').textContent = t.unavailable;
  $('error-message').textContent = t.error;
  $('browse-button').textContent = t.browse;
  $('preview-badge').textContent = t.badge;
  $('eyebrow').textContent = t.eyebrow;
  $('template-description').textContent = t.description;
  $('share-button').textContent = t.share;
  $('create-title').textContent = t.createTitle;
  $('create-subtitle').textContent = t.createSubtitle;
  $('create-button').textContent = t.create;

  const homePath = locale === 'en' ? '/kolay' : `/${locale}/kolay`;
  $('home-link').href = homePath;
  $('browse-button').href = homePath;

  function showError() {
    $('loading').classList.add('hidden');
    $('template').classList.add('hidden');
    $('create-bar').classList.add('hidden');
    $('error').classList.remove('hidden');
  }

  function safeHttpUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch (_) {
      return '';
    }
  }

  function normalizeResponse(json) {
    const data = json && json.data;
    if (Array.isArray(data)) return data[0] || null;
    return data && typeof data === 'object' ? data : null;
  }

  async function fetchTemplate() {
    const shareUrl = `https://api.dalipen.com/template/share?tid=${encodeURIComponent(tid)}`;
    let response = await fetch(shareUrl, { mode: 'cors' });
    if (!response.ok) throw new Error(`share endpoint ${response.status}`);
    let json = await response.json();
    let template = normalizeResponse(json);

    // 部署网页和 Worker 的短暂过渡期兼容现有接口。
    if (!template) {
      response = await fetch(`https://api.dalipen.com/template/get?tid=${encodeURIComponent(tid)}`, { mode: 'cors' });
      if (!response.ok) throw new Error(`template endpoint ${response.status}`);
      json = await response.json();
      template = normalizeResponse(json);
    }
    if (!template || !template.tid) throw new Error('template missing');
    return template;
  }

  function render(template) {
    const name = String(template.name || 'Kolay video template').slice(0, 120);
    const cover = safeHttpUrl(template.cover || '');
    const preview = safeHttpUrl(template.preview || '');
    $('template-name').textContent = name;
    $('preview-image').alt = name;

    if (preview) {
      $('preview-video').poster = cover;
      $('preview-video').src = preview;
      $('preview-video').classList.remove('hidden');
    } else if (cover) {
      $('preview-video').classList.add('hidden');
      $('preview-image').src = cover;
      $('preview-image').classList.remove('hidden');
    } else {
      throw new Error('preview missing');
    }

    if (template.author) {
      $('template-author').textContent = `By ${String(template.author).slice(0, 80)}`;
      $('template-author').classList.remove('hidden');
    }

    document.title = `${name} | Kolay`;
    document.querySelector('meta[name="description"]').content = `${name} — ${t.description}`;
    document.querySelector('meta[property="og:title"]').content = name;
    document.querySelector('meta[property="og:description"]').content = t.description;
    if (cover) document.querySelector('meta[property="og:image"]').content = cover;

    $('loading').classList.add('hidden');
    $('template').classList.remove('hidden');
    $('create-bar').classList.remove('hidden');
  }

  function openApp() {
    const playStore = 'https://play.google.com/store/apps/details?id=com.kolay.videomaker';
    const appStore = 'https://apps.apple.com/app/kolay-ai-video-editor/id6683305287';
    const encodedTid = encodeURIComponent(tid);
    const ua = navigator.userAgent || '';

    if (/Android/i.test(ua)) {
      const fallback = encodeURIComponent(playStore);
      location.href = `intent://template?tid=${encodedTid}#Intent;scheme=kolay;package=com.kolay.videomaker;S.browser_fallback_url=${fallback};end`;
      return;
    }
    if (/iPhone|iPad|iPod/i.test(ua)) {
      let fallbackTimer = setTimeout(() => { location.href = appStore; }, 1400);
      const cancelFallback = () => {
        if (document.hidden) {
          clearTimeout(fallbackTimer);
          document.removeEventListener('visibilitychange', cancelFallback);
        }
      };
      document.addEventListener('visibilitychange', cancelFallback);
      location.href = `kolay://template?tid=${encodedTid}`;
      return;
    }
    window.open(playStore, '_blank', 'noopener');
  }

  async function sharePage() {
    const data = { title: $('template-name').textContent, text: t.description, url: location.href };
    if (navigator.share) {
      try { await navigator.share(data); return; } catch (_) { return; }
    }
    try {
      await navigator.clipboard.writeText(location.href);
      const original = $('share-button').textContent;
      $('share-button').textContent = t.shared;
      setTimeout(() => { $('share-button').textContent = original; }, 1600);
    } catch (_) {}
  }

  $('create-button').addEventListener('click', openApp);
  $('share-button').addEventListener('click', sharePage);

  if (!validTid) {
    showError();
  } else {
    fetchTemplate().then(render).catch(showError);
  }
})();
