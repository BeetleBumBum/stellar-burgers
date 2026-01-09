/// <reference types="cypress" />

describe('Добавление ингредиента в конструктор', () => {
  beforeEach(() => {
    cy.setCookie('accessToken', 'test-access-token');
    cy.window().then((window) => {
      window.localStorage.setItem('refreshToken', 'test-refresh-token');
    });

    // Мокаем API запросы
    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');

    cy.intercept('GET', '**/api/auth/user', {
      fixture: 'user.json'
    }).as('getUser');

    cy.intercept('GET', '**/api/orders/3', {
      fixture: 'order-by-number.json'
    }).as('getOrderByNumber');

    cy.intercept('POST', '**/api/orders', {
      fixture: 'order-create.json'
    }).as('createOrder');

    // загрузка страницы
    cy.visit('http://localhost:4000');
    cy.wait('@getIngredients');
    cy.wait('@getUser');

    cy.get('body').should('not.contain', 'Ошибка');
  });

  afterEach(() => {
    cy.clearCookie('accessToken');
    cy.window().then((window) => {
      window.localStorage.removeItem('refreshToken');
    });
  });

  it('Ингредиенты должны добавляться в конструктор, заказ оформляется верно', () => {
    // Находим первую кнопку "Добавить" (для первой булки)
    cy.contains('Тестовая булка из космоса')
      .parents('li')
      .find('button')
      .click({ force: true });

    // Проверяем булку в конструкторе
    cy.get('[data-cy="constructor-bun-top"]').should(
      'contain',
      'Тестовая булка из космоса (верх)'
    );
    cy.get('[data-cy="constructor-bun-bottom"]').should(
      'contain',
      'Тестовая булка из космоса (низ)'
    );

    // Проверяем цену
    cy.get('[data-cy="price"]').should('contain', '20000');

    // Добавляем начинку
    cy.contains('Тестовая начинка из космоса')
      .parents('li')
      .find('button')
      .click({ force: true });

    // Проверяем начинку
    cy.get('[data-cy="constructor-ingredients"]').should(
      'contain',
      'Тестовая начинка из космоса'
    );

    // Проверяем обновленную цену
    cy.get('[data-cy="price"]').should('contain', '30000');

    // Оформляем заказ
    cy.get('[data-cy="order-button"]').click({ force: true });

    // Ждем запросы
    cy.wait('@createOrder');
    cy.wait('@getOrderByNumber');

    // Проверяем модальное окно
    cy.get('[data-cy="order-success"]')
      .should('be.visible')
      .and('contain', '3');
  });
});

describe('Тестируем работу модального окна ингредиента', () => {
  beforeEach(() => {
    cy.setCookie('accessToken', 'test-access-token');

    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');

    cy.intercept('GET', '**/api/auth/user', {
      fixture: 'user.json'
    }).as('getUser');

    cy.visit('http://localhost:4000');
    cy.wait('@getIngredients');
    cy.wait('@getUser');
  });

  it('По клику на ингредиент открывается модальное окно', () => {
    // Кликаем на ингредиент
    cy.contains('Тестовая булка из космоса').click();

    // Проверяем, что адрес изменился
    cy.url().should('include', '/ingredients');

    // Проверяем содержимое модального окна
    cy.get('#modals')
      .should('contain', 'Тестовая булка из космоса')
      .and('contain', 'Калории, ккал')
      .and('contain', 'Белки, г')
      .and('contain', 'Жиры, г')
      .and('contain', 'Углеводы, г')
      .and('contain', '40')
      .and('contain', '30')
      .and('contain', '20')
      .and('contain', '10');
  });

  it('По клику на крестик закрывается модальное окно', () => {
    cy.contains('Тестовая булка из космоса').click({ force: true });
    cy.url().should('include', '/ingredients');

    // Находим крестик
    cy.get('#modals [data-cy="modal-button-close"]').click();

    // Проверяем, что адрес изменился
    cy.url().should('eq', 'http://localhost:4000/');

    // Проверяем, что модальное окно закрылось
    cy.get('#modals').should('be.empty');
  });

  it('По клику на оверлей закрывается модальное окно', () => {
    cy.contains('Тестовая булка из космоса').click();
    cy.url().should('include', '/ingredients');

    // Ищем нужный элемент
    cy.get('#modals [data-cy="modal-overlay"]').click({ force: true });

    // Проверяем, что адрес изменился и модальное окно закрылось
    cy.url().should('eq', 'http://localhost:4000/');
    cy.get('#modals').should('be.empty');
  });
});

describe('Создание заказа', () => {
  beforeEach(() => {
    // Созданы моковые данные ответа на запрос данных пользователя
    cy.intercept('GET', '**/api/auth/user', {
      statusCode: 200,
      body: {
        success: true,
        user: {
          email: 'test@example.com',
          name: 'Test User'
        }
      }
    }).as('getUser');

    // Созданы моковые данные ответа на запрос создания заказа
    cy.intercept('POST', '**/api/orders', {
      fixture: 'order-create.json'
    }).as('createOrder');

    cy.intercept('GET', '**/api/orders/3', {
      fixture: 'order-by-number.json'
    }).as('getOrderByNumber');

    cy.intercept('GET', '**/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');

    // Подставляются моковые токены авторизации
    cy.setCookie('accessToken', 'test-access-token');
    cy.window().then((window) => {
      window.localStorage.setItem('refreshToken', 'test-refresh-token');
    });

    // Загружаем страницу
    cy.visit('http://localhost:4000');
    cy.wait('@getIngredients');
    cy.wait('@getUser');
  });

  afterEach(() => {
    cy.clearCookie('accessToken');
    cy.window().then((window) => {
      window.localStorage.removeItem('refreshToken');
    });
  });

  it('Тестируем полное создание заказа', () => {
    // Находим первую кнопку "Добавить" (для первой булки)
    cy.contains('Тестовая булка из космоса')
      .parents('li')
      .find('button')
      .click({ force: true });

    // Проверяем булку в конструкторе
    cy.get('[data-cy="constructor-bun-top"]').should(
      'contain',
      'Тестовая булка из космоса (верх)'
    );
    cy.get('[data-cy="constructor-bun-bottom"]').should(
      'contain',
      'Тестовая булка из космоса (низ)'
    );

    // Проверяем цену
    cy.get('[data-cy="price"]').should('contain', '20000');

    // Добавляем начинку
    cy.contains('Тестовая начинка из космоса')
      .parents('li')
      .find('button')
      .click({ force: true });

    // Проверяем начинку
    cy.get('[data-cy="constructor-ingredients"]').should(
      'contain',
      'Тестовая начинка из космоса'
    );

    // Проверяем обновленную цену
    cy.get('[data-cy="price"]').should('contain', '30000');

    // Оформляем заказ
    cy.get('[data-cy="order-button"]').click({ force: true });

    // Ждем запросы
    cy.wait('@createOrder');
    cy.wait('@getOrderByNumber');

    // Проверяется, что модальное окно открылось и номер заказа верный
    cy.get('[data-cy="order-success"]')
      .should('be.visible')
      .and('contain', '3');

    // Закрывается модальное окно и проверяется успешность закрытия
    cy.get('[data-cy="order-success"]')
      .find('[data-cy="modal-button-close"]')
      .click();

    cy.get('[data-cy="order-success"]').should('not.exist');

    // Проверяется, что конструктор пуст
    cy.get('[data-cy="no-buns-top"]').should('contain', 'Выберите булки');
    cy.get('[data-cy="no-main"]').should('contain', 'Выберите начинку');
    cy.get('[data-cy="price"]').should('contain', '0');
  });
});
