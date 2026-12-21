// const Berhasil = true;

// function prosesPembelian() {
//     return new Promise((resolve, reject) => {

//         console.log("Memproses pembelian...");

//         setTimeout(() => {
//             if (Berhasil) {
//                 resolve("Pembelian berhasil!");
//             } else {
//                 reject("Uang lu Kurang!");
//             }
//         }, 2000);

//     });
// }

// prosesPembelian()
//     .then((hasil) => {
//         console.log(hasil);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// return;

const berhasil = true;

function prosesPembelian() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (berhasil) {
                resolve("Pembelian berhasil!");
            } else {
                reject("Uang lu Kurang!");
            }
        }, 1000);
    });
}

prosesPembelian()
    .then((hasil) => {
        console.log(hasil);
        return "Pesanan sedang disiapkan...";
    })
    .then((pesan) => {
        console.log(pesan);
        return "Pesanan siap dikirim!";
    })
    .then((diTerima) => {
        console.log(diTerima);
        return "Pesanan diterima pelanggan!";
    })
    .then((pesan) => {
        console.log(pesan);
    })
    .catch((error) => {
        console.log(error);
    });