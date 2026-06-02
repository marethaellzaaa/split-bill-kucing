function hitungBill(){

    let total = Number(document.getElementById("bill").value);

    let orang = Number(document.getElementById("people").value);

    if(total <= 0 || orang <= 0){

        document.getElementById("hasil").innerText =
        "⚠️ Isi semua kolom dulu!";

        return;
    }

    let hasil = Math.round(total / orang);

    document.getElementById("hasil").innerText =
        `💸 Per Orang: Rp ${hasil.toLocaleString("id-ID")}`;
}