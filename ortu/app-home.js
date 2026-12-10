function renderAllOrtuViews() {
  const d = ortuState.data;
  if (!d || !d.student) return;
  const st = d.student;
  const s = d.settings || {};

  // Topbar & Hero
  document.getElementById('ortuTopChildName').innerText = st.nama || '-';
  document.getElementById('ortuTopChildMeta').innerText = 'NISN ' + (st.nisn || '-') + ' • ' + (st.noKamar || 'Kamar -');
  document.getElementById('ortuHeroNama').innerText = st.nama || '-';
  document.getElementById('ortuHeroTtl').innerText = 'NISN: ' + (st.nisn || '-') + ' • ' + (st.tempatLahir || '-') + ', ' + (st.tanggalLahir || '-');
  document.getElementById('ortuKamarBadge').innerText = st.noKamar || '-';
  document.getElementById('ortuHeroInstansi').innerText = s.NAMA_INSTANSI || 'SRMA Sidrap';
  document.getElementById('ortuServerSyncText').innerText = 'Update: ' + (d.serverTime || 'Live');

  const stAsrama = st.statusAsrama || 'Hadir di Asrama';
  const badgeEl = document.getElementById('ortuStatusBadge');
  badgeEl.innerText = stAsrama;
  const stLow = stAsrama.toLowerCase();
  if (stLow.indexOf('sakit') !== -1 || stLow.indexOf('rujuk') !== -1) {
    badgeEl.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-rose-500/30 text-rose-100 border border-rose-300/50';
  } else if (stLow.indexOf('izin') !== -1 || stLow.indexOf('pulang') !== -1) {
    badgeEl.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-amber-500/30 text-amber-100 border border-amber-300/50';
  } else {
    badgeEl.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40';
  }

  const photoSrc = fmtImg(st.fotoUrl);
  const initial = (st.nama || 'S').trim().charAt(0).toUpperCase();
  const topAv = document.getElementById('ortuTopAvatarWrap');
  const heroAv = document.getElementById('ortuHeroPhoto');
  if (photoSrc) {
    topAv.innerHTML = '<img src="' + esc(photoSrc) + '" alt="Foto" class="w-full h-full object-cover" onerror="this.parentNode.textContent=\'' + esc(initial) + '\'">';
    heroAv.innerHTML = '<img src="' + esc(photoSrc) + '" alt="Foto Anak" class="w-full h-full object-cover" onerror="this.parentNode.textContent=\'' + esc(initial) + '\'">';
  } else {
    topAv.textContent = initial;
    heroAv.textContent = initial;
  }

  // KPI Ringkasan Beranda
  const absSt = d.absensiStats || { total: 0, hadir: 0, izin: 0, sakit: 0, alpa: 0 };
  const pct = absSt.total > 0 ? Math.round((absSt.hadir / absSt.total) * 100) + '%' : '-';
  document.getElementById('kpiOrtuHadirPct').innerText = pct;
  document.getElementById('kpiOrtuHadirSub').innerText = absSt.hadir + ' hadir dari ' + absSt.total + ' sesi';

  const sakitArr = d.sakit || [];
  const activeSakit = sakitArr.find(function (x) { return String(x.status || '').toLowerCase().indexOf('sembuh') === -1; });
  const sehatEl = document.getElementById('kpiOrtuSehatStatus');
  sehatEl.innerText = activeSakit ? (activeSakit.status || 'Dalam Perawatan') : 'Sehat';
  sehatEl.className = activeSakit ? 'text-sm font-black text-rose-700 mt-1.5 leading-tight' : 'text-base font-black text-emerald-700 mt-1.5 leading-tight';
  document.getElementById('kpiOrtuSehatSub').innerText = sakitArr.length + ' riwayat UKS';

  document.getElementById('kpiOrtuEkskulText').innerText = st.ekskul || 'Belum ada ekskul';
  document.getElementById('kpiOrtuBinaSub').innerText = (d.pembinaan || []).length + ' catatan pembinaan';

  const rp = d.rapor;
  document.getElementById('kpiOrtuRaporAvg').innerText = (rp && rp.rataRataSkor) ? rp.rataRataSkor : '-';
  document.getElementById('kpiOrtuRaporSub').innerText = ortuState.raporSemester + ' ' + ortuState.raporTahun;

  // Mentors (Wali Asuh & Wali Asrama)
  const mentorsWrap = document.getElementById('ortuMentorsList');
  const mList = [];
  if (d.mentors && d.mentors.waliAsuh) mList.push({ roleLbl: 'Wali Asuh', info: d.mentors.waliAsuh });
  if (d.mentors && d.mentors.waliAsrama) mList.push({ roleLbl: 'Wali Asrama', info: d.mentors.waliAsrama });
  mentorsWrap.innerHTML = mList.length === 0
    ? '<div class="text-xs text-slate-400">Belum ada data pembina ditugaskan.</div>'
    : mList.map(function (m) {
      const waHref = fmtWaUrl(m.info.noWhatsApp, st.nama);
      return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">' +
        '<div class="min-w-0">' +
        '<div class="text-[10px] font-extrabold text-navy uppercase">' + esc(m.roleLbl) + '</div>' +
        '<div class="text-xs font-bold text-slate-800 truncate">' + esc(m.info.nama || '-') + '</div>' +
        '<div class="text-[10.5px] text-slate-500">' + esc(m.info.noWhatsApp || 'No. WA belum terdata') + '</div>' +
        '</div>' +
        (waHref ? '<a href="' + waHref + '" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex-shrink-0">Chat WA</a>' : '') +
        '</div>';
    }).join('');

  // Recent Absensi
  const recWrap = document.getElementById('ortuRecentAbsensiList');
  const recent = (d.absensi || []).slice(0, 4);
  recWrap.innerHTML = recent.length === 0
    ? '<div class="text-xs text-slate-400">Belum ada catatan kehadiran kegiatan.</div>'
    : recent.map(renderAbsensiCardHtml).join('');

  renderOrtuKehadiranTab();
  renderOrtuKesehatanTab();
  renderOrtuPembinaanTab();
  initOrtuRaporControls();
  renderOrtuRaporTab();
}
