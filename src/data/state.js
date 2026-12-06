export let daftarBuku = [];

export function tambahDataBuku(bukuBaru) {
  daftarBuku.push(bukuBaru);
}

export function editDataBuku(index, bukuUpdate) {
  daftarBuku[index] = bukuUpdate;
}

export function hapusDataBuku(index) {
  daftarBuku.splice(index, 1);
}

export function tandaiSelesai(index, pesanHasil) {
  daftarBuku[index].sudahSelesai = true;
  daftarBuku[index].pesanStatus = pesanHasil;
}