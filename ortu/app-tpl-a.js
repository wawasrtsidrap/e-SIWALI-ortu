document.getElementById('ortuMainMount').insertAdjacentHTML('beforeend', `      <!-- TAB 1: BERANDA ANAK -->
      <section id="tab-beranda" class="ortu-fade-in space-y-3.5">
        <!-- Kartu Profil & Status Anak -->
        <div class="rounded-2xl overflow-hidden text-white shadow-lg relative ortu-hero-batik"
          style="background: linear-gradient(135deg, #071728 0%, #102D52 55%, #5C1220 100%);">
          <div class="relative z-10 p-4 flex items-center gap-3.5">
            <div id="ortuHeroPhoto" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border-2 border-white/30 overflow-hidden flex items-center justify-center flex-shrink-0 font-black text-xl">
              S
            </div>
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span id="ortuStatusBadge" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40">Hadir di Asrama</span>
                <span id="ortuKamarBadge" class="inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-white/15 text-slate-100 border border-white/20">Kamar -</span>
              </div>
              <h2 id="ortuHeroNama" class="text-base sm:text-lg font-black leading-snug truncate">-</h2>
              <p id="ortuHeroTtl" class="text-[11px] text-slate-200/90 truncate">NISN: -</p>
            </div>
          </div>
          <div class="relative z-10 px-4 py-2 bg-black/25 border-t border-white/10 flex items-center justify-between text-[10.5px] text-slate-200">
            <span id="ortuServerSyncText">Data tersinkron langsung dari Spreadsheet asrama</span>
            <span id="ortuHeroInstansi" class="font-bold text-cyan-200 truncate max-w-[140px]">SRMA Sidrap</span>
          </div>
        </div>

        <!-- 4 Kartu Ringkasan Cepat -->
        <div class="grid grid-cols-2 gap-3">
          <button type="button" onclick="switchOrtuTab('kehadiran')" class="ortu-card p-3.5 text-left hover:border-navy/40 transition">
            <div class="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Kehadiran Kegiatan</div>
            <div id="kpiOrtuHadirPct" class="text-2xl font-black text-navy mt-1">-</div>
            <div id="kpiOrtuHadirSub" class="text-[11px] text-slate-500 mt-0.5">0 catatan sesi</div>
          </button>
          <button type="button" onclick="switchOrtuTab('kesehatan')" class="ortu-card p-3.5 text-left hover:border-navy/40 transition">
            <div class="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Kondisi Kesehatan</div>
            <div id="kpiOrtuSehatStatus" class="text-base font-black text-emerald-700 mt-1.5 leading-tight">Sehat</div>
            <div id="kpiOrtuSehatSub" class="text-[11px] text-slate-500 mt-0.5">0 riwayat UKS</div>
          </button>
          <button type="button" onclick="switchOrtuTab('pembinaan')" class="ortu-card p-3.5 text-left hover:border-navy/40 transition">
            <div class="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Ekskul &amp; Prestasi</div>
            <div id="kpiOrtuEkskulText" class="text-xs font-extrabold text-slate-800 mt-1.5 line-clamp-2">-</div>
            <div id="kpiOrtuBinaSub" class="text-[11px] text-slate-500 mt-0.5">0 catatan bina</div>
          </button>
          <button type="button" onclick="switchOrtuTab('rapor')" class="ortu-card p-3.5 text-left hover:border-navy/40 transition">
            <div class="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Rapor Keasramaan</div>
            <div id="kpiOrtuRaporAvg" class="text-2xl font-black text-maroon mt-1">-</div>
            <div id="kpiOrtuRaporSub" class="text-[11px] text-slate-500 mt-0.5">Periode berjalan</div>
          </button>
        </div>

        <!-- Kontak Pembina Anak (Wali Asuh & Wali Asrama) -->
        <div class="ortu-card p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <h3 class="text-xs font-extrabold text-navy uppercase tracking-wider">Pembina Pendamping Anak</h3>
            <span class="text-[10.5px] text-slate-400">Ketuk untuk Chat WhatsApp</span>
          </div>
          <div id="ortuMentorsList" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>
        </div>

        <!-- Aktivitas Terbaru Anak -->
        <div class="ortu-card p-4 space-y-2.5">
          <h3 class="text-xs font-extrabold text-navy uppercase tracking-wider">Catatan Kehadiran Terbaru</h3>
          <div id="ortuRecentAbsensiList" class="space-y-2"></div>
        </div>
      </section>

      <!-- TAB 2: KEHADIRAN KEGIATAN (11 SESI) -->
      <section id="tab-kehadiran" class="hidden ortu-fade-in space-y-3.5">
        <div class="ortu-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-black text-navy">Kehadiran Kegiatan Asrama</h2>
              <p class="text-[11px] text-slate-500">Rekap harian seluruh sesi ibadah, belajar, makan &amp; apel malam.</p>
            </div>
            <input type="date" id="ortuFilterAbsensiTgl" onchange="renderOrtuKehadiranTab()"
              class="px-2.5 py-1.5 border border-slate-300 rounded-xl text-xs bg-white font-semibold">
          </div>
          <div class="grid grid-cols-4 gap-2 text-center">
            <div class="p-2 rounded-xl bg-emerald-50 border border-emerald-200">
              <div id="absStatHadir" class="text-base font-black text-emerald-700">0</div>
              <div class="text-[10px] font-bold text-emerald-600">Hadir</div>
            </div>
            <div class="p-2 rounded-xl bg-amber-50 border border-amber-200">
              <div id="absStatIzin" class="text-base font-black text-amber-700">0</div>
              <div class="text-[10px] font-bold text-amber-600">Izin</div>
            </div>
            <div class="p-2 rounded-xl bg-rose-50 border border-rose-200">
              <div id="absStatSakit" class="text-base font-black text-rose-700">0</div>
              <div class="text-[10px] font-bold text-rose-600">Sakit</div>
            </div>
            <div class="p-2 rounded-xl bg-slate-100 border border-slate-200">
              <div id="absStatAlpa" class="text-base font-black text-slate-700">0</div>
              <div class="text-[10px] font-bold text-slate-600">Alpa</div>
            </div>
          </div>
          <div class="flex items-center justify-between text-[11px]">
            <span id="ortuAbsensiCountLbl" class="text-slate-500 font-medium">Menampilkan seluruh catatan</span>
            <button type="button" onclick="resetOrtuFilterAbsensi()" class="text-navy font-bold hover:underline">Tampilkan Semua</button>
          </div>
        </div>
        <div id="ortuAbsensiList" class="space-y-2.5"></div>
      </section>`);
