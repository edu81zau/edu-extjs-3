## layoutConfig

В Ext JS 3.4 layoutConfig — это объект с дополнительными настройками выбранного менеджера 
раскладки (layout) контейнера.

Короткое разделение свойств рядом:

**layout** — каким алгоритмом расставлять детей (например, 'hbox', 'vbox', 'border', 'anchor', 'form').

**layoutConfig** — тонкие параметры этого алгоритма (например, выравнивание, отступы, направление).

**defaults** — общие настройки самих дочерних компонентов (например, xtype: 'textfield', margins: '0 5 0 0').

**items** — список дочерних компонентов, которые нужно разместить.

Зачем его выносят в отдельный объект

У каждого layout свои специфические опции, и чтобы не смешивать их с конфигом самого Panel / FormPanel,
их кладут в layoutConfig:

```js
const filterBar = new Ext.Panel({
    layout: 'hbox',
    layoutConfig: {
        align: 'middle',      // выровнять по вертикали по центру
        pack: 'start'         // прижать элементы к левому краю
    },
    defaults: {
        margins: '0 8 0 0'    // общий правый отступ для каждого элемента
    },
    items: [
        { 
            xtype: 'checkbox', 
            boxLabel: 'Фильтр' 
        },
        { 
            xtype: 'textfield', 
            name: 'company' 
        }
    ]
});

```

Частые примеры layoutConfig в Ext JS 3.4

hbox / vbox: align ('stretch', 'middle'), pack ('start', 'center', 'end').

accordion: animate: true, activeOnTop: false, titleCollapse: true.

table: columns: 2 (сколько колонок в сетке).

Важный нюанс

Не все опции layout обязательно лежат только в layoutConfig — некоторые менеджеры подхватывают 
часть свойств и из корня контейнера, но в Ext JS 3.4 layoutConfig остаётся самым предсказуемым 
местом, особенно когда вы меняете layout или читаете чужой код.