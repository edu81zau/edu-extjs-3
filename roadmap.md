# roadmap

План обучения.

--------------------------------------------------------------------------------

## Ученики

- Крупина Кирилл

https://github.com/KirillKrupina
https://github.com/KirillKrupina/extjs-samples

- Капуста Максим

https://github.com/MaximKaputa

- Росохатый Константин

https://github.com/KostiantynRosokhatyj

--------------------------------------------------------------------------------

## План

### Шаг 0 [step-00](step-00)

**Тема: Источники информации, базовая структура HTML**

**Цель урока:**

- изучить документацию
- добиться чтобы пример "Базовая структура HTML" заработал

**Источники информации**

* Документация по Ext3
  https://docs.sencha.com/extjs/3.4.0/
* Оригинальные примеры для Ext3
  http://cdn.sencha.com/ext/gpl/3.4.1.1/examples

**Базовая структура HTML**

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" type="text/css" href="../../../extjs/3.4.0/resources/css/ext-all.css"/>
    <script type="text/javascript" src="../../../extjs/3.4.0/adapter/ext/ext-base-debug.js"></script>
    <script type="text/javascript" src="../../../extjs/3.4.0/ext-all-debug.js"></script>
    <!--
      <script type="text/javascript"          src="../../../extjs/3.4.0/adapter/ext/ext-base.js"></script>
      <script type="text/javascript"          src="../../../extjs/3.4.0/ext-all.js"></script>
    -->
</head>
<body>
</body>
</html>
<script>
    Ext.onReady(function () {

        // Тут работаем с ExtJs
        new Ext.Window({ // Ext.Window
            title: 'aaa',
            items: [
                {
                    xtype: 'form', // Ext.form.FormPanel
                    layout: 'form',
                    items: [
                        {
                            xtype: 'textfield', // Ext.form.TextField
                            fieldLabel: 'Hello, label'
                        }
                    ]
                }
            ]
        }).show()

    });
</script>
```

--------------------------------------------------------------------------------

### Шаг 1 [step-01](step-01)

**Тема: Изучить некоторые базовые компоненты**

**Цель урока:**

- Ext.Window
- Ext.Panel
- Ext.form.FormPanel
- Ext.form.Label
- Ext.form.TextField

--------------------------------------------------------------------------------

### Шаг 2 [step-02](step-02)

**Тема: UI-виджеты и layout-менеджеры для построения экранов и форм**

**Цель урока:**

- поля ввода и выбора значений (элементы форм)
- контейнеры группировки и навигации
- элементы управления / действий
- менеджеры раскладки (layout)

**Источники информации**

https://docs.sencha.com/extjs/3.4.0/#!/api/Date

http://cdn.sencha.com/ext/gpl/3.4.1.1/examples/form/check-radio.html

https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.Container-cfg-layout

http://cdn.sencha.com/ext/gpl/3.4.1.1/examples/#sample-9

**Поля ввода и выбора значений (элементы форм)**

- Ext.form.TextArea
- Ext.form.NumberField
- Ext.form.DateField
- Ext.form.SliderField
- Ext.ColorPalette
- Ext.form.Checkbox / Ext.form.CheckboxGroup
- Ext.form.Radio / Ext.form.RadioGroup
- Ext.form.DisplayField

**Контейнеры группировки и навигации**

- Ext.form.FieldSet
- Ext.TabPanel

**Элементы управления / действий**

- Ext.Button

**Менеджеры раскладки (layout)**

- Ext.layout.FitLayout
- Ext.layout.AccordionLayout
- Ext.layout.Absolute
- Ext.layout.Column
- Ext.layout.HBoxLayout / Ext.layout.VBox
- Ext.layout.Form
- Ext.layout.BorderLayout

--------------------------------------------------------------------------------

### Шаг 3 [step-03](step-03)

**Тема: Хранилища данных (Store) и компоненты для их отображения (ComboBox, GridPanel)**

**Цель урока:**

- Ext.form.ComboBox + Ext.data.ArrayStore
- Ext.grid.GridPanel + Ext.data.ArrayStore
- Ext.data.JsonStore

--------------------------------------------------------------------------------

### Шаг 4 [step-04](step-04)

**Тема: Разбираемся с исходниками Ext JS 3, настраиваем IDE и пишем свои события**

**Цель урока:**

- Рассказать, где лежат не сбандленные исходники ExtJs.
- Настройка PhpStorm для удобного поиска классов по клику.
- События в Ext3.
- Создание собственных событий.

**Источники информации**

https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.util.Observable
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-event-beforeshow
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-event-change
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-event-afterrender
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-event-focus
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-event-blur

https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-event-keydown
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-cfg-enableKeyEvents

**Получение текущей записи**

https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.grid.GridPanel
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.grid.GridPanel-cfg-sm
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.grid.RowSelectionModel
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.grid.RowSelectionModel-event-selectionchange
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.data.Record

**Работа с формой**

https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.BasicForm-method-setValues
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.BasicForm-method-findField
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.Field-method-setRawValue
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TextField-method-setValue
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.NumberField-method-setValue
https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.DateField-method-setValue

**Практика. События на полях формы.**

Нужно сделать форму с тремя текстовыми полями.
На поля навесить события, по срабатыванию которых выводить в консоль информацию о событии.

**Практика. События в GridPanel и JsonStore.**

Нужно сделать окно с гридом и панелью Ext.form.FormPanel.
При смене активной записи грида извлекать данные записи раскидывать по полям формы.

```js

grid.on({
    scope: this,
    render: function (grid) {
        grid.getBottomToolbar().add('->',
            Ext.create({
                xtype: 'button',
                itemId: 'buttonShow',
                text: 'Перегляд',
                iconCls: 'show-16',
                style: 'marginRight : 5px',
                disabled: true,
                scope: this,
                handler: function () {
                    // ...
                }
            })
        );
    }
});

grid.getStore().on({
    scope: this,
    beforeload: function (store) {
        cosole.log('store/beforeload', arguments)
        store.setBaseParam('USER_NAME', 'Вася');
    },
    load: function (store, records, options) {
        cosole.log('store/load', arguments)
    }
});

grid.getSelectionModel().on('selectionchange', function (selectionModel) {
    cosole.log('grid/selectionmodel/selectionchange', arguments);
    var record = selectionModel.getSelected();
});

```

--------------------------------------------------------------------------------

### Шаг 5 [step-05](step-05)

**Тема: ООП в JavaScript**

**Цель урока:**

Пропустить

--------------------------------------------------------------------------------

### Шаг 6 [step-06](step-06)

**Тема: ООП в ExtJs**

**Цель урока:**

- Основные методы
- Вспомогательные методы

**Основные методы**

- Ext.extend
- Ext.override
- Ext.reg

**Вспомогательные методы**

**Связанные с объектами**

- Ext.ns
- Ext.apply
- Ext.applyIf
- Ext.copyTo

**Общего назначения (проверка типов)**

- Ext.isEmpty
- Ext.isArray
- Ext.isObject
- Ext.isFunction
- Ext.is* - проверка типов компонент.
  ... все остальное используется редко

--------------------------------------------------------------------------------

#### Практические задачи.

**Практическая задача 1**

1. Постановка.
   Создать компонент App.Components.TextFieldUpperCase с xtype 'textfielduppercase'
   from TwinTriggerFieldView. При вводе символов в это поле, они должны переводиться в верхний регистр.

2. Тестовое окно
   На тестовой форме разместить два поля типа 'textfielduppercase' и одно поле
   'textfield'.

------------------------------------------
: Тестовое окно с формой              [X]:
:----------------------------------------:
: textfielduppercase1: [...]             :
: textfielduppercase2: [...]             :
: textfield1:          [...]   [button1] :
:----------------------------------------:
:           [buttonSubmit] [buttonClose] :
------------------------------------------
2.1. При ручном вводе текста в компонент типа "textfielduppercase", текст должен
приводиться к верхнему регистру
2.2. При нажтии на кнопку "button1" значение поля "textfield1" должно
копироваться в поля "textfielduppercase1" и "textfielduppercase2".
При этом компоненты типа "textfielduppercase" должны автоматически приводить
значение в верхний регистр.
2.3. При нажатии на кнопку "buttonSubmit" в консоль нужно вывести значения
всех полей формы.
2.4. При нажатии на кнопку "buttonClose" нужно закрывать тестовое окно.

--------------------------------------------------------------------------------

**Практическая задача 2**

1. Постановка.
   Создать компонент App.Components.UserInfo с xtype 'userinfofield'.
   Базовый класс "trigger"
   https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.form.TriggerField
   Поле 'userinfofield' должно хранить информацию о пользователе.
   Набор информации следующий: Фамилия, Имя, Отчество, Дата рождения, Пол.
   Данные для установки значения поля. Допустим, поле называется "userinfofield1"
   ```js
   //Фрагмент кода для  on render в "Тестовое окно с формой"
   
   //1. Получаем данные для передачи в поле "userinfofield1"
   var jsonString = JSON.stringify({
       name1 : 'Иванов', // Фамилия
       name2 : 'Иван', // Имя
       name3 : 'Иванович', // Отчество
       birthday : (new Date()).format('d.m.Y'), // Дата рождения
       sex : 'M' // Пол. M - male, F - female
   });
   console.log('jsonString', jsonString);
   // jsonString '{"name1":"Иванов","name2":"Иван","name3":"Иванович","birthday":"17.03.2020","sex":"M"}'
   // 2. Передача в поле "userinfofield1".
   // Внимание! На вход метода setValue передаем строку формата JSON.
   userinfofield1.setValue(jsonString);
   var jsonObj = JSON.parse(jsonString); // Внутри поля из строки получаем объект
   console.log('jsonObj', jsonObj);
   // 3. Получение данных поля "userinfofield1".
   // Внимание! На выходе метода getValue получаем строку формата JSON.
   var jsonString = userinfofield1.getValue();
   ```

Поле userinfofield1 изначально получает предустановленные данные из jsonString. 
Т.е. при первом запуске "Тестовое окно с формой" в поле userinfofield1 сразу же отображается jsonString
При первом запуске "Тестовое окно с формой" поле userinfofield2 (см. пункт "2. Тестовое окно.") отображается 
пустой и потом уже оперирует данными, которые пользователь ввел в форму "Информация о пользователе"

2. Тестовое окно.

-------------------------------------------------
: Тестовое окно с формой                     [X]:
:-----------------------------------------------:
: userinfofield1:[...][+][x]                    :
: userinfofield2:[...][+][x]                    :
: textfield1:    [...][get][set]                :
:-----------------------------------------------:
:    [buttonReset] [buttonSubmit] [buttonClose] :
-------------------------------------------------

2.1. Поле "userinfofield1".
2.1.1. При нажатии кнопки [x] поля  "userinfofield1" нужно очистить поле
"userinfofield1".
2.1.2. При нажатии кнопки [+] поля  "userinfofield1" нужно отобразить модальное
окно для установки значений поля.
Внимание! Это окно должно быть инкапсулировано в класс 'userinfofield'.
При этом поля формы "Информация о пользователе" должны быть выставлены в
соответствии со значением, хранимым в "userinfofield1".
------------------------------------------
: Информация о пользователе           [X]:
:----------------------------------------:
: name1:    [...]                        :
: name2:    [...]                        :
: name3:    [...]                        :
: birthday: [...][#]                     :
: sex:      (*) Male      ( ) Female     :
:----------------------------------------:
:           [buttonSubmit] [buttonClose] :
------------------------------------------
При нажатии кнопки "buttonSubmit" нужно собрать значения полей с формы в
строку JSON и записать в поле "userinfofield1" на форме "Тестовое окно с формой"
При нажатии кнопки "buttonClose" нужно закрыть окно "Информация о пользователе".

2.2. Поле "textfield1"
2.2.1. При нажатии кнопки "get" поля "textfield1" нужно получить значение поля
"userinfofield1" и записать в поле "textfield1".
2.2.2. При нажатии кнопки "set" поля "textfield1" нужно передать значение поля
"textfield1" в поля "userinfofield1" и "userinfofield2".
Т.е. создаем строку JSON с разными данными, копируем в поле "textfield1",
нажимаем "set", открываем форму нажатием на "[+]" и смотрим, что поля формы
соответствуют данным JSON.

2.3. Кнопки окна "Тестовое окно с формой"
2.3.1. "buttonReset" - очистить все поля формы.
`formPanel.getForm().reset()`
При нажатии на кнопку поля должный очистится за один проход. 
При нажатии на "[+]" старые не должны показываться.   
2.3.2. "buttonSubmit" - получить значение полей формы
`formPanel.getForm().getValues()` и вывести в `console.log();`
2.3.2. "buttonClose" - закрыть окно "Тестовое окно с формой"

--------------------------------------------------------------------------------

### Шаг 7 [step-07](step-07)

**Тема: Основы сетей, протокол HTTP и запуск локального веб-сервера**

**Цель урока:**

Теория:

- TCP/IP
- Ethernet
- Зачем нужен порт.
- Как работают сетевые приложения.
- Протокол HTTP. Методы запросов, заголовки, кукиесы.

Практика

- Поднять Web-сервер ( docker + apache + PHP).

--------------------------------------------------------------------------------

### Шаг 8 [step-08](step-08)

**Тема:Простые HTTP запросы (без файлов). Запросы через XMLHttpRequest, fetch, Ext JS.**

**Цель урока:**

* Выполнить простые запросы с использованием XMLHttpRequest.
  https://learn.javascript.ru/xmlhttprequest
* Выполнить запросы с использованием fetch.
* Выполнить запросы с использованием ExtJs.
  https://docs.sencha.com/extjs/3.4.0/#!/api/Ext.Ajax-method-request

--------------------------------------------------------------------------------

### Шаг 9 [step-09](step-09)

**Тема: Кроссдоменные HTTP запросы. Разработка сайта статистики COVID-19: получение данных через GitHub API, парсинг CSV
в JSON, расчёт показателей и публикация на хостинге**

**Цель урока:**

**Написать сайт для отображения статистики по коронавирусу.**

**Данные для формы.**

https://github.com/CSSEGISandData/COVID-19/blob/master/csse_covid_19_data/csse_covid_19_daily_reports/

https://github.com/CSSEGISandData/COVID-19/blob/master/csse_covid_19_data/csse_covid_19_daily_reports/03-19-2020.csv

**Пример расчета.**

TODO: попросить AI формулы для расчета колонок "Летальность текущая" и "Летальность условная"

**Преобразование CSV в JSON.**

Описание формата:

https://tools.ietf.org/html/rfc4180#page-2

Готовая библиотека:

https://www.csvjson.com/csv2json

Можно использовать любую подходящую библиотеку.

```
-----------------------------------------------------------------------------------------------------------------------
: Статистика по коронавирусу                                                                                       [X]:
:---------------------------------------------------------------------------------------------------------------------:
: Данные из файла         : [...Путь к файлу...][Browse]                                                              :
: Данные из github (AJAX) : [   03-19-2020.csv ][V]                                                                   :
:                                                                                                                     :
: ------------------------------------------------------------------------------------------------------------------- :
: : GridPanel                                                                                                       : :
: : Страна: Обновлено           : Летальность текущая : Летальность условная : Подтвержднено : Умерло : Выздоровело : :
: :-----------------------------------------------------------------------------------------------------------------: :
: :China  : 2020-03-19 10:13:14 :               12.34 : 56.78                :         67800 :   3130 :       57682 : :
: :Italy  : 2020-03-19 17:43:03 :               12.34 : 56.78                :         41035 :   3405 :        4440 : :
: :       :                     :                     :                      :               :        :             : :
: ------------------------------------------------------------------------------------------------------------------- :                                                                                                        :
:                                                                                                       [buttonClose] :
-----------------------------------------------------------------------------------------------------------------------
```

**Источники информации**

https://learn.javascript.ru/xmlhttprequest#zaprosy-na-drugoy-istochnik
https://learn.javascript.ru/fetch-crossorigin

--------------------------------------------------------------------------------
