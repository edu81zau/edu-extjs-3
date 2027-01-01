Ext.onReady(function(){

/**
 * @type {Ext.form.FormPanel} formPanel
*/


    const formPanel = new Ext.form.FormPanel({
        title:'Тестовое окно с формой',
        frame: true,
        layout: 'form',
        defaults:{
            anchor: '100%'
        },
        items:[
            {
                xtype:'userinfofield',
                name: 'userinfofield1',
                fieldLabel:'userinfofield1',
            },
        ],
    });


    new Ext.Window({
        title: 'Practical task 4',
        layout: 'fit',
        width: 400,
        height: 400,
        frame: true,
        items:[
            formPanel
        ],
    }).show();

});