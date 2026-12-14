import { EditDelivery } from './EditDelivery.js';

// Массив доставок
const deliveryArr = [
    new EditDelivery("Ольга", "ул. Вымыслов, д. 12", 8, "delivery"),
    new EditDelivery("Дмитрий", "ул. Задачная, д. 7", 3, "delivered"),
    new EditDelivery("Оля", "ул. Ткачей, д. 43", 11, "canceled")
];

// Функция инициализации приложения
function initApp() {
    const appContainer = document.getElementById('app');
    const deliveriesContainer = document.getElementById('deliveries-container');

    // Заголовок
    const title = document.createElement('h1');
    title.textContent = 'Список доставок курьера';
    appContainer.insertBefore(title, deliveriesContainer);

    // Создаем карточки для каждой доставки
    deliveryArr.forEach(delivery => {
        const card = delivery.createCard();
        deliveriesContainer.appendChild(card);
    });

    // Добавляем кнопку для расчета общего расстояния
    addTotalDistanceButton();

    // Добавляем статистику
    showStatistics();
}

// Функция для добавления кнопки расчета общего расстояния
function addTotalDistanceButton() {
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'button-container';
    buttonContainer.style.marginBottom = '20px';
    buttonContainer.style.textAlign = 'center';

    const calculateButton = document.createElement('button');
    calculateButton.id = 'calculate-distance-btn';
    calculateButton.className = 'calculate-btn';
    calculateButton.textContent = 'Рассчитать общее расстояние';
    calculateButton.style.cssText = `
        background-color: #2c3e50;
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
        font-size: 16px;
        transition: background-color 0.3s;
    `;

    // Контейнер для отображения результата
    const resultContainer = document.createElement('div');
    resultContainer.id = 'total-distance-result';
    resultContainer.style.cssText = `
        margin-top: 15px;
        font-size: 18px;
        font-weight: bold;
        color: #2c3e50;
        min-height: 30px;
        padding: 10px;
        background-color: #ecf0f1;
        border-radius: 5px;
        display: none;
    `;

    // Обработчик клика на кнопку
    calculateButton.addEventListener('click', () => {
        // Вызываем статический метод для расчета общего расстояния
        const totalDistance = EditDelivery.getTotalDistance(deliveryArr);

        // Отображаем результат
        resultContainer.textContent = `Общее расстояние всех доставок (без отмененных): ${totalDistance} км`;
        resultContainer.style.display = 'block';
        resultContainer.style.backgroundColor = '#d5f4e6';
        resultContainer.style.border = '1px solid #27ae60';

        // Перезапускаем анимацию при повторном нажатии
        resultContainer.style.animation = 'none';
        void resultContainer.offsetWidth;
        resultContainer.style.animation = 'fadeIn 0.5s';
    });

    // Добавляем стиль для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .calculate-btn:hover {
            background-color: #34495e !important;
        }
    `;
    document.head.appendChild(style);

    buttonContainer.appendChild(calculateButton);
    buttonContainer.appendChild(resultContainer);

    // Вставляем кнопку после заголовка
    const title = document.querySelector('h1');
    title.parentNode.insertBefore(buttonContainer, title.nextSibling);
}

// Функция отображения статистики
function showStatistics() {
    let statsContainer = document.querySelector('.stats-container');
    if (!statsContainer) {
        statsContainer = document.createElement('div');
        statsContainer.className = 'stats-container';
        document.getElementById('app').appendChild(statsContainer);
    }

    const totalDeliveries = deliveryArr.length;
    const completedDeliveries = deliveryArr.filter(d => d.completed).length;
    const totalDistance = deliveryArr.reduce((sum, delivery) => sum + delivery.distance, 0);

    // Статистика по статусам
    const deliveryCount = deliveryArr.filter(d => d.status === 'delivery').length;
    const deliveredCount = deliveryArr.filter(d => d.status === 'delivered').length;
    const canceledCount = deliveryArr.filter(d => d.status === 'canceled').length;

    statsContainer.innerHTML = `
        <h3>Статистика:</h3>
        <p>Всего доставок: ${totalDeliveries}</p>
        <p>Выполнено: ${completedDeliveries}</p>
        <p>Общее расстояние: ${totalDistance} км</p>
        <p>Доставляются: ${deliveryCount}</p>
        <p>Доставлены: ${deliveredCount}</p>
        <p>Отменены: ${canceledCount}</p>
    `;
}

// Обновляем статистику и результат расчета при изменении любой доставки
document.addEventListener('delivery-updated', () => {
    showStatistics();

    const resultContainer = document.getElementById('total-distance-result');
    if (resultContainer && resultContainer.style.display === 'block') {
        const totalDistance = EditDelivery.getTotalDistance(deliveryArr);
        resultContainer.textContent = `Общее расстояние всех доставок (без отмененных): ${totalDistance} км`;
    }
});

// Инициализируем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', initApp);