( function () {

    let win = null;
    window.layoutHBoxDemo = function () {
        if(win && !win.isDestroyed) {
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 4: layout hbox',
            width: 450,
            height: 250,
            layout: 'hbox',
            frame: true,
            layoutConfig: {
                align: 'stretch',
            },
            items: [
                {
                    xtype: 'panel',
                    title: 'Left (flex: 1)',
                    frame: true,
                    flex: 1,
                    html: '1 share'
                },
                {
                    xtype: 'panel',
                    title: 'Right (flex: 2)',
                    frame: true,
                    flex: 2,
                    html: '2 share'
                }
            ]
        });
        win.show();
        return win;
    };
})();