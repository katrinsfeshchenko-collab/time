// Отримуємо елементи зі сторінки
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('start-continue');
const stopBtn = document.getElementById('stop');
// Змінні для зберігання часу
let hours = 0;
let minutes = 0;
let seconds = 0;
let timerInterval = null;
// Додаємо нуль перед числом
function formatTime(value) {
return value < 10 ? '0' + value : value;
}
// Головна функція оновлення часу
function updateTimer() {
seconds++;
if (seconds === 60) {
seconds = 0;
minutes++;
if (minutes === 60) {
minutes = 0;
hours++;
}
}
// Оновлюємо текст на сторінці
secondsEl.textContent = formatTime(seconds);
minutesEl.textContent = formatTime(minutes);
hoursEl.textContent = formatTime(hours);
}
// Кнопка "Старт" / "Продовжити"
startBtn.addEventListener('click', () => {
// Перевіряємо, чи таймер вже працює
if (timerInterval !== null) return;
// Запускаємо таймер
timerInterval = setInterval(updateTimer, 1000);
stopBtn.style.opacity = '0.5';
startBtn.style.opacity = '1';
});
// Кнопка "Стоп"
stopBtn.addEventListener('click', () => {
// Якщо таймер вже зупинений
if (timerInterval === null) return;
// Зупиняємо відлік часу
clearInterval(timerInterval);
timerInterval = null;
// Змінюємо вигляд кнопок
startBtn.style.opacity = '0.5';
stopBtn.style.opacity = '1';
startBtn.textContent = 'Продовжити';
});
