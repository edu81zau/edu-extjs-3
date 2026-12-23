
Пример использования console.log

console.log("btn1 handle",[this,arguments]);

1. Исследование объекта через точечную нотацию и методы
Если передан объект в функцию (например, record или metaData), можно прямо в консоли посмотреть его структуру и методы:

console.dir(record) — выведет объект в виде интерактивного дерева. 

Можно развернуть его и увидеть все свойства и доступные методы (например, get(), data и т.д.).

console.log(record.fields) или проверка методов через console.log(record.get) — покажет, существует ли такой метод.

2. Подглядывание за исходным кодом функции (console.log)
   
Если хочется посмотреть, как написана какая-то функция внутри ExtJS, можно просто вывести её в консоль:

console.log(Ext.util.Format.dateRenderer);

Браузер выведет тело функции прямо в консоль, и можно кликнуть по нему, чтобы открыть файл с исходным 
кодом ExtJS (если подключена debug-версия, как у нас в index.html — ext-all-debug.js).

Пример использования

    formPanel.on('text3change', function (tf, panel, isEnabled, newValue, oldValue) {
        console.log('args:',
            {
                isEnabled: isEnabled,
                newValue: newValue,
                oldValue: oldValue,
                eq: newValue === oldValue
            }
        );
