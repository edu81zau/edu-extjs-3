Ext.onReady(function(){

    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout: 'form',
        defaults:{
            anchor: '100%'
        },
        items: [
            {
                xtype: 'textfielduppercase',
                name: 'myTextField1',
                fieldLabel: '1 тестовое поле',
            },
            {
                xtype: 'textfielduppercase',
                name: 'myTextField3',
                fieldLabel: '2 тестовое поле',
            },
            {
                xtype: 'textfield',
                name: 'myTextField3',
                fieldLabel: 'Обычное текстовое поле',
            },

        ]
    });

    new Ext.Window({
        title: 'Practical task 3',
        width: 800,
        height: 400,
        layout: 'fit',
        frame: true,
        items: [
            formPanel
        ],
    }).show();


});