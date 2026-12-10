function openOrtuPreviewRaporModal() {
  const d = ortuState.data;
  if (!d || !d.student || !d.rapor) {
    showToast('Belum ada data rapor untuk periode ini.', 'warning');
    return;
  }
  const cfg = getOrtuRaporMeta();
  const st = d.student;
  const rec = d.rapor;
  const nilaiMap = rec.nilai || {};
  const abs = rec.ketidakhadiran || { sakit: 0, izin: 0, alpa: 0 };

  let rowsHtml = '';
  let lastGrp = '';
  let lastSub = '';
  let subRowNum = 0;
  RAPOR_RUBRIK_56.forEach(function (r) {
    if (r.grp !== lastGrp) {
      lastGrp = r.grp;
      rowsHtml += '<tr style="background-color:#F3F4F6;"><td colspan="4" style="font-weight:700; text-transform:uppercase; padding:6px 8px;">' + esc(r.grp + '. ' + RAPOR_INDIKATOR_LABELS[r.grp]) + '</td></tr>';
    }
    if (r.sub !== lastSub) {
      lastSub = r.sub;
      subRowNum = 0;
      rowsHtml += '<tr><td colspan="4" style="font-weight:700; text-transform:uppercase; padding:5px 8px; background-color:#FAFAFA;">' + esc(r.sub) + '</td></tr>';
    }
    subRowNum++;
    const entry = nilaiMap[r.id];
    const sk = (entry && entry.skor !== undefined && entry.skor !== null && entry.skor !== '') ? Number(entry.skor) : NaN;
    const valDisp = (!isNaN(sk) && sk >= 1 && sk <= 100) ? String(sk) : '-';
    const desc = (entry && entry.deskripsi) ? entry.deskripsi : (valDisp !== '-' ? ('Nilai tercatat ' + valDisp) : 'Belum dinilai.');
    rowsHtml += '<tr>' +
      '<td style="text-align:center; width:6%;">' + subRowNum + '.</td>' +
      '<td style="width:33%;"><div>' + esc(r.det) + '</div><div style="font-size:7.5pt; color:#64748B;">[' + esc(r.id) + ']</div></td>' +
      '<td style="text-align:center; font-weight:700; width:10%;">' + esc(valDisp) + '</td>' +
      '<td style="text-align:justify; width:51%;">' + esc(desc) + '</td>' +
      '</tr>';
  });

  const headerHtml = (cfg.headerMode === 'custom_image' && cfg.headerUrl)
    ? ('<div class="rapor-header-outer"><div class="rapor-header-banner-wrap' + (cfg.headerWidthMode !== 'table' ? ' is-full-bleed' : '') + '" style="--rapor-header-h:' + cfg.headerHeightMm + 'mm; --rapor-header-h-screen:' + Math.round(cfg.headerHeightMm * 3.55) + 'px;"><img src="' + esc(fmtImg(cfg.headerUrl)) + '" alt="Header" style="width:100%; height:100%; object-fit:' + esc(cfg.headerFit) + '; display:block;"></div></div>')
    : ('<div class="rapor-header-outer"><div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-bottom:6px;">' +
      '<div style="flex-shrink:0;">' + (cfg.logoKiriUrl ? '<img src="' + esc(fmtImg(cfg.logoKiriUrl)) + '" style="max-height:' + cfg.logoSizePx + 'px;">' : '<span style="font-weight:700; font-size:10pt;">KEMENSOS RI</span>') + '</div>' +
      '<div style="flex:1; text-align:center; line-height:1.25;"><div style="font-size:14pt; font-weight:700;">Kementerian Sosial Republik Indonesia</div><div style="font-size:12pt; font-weight:700;">' + esc(cfg.kopSekolah) + '</div><div style="font-size:8pt;">' + esc(cfg.alamatKop) + '</div></div>' +
      '<div style="flex-shrink:0;">' + (cfg.logoKananUrl ? '<img src="' + esc(fmtImg(cfg.logoKananUrl)) + '" style="max-height:' + cfg.logoSizePx + 'px;">' : '<span style="font-weight:700; font-size:10pt;">SRMA</span>') + '</div>' +
      '</div><div style="border-top:2.5px solid #111827; border-bottom:1px solid #111827; height:3px; margin:2px 0 12px 0;"></div></div>');

  let footerInner = '';
  if (cfg.footerStyle === 'custom_image' && cfg.footerUrl) {
    const fSrc = fmtImg(cfg.footerUrl);
    if (cfg.footerFit === 'repeat') {
      const safeBg = esc(fSrc).replace(/'/g, '%27');
      footerInner = '<div style="width:100%; height:100%; background-image:url(\'' + safeBg + '\'); background-repeat:repeat-x; background-size:auto 100%; background-position:center bottom;"></div>';
    } else {
      footerInner = '<img src="' + esc(fSrc) + '" alt="Footer" style="width:100%; height:100%; object-fit:' + esc(cfg.footerFit || 'fill') + '; object-position:center bottom; display:block;">';
    }
  }
  const fH = footerInner ? cfg.footerHeightMm : 0;
  const footerDiv = footerInner
    ? ('<div class="rapor-footer-ornament' + (cfg.footerWidthMode !== 'table' ? ' is-full-bleed' : '') + '">' + footerInner + '</div>')
    : '';
  const tfootSpacer = footerInner
    ? '<tfoot><tr><td class="rapor-shell-footer-spacer"><div class="rapor-shell-footer-spacer-box">&nbsp;</div></td></tr></tfoot>'
    : '';

  const waliAsuhInfo = (d.mentors && d.mentors.waliAsuh) ? d.mentors.waliAsuh : { nama: st.namaWaliAsuh || '-', nip: '' };
  const waliAsramaInfo = (d.mentors && d.mentors.waliAsrama) ? d.mentors.waliAsrama : { nama: cfg.waliAsramaNama, nip: cfg.waliAsramaNip };
  const waliAsuhNip = waliAsuhInfo.nip ? ('NI PPPK. ' + waliAsuhInfo.nip) : 'NI PPPK. ............................';
  const waliAsramaNip = waliAsramaInfo.nip ? (waliAsramaInfo.nip.indexOf('NI') === 0 ? waliAsramaInfo.nip : ('NI PPPK. ' + waliAsramaInfo.nip)) : cfg.waliAsramaNip;
  const fmtH = function (n) { const v = parseInt(n, 10) || 0; return v > 0 ? (': ' + v + ' hari') : ': - hari'; };

  document.getElementById('ortuRaporPrintContent').innerHTML =
    '<div style="--rapor-footer-h:' + fH + 'mm; --rapor-footer-h-screen:' + Math.round(fH * 3.55) + 'px;">' +
    footerDiv +
    headerHtml +
    '<table class="rapor-page-shell"><tbody><tr><td class="rapor-shell-content">' +
    '<div style="text-align:center; font-size:12pt; font-weight:700; margin-bottom:10px;">RAPOR KEASRAMAAN</div>' +
    '<table style="width:100%; border-collapse:collapse; font-size:9.5pt; margin-bottom:12px;">' +
    '<tr><td style="width:22%;">Nama Sekolah</td><td>: ' + esc(cfg.namaSekolah) + '</td><td style="width:18%;">Fase / Jenjang</td><td>: ' + esc((rec.fase || 'E') + ' / ' + (rec.jenjang || 'SRMA')) + '</td></tr>' +
    '<tr><td>Nama Peserta Didik</td><td>: <strong>' + esc(st.nama || '-') + '</strong></td><td>Program</td><td>: ' + esc(rec.program || 'Persiapan') + '</td></tr>' +
    '<tr><td>NISN / Kamar</td><td>: ' + esc((st.nisn || '-') + ' / ' + (st.noKamar || '-')) + '</td><td>Tahun Ajaran</td><td>: ' + esc(rec.tahunAjaran + ' (' + rec.semester + ')') + '</td></tr>' +
    '</table>' +
    '<div style="font-weight:700; font-size:10pt; margin-bottom:5px;">A. NILAI KEASRAMAAN</div>' +
    '<table class="rapor-table" style="margin-bottom:12px;">' +
    '<thead><tr style="background:#F3F4F6;"><th style="width:6%;">No.</th><th style="width:33%;">Indikator</th><th style="width:10%;">Nilai</th><th style="width:51%;">Deskripsi</th></tr></thead>' +
    '<tbody>' + rowsHtml + '</tbody></table>' +
    '<div class="rapor-avoid-break">' +
    '<div style="font-weight:700; font-size:10pt; margin-bottom:5px;">B. KETERANGAN PREDIKAT &amp; KETIDAKHADIRAN</div>' +
    '<table class="rapor-table" style="width:58%; margin-bottom:14px;">' +
    '<tr><td style="width:55%;">Sakit</td><td>' + esc(fmtH(abs.sakit)) + '</td></tr>' +
    '<tr><td>Izin</td><td>' + esc(fmtH(abs.izin)) + '</td></tr>' +
    '<tr><td>Tanpa Keterangan</td><td>' + esc(fmtH(abs.alpa)) + '</td></tr>' +
    '</table>' +
    '<table style="width:100%; border-collapse:collapse; font-size:9.5pt; margin-top:10px;">' +
    '<tr><td style="width:50%; vertical-align:top;">Mengetahui,<br>Orang Tua/Wali Peserta Didik,<br><br><br><br><u>' + esc(st.ortuAyah || st.ortuIbu || '...............................') + '</u></td>' +
    '<td style="width:50%; vertical-align:top;">' + esc(cfg.tanggalCetak) + '<br>Wali Asuh,<br><br><br><br><u>' + esc(waliAsuhInfo.nama || '-') + '</u><br>' + esc(waliAsuhNip) + '</td></tr>' +
    '<tr><td style="padding-top:16px; vertical-align:top;">Kepala Sekolah,<br><br><br><br><u>' + esc(cfg.kepsekNama) + '</u><br>' + esc(cfg.kepsekNip) + '</td>' +
    '<td style="padding-top:16px; vertical-align:top;">Mengetahui,<br>Wali Asrama,<br><br><br><br><u>' + esc(waliAsramaInfo.nama || cfg.waliAsramaNama) + '</u><br>' + esc(waliAsramaNip) + '</td></tr>' +
    '</table>' +
    '</div>' +
    '</td></tr></tbody>' + tfootSpacer + '</table></div>';

  document.getElementById('modalOrtuPreviewRapor').classList.remove('hidden');
}

function closeOrtuPreviewRapor() {
  document.getElementById('modalOrtuPreviewRapor').classList.add('hidden');
}

function printOrtuRaporDoc() {
  const src = document.getElementById('ortuRaporPrintContent');
  if (!src) return;
  const old = document.getElementById('printArea');
  if (old && old.parentNode) old.parentNode.removeChild(old);
  const printArea = document.createElement('div');
  printArea.id = 'printArea';
  printArea.innerHTML = src.innerHTML;
  document.body.appendChild(printArea);
  setTimeout(function () {
    window.print();
    setTimeout(function () {
      if (printArea.parentNode) printArea.parentNode.removeChild(printArea);
    }, 400);
  }, 150);
}

document.addEventListener('DOMContentLoaded', function () {
  initPwaSupport();
  try {
    const saved = localStorage.getItem(STORAGE_KEY_CRED);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.nisn && parsed.tglLahir) {
        ortuState.cred = parsed;
        document.getElementById('ortuLoginNisn').value = parsed.nisn;
        document.getElementById('ortuLoginTglLahir').value = parsed.tglLahir;
        callApi('apiParentPortalLogin', [parsed.nisn, parsed.tglLahir], function (res) {
          if (res && res.success) onParentLoginSuccess(res);
        });
      }
    }
  } catch (e) {}
});