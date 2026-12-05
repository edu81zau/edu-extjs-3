
Краткое описание JSDoc-комментарий

    /**
        * @type {Ext.form.BasicForm}    
    */

Зачем это нужно

1. Автодополнение и подсказки: редактор подскажет методы и свойства BasicForm
   (например, getValues(), setValues(), isValid(), submit(), loadRecord()).

2. Проверка типов: помогает раньше заметить опечатки в именах методов или передачу
   неверных аргументов (особенно в проектах с включённой проверкой JS через JSDoc или TypeScript).

3. Читаемость кода: сразу видно, с каким объектом работает код, даже если сам объект
   создаётся динамически или приходит извне.

Основные теги и примеры их использования:

1. Переменные и константы

       1.1. @type — задаёт тип переменной, константы или свойства.

       Пример:
       JavaScript
    
       /** @type {string[]} */
       const tags = ['js', 'jsdoc', 'docs'];



    1.2. @const / @constant — помечает переменную как константу (часто комбинируют с @type).

      Пример:
      JavaScript
   
      /** @constant {number} */
      const MAX_RETRIES = 3;

2. Функции и методы

@param — описывает входной параметр функции (тип, имя, опциональность и пояснение).

[name] — необязательный параметр.

[name=default] — необязательный параметр со значением по умолчанию.

@returns (или @return) — описывает тип и смысл возвращаемого значения.
@throws — указывает, какую ошибку функция может выбросить.

    Пример:
    JavaScript

      /**
      * Рассчитывает итоговую цену с учётом скидки.
        *
        * @param {number} price - Базовая цена товара.
        * @param {number} [discount=0] - Размер скидки в процентах (от 0 до 100).
        * @returns {number} Итоговая стоимость.
        * @throws {Error} Если цена отрицательная.
      */

          function calculateTotal(price, discount = 0) {
             if (price < 0) throw new Error('Цена не может быть отрицательной');
             return price * (1 - discount / 100);
          }

3. Пользовательские типы и объекты

   @typedef — создаёт именованный сложный тип (аналог type или interface в TypeScript).
   @property (или @prop) — описывает отдельное поле внутри @typedef.

         Пример:
         JavaScript   

         /**
            * @typedef {Object} User
            * @property {number} id - Уникальный идентификатор.
            * @property {string} name - Имя пользователя.
            * @property {string} [email] - Электронная почта (необязательно).
         */

         /** @type {User} */
         const currentUser = { id: 1, name: 'Алексей' };

4. Классы и наследование

   @class — помечает функцию-конструктор или класс.
   @extends — указывает родительский класс.
   @private / @protected / @public — задаёт уровень доступа к методу или свойству.

            Пример:
            JavaScript   
            /**
               * @class
               * @extends BaseService
            */
            class AuthService extends BaseService {
               /**
                  * @private
                  * @type {string|null}
               */
               token = null;
            }

5. Асинхронный код и колбэки

   @async — указывает, что функция асинхронная (возвращает Promise).
   @callback — описывает сигнатуру функции обратного вызова.

          Пример:
          JavaScript   
          /**
             * @callback RequestCallback
             * @param {Error|null} error - Ошибка, если запрос не удался.
             * @param {Object} [data] - Полученные данные.
          */

         /**
             * @async
             * @param {string} url - Адрес эндпоинта.
             * @returns {Promise<Object>} Распарсенный JSON-ответ.
         */
             async function fetchJson(url) {
                const res = await fetch(url);
                return res.json();
             }

6. Служебные пометки

@deprecated — предупреждает разработчика (и зачёркивает имя в IDE), что функция или метод устарели.
@see — добавляет ссылку на связанный метод, класс или документацию.
@example — приводит пример вызова функции.

         Пример:
         JavaScript   
         /**
            * @deprecated Используйте метод fetchUserV2() вместо этого.
            * @see fetchUserV2
            * @example
            * getUser(42);
         */
            function getUser(id) { /* ... */ }
