Ext.onReady( function() {

    const innerPanel = new Ext.Panel({

        border: false,
        layout: 'form',
        labelWidth: 100,
        // html: '<p> This is the main text inside the body of the panel ....  </p>',
        items:[
            {
                xtype: 'textfield',
                itemId: 'userNameField',
                fieldLabel: 'Name',
                name: 'userName',
            },
            {
                xtype:'textfield',
                itemId: 'commentField',
                fieldLabel: 'Comments',
                name: 'comment',
            }
        ],

        buttons: [{
            text: 'OK',
            handler: function() {

                const nameField = innerPanel.getComponent('userNameField');
                const commentField = innerPanel.getComponent('commentField');

                console.log('Значение полей: ', {
                    userName: nameField ? nameField.getValue() : '',
                    comment: commentField ? commentField.getValue() : ''
                });
            }
        }],
    });

    const config = {

        title: "Example of a panel with all zones ",
        width: 400,
        height: 300,
        renderTo: Ext.getBody(),
        border: true,
        layout: 'fit',

        tbar: [{
            text: "Action 1"
        }],
        items: [
            innerPanel
        ],
        bbar: ['Status text'],
    };

    const panel = new Ext.Panel(config);

});