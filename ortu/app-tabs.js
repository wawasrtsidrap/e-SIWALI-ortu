function renderAbsensiCardHtml(a) {
  const stLow = String(a.status || '').toLowerCase();
  let badge = 'bg-slate-100 text-slate-700 border-slate-200';
  if (stLow.indexOf('hadir') !== -1) badge = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  else if (stLow.indexOf('izin') !== -1) badge = 'bg-amber-50 text-amber-700 border-amber-200';
  else if (stLow.indexOf('sakit') !== -1) badge = 'bg-rose-50 text-rose-700 border-rose-200';
  return '<div class="ortu-card p-3 flex items-center justify-between gap-2">' +
    '<div class="min-w-0">' +
    '<div class="text-xs font-extrabold text-slate-800 truncate">' + esc(a.sesi || '-') + '</div>' +
    '<div class="text-[10.5px] text-slate-500 mt-0.5">' + esc(a.tanggal || '-') + (a.waktuCatat ? (' &bull; ' + esc(a.waktuCatat)) : '') + '</div>' +
    '</div>' +
    '<span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold border flex-shrink-0 ' + badge + '">' + esc(a.status || '-') + '</span>' +
    '</div>';
}

function resetOrtuFilterAbsensi() {
  const el = document.getElementById('ortuFilterAbsensiTgl');
  if (el) el.value = '';
  renderOrtuKehadiranTab();
}

function renderOrtuKehadiranTab() {
  const d = ortuState.data;
  if (!d) return;
  const stats = d.absensiStats || { total: 0, hadir: 0, izin: 0, sakit: 0, alpa: 0 };
  document.getElementById('absStatHadir').innerText = stats.hadir || 0;
  document.getElementById('absStatIzin').innerText = stats.izin || 0;
  document.getElementById('absStatSakit').innerText = stats.sakit || 0;
  document.getElementById('absStatAlpa').innerText = stats.alpa || 0;

  const fTgl = document.getElementById('ortuFilterAbsensiTgl') ? document.getElementById('ortuFilterAbsensiTgl').value : '';
  let list = d.absensi || [];
  if (fTgl) {
    const parts = fTgl.split('-'); // yyyy-mm-dd -> dd/mm/yyyy
    const dmy = parts.length === 3 ? (parts[2] + '/' + parts[1] + '/' + parts[0]) : fTgl;
    list = list.filter(function (x) {
      const rt = String(x.tanggal || '');
      return rt === fTgl || rt === dmy;
    });
  }
  document.getElementById('ortuAbsensiCountLbl').innerText = fTgl ? ('Ditemukan ' + list.length + ' sesi pada tanggal dipilih') : ('Total ' + list.length + ' catatan sesi');
  document.getElementById('ortuAbsensiList').innerHTML = list.length === 0
    ? '<div class="ortu-card p-6 text-center text-xs text-slate-400">Tidak ada catatan absensi pada filter ini.</div>'
    : list.map(renderAbsensiCardHtml).join('');
}

function switchKesehatanSubTab(sub) {
  ortuState.kesehatanSub = sub;
  const bSakit = document.getElementById('subTabBtnSakit');
  const bIzin = document.getElementById('subTabBtnIzin');
  const lSakit = document.getElementById('ortuSakitList');
  const lIzin = document.getElementById('ortuIzinList');
  if (sub === 'sakit') {
    bSakit.className = 'py-2 rounded-lg text-xs font-extrabold bg-white text-navy shadow-sm transition';
    bIzin.className = 'py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-navy transition';
    lSakit.classList.remove('hidden');
    lIzin.classList.add('hidden');
  } else {
    bIzin.className = 'py-2 rounded-lg text-xs font-extrabold bg-white text-navy shadow-sm transition';
    bSakit.className = 'py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-navy transition';
    lIzin.classList.remove('hidden');
    lSakit.classList.add('hidden');
  }
}

function renderOrtuKesehatanTab() {
  const d = ortuState.data;
  if (!d || !d.student) return;
  document.getElementById('ortuBpjsInfo').innerText = 'No. BPJS: ' + (d.student.noBpjs || '-') + ' • Faskes: ' + (d.student.faskes || '-');

  const sakitArr = d.sakit || [];
  document.getElementById('ortuSakitList').innerHTML = sakitArr.length === 0
    ? '<div class="ortu-card p-6 text-center text-xs text-slate-400">Alhamdulillah, belum ada riwayat sakit/penanganan UKS tercatat.</div>'
    : sakitArr.map(function (sk) {
      const isSembuh = String(sk.status || '').toLowerCase().indexOf('sembuh') !== -1;
      const badgeCls = isSembuh ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200';
      return '<div class="ortu-card p-3.5 space-y-2">' +
        '<div class="flex items-start justify-between gap-2">' +
        '<div>' +
        '<div class="text-xs font-extrabold text-slate-800">' + esc(sk.keluhan || 'Pemeriksaan Kesehatan') + '</div>' +
        '<div class="text-[10.5px] text-slate-400">' + esc(sk.tanggalCatat || '-') + '</div>' +
        '</div>' +
        '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border flex-shrink-0 ' + badgeCls + '">' + esc(sk.status || '-') + '</span>' +
        '</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10.5px] bg-slate-50 rounded-xl p-2 border border-slate-100">' +
        '<div>Suhu: <strong>' + esc(sk.suhu || '-') + '</strong></div>' +
        '<div>Tensi: <strong>' + esc(sk.tensi || '-') + '</strong></div>' +
        '<div>TB/BB: <strong>' + esc((sk.tb || '-') + '/' + (sk.bb || '-')) + '</strong></div>' +
        '<div>Lama: <strong>' + esc(sk.lamaSakit || '-') + '</strong></div>' +
        '</div>' +
        '<div class="text-[11px] text-slate-700 space-y-1">' +
        '<div><span class="font-bold text-slate-500">Penanganan:</span> ' + esc(sk.penanganan || '-') + '</div>' +
        '<div><span class="font-bold text-slate-500">Obat:</span> ' + esc(sk.obat || '-') + '</div>' +
        (sk.rtl ? '<div><span class="font-bold text-slate-500">Tindak Lanjut:</span> ' + esc(sk.rtl) + '</div>' : '') +
        '</div>' +
        '</div>';
    }).join('');

  const izinArr = d.izin || [];
  document.getElementById('ortuIzinList').innerHTML = izinArr.length === 0
    ? '<div class="ortu-card p-6 text-center text-xs text-slate-400">Belum ada riwayat surat izin keluar/pulang.</div>'
    : izinArr.map(function (iz) {
      const isBack = String(iz.status || '').toLowerCase().indexOf('kembali') !== -1;
      const badgeCls = isBack ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200';
      return '<div class="ortu-card p-3.5 space-y-1.5">' +
        '<div class="flex items-start justify-between gap-2">' +
        '<div>' +
        '<div class="text-xs font-extrabold text-slate-800">' + esc(iz.jenisIzin || 'Izin Asrama') + '</div>' +
        '<div class="text-[10px] font-mono text-slate-400">' + esc(iz.noSurat || '-') + '</div>' +
        '</div>' +
        '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border flex-shrink-0 ' + badgeCls + '">' + esc(iz.status || '-') + '</span>' +
        '</div>' +
        '<div class="text-[11px] text-slate-600 space-y-0.5 pt-1">' +
        '<div>Keluar: <strong>' + esc(iz.waktuIzin || '-') + '</strong></div>' +
        '<div>Batas Kembali: <strong>' + esc(iz.batasWaktu || '-') + '</strong></div>' +
        '<div>Penjemput: <strong>' + esc((iz.namaPenjemput || '-') + ' (' + (iz.hubungan || '-') + ')') + '</strong></div>' +
        (isBack && iz.waktuKembali ? '<div class="text-emerald-700">Kembali: <strong>' + esc(iz.waktuKembali) + '</strong></div>' : '') +
        '</div>' +
        '</div>';
    }).join('');
}

function renderOrtuPembinaanTab() {
  const d = ortuState.data;
  if (!d || !d.student) return;
  const st = d.student;
  document.getElementById('ortuFieldEkskul').innerText = st.ekskul || 'Belum tercatat';
  document.getElementById('ortuFieldHobi').innerText = st.hobi || '-';
  document.getElementById('ortuFieldPrestasi').innerText = st.prestasi || 'Belum ada prestasi tercatat';
  document.getElementById('ortuFieldCita').innerText = st.citaCita || '-';

  const binaArr = d.pembinaan || [];
  document.getElementById('ortuPembinaanCount').innerText = binaArr.length + ' Catatan';
  document.getElementById('ortuPembinaanList').innerHTML = binaArr.length === 0
    ? '<div class="ortu-card p-6 text-center text-xs text-slate-400">Belum ada catatan khusus pembinaan atau pelanggaran.</div>'
    : binaArr.map(function (b) {
      return '<div class="ortu-card p-3.5 space-y-1.5 border-l-4 border-l-amber-500">' +
        '<div class="flex items-center justify-between gap-2">' +
        '<span class="text-[10.5px] font-bold text-amber-700">' + esc(b.tanggalCatat || '-') + '</span>' +
        '<span class="text-[10px] font-semibold text-slate-400">' + esc(b.petugas || 'Pembina') + '</span>' +
        '</div>' +
        '<div class="text-xs font-extrabold text-slate-800">' + esc(b.uraianMasalah || '-') + '</div>' +
        '<div class="text-[11px] text-slate-600"><span class="font-bold">Pembinaan / Penanganan:</span> ' + esc(b.penanganan || '-') + '</div>' +
        (b.rtl ? '<div class="text-[11px] text-navy"><span class="font-bold">Tindak Lanjut:</span> ' + esc(b.rtl) + '</div>' : '') +
        '</div>';
    }).join('');
}