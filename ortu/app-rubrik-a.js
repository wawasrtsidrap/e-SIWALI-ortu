const GAS_API_URL = 'https://script.google.com/macros/s/AKfycbz7TOe5XqX3lvGfSl7gB_rPHetEP1ZFV_S_md0MPiZiY7SSG1ufR-9rLp2w-5tCKvrzVA/exec';
const STORAGE_KEY_CRED = 'esiwali_ortu_cred_v1';
let deferredInstallPrompt = null;

const ortuState = {
  cred: null,
  data: null,
  activeTab: 'beranda',
  kesehatanSub: 'sakit',
  raporTahun: '',
  raporSemester: ''
};

const RAPOR_INDIKATOR_LABELS = {
  '1': 'DISIPLIN, TANGGUNG JAWAB DAN KETAATAN ATURAN ASRAMA',
  '2': 'KEGIATAN KEAGAMAAN DAN SOSIAL',
  '3': 'KEMANDIRIAN DAN KEPEMIMPINAN',
  '4': 'KARAKTER DAN BUDI PEKERTI'
};

const RAPOR_RUBRIK_56 = [
  { id: '1A01', grp: '1', sub: 'Kehadiran dan Kepatuhan jadwal harian', det: 'Menghadiri semua kegiatan belajar dan kegiatan asrama tepat waktu', core: 'menghadiri seluruh kegiatan belajar dan kegiatan asrama secara tepat waktu', extra: 'kedisiplinan terhadap jadwal harian sekolah dan asrama' },
  { id: '1A02', grp: '1', sub: 'Kehadiran dan Kepatuhan jadwal harian', det: 'Mengikuti jadwal belajar malam secara mandiri', core: 'mengikuti jadwal belajar malam secara mandiri dan tertib', extra: 'kemandirian dalam memanfaatkan waktu belajar malam di asrama' },
  { id: '1A03', grp: '1', sub: 'Kehadiran dan Kepatuhan jadwal harian', det: 'Bangun dan tidur sesuai jadwal yang ditetapkan', core: 'mengatur pola bangun pagi dan waktu istirahat malam sesuai jadwal asrama', extra: 'keteraturan waktu istirahat untuk mendukung kebugaran sehari-hari' },
  { id: '1B01', grp: '1', sub: 'Partisipasi dalam kegiatan kebersihan', det: 'Membersihkan kamar secara rutin', core: 'membersihkan serta merapikan kamar asrama secara rutin', extra: 'tanggung jawab menjaga kebersihan ruang tempat tinggal bersama' },
  { id: '1B02', grp: '1', sub: 'Partisipasi dalam kegiatan kebersihan', det: 'Membersihkan MCK/WC', core: 'berpartisipasi aktif membersihkan fasilitas MCK/WC asrama', extra: 'kepedulian terhadap kebersihan dan kenyamanan fasilitas umum' },
  { id: '1B03', grp: '1', sub: 'Partisipasi dalam kegiatan kebersihan', det: 'Membantu menjaga kebersihan lingkungan asrama', core: 'membantu menjaga kebersihan halaman dan lingkungan sekitar asrama', extra: 'semangat gotong royong mewujudkan lingkungan asrama yang asri' },
  { id: '1B04', grp: '1', sub: 'Partisipasi dalam kegiatan kebersihan', det: 'Membuang sampah pada tempatnya', core: 'membiasakan diri membuang sampah pada tempatnya dengan tertib', extra: 'kesadaran menjaga kebersihan lingkungan dari sampah sehari-hari' },
  { id: '1C01', grp: '1', sub: 'Perilaku hidup sehat', det: 'Mandi minimal 2 kali sehari', core: 'membiasakan mandi minimal dua kali sehari secara teratur', extra: 'perawatan kebersihan diri dan kesegaran tubuh setiap hari' },
  { id: '1C02', grp: '1', sub: 'Perilaku hidup sehat', det: 'Menggosok gigi', core: 'menjaga kesehatan gigi dan mulut dengan rutin menggosok gigi', extra: 'kebiasaan hidup bersih untuk menjaga kesehatan mulut' },
  { id: '1C03', grp: '1', sub: 'Perilaku hidup sehat', det: 'Menjaga kebersihan pakaian, kuku dan rambut', core: 'menjaga kebersihan serta kerapian pakaian, kuku, dan rambut', extra: 'penampilan yang rapi, bersih, dan sesuai tata tertib asrama' },
  { id: '1C04', grp: '1', sub: 'Perilaku hidup sehat', det: 'Berolahraga secara teratur', core: 'mengikuti kegiatan olahraga secara teratur dan bersemangat', extra: 'upaya menjaga kebugaran fisik dan kesehatan tubuh' },
  { id: '1D01', grp: '1', sub: 'Ketaatan ibadah', det: 'Melaksanakan ibadah wajib sesuai agama', core: 'melaksanakan ibadah wajib sesuai tuntunan agama dengan tertib', extra: 'ketaatan menjalankan kewajiban ibadah sehari-hari' },
  { id: '1D02', grp: '1', sub: 'Ketaatan ibadah', det: 'Berpartisipasi dalam ibadah berjamaah/kelompok', core: 'berpartisipasi aktif dalam kegiatan ibadah berjamaah maupun berkelompok', extra: 'kebersamaan dan kekhusyukan dalam kegiatan ibadah di asrama' },
  { id: '1D03', grp: '1', sub: 'Ketaatan ibadah', det: 'Menunjukkan etika dan sopan santun saat beribadah', core: 'menunjukkan etika, ketenangan, dan sopan santun saat beribadah', extra: 'sikap hormat dan tertib selama berada di tempat ibadah' },
  { id: '2A01', grp: '2', sub: 'Tanggung Jawab', det: 'Menyelesaikan tugas pribadi dan akademik tepat waktu', core: 'menyelesaikan tugas pribadi maupun tugas akademik tepat pada waktunya', extra: 'rasa tanggung jawab terhadap kewajiban belajar sehari-hari' },
  { id: '2A02', grp: '2', sub: 'Tanggung Jawab', det: 'Menjaga barang pribadi dan fasilitas asrama', core: 'menjaga keamanan barang pribadi serta merawat fasilitas asrama', extra: 'kepedulian dalam merawat sarana bersama agar tetap terawat' },
  { id: '2A03', grp: '2', sub: 'Tanggung Jawab', det: 'Mematuhi peraturan asrama dan sekolah', core: 'mematuhi seluruh tata tertib serta peraturan asrama dan sekolah', extra: 'kepatuhan terhadap aturan demi terciptanya ketertiban bersama' },
  { id: '2B01', grp: '2', sub: 'Kejujuran', det: 'Mengakui jika melakukan kesalahan', core: 'berani mengakui kesalahan secara jujur serta bersedia memperbaikinya', extra: 'integritas dan keterbukaan dalam mengevaluasi diri' },
  { id: '2B02', grp: '2', sub: 'Kejujuran', det: 'Bersikap jujur dalam tugas dan interaksi sosial', core: 'menunjukkan sikap jujur dalam mengerjakan tugas dan berinteraksi sosial', extra: 'kejujuran yang membangun kepercayaan di antara teman dan pembina' },
  { id: '2B03', grp: '2', sub: 'Kejujuran', det: 'Mengembalikan barang yang bukan miliknya', core: 'mengembalikan barang pinjaman maupun barang temuan kepada pemiliknya', extra: 'sikap amanah dan penghargaan terhadap hak milik orang lain' },
  { id: '2C01', grp: '2', sub: 'Kepedulian dan empati', det: 'Membantu teman yang membutuhkan', core: 'menunjukkan kepekaan dan kesediaan membantu teman yang membutuhkan', extra: 'rasa empati dalam membangun kebersamaan di asrama' },
  { id: '2C02', grp: '2', sub: 'Kepedulian dan empati', det: 'Mendengarkan teman saat ada masalah', core: 'mendengarkan teman dengan penuh perhatian saat menghadapi masalah', extra: 'sikap saling mendukung dan menghargai dalam pertemanan' },
  { id: '2C03', grp: '2', sub: 'Kepedulian dan empati', det: 'Menghargai perasaan orang lain', core: 'menghargai perasaan orang lain dalam bertutur kata dan bersikap', extra: 'kepekaan emosional untuk menjaga keharmonisan pergaulan' },
  { id: '2C04', grp: '2', sub: 'Kepedulian dan empati', det: 'Mencegah dan menghindari kekerasan atau konflik', core: 'menghindari tindakan perundungan, kekerasan, maupun pemicu konflik', extra: 'peran aktif menciptakan lingkungan asrama yang aman dan damai' },
  { id: '2D01', grp: '2', sub: 'Kerjasama', det: 'Aktif bekerja sama dalam kegiatan kelompok', core: 'bekerja sama secara aktif dan kompak dalam kegiatan kelompok', extra: 'kolaborasi yang baik bersama teman sekamar maupun regu kegiatan' },
  { id: '2D02', grp: '2', sub: 'Kerjasama', det: 'Menghargai pendapat teman', core: 'mendengarkan dan menghargai perbedaan pendapat teman saat berdiskusi', extra: 'sikap terbuka dan demokratis dalam musyawarah kelompok' }
];
