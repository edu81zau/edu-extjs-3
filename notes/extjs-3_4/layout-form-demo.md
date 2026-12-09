В Ext JS 3.4 раскладка layout: 'form' (Ext.layout.FormLayout) нужна для аккуратного размещения полей ввода
и других элементов с текстовыми подписями (fieldLabel). Если вы делаете анкету, окно настроек или форму 
входа, этот layout избавляет от ручного выравнивания подписей и полей: он сам ставит подпись рядом с полем
(или над ним) и выравнивает их по вертикали.

Зачем нужен layout: 'form'

Обычно у каждого поля в форме есть подпись (fieldLabel) и само поле ввода 
(textfield, textarea, combo, numberfield и др.). Если просто положить их друг за другом, 
подписи разной длины будут сдвигать поля или выглядеть неряшливо.

Менеджер layout: 'form' решает это автоматически:

резервирует единую колонку под подписи полей;
выравнивает левый край всех полей ввода по одной вертикальной линии;
позволяет задавать гибкую ширину полей через свойство anchor.

Основные настройки layout: 'form'

fieldLabel (задаётся у поля, например у textfield): текст подписи рядом с полем.

labelWidth (задаётся у контейнера с layout: 'form'): ширина области под подпись в пикселях 
(по умолчанию около 100). Если подпись длинная и не помещается, увеличьте labelWidth.

labelAlign (задаётся у контейнера с layout: 'form'): где располагается подпись:

'left' — слева от поля (значение по умолчанию);

'top' — сверху над полем;

'right' — подпись прижата к правому краю своей колонки.

anchor (задаётся у поля): относительная ширина поля внутри контейнера, например:

anchor: '100%' — растянуть поле на всю доступную ширину строки с учётом подписи;

anchor: '-15' — сделать поле на 15px уже доступной ширины.

hideLabel: true (задаётся у конкретного поля): скрыть подпись и не оставлять под неё место в этой строке.

Небольшие нюансы 

Контейнер с layout: 'form' vs xtype: 'form' (Ext.form.FormPanel):
layout: 'form' — это именно правило раскладки (его можно дать обычной Panel или Window), 
а xtype: 'form' — это компонент формы, который уже использует layout: 'form' по умолчанию и дополнительно
даёт методы работы с формой (getForm(), валидация, сбор значений).

labelAlign — свойство контейнера, а не поля: если нужно, чтобы часть полей имела подписи слева, 
а часть — сверху, делают два вложенных контейнера с layout: 'form' и разными labelAlign.

Отступы по краям: свойство padding: 12 (или bodyStyle: 'padding: 12px;') на панели/окне 
не даёт полям прилипнуть к границам окна.

    Ext.onReady(function () {
        Ext.QuickTips.init();
        
            var formPanel = new Ext.FormPanel({
                title: 'Анкета пользователя',
                width: 460,
                padding: 15,
                frame: true,
                labelWidth: 110,
                labelAlign: 'left',
                defaults: {
                    anchor: '100%',
                    msgTarget: 'side'
                },
                items: [
                    {
                        xtype: 'textfield',
                        fieldLabel: 'Имя',
                        name: 'firstName',
                        allowBlank: false
                    },
                    {
                        xtype: 'textfield',
                        fieldLabel: 'Электронная почта',
                        name: 'email',
                        vtype: 'email',
                        allowBlank: false
                    },
                    {
                        xtype: 'numberfield',
                        fieldLabel: 'Возраст',
                        name: 'age',
                        minValue: 1,
                        maxValue: 120,
                        anchor: '120'
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: 'О себе',
                        name: 'about',
                        height: 80
                    }
                ],
                buttons: [
                    {
                        text: 'Показать данные',
                        handler: function () {
                            var basicForm = formPanel.getForm();
                            if (basicForm.isValid()) {
                                var values = basicForm.getValues();
                                Ext.Msg.alert(
                                    'Введённые значения',
                                    'Имя: ' + Ext.util.Format.htmlEncode(values.firstName) +
                                    '<br>Email: ' + Ext.util.Format.htmlEncode(values.email) +
                                    '<br>Возраст: ' + Ext.util.Format.htmlEncode(values.age || 'не указан')
                                );
                            } else {
                                Ext.Msg.alert('Ошибка', 'Заполните обязательные поля корректно.');
                            }
                        }
                    },
                    {
                        text: 'Очистить',
                        handler: function () {
                            formPanel.getForm().reset();
                        }
                    }
                ]
            });
        
            new Ext.Window({
                title: 'Учебный пример: layout form',
                width: 500,
                autoHeight: true,
                layout: 'fit',
                items: [formPanel]
            }).show();
    });