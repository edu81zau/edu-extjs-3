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

                    focus: function () {
                        //
                    },
                },
            },
            {
                xtype: 'textfield',
                name: 'text3',
                fieldLabel: 'Text 3',
                listeners: {
                    blur: function () {
                        //
                    },
                    change: function () {
                        //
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

    formPanel.on('text1render', function (tf, panel, isEnabled) {
        console.log('text1render', [this, arguments]);
        if (isEnabled) {
            console.log('render of text1');
        } else {
            console.log('Ups...');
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