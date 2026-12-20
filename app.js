const tiket = document.querySelector('.tiket');

function hitungTotal() {
    let total = 0;
    for (const isian of tiket.querySelectorAll('input')) total += isian.value * isian.dataset.harga;
    tiket.total.value = tiket.checkValidity() ? `Rp${total.toLocaleString('id-ID')}` : '-';
}

tiket.addEventListener('input', hitungTotal);
hitungTotal();
