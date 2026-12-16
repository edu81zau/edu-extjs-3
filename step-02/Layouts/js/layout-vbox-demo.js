( function () {

    let win = null;
    window.layoutVBoxDemo = function() {

        if(win && !win.isDestroyed) {
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 5: layout vbox',
            width: 450,
            height: 320,
            layout: 'vbox',
            frame: true,
            layoutConfig: {
                align: 'stretch',
            },
            items: [
                {
                    xtype: 'panel',
                    title: 'Top (flex: 1)',
                    frame: true,
                    flex: 1,
                    html: '1 доля высоты, во всю ширину',
                },
                {
                    xtype: 'panel',
                    title: 'Bottom (flex: 1)',
                    frame: true,
                    flex: 2,
                    html: '2 доли высоты, во всю ширину',
                }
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