( function () {

    let win = null;
    window.layoutFormDemo = function () {
        if(win && !win.isDestroyed) {
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 3: layout form',
            width: 450,
            height: 280,
            layout: 'anchor',
            frame: true,
            items: [
                {
                    xtype: 'container',
                    layout:'form',
                    labelAlign: 'left',
                    frame: true,
                    anchor:'100%',
                    items: [
                        {
                            xtype: 'textfield',
                            anchor: '98%',
                            fieldLabel: 'Name',
                            name: 'name',
                        },
                    ]
                },
                {
                    xtype: 'container',
                    layout:'form',
                    labelAlign: 'top',
                    anchor:'100%',
                    items: [
                        {
                            xtype: 'textfield',
                            anchor: '98%',
                            fieldLabel: 'Surname',
                            name: 'surname',
                        }
                    ]
                },
            ],
            listeners: {
                destroy: function(){
                    win = null;
                }
            }
        });
        win.show();
        return win;
    };
})();