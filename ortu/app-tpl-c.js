document.getElementById('ortuFooterMount').insertAdjacentHTML('beforeend', `    <!-- Bottom Navigation 5 Tab Mobile-First -->
    <nav id="ortuBottomNav"
      class="fixed bottom-0 inset-x-0 z-40 bg-[#051020]/95 backdrop-blur-xl border-t border-cyan-500/25 shadow-2xl pt-1.5 px-1 flex items-center justify-around">
      <button type="button" onclick="switchOrtuTab('beranda')" id="onav-beranda"
        class="flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-extrabold text-cyan-300 transition">
        <svg class="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
        <span>Beranda</span>
      </button>
      <button type="button" onclick="switchOrtuTab('kehadiran')" id="onav-kehadiran"
        class="flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium text-slate-400 transition">
        <svg class="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
        </svg>
        <span>Kehadiran</span>
      </button>
      <button type="button" onclick="switchOrtuTab('kesehatan')" id="onav-kesehatan"
        class="flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium text-slate-400 transition">
        <svg class="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
        <span>Kesehatan</span>
      </button>
      <button type="button" onclick="switchOrtuTab('pembinaan')" id="onav-pembinaan"
        class="flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium text-slate-400 transition">
        <svg class="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
        </svg>
        <span>Ekskul/Bina</span>
      </button>
      <button type="button" onclick="switchOrtuTab('rapor')" id="onav-rapor"
        class="flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium text-slate-400 transition">
        <svg class="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
        </svg>
        <span>Rapor</span>
      </button>
    </nav>
  </div>

  <!-- MODAL PRATINJAU & CETAK PDF RAPOR A4 -->
  <div id="modalOrtuPreviewRapor" class="hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
    <div class="bg-slate-100 rounded-2xl max-w-4xl w-full max-h-[94vh] flex flex-col shadow-2xl overflow-hidden border border-slate-300">
      <div class="px-4 py-3 bg-[#071728] text-white flex items-center justify-between gap-2">
        <div class="min-w-0">
          <h3 class="font-extrabold text-sm truncate">Rapor Resmi Keasramaan (A4)</h3>
          <p class="text-[10.5px] text-slate-300 truncate">Tekan Cetak / Simpan PDF untuk mengunduh salinan rapor anak.</p>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <button type="button" onclick="printOrtuRaporDoc()"
            class="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition">
            Cetak / PDF
          </button>
          <button type="button" onclick="closeOrtuPreviewRapor()"
            class="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition">
            Tutup
          </button>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-3 sm:p-5 bg-slate-200/80">
        <div id="ortuRaporPrintContent" class="rapor-paper-preview max-w-[794px] mx-auto"></div>
      </div>
    </div>
  </div>
`);
