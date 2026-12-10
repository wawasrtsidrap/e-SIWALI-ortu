function initOrtuRaporControls() {
  const d = ortuState.data;
  if (!d) return;
  const selTh = document.getElementById('ortuRaporTahun');
  const selSem = document.getElementById('ortuRaporSemester');
  const curP = d.currentPeriod || { tahunAjaran: '2026/2027', semester: 'Ganjil', startYear: 2026 };
  const setYears = {};
  const startY = curP.startYear || 2026;
  for (let y = startY - 2; y <= startY + 1; y++) {
    setYears[y + '/' + (y + 1)] = true;
  }
  (d.availableYears || []).forEach(function (y) { setYears[y] = true; });
  (d.availablePeriods || []).forEach(function (p) { if (p.tahunAjaran) setYears[p.tahunAjaran] = true; });
  if (ortuState.raporTahun) setYears[ortuState.raporTahun] = true;

  const sortedYears = Object.keys(setYears).sort();
  selTh.innerHTML = sortedYears.map(function (y) {
    const mark = (y === curP.tahunAjaran) ? ' (Berjalan)' : '';
    return '<option value="' + esc(y) + '">' + esc(y + mark) + '</option>';
  }).join('');
  selTh.value = ortuState.raporTahun || curP.tahunAjaran;
  selSem.value = ortuState.raporSemester || curP.semester;
}

function loadOrtuRaporSelectedPeriod() {
  if (!ortuState.cred || !ortuState.data) return;
  const th = document.getElementById('ortuRaporTahun').value;
  const sem = document.getElementById('ortuRaporSemester').value;
  ortuState.raporTahun = th;
  ortuState.raporSemester = sem;
  document.getElementById('ortuRaporStatusLine').innerText = 'Memuat rapor ' + sem + ' ' + th + '...';

  callApi('apiGetParentRaporByPeriod', [ortuState.cred.nisn, ortuState.cred.tglLahir, th, sem], function (res) {
    if (res && res.success) {
      ortuState.data.rapor = res.data || null;
      renderOrtuRaporTab();
    } else {
      showToast(res ? res.message : 'Gagal memuat periode rapor.', 'error');
    }
  });
}

function renderOrtuRaporTab() {
  const d = ortuState.data;
  if (!d) return;
  const rec = d.rapor;
  const statusLine = document.getElementById('ortuRaporStatusLine');
  const sumGrid = document.getElementById('ortuRaporSummaryGrid');
  const detailList = document.getElementById('ortuRaporDetailList');
  const btnPdf = document.getElementById('btnOrtuCetakRapor');

  if (!rec || !rec.nilai || Object.keys(rec.nilai).length === 0) {
    statusLine.innerText = 'Belum ada nilai rapor terisi untuk ' + ortuState.raporSemester + ' ' + ortuState.raporTahun + '.';
    sumGrid.innerHTML = '';
    detailList.innerHTML = '<div class="ortu-card p-6 text-center text-xs text-slate-400">Nilai rapor periode ini belum diinput oleh Wali Asuh.</div>';
    if (btnPdf) btnPdf.disabled = true;
    return;
  }

  if (btnPdf) btnPdf.disabled = false;
  statusLine.innerText = 'Terisi ' + (rec.totalTerisi || 0) + '/56 butir • Rata-rata: ' + (rec.rataRataSkor || '-');

  // Hitung rata-rata per 4 indikator utama
  const grpStats = { '1': { sum: 0, cnt: 0 }, '2': { sum: 0, cnt: 0 }, '3': { sum: 0, cnt: 0 }, '4': { sum: 0, cnt: 0 } };
  RAPOR_RUBRIK_56.forEach(function (r) {
    const ent = rec.nilai[r.id];
    const sk = ent && ent.skor !== undefined ? Number(ent.skor) : NaN;
    if (!isNaN(sk) && sk >= 1 && sk <= 100) {
      grpStats[r.grp].sum += sk;
      grpStats[r.grp].cnt++;
    }
  });

  sumGrid.innerHTML = ['1', '2', '3', '4'].map(function (g) {
    const avg = grpStats[g].cnt > 0 ? Math.round((grpStats[g].sum / grpStats[g].cnt) * 10) / 10 : '-';
    const shortLbl = g === '1' ? 'Disiplin & Aturan' : (g === '2' ? 'Agama & Sosial' : (g === '3' ? 'Mandiri & Pimpin' : 'Karakter & Budi'));
    return '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">' +
      '<div class="text-[10px] font-bold text-slate-500 uppercase">' + esc(g + '. ' + shortLbl) + '</div>' +
      '<div class="text-lg font-black text-navy mt-0.5">' + esc(avg) + ' <span class="text-[10px] font-semibold text-slate-400">(' + grpStats[g].cnt + ' butir)</span></div>' +
      '</div>';
  }).join('');

  // Daftar rincian nilai
  let lastGrp = '';
  let html = '';
  RAPOR_RUBRIK_56.forEach(function (r) {
    if (r.grp !== lastGrp) {
      lastGrp = r.grp;
      html += '<div class="px-2 pt-2 text-[11px] font-black text-navy uppercase tracking-wide">' + esc(r.grp + '. ' + RAPOR_INDIKATOR_LABELS[r.grp]) + '</div>';
    }
    const ent = rec.nilai[r.id];
    const sk = (ent && ent.skor !== undefined && ent.skor !== '') ? Number(ent.skor) : NaN;
    const valText = (!isNaN(sk) && sk >= 1 && sk <= 100) ? String(sk) : '-';
    const desc = (ent && ent.deskripsi) ? ent.deskripsi : (valText !== '-' ? 'Tercatat nilai ' + valText : 'Belum dinilai.');
    html += '<div class="ortu-card p-3 space-y-1">' +
      '<div class="flex items-start justify-between gap-2">' +
      '<div class="text-xs font-bold text-slate-800">' + esc(r.det) + ' <span class="text-[10px] font-mono text-slate-400">[' + esc(r.id) + ']</span></div>' +
      '<span class="px-2.5 py-0.5 rounded-lg bg-navy/10 text-navy font-black text-xs flex-shrink-0">' + esc(valText) + '</span>' +
      '</div>' +
      '<p class="text-[11px] text-slate-600 leading-relaxed">' + esc(desc) + '</p>' +
      '</div>';
  });
  detailList.innerHTML = html;
}
