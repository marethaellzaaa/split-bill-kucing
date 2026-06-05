function hitungBill(){

    let totalText =
        document.getElementById("bill").value;

    let orang =
        Number(document.getElementById("people").value);

    let total =
        Number(totalText.replace(/\D/g, ""));

    if(total <= 0 || orang <= 0){

        document.getElementById("hasil").innerText =
        "Isi semua kolom dulu!";

        document.getElementById("saran").innerText =
        "";

        return;
    }

    let hasilAsli = total / orang;

    let hasilTampil =
        Math.round(hasilAsli);

    let saranTransfer =
    Math.ceil(hasilAsli / 500) * 500;

    document.getElementById("hasil").innerText =
        "💸 Per Orang: Rp " +
        hasilTampil.toLocaleString("id-ID");

    document.getElementById("saran").innerText =
        "✨ Biar gampang bayar: Rp " +
        saranTransfer.toLocaleString("id-ID") +
        " per orang";
}