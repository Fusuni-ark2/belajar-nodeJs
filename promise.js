const pembelian = new Promise((resolve, reject) => {

    const berhasil = false;

    if (berhasil) {
        resolve("Pembelian berhasil!");
    } else {
        reject("Uang lu Kurang!");
    }

});

pembelian
    .then((hasil) => {
        console.log(hasil);
    })
    .catch((error) => {
        console.log(error);
    });