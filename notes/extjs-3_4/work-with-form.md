
Описание того, что нужно сделать, чтобы поле формы не отправлялось

В документации Ext JS 3.4 свойство submitValue относится к базовому классу полей Ext.form.Field
(и доступно его наследникам, включая TextArea, TextField, ComboBox и др.).
Что это за свойство и как работает

Тип: Boolean.

Назначение: управляет тем, отправляется ли значение поля при отправке формы.
Если задать submitValue: false, поле не будет отправляться даже при условии,
что оно не отключено (disabled: false).

Важный нюанс для Ext JS 3.4

В линейке Ext JS 3.4 свойство submitValue в части компонентов/сценариев работает не
так универсально, как в более поздних версиях (Ext JS 4+):
в ряде случаев в 3.4 оно связано с логикой формирования имени/отправки у конкретных
классов полей (например, у TextField / Field в 3.4 встречается описание вроде
«False to clear the name» или ограниченное применение по сравнению с Ext JS 4+,
где submitValue: false стало стандартным прямым флагом для всех Ext.form.field.Field).

Поэтому для вашего textarea (notes) в Ext JS 3.4 на практике лучше опираться на
проверенные способы из предыдущего шага:

При form.submit() — не задавать name у textarea (либо временно отключать поле).

При form.getValues() — удалять ключ notes из объекта перед отправкой (delete values.notes)
или явно собирать только нужные поля.
    handler: function () {
        const form = formLoginDetails1.getForm();
        if (!form.isValid()) {
            return;
        }
    }

    Пример:
    JavaScript
 
    const values = form.getValues();
    delete values.notes; // не отправляем notes

    console.log('Отправляем без notes:', values);

