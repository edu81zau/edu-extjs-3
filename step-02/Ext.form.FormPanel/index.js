Ext.onReady(function () {

    const JSON_PATH = 'data/data2.json';

    //Запускает систему всплывающих подсказок
    Ext.QuickTips.init();


    const loginDetails = new Ext.Panel({
        title: 'Login Details',
        border: false,
        layout: 'form',
        frame: true,
        defaults: {
            anchor: '100%',
        },
        items: [
            {
                xtype: 'textfield',
                fieldLabel: 'Login',
                name: 'login',
                allowBlank: false,
//Показывает сообщение внизу поля, обязательного для заполнения
                msgTarget: 'under',
            },
            {
                xtype: 'textfield',
                fieldLabel: 'Password',
                name: 'password',
                allowBlank: false,
                minLength: 4,
                msgTarget: 'under',
                validator: function (value) {
                    const strCheck = Ext.util.Format.trim(value);
                    if (strCheck.length === 0) {
                        return true;
                    }
                    if (strCheck.length < 4) {
                        return 'The password must contain at least 4 characters.';
                    }
                    return true;
                }
            },
            {
                xtype: 'textfield',
                fieldLabel: 'Email',
                name: 'email',
                vtype: 'email',
                allowBlank: false,
                msgTarget: 'under',
            }
        ],
    });

    const addressDetails = new Ext.Panel({
        title: 'Address Details',
        border: false,
        layout: 'form',
        frame: true,
        defaults: {
            anchor: '100%',
        },
        items: [
            {
                xtype: 'container',
                layout: 'form',
                labelAlign: 'top',
                border: false,
                defaults: {
                    anchor: '100%',
                },
                items: [
                    {
                        xtype: 'textfield',
                        fieldLabel: 'Country',
                        name: 'country',
                    }
                ]
            },
            {
                xtype: 'textfield',
                fieldLabel: 'City',
                name: 'city'
            },
            {
                xtype: 'textfield',
                fieldLabel: 'Street',
                name: 'street'
            },
            {
                xtype: 'textfield',
                fieldLabel: 'House',
                name: 'house'
            },
            {
                xtype: 'textfield',
                fieldLabel: 'Apartment',
                name: 'apartment'
            }
        ]
    });

    const buttonSubmitConfig = {
        xtype: 'button',
        text: 'Submit',
        formBind: true,
        handler: function () {
            /**
             * @type {Ext.form.BasicForm}
             */
            const form = formPanelLoginDetails1.getForm();

            if (!form.isValid()) {
                return;
            }

            const values = form.getValues();

            // Удаляем notes, потому что метод getValues возвращает значения всех полей,
            // игнорируя свойство submitValue
            delete values.notes;

            const strJson = JSON.stringify({
                data: values ,
            }, null, 2);

            form.setValues({notes: strJson});

        }
    };

    const buttonToFileConfig = {
// В данном конфиге оставили поле success для имитации ответа сервера и последующего передачи данных
        xtype: 'button',
        text: 'SaveToFile',
        handler: async function () {

            const form = formPanelLoginDetails1.getForm();

            const values = form.getValues();
            delete values.notes;

            const strJson = JSON.stringify({
                success: true,
                data: values,
            }, null, 2);

            try {
                const handle = await window.showSaveFilePicker({
                    suggestedName: 'data2.json',
                    types: [{
                        description: 'JSON file',
                        accept: {'application/json': ['.json']},
                    }],
                });

                const writable = await handle.createWritable();
                await writable.write(strJson);
                await writable.close();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const formLoginDetailsConfig = {
        width: 460,
        layout: 'form',
        anchor: '100%',
        frame: true,
        monitorValid: true,
        items: [
            loginDetails,
            addressDetails,
            {
                xtype: 'textarea',
                fieldLabel: 'Notes',
                name: 'notes',
                anchor: '100%',
                height: 75
            },
        ],
        buttons: [
            buttonSubmitConfig,
            buttonToFileConfig,
            {
                text: 'Close',
                handler: function () {
                    createAccountWin1.hide();
                }
            }
        ]

    };

    const formPanelLoginDetails1 = new Ext.form.FormPanel(formLoginDetailsConfig);

    const createAccountWin1 = new Ext.Window({
        title: 'Create Account 1',
        layout: 'form',
        width: 480,
        autoHeight: true,
        anchor: '100%',
        closeAction: 'hide',
        items: [
            formPanelLoginDetails1,
        ]

    });

    createAccountWin1.show();

});