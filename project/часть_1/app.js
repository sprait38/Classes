// app.js
import { Delivery } from './Delivery.js';

// Массив доставок
const deliveryArr = [
    new Delivery("Ольга", "ул. Вымыслов, д. 12", 8),
    new Delivery("Дмитрий", "ул. Задачная, д. 7", 3),
    new Delivery("Оля", "ул. Ткачей, д. 43", 11)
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
    
    // Добавляем статистику
    showStatistics();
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

    statsContainer.innerHTML = `
        <h3>Статистика:</h3>
        <p>Всего доставок: ${totalDeliveries}</p>
        <p>Выполнено: ${completedDeliveries}</p>
        <p>Общее расстояние: ${totalDistance} км</p>
    `;
}

// Обновляем статистику при изменении любой доставки
document.addEventListener('delivery-updated', showStatistics);

// Инициализируем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', initApp);