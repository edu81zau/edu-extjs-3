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
                xtype:'compositefield',
                layout:'hbox',
                items:[
                    {
                        xtype:'userinfofield',
                        name: 'userinfofield1',
                        fieldLabel:'userinfofield1',
                        flex: 1
                    },
                    {
                        xtype: 'button',
                        text: '+',
                        handler: function() {
                            //
                        }
                    },
                    {
                        xtype: 'button',
                        text: 'X',
                        handler: function() {
                            //
                        }
                    }
                ],

            },
            {
                xtype:'compositefield',
                layout:'hbox',
                items:[
                    {
                        xtype:'userinfofield',
                        name: 'userinfofield2',
                        fieldLabel:'userinfofield2',
                        flex: 1
                    },
                    {
                        xtype: 'button',
                        text: '+',
                        handler: function() {
                            //
                        }
                    },
                    {
                        xtype: 'button',
                        text: 'X',
                        handler: function() {
                            //
                        }
                    }
                ],
            },
            {
                xtype: 'compositefield',
                layout:'hbox',
                items:[
                    {
                        xtype: 'textfield',
                        name:'textfield1',
                        fieldLabel:'textfield1',
                        flex:1
                    },
                    {
                        xtype:'button',
                        text:'get',
                        handler: function (){
                            //
                        }
                    },
                    {
                        xtype:'button',
                        text:'set',
                        handler: function (){
                            //
                        }
                    }
                ]
            }
        ],
    });


    new Ext.Window({
        title: 'Practical task 4',
        layout: 'fit',
        width: 400,
        height: 400,
        frame: true,
        listeners:{
            afterrender: function(win) {
                const jsonString = JSON.stringify({
                    name1 : 'Иванов', // Фамилия
                    name2 : 'Иван', // Имя
                    name3 : 'Иванович', // Отчество
                    birthday : Ext.util.Format.date(new Date(),'d.m.Y'),
                    sex : 'M'
                });

                console.log('Window.listeners.afterrender|jsonString',jsonString);

                formPanel.getForm().findField('userinfofield1').setValue(jsonString);

                const jsonObj = JSON.parse(jsonString);

                console.log('Window.listeners.afterrender|jsonObj',jsonObj);

                const myJsonString = formPanel.getForm().findField('userinfofield1').getValue();

                console.log('Window.listeners.afterrender|myJsonString',myJsonString);
            }
        },
        items:[
            formPanel
        ],
        buttons:[
            {
                text:'Reset',
                handler:function (){
                    //
                }
            },
            {
                text:'Submit',
                handler:function (){
                    //
                }
            },
            {
                text:'Close',
                handler: function (btn){
                    const myWin = btn.findParentByType('window');
                    if(myWin){
                        myWin.close();
                    }
                }

            },
        ],
    }).show();

});