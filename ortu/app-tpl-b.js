document.getElementById('ortuMainMount').insertAdjacentHTML('beforeend', `      <!-- TAB 3: KESEHATAN & IZIN KELUAR -->
      <section id="tab-kesehatan" class="hidden ortu-fade-in space-y-3.5">
        <div class="ortu-card p-3.5 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-black text-navy">Kesehatan &amp; Izin Asrama</h2>
              <p id="ortuBpjsInfo" class="text-[11px] text-slate-500">BPJS: - &bull; Faskes: -</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
            <button type="button" id="subTabBtnSakit" onclick="switchKesehatanSubTab('sakit')"
              class="py-2 rounded-lg text-xs font-extrabold bg-white text-navy shadow-sm transition">
              Riwayat Kesehatan
            </button>
            <button type="button" id="subTabBtnIzin" onclick="switchKesehatanSubTab('izin')"
              class="py-2 rounded-lg text-xs font-bold text-slate-600 hover:text-navy transition">
              Riwayat Izin Keluar
            </button>
          </div>
        </div>
        <div id="ortuSakitList" class="space-y-2.5"></div>
        <div id="ortuIzinList" class="hidden space-y-2.5"></div>
      </section>

      <!-- TAB 4: EKSKUL, PRESTASI & PEMBINAAN PERILAKU -->
      <section id="tab-pembinaan" class="hidden ortu-fade-in space-y-3.5">
        <div class="ortu-card p-4 space-y-3">
          <h2 class="text-sm font-black text-navy">Minat Bakat, Ekskul &amp; Prestasi</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div class="p-3 rounded-xl bg-blue-50/70 border border-blue-200/80">
              <div class="text-[10px] font-extrabold text-blue-700 uppercase">Ekstrakurikuler</div>
              <div id="ortuFieldEkskul" class="font-bold text-slate-800 mt-1">-</div>
            </div>
            <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80">
              <div class="text-[10px] font-extrabold text-amber-700 uppercase">Hobi &amp; Minat</div>
              <div id="ortuFieldHobi" class="font-bold text-slate-800 mt-1">-</div>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
              <div class="text-[10px] font-extrabold text-emerald-700 uppercase">Prestasi Diraih</div>
              <div id="ortuFieldPrestasi" class="font-bold text-slate-800 mt-1">-</div>
            </div>
            <div class="p-3 rounded-xl bg-purple-50/70 border border-purple-200/80">
              <div class="text-[10px] font-extrabold text-purple-700 uppercase">Cita-Cita</div>
              <div id="ortuFieldCita" class="font-bold text-slate-800 mt-1">-</div>
            </div>
          </div>
        </div>

        <div class="ortu-card p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-sm font-black text-navy">Catatan Pembinaan &amp; Pendampingan</h3>
              <p class="text-[11px] text-slate-500">Informasi pendampingan perilaku anak agar orang tua dan wali dapat bersinergi.</p>
            </div>
            <span id="ortuPembinaanCount" class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-100 text-slate-700">0</span>
          </div>
          <div id="ortuPembinaanList" class="space-y-2.5"></div>
        </div>
      </section>

      <!-- TAB 5: RAPOR KEASRAMAAN -->
      <section id="tab-rapor" class="hidden ortu-fade-in space-y-3.5">
        <div class="ortu-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-black text-navy">Rapor Keasramaan (56 Butir)</h2>
              <p id="ortuRaporStatusLine" class="text-[11px] text-slate-500">Pilih periode semester &amp; tahun ajaran.</p>
            </div>
            <button type="button" id="btnOrtuCetakRapor" onclick="openOrtuPreviewRaporModal()"
              class="px-3.5 py-2 rounded-xl bg-navy hover:bg-navy-700 text-white font-bold text-xs shadow-sm flex items-center space-x-1.5 transition">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
              </svg>
              <span>Pratinjau / PDF A4</span>
            </button>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 mb-1">Tahun Ajaran</label>
              <select id="ortuRaporTahun" onchange="loadOrtuRaporSelectedPeriod()"
                class="w-full px-2.5 py-2 border border-slate-300 rounded-xl bg-white text-xs font-bold text-slate-800"></select>
            </div>
            <div>
              <label class="block text-[10.5px] font-bold text-slate-600 mb-1">Semester</label>
              <select id="ortuRaporSemester" onchange="loadOrtuRaporSelectedPeriod()"
                class="w-full px-2.5 py-2 border border-slate-300 rounded-xl bg-white text-xs font-bold text-slate-800">
                <option value="Ganjil">Semester Ganjil</option>
                <option value="Genap">Semester Genap</option>
              </select>
            </div>
          </div>
          <div id="ortuRaporSummaryGrid" class="grid grid-cols-2 gap-2.5"></div>
        </div>
        <div id="ortuRaporDetailList" class="space-y-2.5"></div>
      </section>`);
