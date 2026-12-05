В Ext JS 3.4 получить состояние и значения у checkbox, checkboxgroup,
radio и radiogroup внутри 
Ext.form.FormPanel по нажатию кнопки можно двумя основными способами: 

через form.getValues() (даёт «сырые» значения полей формы) или 
напрямую через getValue() / getChecked() у самих компонентов и групп.

        Пример
        Javascript
        
        Ext.onReady(function () {
        Ext.QuickTips.init();
        
            const formPanel = new Ext.form.FormPanel({
                frame: true,
                width: 460,
                bodyStyle: 'padding: 10px;',
                defaults: {
                    anchor: '100%'
                },
                items: [
                    // 1. Одиночный checkbox
                    {
                        xtype: 'checkbox',
                        id: 'agreeCheckbox',
                        fieldLabel: 'Согласие',
                        boxLabel: 'Принимаю правила',
                        name: 'agree',
                        inputValue: 'yes' // что вернёт getValues(), если отмечен
                    },
        
                    // 2. Группа checkboxgroup (разные name у элементов)
                    {
                        xtype: 'checkboxgroup',
                        id: 'animalsGroup',
                        fieldLabel: 'Животные',
                        columns: 3,
                        items: [
                            { boxLabel: 'Dog', name: 'dog', inputValue: 'dog' },
                            { boxLabel: 'Cat', name: 'cat', inputValue: 'cat' },
                            { boxLabel: 'Monkey', name: 'monkey', inputValue: 'monkey', checked: true }
                        ]
                    },
        
                    // 3. Группа radiogroup (одинаковое name у всех радиокнопок)
                    {
                        xtype: 'radiogroup',
                        id: 'priorityRadioGroup',
                        fieldLabel: 'Приоритет',
                        columns: 3,
                        items: [
                            { boxLabel: 'Низкий', name: 'priority', inputValue: 'low' },
                            { boxLabel: 'Средний', name: 'priority', inputValue: 'medium', checked: true },
                            { boxLabel: 'Высокий', name: 'priority', inputValue: 'high' }
                        ]
                    }
                ],
                buttons: [
                    {
                        text: 'Show',
                        handler: function () {
                            const form = formPanel.getForm();
        
                            // Способ 1: общий объект значений всей формы
                            console.log('getValues():', form.getValues());
        
                            // Способ 2: точечно по одиночному checkbox
                            const agreeCmp = Ext.getCmp('agreeCheckbox');
                            console.log('Одиночный checkbox — выбран?:', agreeCmp.getValue(), 'значение:', agreeCmp.getRawValue());
        
                            // Способ 3: точечно по checkboxgroup (массив отмеченных чекбоксов)
                            const animalsGroup = Ext.getCmp('animalsGroup');
                            const checkedAnimals = animalsGroup.getValue().map(function (item) {
                                return {
                                    name: item.name,
                                    boxLabel: item.boxLabel,
                                    inputValue: item.inputValue
                                };
                            });
                            console.log('Выбранные в checkboxgroup:', checkedAnimals);
        
                            // Способ 4: точечно по radiogroup (выбранная радиокнопка или null)
                            const priorityGroup = Ext.getCmp('priorityRadioGroup');
                            const selectedRadio = priorityGroup.getValue();
                            console.log(
                                'Выбрано в radiogroup:',
                                selectedRadio ? {
                                    boxLabel: selectedRadio.boxLabel,
                                    inputValue: selectedRadio.inputValue
                                } : null
                            );
                        }
                    }
                ]
            });
        
            new Ext.Window({
                title: 'Check & Radio Demo',
                autoHeight: true,
                items: [formPanel]
            }).show();
        });

Что возвращают разные методы в Ext JS 3.4

1. formPanel.getForm().getValues()

Возвращает plain-объект со значениями полей, у которых задан name.

Для неотмеченного одиночного checkbox ключ может отсутствовать в объекте, 
а для отмеченного — содержать inputValue (или 'on', если inputValue не задан).

Для radiogroup (где у кнопок общий name: 'priority') вернёт { priority: 'medium' } 
(значение inputValue выбранной радиокнопки).

2. Одиночный Ext.form.Checkbox (checkbox.getValue())

Возвращает булево значение: true (выбран) или false (не выбран).

Чтобы узнать значение, которое подставится при отправке/чтении поля, 
используют checkbox.inputValue или checkbox.getRawValue().

3. Ext.form.CheckboxGroup (group.getValue())

В Ext JS 3.4 метод getValue() у CheckboxGroup возвращает массив отмеченных компонентов (Ext.form.Checkbox)
(или пустой массив [], если ничего не выбрано).

Из каждого элемента массива можно прочитать item.boxLabel, item.inputValue или item.name.

4. Ext.form.RadioGroup (group.getValue())

В Ext JS 3.4 метод getValue() у RadioGroup возвращает выбранный компонент Ext.form.Radio или null, 
если ни одна радиокнопка не выбрана.

У выбранного объекта доступны selectedRadio.inputValue, selectedRadio.boxLabel и selectedRadio.getGroupValue().

Частые ловушки при чтении значений

Не задан inputValue: если у radio или checkbox не указать inputValue, при чтении значений может 
вернуться 'on' вместо понятного значения вроде 'high' или 'yes'.

Одиночные radio без radiogroup: если несколько Ext.form.Radio лежат просто списком с одинаковым name, 
они всё равно образуют одну логическую группу по name (выбрать можно только одну), 
но у контейнера-обёртки radiogroup удобнее вызывать единый getValue().