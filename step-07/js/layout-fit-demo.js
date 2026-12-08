(function () {

    let win = null;
    window.layoutFitDemo = function () {
        if (win && !win.isDestroyed) {
            if (!win.isVisible()) {
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 1: layout fit',
            width: 450,
            height: 250,
            layout: 'fit',
            items: [
                {
                    xtype: 'textarea',
                    value: 'Потяните за край окна — textarea растянется на всю вкладку.',
                }
            ],
            listeners: {
                destroy: function () {
                    win = null;
                }
            }
        });
        win.show();
        return win;
    };
})();