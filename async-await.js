const berhasil = false;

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

async function jalankanPembelian() {
    try {
        const hasil = await prosesPembelian();
        console.log(hasil);
    } catch (error) {
        console.log(error);
    }
}

jalankanPembelian();