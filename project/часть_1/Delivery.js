// Delivery.js
export class Delivery {
    constructor(name, address, distance) {
        this._name = name;
        this._address = address;
        this._distance = distance;
        this._completed = false;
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
        this._completed = value;
        this.updateCard();
    }

    // Создание DOM-элемента карточки
    createCard() {
        // Создаем контейнер карточки
        this.card = document.createElement('div');
        this.card.className = 'delivery-card';
        
        // Если доставка выполнена, добавляем класс
        if (this._completed) {
            this.card.classList.add('completed');
        }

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
        this.card.appendChild(completeButton);

        return this.card;
    }

    // Обновление карточки
    updateCard() {
        if (!this.card) return;

        // Обновляем текстовые данные
        const nameElement = this.card.querySelector('.delivery-name');
        if (nameElement) nameElement.textContent = this._name;

        const addressElement = this.card.querySelector('.delivery-address');
        if (addressElement) addressElement.textContent = this._address;

        const distanceElement = this.card.querySelector('.delivery-distance');
        if (distanceElement) distanceElement.textContent = `${this._distance} км`;

        // Обновляем состояние карточки
        if (this._completed) {
            this.card.classList.add('completed');
        } else {
            this.card.classList.remove('completed');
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