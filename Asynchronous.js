// console.log("Pertama");
// //console.log yang tanpa setTimeout akan jalan lebih dulu sesuai urutan code 

// setTimeout(() => {
//     console.log("keempat");
// }, 2000); //yang mengantri
//     console.log("kedua"); 

// setTimeout(() => {
//     console.log("kelima");
// }, 4000); //yang mengantri
//     console.log("ketiga");

function prosesPembelian(callback) {
    console.log("Memproses pembelian...");

    setTimeout(() => {
    callback("Husni");
}, 2000);
}

function PembelianSelesai(namaPembeli) {
    console.log(`Pembelian ${namaPembeli} Berhasil!`);
}

prosesPembelian(PembelianSelesai);