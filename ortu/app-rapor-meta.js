// Engine Pratinjau & Cetak PDF Rapor Resmi A4 (Selaras dengan Pengaturan Sekolah)
function getOrtuRaporMeta() {
  const s = (ortuState.data && ortuState.data.settings) ? ortuState.data.settings : {};
  const parsedOp = parseFloat(s.RAPOR_WATERMARK_OPACITY);
  const parsedSize = parseInt(s.RAPOR_WATERMARK_SIZE, 10);
  const parsedFooterH = parseInt(s.RAPOR_FOOTER_HEIGHT, 10);
  const parsedHeaderH = parseInt(s.RAPOR_HEADER_HEIGHT, 10);
  const parsedLogoSz = parseInt(s.RAPOR_LOGO_SIZE, 10);
  return {
    kopSekolah: s.RAPOR_KOP_SEKOLAH || 'Sekolah Rakyat Terintegrasi 66 Sidenreng Rappang',
    namaSekolah: s.RAPOR_NAMA_SEKOLAH || 'SRT 66 Sidenreng Rappang',
    alamatKop: s.RAPOR_ALAMAT || 'Jalan Pendidikan No. 7, Kel. Majjelling, Kec. Maritengngae, Kabupaten Sidenreng Rappang, Provinsi Sulawesi Selatan 91611',
    alamatIdentitas: (s.RAPOR_ALAMAT || 'Jalan Pendidikan No. 7, Kel. Majjelling, Kec. Maritengngae, Kabupaten Sidenreng Rappang, Provinsi Sulawesi Selatan').replace(/\s+91611$/, ''),
    tanggalCetak: s.RAPOR_TANGGAL_CETAK || 'Sidenreng Rappang, 18 Juni 2026',
    kepsekNama: s.RAPOR_KEPSEK_NAMA || 'Ridwan, S.S, M.Pd',
    kepsekNip: s.RAPOR_KEPSEK_NIP || 'NIP. 198608112011011003',
    waliAsramaNama: s.RAPOR_WALI_ASRAMA_NAMA || 'Fajri Husain, S.Pd',
    waliAsramaNip: s.RAPOR_WALI_ASRAMA_NIP || 'NI PPPK. 199208112026221001',
    headerMode: String(s.RAPOR_HEADER_MODE || 'standard').trim() === 'custom_image' ? 'custom_image' : 'standard',
    headerUrl: String(s.RAPOR_HEADER_URL || '').trim(),
    headerHeightMm: (!isNaN(parsedHeaderH) && parsedHeaderH >= 16 && parsedHeaderH <= 56) ? parsedHeaderH : 28,
    headerWidthMode: String(s.RAPOR_HEADER_WIDTH_MODE || 'full').trim() === 'table' ? 'table' : 'full',
    headerFit: String(s.RAPOR_HEADER_FIT || 'fill').trim(),
    logoSizePx: (!isNaN(parsedLogoSz) && parsedLogoSz >= 36 && parsedLogoSz <= 84) ? parsedLogoSz : 56,
    logoKiriUrl: String(s.RAPOR_LOGO_KIRI_URL || '').trim(),
    logoKananUrl: String(s.RAPOR_LOGO_KANAN_URL || '').trim(),
    wmMode: String(s.RAPOR_WATERMARK_MODE || 'logo_kanan').trim(),
    wmUrl: String(s.RAPOR_WATERMARK_URL || '').trim(),
    wmText: String(s.RAPOR_WATERMARK_TEXT || 'SEKOLAH RAKYAT').trim(),
    wmOpacity: (!isNaN(parsedOp) && parsedOp >= 0.03 && parsedOp <= 0.4) ? parsedOp : 0.14,
    wmSizeMm: (!isNaN(parsedSize) && parsedSize >= 60 && parsedSize <= 180) ? parsedSize : 122,
    footerStyle: String(s.RAPOR_FOOTER_STYLE || 'batik').trim(),
    footerColor: String(s.RAPOR_FOOTER_COLOR || '#C4C9D4').trim(),
    footerText: String(s.RAPOR_FOOTER_TEXT || '').trim(),
    footerUrl: String(s.RAPOR_FOOTER_URL || '').trim(),
    footerHeightMm: (!isNaN(parsedFooterH) && parsedFooterH >= 8 && parsedFooterH <= 32) ? parsedFooterH : 16,
    footerWidthMode: String(s.RAPOR_FOOTER_WIDTH_MODE || 'full').trim() === 'table' ? 'table' : 'full',
    footerFit: String(s.RAPOR_FOOTER_FIT || 'fill').trim()
  };
}