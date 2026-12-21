const fs = require("fs");
const product = [
 {
        "id": 1,
        "nama": "Beras",
        "harga": 15000,
        "stok": 20
    },
    {
        "id": 2,
        "nama": "Minyak Goreng",
        "harga": 18000,
        "stok": 15
    }, 
    {
        "id": 3,
        "nama": "Gula",
        "harga": 16000,
        "stok": 10
    }
]
fs.writeFile("product.json", JSON.stringify(product, null, 4), (err) => {  //writeFile digunakan untuk membuat file baru
    if (err) {
        console.log("Gagal membuat file:", err);
        return;
    }

    console.log("File berhasil dibuat!");

    fs.appendFile("catatan.txt", "\nMateri: Promise", (err) => { //appendFile digunakan untuk menambahkan data ke file yang sudah ada
        if (err) {
            console.log("Gagal menambahkan data:", err);
            return;
        }
        console.log("Data berhasil ditambahkan!");


        fs.readFile("catatan.txt", "utf8", (err, data) => { // "utf8" digunakan agar data yang dibaca berupa string, bukan buffer
            if (err) {
                console.log("Gagal membaca file:", err);
                return;
            }

            console.log("=== ISI CATATAN ===");
            console.log(data);

            // fs.unlink("catatan.txt", (err) => {   //unlink digunakan untuk menghapus file
            //     if (err) {
            //         console.log("Gagal menghapus file:", err);
            //         return;
            //     }

            //     console.log("File berhasil dihapus!");
            // });
        });
    });
});