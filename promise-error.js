function ambilProduk() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Produk berhasil diambil");
            resolve("Data Produk");
        }, 1000);
    });
}

function ambilPelanggan() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Gagal mengambil data pelanggan!");
        }, 2000);
    });
}

function ambilTransaksi() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Transaksi berhasil diambil");
            resolve("Data Transaksi");
        }, 3000);
    });
}

async function tampilkanData() {
    try {
        const hasil = await Promise.all([
            ambilProduk(),
            ambilPelanggan(),
            ambilTransaksi()
        ]);

        console.log(hasil);

    } catch (error) {
        console.log("Terjadi kesalahan:", error);
    }
}

tampilkanData();