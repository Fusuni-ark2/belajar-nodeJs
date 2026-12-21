const tampilkanUser = require("./user");
console.log("=== DATA PENGGUNA ===");
tampilkanUser();

const dataProduk = require("./product");
console.log("=== PRODUK SEBELUM DITAMBAHKAN ===");
console.log(dataProduk.products);

// Tambahkan produk
dataProduk.tambahProduk({
    id: 12,
    nama: "cappucino",
    harga: 25000,
    stok: 20
});

console.log("=== PRODUK SETELAH DITAMBAHKAN ===");
console.log(dataProduk.products);

console.log("\n=== SEBELUM DELETE ===");
console.log(dataProduk.products);
const berhasil = dataProduk.hapusProduk(10);

if (berhasil) {
    console.log("Produk berhasil dihapus!");
} else {
    console.log("Produk tidak ditemukan!");
}
console.log("\n=== SETELAH DELETE ===");
console.log(dataProduk.products);


//update stock
console.log("\n=== UPDATE STOK PRODUK ===");

const hasil = dataProduk.ubahStok(1, 99);

if (hasil) {
    console.log("Stok berhasil diperbarui!");
} else {
    console.log("Produk tidak ditemukan!");
}

console.log(dataProduk.cariProduk(2));