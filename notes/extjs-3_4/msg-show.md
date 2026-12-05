Ext.Msg.show({}) в Ext JS 3.4 — это универсальный метод объекта Ext.MessageBox
(алиас Ext.Msg), который открывает настраиваемое модальное диалоговое окно
поверх страницы. В отличие от простых сокращений вроде Ext.Msg.alert() 
или Ext.Msg.confirm(), Ext.Msg.show({}) принимает объект конфигурации и 
позволяет точно задать заголовок, текст, набор кнопок, иконку, поле ввода, 
прогресс-бар и функцию обратного вызова (fn).Ниже разобраны ключевые опции и 
практические сценарии использования.

Основные свойства конфигурации Ext.Msg.show({...})

Свойство        Что делает                          Примеры значений

title           Заголовок окна сообщения            'Внимание', 'Сохранение'

msg             Текст сообщения                     'Данные изменены.<br/>Сохранить?'
                (поддерживает HTML) 

buttons         Набор кнопок в диалоге              Ext.Msg.OK, Ext.Msg.OKCANCEL, 
                                                    Ext.Msg.YESNO, Ext.Msg.YESNOCANCEL

icon            Иконка рядом с текстом              Ext.MessageBox.INFO, 
                                                    Ext.MessageBox.WARNING, 
                                                    Ext.MessageBox.QUESTION, 
                                                    Ext.MessageBox.ERROR

fn              Callback-функция при                function(btnId, text, opt) { ... }
                закрытии окна  

scope           Контекст (this) внутри fn           this или конкретный объект

prompt          Добавляет однострочное              true / false
                поле ввода (true)                   

multiline       Делает поле ввода                   true / false
                многострочным (textarea)            

value           Начальное значение                  'Текст по умолчанию' 
                в поле ввода         

progress        Включает режим                       true / false
                прогресс-бара

progressText    Подпись внутри                      'Загрузка 40%...'
                прогресс-бара 

wait            Запускает анимированный             true или конфиг { interval,
                индикатор ожидания                  duration, text }

width           Фиксированная ширина                360, 450
                окна в пикселях

closable        Разрешает крестик                   false
                закрытия в шапке 
                (true/false)

1. Информационное окно и предупреждение с иконкой

        Ext.Msg.show({
            title: 'Информация',
            msg: 'Настройки формы успешно применены.',
            buttons: Ext.Msg.OK,
            icon: Ext.MessageBox.INFO
        });

2. Подтверждение действия (YESNO / YESNOCANCEL) и обработка выбора
   В fn(btnId) приходит идентификатор нажатой кнопки: 'yes', 'no', 'cancel' или 'ok'.


    Ext.Msg.show({
        title: 'Подтверждение',
        msg: 'Сбросить выбранные значения чекбоксов и радиокнопок?',
        buttons: Ext.Msg.YESNOCANCEL,
        icon: Ext.MessageBox.QUESTION,
        fn: function (btnId) {
            if (btnId === 'yes') {
            console.log('Пользователь выбрал Yes');
            } else if (btnId === 'no') {
            console.log('Пользователь выбрал No');
            } else {
            console.log('Действие отменено');
            }
        }
    });

3. Окно с полем ввода (prompt: true и multiline: true)

Второй аргумент text в fn(btnId, text) содержит введённый пользователем текст.

    // Однострочный ввод
    Ext.Msg.show({
        title: 'Комментарий',
        msg: 'Укажите причину выбора:',
        width: 380,
        buttons: Ext.Msg.OKCANCEL,
        prompt: true,
        value: 'По умолчанию',
        fn: function (btnId, text) {
            if (btnId === 'ok') {
            console.log('Введено:', text);
            }
        }
    });
    
    // Многострочный ввод (textarea)
    Ext.Msg.show({
        title: 'Заметка',
        msg: 'Введите подробное описание:',
        width: 420,
        buttons: Ext.Msg.OKCANCEL,
        multiline: true,
        fn: function (btnId, text) {
            if (btnId === 'ok') {
            console.log('Многострочный текст:', text);
            }
        }
    });

4. Индикатор ожидания (wait: true) и ручное закрытие

Полезно при асинхронной обработке или долгих операциях; 
закрыть окно вручную можно через Ext.Msg.hide().

    Ext.Msg.show({
        title: 'Подождите',
        msg: 'Идёт обработка данных...',
        width: 320,
        wait: true,
        waitConfig: {
            interval: 150,
            text: 'Выполняется...'
        }
    });
    
    // Пример закрытия через 2 секунды
    setTimeout(function () {
        Ext.Msg.hide();
        }, 2000);

5. Прогресс-бар с обновлением доли (progress: true)

Значение прогресса задаётся методом 
Ext.Msg.updateProgress(value, progressText, msg), 
где value — число от 0 до 1 (например, 0.5 = 50%).

    Ext.Msg.show({
        title: 'Обработка элементов',
        msg: 'Подготовка списка...',
        width: 360,
        progress: true,
        closable: false
    });
    
    Ext.Msg.updateProgress(0.65, '65% готово', 'Обработано 13 из 20 элементов');

Полезные детали при работе с Ext.Msg

Один экземпляр на страницу: Ext.Msg — это синглтон (Ext.MessageBox). 
Одновременно может быть открыто только одно такое диалоговое окно.

Свои подписи кнопок: при необходимости можно переопределить текст 
кнопок через buttonText: { yes: 'Да, очистить', no: 'Нет, оставить' }.

Пример аккуратного вывода с шириной окна

    const form = switchesFormPanel.getForm();
    const values = form.getValues();
    
    Ext.Msg.show({
        title: 'Информация',
        msg: '<b>Значения формы:</b><br/>' + Ext.encode(values),
        width: 420,
        buttons: Ext.Msg.OK,
        icon: Ext.MessageBox.INFO
    });