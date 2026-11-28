/* ==========================================================
   config.js — SATU-SATUNYA tempat mengubah data landing page.
   - Ganti nama mapel : ubah  name
   - Ganti link ujian : ubah  url  (wajib https://, kosong = tombol nonaktif)
   - Sembunyikan mapel: enabled: false
   - Tambah/hapus mapel atau sekolah: tambah/hapus baris objek
   ========================================================== */
const APP_CONFIG = {
  localLogoUrl: "assets/logo.png", // cadangan jika logo Drive gagal dimuat

  title: "PENILAIAN SUMATIF AKHIR SEMESTER 1",
  subtitle: "KECAMATAN DEKET",
  academicYear: "TAHUN PELAJARAN 2026/2027",
  welcome: "Selamat Datang di Portal Ujian PSAS 1 Kecamatan Deket.",
  instruction: "Silakan pilih sekolah dan mata pelajaran untuk memulai ujian.",
  footer: "Dev. IT Deket",

  schools: [
    { id: "sdn-sidorejo", name: "SDN SIDOREJO", subjects: [
	  { id: "uji", name: "Uji Coba", url: "", enabled: true },
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: false },
	  { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: false },
	  { id: "indo", name: "Bahasa Indonesia", url: "", enabled: false },
	  { id: "jawa", name: "Bahasa Jawa", url: "", enabled: false },
	  { id: "ipas", name: "IPAS", url: "", enabled: false },
	  { id: "eng", name: "Bahasa Inggris", url: "", enabled: false },
	  { id: "pjok", name: "PJOK", url: "", enabled: false },
	  { id: "arab", name: "Bahasa Arab", url: "", enabled: false },
	  { id: "mat", name: "Matematika", url: "", enabled: false },
      { id: "seni", name: "Seni Budaya", url: "", enabled: false } ] },
    { id: "sdn-deketkulon", name: "SDN DEKETKULON", subjects: [
	  { id: "uji", name: "Uji Coba", url: "", enabled: true },
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: false },
	  { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: false },
	  { id: "indo", name: "Bahasa Indonesia", url: "", enabled: false },
	  { id: "jawa", name: "Bahasa Jawa", url: "", enabled: false },
	  { id: "ipas", name: "IPAS", url: "", enabled: false },
	  { id: "eng", name: "Bahasa Inggris", url: "", enabled: false },
	  { id: "pjok", name: "PJOK", url: "", enabled: false },
	  { id: "arab", name: "Bahasa Arab", url: "", enabled: false },
	  { id: "mat", name: "Matematika", url: "", enabled: false },
      { id: "seni", name: "Seni Budaya", url: "", enabled: false } ] },
    { id: "sdn-plosobuden", name: "SDN PLOSOBUDEN", subjects: [
	  { id: "uji", name: "Uji Coba", url: "", enabled: true },
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: false },
	  { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: false },
	  { id: "indo", name: "Bahasa Indonesia", url: "", enabled: false },
	  { id: "jawa", name: "Bahasa Jawa", url: "", enabled: false },
	  { id: "ipas", name: "IPAS", url: "", enabled: false },
	  { id: "eng", name: "Bahasa Inggris", url: "", enabled: false },
	  { id: "pjok", name: "PJOK", url: "", enabled: false },
	  { id: "arab", name: "Bahasa Arab", url: "", enabled: false },
	  { id: "mat", name: "Matematika", url: "", enabled: false },
      { id: "seni", name: "Seni Budaya", url: "", enabled: false } ] },
    { id: "sdn-laladan", name: "SDN LALADAN", subjects: [
	  { id: "uji", name: "Uji Coba", url: "", enabled: true },
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: false },
	  { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: false },
	  { id: "indo", name: "Bahasa Indonesia", url: "", enabled: false },
	  { id: "jawa", name: "Bahasa Jawa", url: "", enabled: false },
	  { id: "ipas", name: "IPAS", url: "", enabled: false },
	  { id: "eng", name: "Bahasa Inggris", url: "", enabled: false },
	  { id: "pjok", name: "PJOK", url: "", enabled: false },
	  { id: "arab", name: "Bahasa Arab", url: "", enabled: false },
	  { id: "mat", name: "Matematika", url: "", enabled: false },
      { id: "seni", name: "Seni Budaya", url: "", enabled: false } ] },
    { id: "sdn-dinoyo", name: "SDN DINOYO", subjects: [
	  { id: "uji", name: "Uji Coba", url: "", enabled: true },
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: false },
	  { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: false },
	  { id: "indo", name: "Bahasa Indonesia", url: "", enabled: false },
	  { id: "jawa", name: "Bahasa Jawa", url: "", enabled: false },
	  { id: "ipas", name: "IPAS", url: "", enabled: false },
	  { id: "eng", name: "Bahasa Inggris", url: "", enabled: false },
	  { id: "pjok", name: "PJOK", url: "", enabled: false },
	  { id: "arab", name: "Bahasa Arab", url: "", enabled: false },
	  { id: "mat", name: "Matematika", url: "", enabled: false },
      { id: "seni", name: "Seni Budaya", url: "", enabled: false } ] },
    { id: "sdn-1-sidomulyo", name: "SDN 1 SIDOMULYO", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-2-sidomulyo", name: "SDN 2 SIDOMULYO", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-weduni", name: "SDN WEDUNI", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-sugihwaras", name: "SDN SUGIHWARAS", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-sidobinangun", name: "SDN SIDOBINANGUN", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-1-rejotengah", name: "SDN 1 REJOTENGAH", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-dlanggu", name: "SDN DLANGGU", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-rejosari", name: "SDN REJOSARI", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-3-deketkulon", name: "SDN 3 DEKETKULON", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-2-pandanpancur", name: "SDN 2 PANDANPANCUR", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true } ,
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-3-pandanpancur", name: "SDN 3 PANDANPANCUR", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true } ,
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-deketwetan", name: "SDN DEKETWETAN", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-babatagung", name: "SDN BABATAGUNG", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-1-srirande", name: "SDN 1 SRIRANDE", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-2-srirande", name: "SDN 2 SRIRANDE", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-tukkerto", name: "SDN TUKKERTO", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] },
    { id: "sdn-2-rejotengah", name: "SDN 2 REJOTENGAH", subjects: [
      { id: "agama", name: "Pendidikan Agama", url: "", enabled: true },
      { id: "pancasila", name: "Pendidikan Pancasila", url: "", enabled: true } ] }
  ]
};
