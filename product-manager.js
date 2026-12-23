const fs = require("fs").promises;

// READ: membaca data produk
async function bacaProduk() {
    try {
        const data = await fs.readFile("product.json", "utf8");

        const products = JSON.parse(data);

        return products;

    } catch (error) {
        console.log("Gagal membaca produk:", error.message);
        return [];
    }
}

// Menampilkan produk
async function tampilkanProduk() {
    const products = await bacaProduk();

    console.log("=== DATA PRODUK ===");

    products.forEach((product) => {
        console.log(`ID: ${product.id}`);
        console.log(`Nama: ${product.nama}`);
        console.log(`Harga: ${product.harga}`);
        console.log(`Stok: ${product.stok}`);
        console.log("-------------------");
    });
}

// CREATE: menambahkan produk
async function tambahProduk(produkBaru) {
    try {
        const products = await bacaProduk();

        products.push(produkBaru);

        await fs.writeFile(
            "product.json",
            JSON.stringify(products, null, 4)
        );

        console.log("Produk berhasil ditambahkan!");

    } catch (error) {
        console.log("Gagal menambahkan produk:", error.message);
    }
}

async function jalankanProgram() {
    await tambahProduk({
        id: 4,
        nama: "Kopi",
        harga: 12000,
        stok: 25
    });

    await tampilkanProduk();
}

// UPDATE: mengubah stok produk
async function ubahStok(id, stokBaru) {
    try {
        const products = await bacaProduk();

        const product = products.find(
            (item) => item.id === id
        );

        if (!product) {
            console.log("Produk tidak ditemukan!");
            return;
        }

        product.stok = stokBaru;

        await fs.writeFile(
            "product.json",
            JSON.stringify(products, null, 4)
        );

        console.log("Stok berhasil diperbarui!");

    } catch (error) {
        console.log("Gagal mengubah stok:", error.message);
    }
}

async function jalankanProgram() {
    await ubahStok(4, 50);

    await tampilkanProduk();
}

// DELETE: menghapus produk berdasarkan ID
async function hapusProduk(id) {
    try {
        const products = await bacaProduk();

        const index = products.findIndex(
            (product) => product.id === id
        );

        if (index === -1) {
            console.log("Produk tidak ditemukan!");
            return;
        }

        const produkDihapus = products.splice(index, 1);

        await fs.writeFile(
            "product.json",
            JSON.stringify(products, null, 4)
        );

        console.log(
            `Produk ${produkDihapus[0].nama} berhasil dihapus!`
        );

    } catch (error) {
        console.log("Gagal menghapus produk:", error.message);
    }
}

async function jalankanProgram() {
    await hapusProduk(3);

    await tampilkanProduk();
}

jalankanProgram();