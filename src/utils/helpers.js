export function hitungSelisihHari(tanggalAwal, tanggalAkhir) {
  const waktuAwal = new Date(tanggalAwal);
  const waktuAkhir = new Date(tanggalAkhir);
  const selisihMilidetik = waktuAkhir - waktuAwal;
  const satuHariMs = 1000 * 60 * 60 * 24;

  return Math.round(selisihMilidetik / satuHariMs);
}

export function buatPesanSelesai(tanggalMulai, targetHari) {
  const hariIni = new Date().toISOString().split('T')[0];
  let hariAktual = hitungSelisihHari(tanggalMulai, hariIni);

  if (hariAktual < 1) {
    hariAktual = 1;
  }

  if (hariAktual < targetHari) {
    return 'Bacaan selesai dalam ' + hariAktual + ' hari kurang dari target ' + targetHari + ' hari';
  } else if (hariAktual > targetHari) {
    return 'Bacaan selesai dalam ' + hariAktual + ' hari lebih dari target ' + targetHari + ' hari';
  } else {
    return 'Bacaan selesai tepat waktu dalam ' + hariAktual + ' hari sesuai target ' + targetHari + ' hari';
  }
}