const fs = require("fs").promises;

// READ: membaca data produk
async function bacaProduk() {
    try {
        const data = await fs.readFile("product.json", "utf8");
        return JSON.parse(data);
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
        // Cari ID terbesar
        const idTerbesar = products.reduce((max, item) => {
            return item.id > max ? item.id : max;
        }, 0);

        // Buat ID otomatis
        produkBaru.id = idTerbesar + 1;
        products.push(produkBaru);

        // Atur ulang seluruh ID
        products.forEach((item, index) => {
            item.id = index + 1;
        });
        
        products.sort((a, b) => a.id - b.id); 
        
        await fs.writeFile(
            "product.json",
            JSON.stringify(products, null, 4)
        );

        console.log("Produk berhasil ditambahkan!");
    } catch (error) {
        console.log("Gagal menambahkan produk:", error.message);
    }
}

// UPDATE: mengubah stok
async function ubahStok(id, stokBaru) {
    try {
        const products = await bacaProduk();

        const product = products.find((item) => item.id === id);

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

// DELETE: menghapus produk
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

        console.log(`Produk ${produkDihapus[0].nama} berhasil dihapus!`);
    } catch (error) {
        console.log("Gagal menghapus produk:", error.message);
    }
}

// Memilih operasi CRUD
async function jalankanProgram(pilihan) {
    if (pilihan === "tambah") {
        await tambahProduk({
            nama: "ayam goreng",
            harga: 15000,
            stok: 10    
        });

    } else if (pilihan === "update") {
        await ubahStok(4, 50);

    } else if (pilihan === "hapus") {
        await hapusProduk(3);

    } else if (pilihan === "read") {
        await tampilkanProduk();

    } else {
        console.log("Pilihan tidak tersedia!");
        return;
    }

    if (pilihan !== "read") {
        await tampilkanProduk();
    }
}

// Pilih operasi di sini
jalankanProgram("tambah");