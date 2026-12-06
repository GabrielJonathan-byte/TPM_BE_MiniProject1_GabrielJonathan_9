export function tampilkanDaftarBuku(wadahList, dataBuku, fungsiSelesai, fungsiEdit, fungsiHapus) {
  wadahList.textContent = '';

  for (let i = 0; i < dataBuku.length; i++) {
    const buku = dataBuku[i];

    const kotakBuku = document.createElement('div');

    const teksJudul = document.createElement('p');
    teksJudul.textContent = 'Judul Buku: ' + buku.judul;

    const teksTanggal = document.createElement('p');
    teksTanggal.textContent = 'Mulai: ' + buku.mulai + ' | Target: ' + buku.target;

    const teksRange = document.createElement('p');
    teksRange.textContent = 'Range Target: ' + buku.rangeHari + ' hari';

    const tombolSelesai = document.createElement('button');
    tombolSelesai.type = 'button';
    tombolSelesai.textContent = buku.sudahSelesai ? 'Sudah Selesai' : 'Selesai';
    tombolSelesai.disabled = buku.sudahSelesai;
    tombolSelesai.addEventListener('click', function () {
      fungsiSelesai(i);
    });

    const tombolEdit = document.createElement('button');
    tombolEdit.type = 'button';
    tombolEdit.textContent = 'Edit';
    tombolEdit.className = 'tombol-edit';
    tombolEdit.addEventListener('click', function () {
      fungsiEdit(i);
    });

    const tombolHapus = document.createElement('button');
    tombolHapus.type = 'button';
    tombolHapus.textContent = 'Hapus';
    tombolHapus.className = 'tombol-hapus';
    tombolHapus.addEventListener('click', function () {
      fungsiHapus(i);
    });

    const teksHasil = document.createElement('p');
    teksHasil.textContent = buku.pesanStatus;

    const garis = document.createElement('hr');

    kotakBuku.appendChild(teksJudul);
    kotakBuku.appendChild(teksTanggal);
    kotakBuku.appendChild(teksRange);
    kotakBuku.appendChild(tombolSelesai);
    kotakBuku.appendChild(tombolEdit);
    kotakBuku.appendChild(tombolHapus);
    kotakBuku.appendChild(teksHasil);
    kotakBuku.appendChild(garis);

    wadahList.appendChild(kotakBuku);
  }
}