import { daftarBuku, tambahDataBuku, editDataBuku, hapusDataBuku, tandaiSelesai } from './data/state.js';
import { hitungSelisihHari, buatPesanSelesai } from './utils/helpers.js';
import { simulasiLoading } from './utils/asyncSim.js';
import { tampilkanDaftarBuku } from './ui/render.js';

const formBuku = document.querySelector('#form-buku');
const inputIndexEdit = document.querySelector('#index-edit');
const inputJudul = document.querySelector('#judul-buku');
const inputMulai = document.querySelector('#tanggal-mulai');
const inputTarget = document.querySelector('#tanggal-target');
const tombolSubmit = document.querySelector('#tombol-submit');
const listBuku = document.querySelector('#list-buku');

const perbaruiTampilan = () => {
  tampilkanDaftarBuku(listBuku, daftarBuku, klikSelesai, klikEdit, klikHapus);
};

const klikSelesai = (index) => {
  const buku = daftarBuku[index];
  const pesan = buatPesanSelesai(buku.mulai, buku.rangeHari);

  tandaiSelesai(index, pesan);
  perbaruiTampilan();
};

const klikEdit = (index) => {
  const buku = daftarBuku[index];

  inputIndexEdit.value = index;
  inputJudul.value = buku.judul;
  inputMulai.value = buku.mulai;
  inputTarget.value = buku.target;
  tombolSubmit.textContent = 'Simpan Edit';
};

const klikHapus = (index) => {
  hapusDataBuku(index);
  perbaruiTampilan();
};

formBuku.addEventListener('submit', async function (event) {
  event.preventDefault();

  const judul = inputJudul.value;
  const mulai = inputMulai.value;
  const target = inputTarget.value;
  const indexEdit = Number(inputIndexEdit.value);

  if (judul === '' || mulai === '' || target === '') {
    alert('Semua kolom wajib diisi!');
    return;
  }

  const selisihHari = hitungSelisihHari(mulai, target);

  if (selisihHari <= 0) {
    alert('Tanggal target harus lebih besar dari tanggal mulai!');
    return;
  }

  try {
    tombolSubmit.textContent = 'Menyimpan...';
    await simulasiLoading(300);

    const dataBuku = {
      judul: judul,
      mulai: mulai,
      target: target,
      rangeHari: selisihHari,
      sudahSelesai: false,
      pesanStatus: ''
    };

    if (indexEdit === -1) {
      tambahDataBuku(dataBuku);
    } else {
      editDataBuku(indexEdit, dataBuku);
      inputIndexEdit.value = '-1';
    }

    tombolSubmit.textContent = 'Submit';
    formBuku.reset();
    perbaruiTampilan();
  } catch (error) {
    alert('Terjadi kesalahan saat menyimpan data');
  }
});