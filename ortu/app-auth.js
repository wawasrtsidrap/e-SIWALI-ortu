function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtImg(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (raw.indexOf('data:') === 0) return raw;
  const m = raw.match(/(?:\/d\/|id=)([a-zA-Z0-9_-]{20,})/);
  if (m && raw.indexOf('drive.google.com') !== -1) {
    return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w800';
  }
  return raw;
}

function fmtWaUrl(rawPhone, childName) {
  const d = String(rawPhone || '').replace(/[^0-9]/g, '');
  if (!d) return '';
  const intl = d.indexOf('0') === 0 ? ('62' + d.slice(1)) : (d.indexOf('62') === 0 ? d : ('62' + d));
  const msg = encodeURIComponent('Assalamu\'alaikum, saya orang tua/wali dari ' + (childName || 'siswa') + ' di SRMA Sidrap.');
  return 'https://wa.me/' + intl + '?text=' + msg;
}

function showToast(msg, type) {
  const wrap = document.getElementById('ortuToastWrap');
  if (!wrap) return;
  const el = document.createElement('div');
  const bg = type === 'success' ? 'bg-emerald-600' : (type === 'error' ? 'bg-rose-600' : (type === 'warning' ? 'bg-amber-600' : 'bg-slate-900'));
  el.className = bg + ' text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl shadow-xl pointer-events-auto transition-opacity duration-300';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(function () {
    el.style.opacity = '0';
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
  }, 3200);
}

function callApi(action, args, onOk, onErr) {
  fetch(GAS_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: action, args: Array.isArray(args) ? args : [] })
  })
    .then(function (r) { return r.json(); })
    .then(function (data) { if (onOk) onOk(data); })
    .catch(function (err) {
      showToast('Gagal terhubung ke server asrama. Periksa koneksi internet.', 'error');
      if (onErr) onErr(err);
    });
}

// PWA Install & Service Worker
function initPwaSupport() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent || '');
  if (!isStandalone && isIos) {
    const b = document.getElementById('ortuInstallBannerLogin');
    const g = document.getElementById('ortuIosGuideLogin');
    if (b) b.classList.remove('hidden');
    if (g) g.classList.remove('hidden');
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (!isStandalone) {
      const b = document.getElementById('ortuInstallBannerLogin');
      const btnL = document.getElementById('btnInstallPwaLogin');
      const btnH = document.getElementById('btnInstallPwaHeader');
      if (b) b.classList.remove('hidden');
      if (btnL) btnL.classList.remove('hidden');
      if (btnH) { btnH.classList.remove('hidden'); btnH.classList.add('inline-flex'); }
    }
  });
}

function triggerInstallPwa() {
  if (!deferredInstallPrompt) {
    showToast('Buka menu browser HP Anda lalu pilih "Tambahkan ke Layar Utama / Install App".', 'info');
    return;
  }
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(function (choice) {
    if (choice && choice.outcome === 'accepted') {
      showToast('e-SIWALI Ortu sedang dipasang ke layar utama HP Anda!', 'success');
      const b = document.getElementById('ortuInstallBannerLogin');
      const btnH = document.getElementById('btnInstallPwaHeader');
      if (b) b.classList.add('hidden');
      if (btnH) btnH.classList.add('hidden');
    }
    deferredInstallPrompt = null;
  });
}

// Login & Sesi
function submitParentLogin() {
  const nisn = (document.getElementById('ortuLoginNisn').value || '').trim();
  const tgl = (document.getElementById('ortuLoginTglLahir').value || '').trim();
  const remember = document.getElementById('ortuRememberChk') ? document.getElementById('ortuRememberChk').checked : true;
  if (!nisn || !tgl) {
    showToast('NISN dan Tanggal Lahir anak wajib diisi.', 'warning');
    return;
  }
  const btn = document.getElementById('btnOrtuLoginSubmit');
  if (btn) { btn.disabled = true; btn.textContent = 'Memeriksa Data Anak...'; }
  callApi('apiParentPortalLogin', [nisn, tgl], function (res) {
    if (btn) { btn.disabled = false; btn.textContent = 'Masuk Pantau Anak'; }
    if (res && res.success) {
      ortuState.cred = { nisn: nisn, tglLahir: tgl };
      if (remember) {
        try { localStorage.setItem(STORAGE_KEY_CRED, JSON.stringify(ortuState.cred)); } catch (e) {}
      } else {
        try { localStorage.removeItem(STORAGE_KEY_CRED); } catch (e) {}
      }
      onParentLoginSuccess(res);
      showToast('Selamat datang, Orang Tua/Wali dari ' + res.student.nama + '!', 'success');
    } else {
      showToast(res ? res.message : 'Data tidak cocok.', 'error');
    }
  }, function () {
    if (btn) { btn.disabled = false; btn.textContent = 'Masuk Pantau Anak'; }
  });
}

function refreshParentPortalData() {
  if (!ortuState.cred) return;
  showToast('Menyegarkan data terbaru dari asrama...', 'info');
  callApi('apiParentPortalLogin', [ortuState.cred.nisn, ortuState.cred.tglLahir], function (res) {
    if (res && res.success) {
      onParentLoginSuccess(res);
      showToast('Data terbaru ananda berhasil dimuat!', 'success');
    } else {
      showToast(res ? res.message : 'Gagal menyegarkan data.', 'error');
    }
  });
}

function logoutParentPortal() {
  ortuState.cred = null;
  ortuState.data = null;
  try { localStorage.removeItem(STORAGE_KEY_CRED); } catch (e) {}
  document.getElementById('ortuAppShell').classList.add('hidden');
  document.getElementById('ortuLoginScreen').classList.remove('hidden');
  const tglEl = document.getElementById('ortuLoginTglLahir');
  if (tglEl) tglEl.value = '';
}

function onParentLoginSuccess(res) {
  ortuState.data = res;
  const curP = res.currentPeriod || { tahunAjaran: '2026/2027', semester: 'Ganjil' };
  ortuState.raporTahun = (res.rapor && res.rapor.tahunAjaran) ? res.rapor.tahunAjaran : curP.tahunAjaran;
  ortuState.raporSemester = (res.rapor && res.rapor.semester) ? res.rapor.semester : curP.semester;

  document.getElementById('ortuLoginScreen').classList.add('hidden');
  document.getElementById('ortuAppShell').classList.remove('hidden');
  renderAllOrtuViews();
  switchOrtuTab(ortuState.activeTab || 'beranda');
}

function switchOrtuTab(tabId) {
  ortuState.activeTab = tabId;
  const tabs = ['beranda', 'kehadiran', 'kesehatan', 'pembinaan', 'rapor'];
  tabs.forEach(function (t) {
    const sec = document.getElementById('tab-' + t);
    if (sec) sec.classList.toggle('hidden', t !== tabId);
    const btn = document.getElementById('onav-' + t);
    if (btn) {
      btn.className = (t === tabId)
        ? 'flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-extrabold text-cyan-300 transition'
        : 'flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium text-slate-400 transition';
    }
  });
}
