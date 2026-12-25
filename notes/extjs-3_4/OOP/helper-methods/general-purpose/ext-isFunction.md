# Ext.isFunction

Функция Ext.isFunction в ExtJS 3.4 — это встроенная утилита проверки типов (type-checking utility).
Она позволяет точно узнать, является ли переданное значение функцией.

Сигнатура:

```js
    Ext.isFunction(value);
```

Единственный аргумент

1. value (Проверяемое значение)

    **Что передается:**

    Абсолютно любое значение в JavaScript: переменная, функция, строка, число, объект, null или undefined.

    **Что скрывается за аргументом:** 
    
    Под капотом Ext.isFunction выполняет безопасную проверку типа. 
    В старых браузерах (для которых создавался ExtJS 3.4) простая проверка через typeof value === 'function' 
    иногда давала сбои (например, для функций-конструкторов из других фреймов или некоторых встроенных 
    объектов в старом IE). Ext.isFunction использует надежную внутреннюю проверку через вызов 
    метода прототипа: Object.prototype.toString.call(value) === '[object Function]'.
    
    **Что возвращает:** 
    
    Булево значение (true, если переданное значение действительно является функцией, и false в противном случае).
   

   **Пример:**

```js
    function myFunction() {}
    const notAFunction = "просто строка";
    
    console.log(Ext.isFunction(myFunction));    // true
    console.log(Ext.isFunction(notAFunction)); // false
    
    // Часто используется для проверки callback-функций в конфигах:
    function processCallback(callback) {
        if (Ext.isFunction(callback)) {
            callback(); // Вызываем только если передана валидная функция
        } else {
            console.log('Колбэк не передан');
        }
    }
```

