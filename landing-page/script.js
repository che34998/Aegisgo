// 1. 初始化地圖
function initMap() {
    // 設定地圖中心點 (台北市)
    const map = L.map('map-mockup', {
        zoomControl: false, // 隱藏縮放控制項以符合手機介面
        attributionControl: false // 隱藏版權資訊以符合簡潔介面
    }).setView([25.0330, 121.5654], 13);

    // 加入 OpenStreetMap 圖層
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    // 加入預設標記
    const marker = L.marker([25.0330, 121.5654]).addTo(map);
    marker.bindPopup("<b>AegisGo</b><br>正在守護您的安全。").openPopup();

    // 模擬一些安全區域 (綠色圓圈)
    L.circle([25.0380, 121.5600], {
        color: '#22c55e',
        fillColor: '#22c55e',
        fillOpacity: 0.2,
        radius: 300
    }).addTo(map);

    // 模擬一些風險區域 (紅色圓圈)
    L.circle([25.0280, 121.5700], {
        color: '#ef4444',
        fillColor: '#ef4444',
        fillOpacity: 0.2,
        radius: 400
    }).addTo(map);
}

// 2. 歡迎訊息
function welcomeMessage() {
    alert("歡迎使用 AegisGo！我們即將推出 iOS 與 Android 版本，敬請期待。");
}

// 3. 深色模式切換
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // 檢查本地儲存的主題設定
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌓';
        }
    });
}

// 4. 表單提交模擬
function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("訊息已送出！我們會盡快與您聯繫。");
            form.reset();
        });
    }
}

// 當 DOM 載入完成後執行
document.addEventListener('DOMContentLoaded', () => {
    initMap();
    initThemeToggle();
    initContactForm();
});
