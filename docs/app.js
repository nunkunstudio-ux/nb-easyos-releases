(function () {
  var PUBLIC_REPO = 'nunkunstudio-ux/nb-easyos-releases';
  var GUIDE_HTML = {
    th: {
      rufus: '<ol><li>ดาวน์โหลดไฟล์ <strong>NB EasyOS ISO</strong> รุ่นที่เหมาะกับเครื่องคุณ และเปิดโปรแกรม <strong>Rufus</strong> บน Windows (หรือใช้ <strong>NB EasyOS USB Creator</strong> บน NB EasyOS / <strong>balenaEtcher</strong> บน Mac)</li><li>เสียบแฟลชไดรฟ์ (4 GB ขึ้นไป — ข้อมูลเดิมในแฟลชไดรฟ์จะถูกล้าง) → กด <strong>SELECT</strong> เลือกไฟล์ <code>.iso</code></li><li>กด <strong>START</strong> (สำหรับ Intel MacBook ให้เลือกโหมด <strong>DD Image mode</strong>) รอจนเสร็จ แล้วนำไปเสียบบูตเครื่องเป้าหมาย (PC กด F12/F10/Esc • Mac กด Option ค้าง)</li></ol>',
      ventoy: '<ol><li>ติดตั้ง <strong>Ventoy</strong> ลงในแฟลชไดรฟ์เพียงครั้งเดียว (เหมาะกับ PC ทั่วไปที่มีทั้ง 64-bit และ 32-bit <em>หมายเหตุ: สำหรับ Intel MacBook แนะนำให้ใช้ <strong>NB EasyOS USB Creator / balenaEtcher / DD Mode</strong> แทน Ventoy</em>)</li><li>ก๊อปปี้ไฟล์ <code>nb-easyos-*.iso</code> ไปวางในแฟลชไดรฟ์ได้เลยเหมือนวางไฟล์ปกติ</li><li>เสียบบูตเครื่องเป้าหมายแล้วเลือกชื่อไฟล์ NB EasyOS จากเมนู Ventoy ได้ทันที</li></ol>',
      install: '<ol><li>เมื่อบูตเข้าสู่หน้าจอ <strong>NB EasyOS Live USB</strong> จะพบหน้าต่างแนะนำภาษาไทยอัตโนมัติ (หรือคลิก <strong>Install NB EasyOS</strong>)</li><li>เลือกภาษา, เขตเวลา (Asia/Bangkok), และเลือก <strong>ลบดิสก์ทั้งหมด (Erase disk)</strong> หรือแบ่งพาร์ทิชัน</li><li>ตั้งชื่อผู้ใช้/รหัสผ่านแล้วกด <strong>Install</strong> — ไม่ต้องใช้ Terminal หรือต่ออินเทอร์เน็ตระหว่างติดตั้งครับ</li></ol>'
    },
    en: {
      rufus: '<ol><li>Download your preferred <strong>NB EasyOS ISO</strong> and launch <strong>Rufus</strong> on Windows (or <strong>NB EasyOS USB Creator</strong> / <strong>balenaEtcher</strong> on Mac).</li><li>Insert a USB flash drive (4+ GB) → click <strong>SELECT</strong> and choose the <code>.iso</code> file.</li><li>Click <strong>START</strong> (use <strong>DD Image mode</strong> for Intel MacBooks), wait for completion, then boot your target PC/Mac from USB (F12/F10/Esc or hold Option on Mac).</li></ol>',
      ventoy: '<ol><li>Flash <strong>Ventoy</strong> onto a USB drive once (great for PCs holding multiple 32-bit &amp; 64-bit ISOs; <em>note: for Intel MacBooks, use <strong>NB EasyOS USB Creator / balenaEtcher / DD Mode</strong> instead</em>).</li><li>Copy <code>nb-easyos-*.iso</code> directly onto the USB drive like a regular file.</li><li>Boot the target machine and select NB EasyOS from the Ventoy menu.</li></ol>',
      install: '<ol><li>Boot into the <strong>NB EasyOS Live USB</strong> session and click <strong>Install NB EasyOS</strong>.</li><li>Select language, timezone, and choose <strong>Erase disk</strong> (or custom partitions) in Calamares.</li><li>Create your user account and click <strong>Install</strong> — 100% offline with zero Terminal commands.</li></ol>'
    }
  };

  var currentLang = 'th';
  var currentGuide = 'rufus';

  function renderGuide() {
    var box = document.getElementById('guide-content');
    if (box) box.innerHTML = (GUIDE_HTML[currentLang] && GUIDE_HTML[currentLang][currentGuide]) || '';
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    var nodes = document.querySelectorAll('[data-th][data-en]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].innerHTML = nodes[i].getAttribute(lang === 'en' ? 'data-en' : 'data-th');
    }
    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) toggleBtn.textContent = lang === 'en' ? '🌐 ไทย' : '🌐 EN';
    renderGuide();
  }

  // Hero wallpaper switcher
  var swatchBtns = document.querySelectorAll('.swatch-btn');
  for (var i = 0; i < swatchBtns.length; i++) {
    swatchBtns[i].addEventListener('click', function () {
      var wp = this.getAttribute('data-wp');
      for (var j = 0; j < swatchBtns.length; j++) swatchBtns[j].classList.remove('active');
      this.classList.add('active');
      var heroBg = document.getElementById('hero-bg');
      var stage = document.getElementById('preview-stage');
      if (heroBg) heroBg.style.backgroundImage = "url('" + wp + "')";
      if (stage) stage.style.backgroundImage = "url('" + wp + "')";
    });
  }

  // Live USB Guide tabs
  var gTabs = document.querySelectorAll('.guide-tab');
  for (var k = 0; k < gTabs.length; k++) {
    gTabs[k].addEventListener('click', function () {
      for (var m = 0; m < gTabs.length; m++) gTabs[m].classList.remove('active');
      this.classList.add('active');
      currentGuide = this.getAttribute('data-guide') || 'rufus';
      renderGuide();
    });
  }

  // Language toggle
  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(currentLang === 'th' ? 'en' : 'th');
    });
  }

  // Modals
  var creditsModal = document.getElementById('credits-modal');
  var openCreditsBtn = document.getElementById('open-credits-btn');
  var closeCreditsBtn = document.getElementById('close-credits-btn');
  if (openCreditsBtn && creditsModal) {
    openCreditsBtn.addEventListener('click', function () { creditsModal.classList.remove('hidden'); });
  }
  if (closeCreditsBtn && creditsModal) {
    closeCreditsBtn.addEventListener('click', function () { creditsModal.classList.add('hidden'); });
  }

  var contactModal = document.getElementById('contact-modal');
  var closeContactBtn = document.getElementById('close-contact-btn');
  var contactTopicVal = document.getElementById('contact-topic-val');
  var contactBtns = document.querySelectorAll('.open-contact-btn');
  for (var c = 0; c < contactBtns.length; c++) {
    contactBtns[c].addEventListener('click', function () {
      if (contactTopicVal) contactTopicVal.textContent = this.getAttribute('data-topic') || 'NB EasyOS';
      if (contactModal) contactModal.classList.remove('hidden');
    });
  }
  if (closeContactBtn && contactModal) {
    closeContactBtn.addEventListener('click', function () { contactModal.classList.add('hidden'); });
  }

  window.addEventListener('click', function (e) {
    if (e.target === creditsModal) creditsModal.classList.add('hidden');
    if (e.target === contactModal) contactModal.classList.add('hidden');
  });

  // Live GitHub Releases detection from Public Release Repo
  fetch('https://api.github.com/repos/' + PUBLIC_REPO + '/releases?per_page=8')
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (releases) {
      if (!Array.isArray(releases) || releases.length === 0) return;
      var latestOta = null;
      var isoAssets = {};
      for (var i = 0; i < releases.length; i++) {
        var rel = releases[i];
        var assets = Array.isArray(rel.assets) ? rel.assets : [];
        for (var a = 0; a < assets.length; a++) {
          var asset = assets[a];
          if (!latestOta && /^easyos-desktop_.*_all\.deb$/.test(asset.name)) {
            latestOta = { tag: rel.tag_name, url: asset.browser_download_url, sizeKB: Math.round(asset.size / 1024) };
          }
          if (!isoAssets.modern && /modern-amd64\.iso$/.test(asset.name)) isoAssets.modern = asset.browser_download_url;
          if (!isoAssets.lite64 && /-amd64\.iso$/.test(asset.name) && !/(modern|classroom|oem)/.test(asset.name)) isoAssets.lite64 = asset.browser_download_url;
          if (!isoAssets.lite32 && /-i386\.iso$/.test(asset.name)) isoAssets.lite32 = asset.browser_download_url;
        }
      }
      if (latestOta) {
        var badge = document.getElementById('live-version-badge');
        var otaTag = document.getElementById('ota-ver-tag');
        var otaBtn = document.getElementById('dl-ota-deb');
        if (badge) {
          badge.setAttribute('data-th', 'เวอร์ชันล่าสุด: ' + latestOta.tag + ' (OTA Ready) • Powered by Debian 12');
          badge.setAttribute('data-en', 'Latest: ' + latestOta.tag + ' (OTA Ready) • Powered by Debian 12');
          badge.textContent = currentLang === 'en' ? badge.getAttribute('data-en') : badge.getAttribute('data-th');
        }
        if (otaTag) otaTag.textContent = latestOta.tag + ' (' + (latestOta.sizeKB / 1024).toFixed(1) + ' MB)';
        if (otaBtn) otaBtn.href = latestOta.url;
        var legacyCmd = document.getElementById('legacy-ota-cmd');
        if (legacyCmd && latestOta.url) legacyCmd.textContent = 'sudo easyos-update --url ' + latestOta.url;
      }
      if (isoAssets.modern && document.getElementById('dl-modern-amd64')) document.getElementById('dl-modern-amd64').href = isoAssets.modern;
      if (isoAssets.lite64 && document.getElementById('dl-lite-amd64')) document.getElementById('dl-lite-amd64').href = isoAssets.lite64;
      if (isoAssets.lite32 && document.getElementById('dl-lite-i386')) document.getElementById('dl-lite-i386').href = isoAssets.lite32;
    })
    .catch(function () {});

  renderGuide();
})();
