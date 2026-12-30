Ext.onReady(function(){

    /**
     * @type {Ext.form.FormPanel} formPanel
     */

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
                name: 'myTextField2',
                fieldLabel: '2 тестовое поле',
            },
            {
                xtype:'compositefield',
                layout:'hbox',
                items:[
                    {
                        xtype: 'textfield',
                        name: 'myTextField3',
                        fieldLabel: 'Обычное текстовое поле',
                        flex:1
                    },
                    {
                        xtype: 'button',
                        text: 'button1',
                        handler: function (){
                            const myTextField3 = formPanel.getForm().findField('myTextField3').getValue();
                            console.log('formPanel.compositefield.button1|handler',myTextField3);
                            if(myTextField3 !==''){
                                formPanel.getForm().findField('myTextField1').setValue(myTextField3);
                            }
                        }
                    }
                ]
            },
        ]
    });

    new Ext.Window({
        title: 'Practical task 3',
        layout: 'fit',
        width: 400,
        height: 200,
        frame: true,
        items: [
            formPanel
        ],
        buttons:[
            {
                text:'Submit',
                handler: function(){
                    const myTextField1 = formPanel.getForm().findField('myTextField1');
                    console.log('Window.Submit.handler|myTextField1',myTextField1.value);

                    const myTextField2 = formPanel.getForm().findField('myTextField2');
                    console.log('Window.Submit.handler|myTextField2',myTextField2.value);

                    const myTextField3 = formPanel.getForm().findField('myTextField3').getValue();
                    console.log('Window.Submit.handler|myTextField3',myTextField3);
                }
            },
            {
                text:'Close',
                handler: function(btn){
                    const myWin = btn.findParentByType('window');
                    if(myWin){
                        myWin.close();
                    }
                }
            }
        ]
    }).show();


});