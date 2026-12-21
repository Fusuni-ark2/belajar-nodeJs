function ambilProduk() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data produk berhasil diambil");
        }, 2000);
    });
}

function ambilPelanggan() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data pelanggan berhasil diambil");
        }, 2000);
    });
}

function ambilTransaksi() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data transaksi berhasil diambil");
        }, 2000);
    });
}

async function tampilkanData() {
    console.time("Waktu proses");

    const [produk, pelanggan, transaksi] = await Promise.all([
        ambilProduk(),
        ambilPelanggan(),
        ambilTransaksi()
    ]);

    console.log(produk);
    console.log(pelanggan);
    console.log(transaksi);

    console.timeEnd("Waktu proses");
}

tampilkanData();