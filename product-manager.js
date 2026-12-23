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

jalankanProgram();