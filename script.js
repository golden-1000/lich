// 1. Khai báo các thành phần lấy từ HTML
const monthYearElement = document.getElementById('month-year');
const daysElement = document.getElementById('calendar-days');
const calendarElement = document.getElementById('calendar'); 
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const inputMonth = document.getElementById('input-month');
const inputYear = document.getElementById('input-year');
const goBtn = document.getElementById('go-btn');

let currentDate = new Date();

// 2. Danh sách ảnh anime
const bgImages = ['anime1.jpg', 'anime2.jpg', 'anime3.jpg'];

// 3. Hàm cập nhật ô input
function updateInputs() {
    inputMonth.value = currentDate.getMonth() + 1;
    inputYear.value = currentDate.getFullYear();
}

// 4. Hàm vẽ lịch (Gộp tất cả logic vào đây)
function renderCalendar() {
    daysElement.innerHTML = ''; // Xóa lịch cũ

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Hiển thị Tháng/Năm lên tiêu đề và ô input
    monthYearElement.innerText = `Tháng ${month + 1} / ${year}`;
    updateInputs();

    // Đổi ảnh nền theo tháng
    const bgIndex = month % 3;
    if (calendarElement) {
        // Thêm các thuộc tính này để "đè" lỗi hiển thị
        calendarElement.style.backgroundImage = `url('${bgImages[bgIndex]}')`;
        calendarElement.style.backgroundSize = 'cover';
        calendarElement.style.backgroundRepeat = 'no-repeat';
        calendarElement.style.backgroundPosition = 'center';
    }
    // Tính toán ngày tháng
    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    // Tạo các ô trống
    for (let x = firstDayIndex; x > 0; x--) {
        const div = document.createElement('div');
        daysElement.appendChild(div);
    }

    // Vẽ các ngày trong tháng
    const today = new Date();
    for (let i = 1; i <= lastDay; i++) {
        const div = document.createElement('div');
        div.innerText = i;
        
        // Đánh dấu ngày hôm nay
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            div.classList.add('today'); 
            div.style.backgroundColor = '#ff4081'; // Màu hồng rực rỡ cho hợp anime
            div.style.color = 'white';
            div.style.fontWeight = 'bold';
            div.style.borderRadius = '50%';
            div.style.boxShadow = '0 0 10px #ff4081';
        }
        
        daysElement.appendChild(div);
    }
    
}

// 5. Sự kiện nút bấm chuyển tháng
prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// 6. Sự kiện nút "Go"
goBtn.addEventListener('click', () => {
    const m = parseInt(inputMonth.value);
    const y = parseInt(inputYear.value);

    if (m >= 1 && m <= 12 && y > 0) {
        currentDate = new Date(y, m - 1, 1);
        renderCalendar();
    } else {
        alert("Vui lòng nhập tháng (1-12) và năm hợp lệ!");
    }
});

// Chạy lần đầu tiên
renderCalendar();