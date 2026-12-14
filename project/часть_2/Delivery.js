// Delivery.js
export class Delivery {
    constructor(name, address, distance, status = 'delivery') {
        this._name = name;
        this._address = address;
        this._distance = distance;
        this._status = status; // delivery, delivered, canceled
        this._completed = status === 'delivered';
    }

    // Геттеры
    get name() {
        return this._name;
    }

    get address() {
        return this._address;
    }

    get distance() {
        return this._distance;
    }

    get completed() {
        return this._completed;
    }

    get status() {
        return this._status;
    }

    // Сеттеры
    set name(value) {
        this._name = value;
        this.updateCard();
    }

    set address(value) {
        this._address = value;
        this.updateCard();
    }

    set distance(value) {
        this._distance = value;
        this.updateCard();
    }

    set completed(value) {
        this._completed = Boolean(value);
        if (this._completed) {
            this._status = 'delivered';
        } else if (this._status === 'delivered') {
            this._status = 'delivery';
        }
        this.updateCard();
    }

    set status(value) {
        this._status = value;
        this._completed = value === 'delivered';
        this.updateCard();
    }

    // Создание DOM-элемента карточки
    createCard() {
        // Создаем контейнер карточки
        this.card = document.createElement('div');
        this.card.className = 'delivery-card';
        
        // Добавляем класс в зависимости от статуса
        this.card.classList.add(`status-${this._status}`);
        this.card.classList.toggle('completed', this._completed);

        // Создаем элементы карточки
        const nameElement = document.createElement('h3');
        nameElement.className = 'delivery-name';
        nameElement.textContent = this._name;

        const addressElement = document.createElement('p');
        addressElement.className = 'delivery-address';
        addressElement.textContent = this._address;

        const distanceElement = document.createElement('p');
        distanceElement.className = 'delivery-distance';
        distanceElement.textContent = `${this._distance} км`;

        // Создаем элемент статуса
        const statusElement = document.createElement('p');
        statusElement.className = 'delivery-status';
        statusElement.textContent = this.getStatusText();
        statusElement.style.fontWeight = 'bold';

        // Создаем кнопку выполнения
        const completeButton = document.createElement('button');
        completeButton.className = 'complete-btn';
        completeButton.textContent = this._completed ? '✓ Выполнено' : 'Отметить выполненным';
        completeButton.addEventListener('click', () => {
            this.completed = !this._completed;
        });

        // Добавляем элементы в карточку
        this.card.appendChild(nameElement);
        this.card.appendChild(addressElement);
        this.card.appendChild(distanceElement);
        this.card.appendChild(statusElement);
        this.card.appendChild(completeButton);

        return this.card;
    }

    // Метод для получения текста статуса
    getStatusText() {
        const statusMap = {
            'delivery': 'Доставляется',
            'delivered': 'Доставлен',
            'canceled': 'Отменён'
        };
        return statusMap[this._status] || this._status;
    }

    // Обновление карточки
    updateCard() {
        if (!this.card) return;

        // Обновляем классы статуса и выполнения
        this.card.classList.remove('status-delivery', 'status-delivered', 'status-canceled');
        this.card.classList.add(`status-${this._status}`);
        this.card.classList.toggle('completed', this._completed);

        // Обновляем текстовые данные
        const nameElement = this.card.querySelector('.delivery-name');
        if (nameElement) nameElement.textContent = this._name;

        const addressElement = this.card.querySelector('.delivery-address');
        if (addressElement) addressElement.textContent = this._address;

        const distanceElement = this.card.querySelector('.delivery-distance');
        if (distanceElement) distanceElement.textContent = `${this._distance} км`;

        // Обновляем статус в карточке
        const statusElement = this.card.querySelector('.delivery-status');
        if (statusElement) {
            statusElement.textContent = this.getStatusText();
        }

        // Обновляем кнопку
        const button = this.card.querySelector('.complete-btn');
        if (button) {
            button.textContent = this._completed ? '✓ Выполнено' : 'Отметить выполненным';
        }

        // Сообщаем приложению об изменении доставки (для обновления статистики)
        document.dispatchEvent(new CustomEvent('delivery-updated'));
    }
}