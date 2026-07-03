// 1. Animasi Latar Belakang Candlestick Chart (Kustom Canvas)
const canvas = document.getElementById('chart-bg');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initCandles();
});

let candles = [];
const candleWidth = 12;  /* Lebar batang candle */
const gap = 8;           /* Jarak antar candle */
const totalCandles = Math.ceil(width / (candleWidth + gap)) + 2;

function initCandles() {
    candles = [];
    let currentPrice = height * 0.55; // Mengatur posisi default di area tengah layar

    for (let i = 0; i < totalCandles; i++) {
        const isBull = Math.random() > 0.48; 
        const bodyHeight = Math.random() * 40 + 10;
        
        let open, close;
        if (isBull) {
            close = currentPrice - Math.random() * 20;
            open = close + bodyHeight;
        } else {
            open = currentPrice - Math.random() * 20;
            close = open + bodyHeight;
        }

        const high = Math.min(open, close) - Math.random() * 15;
        const low = Math.max(open, close) + Math.random() * 15;

        candles.push({
            x: i * (candleWidth + gap),
            open: open,
            close: close,
            high: high,
            low: low,
            isBull: isBull,
            targetOpen: open,
            targetClose: close,
            targetHigh: high,
            targetLow: low,
            speed: Math.random() * 0.02 + 0.01
        });

        currentPrice = close;
        // Menjaga batasan candle agar tidak keluar batas atas dan bawah layar
        if (currentPrice < height * 0.25) currentPrice += 120;
        if (currentPrice > height * 0.75) currentPrice -= 120;
    }
}

function updateAndDrawCandles() {
    ctx.clearRect(0, 0, width, height);

    candles.forEach((c) => {
        // Logika Lerp untuk pergerakan naik turun yang halus secara acak
        if (Math.abs(c.open - c.targetOpen) < 1) {
            const range = 40; 
            const change = (Math.random() - 0.5) * range;
            c.targetOpen += change;
            c.targetClose += change;
            c.targetHigh += change;
            c.targetLow += change;
        }

        c.open += (c.targetOpen - c.open) * c.speed;
        c.close += (c.targetClose - c.close) * c.speed;
        c.high += (c.targetHigh - c.high) * c.speed;
        c.low += (c.targetLow - c.low) * c.speed;

        // Skema Warna Monokrom Terang-Redup (Tidak silau, ramah di mata)
        // Bullish (Naik) = Putih transparan halus
        // Bearish (Turun) = Abu-abu/Hitam transparan tipis dengan border
        const strokeColor = c.isBull ? 'rgba(255, 255, 255, 0.12)' : 'rgba(120, 120, 120, 0.15)';
        const fillColor = c.isBull ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.4)';

        ctx.strokeStyle = strokeColor;
        ctx.fillStyle = fillColor;
        ctx.lineWidth = 1.5;

        // Menggambar Sumbu (Wick)
        ctx.beginPath();
        ctx.moveTo(c.x + candleWidth / 2, c.high);
        ctx.lineTo(c.x + candleWidth / 2, c.low);
        ctx.stroke();

        // Menggambar Batang (Body)
        const top = Math.min(c.open, c.close);
        const h = Math.abs(c.open - c.close);
        ctx.fillRect(c.x, top, candleWidth, h);
        ctx.strokeRect(c.x, top, candleWidth, h);
    });

    requestAnimationFrame(updateAndDrawCandles);
}

// Jalankan fungsi pembuatan chart
initCandles();
updateAndDrawCandles();


// 2. Animasi Muncul (Reveal) saat Loading
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('active');
        }, 200 * index);
    });
});


// 3. Efek Click Feedback Khusus Tombol Kapsul
const buttons = document.querySelectorAll('.glass-btn');
buttons.forEach(btn => {
    btn.addEventListener('mousedown', () => {
        btn.style.transform = "scale(0.96) translateY(0px)";
    });
    btn.addEventListener('mouseup', () => {
        btn.style.transform = "translateY(-3px) scale(1.0)";
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = "translateY(0px) scale(1.0)";
    });
});
