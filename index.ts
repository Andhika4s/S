

//soal 1 Daftar Buku Berdasarkan Kategori
//Soal 2 Total Nilai Gudang
//soal 3 Tambahkan Stok untuk Penjualan Terbesar
//soal 4 Konversi ke Format Ringkas
//soal 5 Menampilkan semua judul buku


interface book {
  id: number;
  judul: string;
  kategori: string;
  harga: number;
  stok: number;
}

const books: book[] = [
  { id: 1,judul: "TS Dasar",kategori: "Pemrograman", harga: 150000,stok: 10,},
  { id: 2, judul: "NestJS Lanjutan", kategori: "Web", harga: 200000, stok: 5 },
  {id: 3,judul: "Data Structures", kategori: "Ilmu Komputer",harga: 180000, stok: 8,},
];

// Soal 1
function byCategory(category: string): book[] {
  return books.filter((book) => book.kategori === category);
}
console.log("Buku kategori Web:" + byCategory("Web"));


// Soal 2
const totalGudang = books.map((book) => ({
    ...book,
    total:book.harga * book.stok
}));
console.log("Total nilai gudang:" + totalGudang);

//soal 3
const maxStok = Math.max(...books.map((book) => book.stok));
const findBook = books.find((book) => book.stok === maxStok);
if (findBook) {
  findBook.stok += 10; 
}
console.log("Stok buku dengan penjualan terbesar setelah penambahan:", findBook);

//soal 4
const formatSingkat = books.map(book => 
  book.judul + " — Rp" + book.harga + " (Stok: " + book.stok + ")"
);


//soal 5
 books.forEach(book => {
    console.log("-" + "Judul Buku : " + book.judul);
 });





