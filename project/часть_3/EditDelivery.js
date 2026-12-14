import { Delivery } from './Delivery.js';

export class EditDelivery extends Delivery {
    constructor(name, address, distance, status = 'delivery') {
        super(name, address, distance, status);
    }

    // Статический метод для расчета суммарного расстояния всех доставок
    static getTotalDistance(deliveries) {
        // Фильтруем доставки, исключая отмененные (статус 'canceled')
        const validDeliveries = deliveries.filter(delivery => delivery.status !== 'canceled');

        // Суммируем расстояния всех валидных доставок
        const totalDistance = validDeliveries.reduce((sum, delivery) => {
            return sum + delivery.distance;
        }, 0);

        return totalDistance;
    }

    // Переопределяем метод createCard для добавления кнопки редактирования
    createCard() {
        // Создаем карточку с помощью родительского класса
        const card = super.createCard();

        // Создаем кнопку редактирования
        const editButton = document.createElement('button');
        editButton.className = 'edit-btn';
        editButton.textContent = 'Изменить';
        editButton.addEventListener('click', () => {
            this.showEditModal();
        });

        // Добавляем кнопку редактирования в карточку
        this.card.appendChild(editButton);

        return this.card;
    }

    // Метод для отображения модального окна редактирования
    showEditModal() {
        // Закрываем уже открытое модальное окно, если оно есть
        document.querySelector('.edit-modal')?.remove();

        // Создаем модальное окно
        const modal = document.createElement('div');
        modal.className = 'edit-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        `;

        // Создаем контент модального окна
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalContent.style.cssText = `
            background-color: white;
            padding: 30px;
            border-radius: 10px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        `;

        // Заголовок модального окна
        const title = document.createElement('h2');
        title.textContent = 'Редактирование доставки';
        title.style.marginBottom = '20px';
        title.style.color = '#2c3e50';

        // Создаем форму
        const form = document.createElement('form');
        form.id = 'edit-form';

        // Поле для имени
        const nameField = this.createFormField('Имя', 'text', 'name', this.name);
        // Поле для адреса
        const addressField = this.createFormField('Адрес', 'text', 'address', this.address);
        // Поле для расстояния
        const distanceField = this.createFormField('Расстояние (км)', 'number', 'distance', this.distance);

        // Валидация полей
        const nameInput = nameField.querySelector('input');
        const addressInput = addressField.querySelector('input');
        const distanceInput = distanceField.querySelector('input');
        nameInput.required = true;
        addressInput.required = true;
        distanceInput.required = true;
        distanceInput.min = '0';
        distanceInput.step = 'any';

        // Поле для статуса (выпадающий список)
        const statusField = document.createElement('div');
        statusField.style.marginBottom = '20px';

        const statusLabel = document.createElement('label');
        statusLabel.textContent = 'Статус';
        statusLabel.style.display = 'block';
        statusLabel.style.marginBottom = '5px';
        statusLabel.style.fontWeight = 'bold';
        statusLabel.style.color = '#2c3e50';

        const statusSelect = document.createElement('select');
        statusSelect.name = 'status';
        statusSelect.style.width = '100%';
        statusSelect.style.padding = '10px';
        statusSelect.style.border = '1px solid #ddd';
        statusSelect.style.borderRadius = '5px';
        statusSelect.style.fontSize = '16px';

        const statusOptions = [
            { value: 'delivery', text: 'Доставляется' },
            { value: 'delivered', text: 'Доставлен' },
            { value: 'canceled', text: 'Отменён' }
        ];

        statusOptions.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.value = option.value;
            optionElement.textContent = option.text;
            if (this.status === option.value) {
                optionElement.selected = true;
            }
            statusSelect.appendChild(optionElement);
        });

        statusField.appendChild(statusLabel);
        statusField.appendChild(statusSelect);

        // Кнопки формы
        const buttonContainer = document.createElement('div');
        buttonContainer.style.display = 'flex';
        buttonContainer.style.gap = '10px';
        buttonContainer.style.justifyContent = 'flex-end';
        buttonContainer.style.marginTop = '20px';

        const saveButton = document.createElement('button');
        saveButton.type = 'button';
        saveButton.textContent = 'Сохранить';
        saveButton.style.padding = '10px 20px';
        saveButton.style.backgroundColor = '#3498db';
        saveButton.style.color = 'white';
        saveButton.style.border = 'none';
        saveButton.style.borderRadius = '5px';
        saveButton.style.cursor = 'pointer';
        saveButton.style.fontWeight = 'bold';

        const cancelButton = document.createElement('button');
        cancelButton.type = 'button';
        cancelButton.textContent = 'Отмена';
        cancelButton.style.padding = '10px 20px';
        cancelButton.style.backgroundColor = '#e74c3c';
        cancelButton.style.color = 'white';
        cancelButton.style.border = 'none';
        cancelButton.style.borderRadius = '5px';
        cancelButton.style.cursor = 'pointer';

        const closeModal = () => {
            document.removeEventListener('keydown', handleKeyDown);
            modal.remove();
        };

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeModal();
            }
        };

        saveButton.addEventListener('click', () => {
            // Проверяем корректность заполнения формы
            if (!form.reportValidity()) return;

            const nameValue = form.elements.name.value.trim();
            const addressValue = form.elements.address.value.trim();
            const distanceValue = Number(form.elements.distance.value);

            if (!nameValue || !addressValue || !Number.isFinite(distanceValue) || distanceValue < 0) {
                return;
            }

            this.name = nameValue;
            this.address = addressValue;
            this.distance = distanceValue;
            this.status = form.elements.status.value;
            closeModal();
        });

        cancelButton.addEventListener('click', () => {
            closeModal();
        });

        buttonContainer.appendChild(saveButton);
        buttonContainer.appendChild(cancelButton);

        // Собираем форму
        form.appendChild(nameField);
        form.appendChild(addressField);
        form.appendChild(distanceField);
        form.appendChild(statusField);

        modalContent.appendChild(title);
        modalContent.appendChild(form);
        modalContent.appendChild(buttonContainer);
        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Закрытие по клику вне модального окна и по клавише Escape
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
        document.addEventListener('keydown', handleKeyDown);
    }

    // Вспомогательный метод для создания полей формы
    createFormField(labelText, type, name, value) {
        const field = document.createElement('div');
        field.style.marginBottom = '20px';

        const label = document.createElement('label');
        label.textContent = labelText;
        label.style.display = 'block';
        label.style.marginBottom = '5px';
        label.style.fontWeight = 'bold';
        label.style.color = '#2c3e50';

        const input = document.createElement('input');
        input.type = type;
        input.name = name;
        input.value = value;
        input.style.width = '100%';
        input.style.padding = '10px';
        input.style.border = '1px solid #ddd';
        input.style.borderRadius = '5px';
        input.style.fontSize = '16px';

        field.appendChild(label);
        field.appendChild(input);

        return field;
    }
}