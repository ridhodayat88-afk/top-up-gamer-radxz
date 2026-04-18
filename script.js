let countdownTimer; // Variabel global untuk timer

document.addEventListener('DOMContentLoaded', () => {
    // 1. Logika Slider Banner
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    if (slider && slides.length > 0) {
        let counter = 0;
        setInterval(() => {
            counter++;
            if (counter >= slides.length) counter = 0;
            slider.style.transform = `translateX(${-100 * counter}%)`;
        }, 4000);
    }

    // 2. OTOMATISASI: Langsung pilih Free Fire saat web dibuka
    const ffGame = document.getElementById('game-ff');
    if (ffGame) {
        selectGame('ff', ffGame);
    }
});

// Fungsi Pilih Game
function selectGame(gameType, element) {
    document.querySelectorAll('.game-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');

    const contentFF = document.getElementById('content-ff');
    const bannerFF = document.getElementById('banner-ff-aman');
    const contentOther = document.getElementById('content-other');

    if (gameType === 'ff') {
        if(contentFF) contentFF.style.display = 'block';
        if(bannerFF) bannerFF.style.display = 'block';
        if(contentOther) contentOther.style.display = 'none';
    } else {
        if(contentFF) contentFF.style.display = 'none';
        if(bannerFF) bannerFF.style.display = 'none';
        if(contentOther) contentOther.style.display = 'block';
    }
}

// Fungsi Ganti Tab (Pembelian vs Redeem)
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const selectedTab = document.getElementById('tab-' + tabName);
    const selectedBtn = document.getElementById('btn-' + tabName);

    if (selectedTab && selectedBtn) {
        selectedTab.classList.add('active');
        selectedBtn.classList.add('active');
    }
}

// Fungsi Update Harga Otomatis
function selectNominal(el) {
    document.querySelectorAll('.nominal-item, .special-card').forEach(item => {
        item.classList.remove('active');
    });
    el.classList.add('active');

    const currentPrice = el.getAttribute('data-price');
    document.querySelectorAll('.price-display').forEach(display => {
        display.innerText = currentPrice;
    });
}

// Fungsi Pilih Metode Pembayaran
function selectPayment(el) {
    document.querySelectorAll('.payment-item').forEach(item => {
        item.classList.remove('active');
    });
    el.classList.add('active');
}

// Timer 5 Menit
function startTimer(duration, display) {
    let timer = duration, minutes, seconds;
    clearInterval(countdownTimer);

    countdownTimer = setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = "Sisa waktu: " + minutes + ":" + seconds;

        if (--timer < 0) {
            clearInterval(countdownTimer);
            alert("Waktu pembayaran habis. Silahkan pesan ulang.");
            closeModal();
        }
    }, 1000);
}

// Tahap 1: Munculkan Pop-up Konfirmasi Detail
function processOrder() {
    const id = document.getElementById('player-id').value;
    const nominalEl = document.querySelector('.nominal-item.active, .special-card.active');
    const paymentEl = document.querySelector('.payment-item.active');

    if (!id || !nominalEl || !paymentEl) {
        alert("Lengkapi Player ID, Nominal, dan Metode Pembayaran!");
        return;
    }

    const nominalText = nominalEl.innerText;
    const price = paymentEl.querySelector('.price-display').innerText;
    const method = paymentEl.querySelector('img').alt;

    // Simulasi Bonus 25% sesuai tampilan KiosGamer
    const valAwal = parseInt(nominalText.replace(/\D/g, ''));
    const valBonus = Math.floor(valAwal * 0.25);
    
    document.getElementById('modal-nominal').innerText = `💎 ${valAwal + valBonus}`;
    document.getElementById('modal-awal').innerText = `💎 ${valAwal}`;
    document.getElementById('modal-bonus').innerText = `💎 ${valBonus}`;
    document.getElementById('modal-harga').innerText = price;
    document.getElementById('modal-metode').innerText = method;
    document.getElementById('modal-akun').innerText = `ID: ${id}`;

    // Reset view modal
    document.getElementById('transfer-instruction').style.display = 'none';
    const btn = document.getElementById('btn-main-action');
    btn.innerText = "Lanjutkan ke Pembayaran";
    btn.style.backgroundColor = "#ed1c24";
    btn.onclick = function() { showTransferStep(); };

    document.getElementById('paymentModal').style.display = 'flex';
    startTimer(300, document.querySelector('#timer-display'));
}

// Tahap 2: Munculkan Instruksi Transfer (QRIS/DANA)
function showTransferStep() {
    const method = document.getElementById('modal-metode').innerText.toLowerCase();
    const inst = document.getElementById('transfer-instruction');
    const qris = document.getElementById('qris-box');
    const dana = document.getElementById('dana-box');

    inst.style.display = 'block';
    if (method.includes('dana')) {
        dana.style.display = 'block';
        qris.style.display = 'none';
    } else {
        qris.style.display = 'block';
        dana.style.display = 'none';
    }

    const btn = document.getElementById('btn-main-action');
    btn.innerText = "Saya Sudah Transfer (Kirim Bukti)";
    btn.style.backgroundColor = "#25d366"; // Hijau WA
    btn.onclick = function() { sendToWA(); };
}

function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
    clearInterval(countdownTimer);
}

// Tahap 3: Kirim Data ke WhatsApp
function sendToWA() {
    const id = document.getElementById('player-id').value;
    const nominal = document.getElementById('modal-nominal').innerText;
    const harga = document.getElementById('modal-harga').innerText;
    const metode = document.getElementById('modal-metode').innerText;

    const waNumber = "62895351749692"; 
    const message = `*KONFIRMASI PEMBAYARAN RADXZ OFFICIAL*\n` +
                    `------------------------------------------\n` +
                    `Status: *SUDAH TRANSFER*\n` +
                    `ID Player: ${id}\n` +
                    `Order: ${nominal}\n` +
                    `Total Harga: ${harga}\n` +
                    `Metode: ${metode}\n` +
                    `------------------------------------------\n` +
                    `Mohon segera diproses ya Bang Radxz!`;

    clearInterval(countdownTimer);
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    
    setTimeout(() => { closeModal(); }, 1000);
}
function cekIdFf() {
    const id = document.getElementById('player-id').value;
    const apiId = "e7svLT7x"; // ID VIP Reseller kamu
    const apiKey = "GPEBNPJP89K21UvWFuhcWtPtvkcktXyywufZyn5MHBSCbLxaCiSIeKNbgu6eb7RB"; // Key kamu

    if (id.length < 5) {
        alert("Silahkan masukkan Player ID dengan benar!");
        return;
    }

    const btn = document.getElementById('btn-cek-id');
    const display = document.getElementById('nickname-display');

    // Tampilan saat loading
    btn.innerText = "Checking...";
    btn.disabled = true;
    display.style.display = "block";
    display.style.color = "#888";
    display.innerText = "Menghubungkan ke server Garena...";

    // Mengirim permintaan ke API VIP Reseller
    fetch('https://vip-reseller.co.id/api/game-feature', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
            'key': apiKey,
            'sign': apiId,
            'type': 'get-nickname',
            'game': 'free-fire',
            'target': id
        })
    })
    .then(response => response.json())
    .then(data => {
        btn.innerText = "Cek ID";
        btn.disabled = false;

        if (data.status === true) {
            // Jika ID Ditemukan
            nicknameDitemukan = data.data; 
            display.style.color = "#25d366";
            display.innerText = "Nickname: " + nicknameDitemukan;
            
            // Masukkan nama ke modal konfirmasi
            document.getElementById('modal-akun').innerText = nicknameDitemukan;
        } else {
            // Jika ID Tidak Ditemukan
            nicknameDitemukan = "";
            display.style.color = "#ed1c24";
            display.innerText = "ID Tidak Ditemukan! Periksa kembali.";
        }
    })
    .catch(error => {
        btn.innerText = "Cek ID";
        btn.disabled = false;
        console.error('Error:', error);
        alert("Gagal terhubung ke API. Pastikan saldo VIP Reseller kamu mencukupi.");
    });
}