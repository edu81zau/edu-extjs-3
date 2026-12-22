Ext.onReady(function () {

    const app = {
        name: 'my super application',
        /**
         * @type Ext.form.FormPanel
         */
        formPanel: undefined,
        getFormValues: function () {
            console.log('app.getFormValues', [this, arguments]);
            return this.formPanel.getForm().getValues();
        }
    };

    const formPanel = app.formPanel = new Ext.form.FormPanel({
        xtype: 'form',
        frame: true,
        autoHeight: true,
        defaults: {
            anchor: '100%'
        },
        items: [
            {
                xtype: 'textfield',
                name: 'text1',
                fieldLabel: 'Text 1',

                listeners: {
                    render: function (textField) {
                        console.log('text1.listeners.render|simple', textField);
                        formPanel.fireEvent('text1render', textField, formPanel, true);
                    },
                },
            },
            {
                xtype: 'textfield',
                name: 'text2',
                fieldLabel: 'Text 2',
                listeners: {
                    focus: function (textField) {
                        console.log('text2.listeners.focus|simple', textField);
                        formPanel.fireEvent('text2focus', textField, formPanel, true);
                    },
                },
            },
            {
                xtype: 'textfield',
                name: 'text3',
                fieldLabel: 'Text 3',
                listeners: {
                    blur: function (textField) {
                        console.log('text3.listeners.blur|simple', textField);
                        formPanel.fireEvent('text3blur', textField, formPanel, true);
                    },
                    change: function (textField, newValue, oldValue) {
                        console.log('text3.listeners.change|simple', textField);
                        formPanel.fireEvent('text3change', textField, formPanel, true, newValue, oldValue);
                    }
                },

            }
        ],
        listeners: {
            'my-super-event': (...args) => {
                console.log('formPanel.my-super-event', [this, args]);
                console.log('formPanel.my-super-event|values', [app.getFormValues()]);
            },
        },
        buttons: [

            {
                itemId: 'button1',
                text: 'fire: text1render',
                handler: (...args) => {
                    console.log('button1.listeners.handler', [this, args]);
                    formPanel.fireEvent('text1render', 'arg1value', 'arg2value');
                },
                listeners: {
                    // render: {
                    //     // scope: this, // Uncaught TypeError: this.getFormValues is not a function
                    //     scope: app,
                    //     fn: function (field) {
                    //         console.log('button1.listeners.render|by-config', [this, arguments]);
                    //         console.log('button1.listeners.render|by-config|values', [this.getFormValues()]);
                    //
                    //     }
                    // },

                    render: function (field) {
                        console.log('button1.listeners.render|simple', [this, arguments]);
                        console.log('button1.listeners.render|simple|values', [this.getFormValues()]);

                        formPanel.fireEvent('my-super-event', 'arg1value', 'arg2value')
                    }.bind(app),
                }
            },

            {
                itemId: 'button2',
                text: 'fire: my-super-event',
                handler: (...args) => {
                    console.log('button2.listeners.handler', [this, args]);
                    app.formPanel.fireEvent('my-super-event', 'arg-called-from-button');
                },
            }
        ]
    });

    formPanel.addEvents('text1render');
    formPanel.addEvents('text2focus');
    formPanel.addEvents('text3blur');
    formPanel.addEvents('text3change');


    formPanel.on('text1render', function (tf, panel, isEnabled) {
        console.log('text1render', [this, arguments]);
        if (isEnabled) {
            console.log('render of text1');
        } else {
            console.log('Ups...');
        }
    });

    formPanel.on('text2focus', function (tf, panel, isEnabled) {
        console.log('text2focus', [this, arguments]);
        if (isEnabled) {
            console.log('focus of text2');
        } else {
            console.log('Ups...');
        }
    });

    formPanel.on('text3blur', function (tf, panel, isEnabled) {
        console.log('text3blur', [this, arguments]);
        if (isEnabled) {
            console.log('blur of text3');
        } else {
            console.log('Ups...');
        }
    });

    formPanel.on('text3change', function (tf, panel, isEnabled, newValue, oldValue) {
        console.log('args:',
            {
                isEnabled: isEnabled,
                newValue: newValue,
                oldValue: oldValue,
                eq: newValue === oldValue
            }
        );

        if (!isEnabled) {
            console.log('Ups...');
            return;
        }

        if (newValue === '') {
            console.log('newValue empty');
        } else if (newValue === oldValue) {
            console.log('newValue === oldValue');
        } else {
            console.log('newValue changed:', newValue);
        }

    });


    new Ext.Window({
        title: 'Testing own events',
        width: 650,
        autoHeight: true,
        modal: true,
        items: [
            formPanel,
        ]
    }).show();

});