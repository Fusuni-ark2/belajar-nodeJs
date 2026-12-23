const fs = require("fs");

fs.readFile("product.json", "utf8", (err, data) => {
    if (err) {
        console.log("Gagal membaca produk:", err);
        return;
    }

    const products = JSON.parse(data);

    console.log("=== DATA PRODUK ===");
    console.log(products);
});