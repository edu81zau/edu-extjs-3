( function () {

    let win = null;

    window.layoutAbsoluteDemo = function () {

        if(win && !win.isDestroyed) {
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 7: layout absolute',
            width: 480,
            height: 320,
            layout: 'absolute',
            frame: true,
            items: [
                {
                    xtype: 'panel',
                    title: 'Top-Left Panel',
                    frame: true,
                    x: 10,
                    y: 10,
                    width: 210,
                    height: 110,
                    html: 'x: 10, y: 10'
                },
                {
                    xtype: 'panel',
                    title: 'Top-Right Panel',
                    frame: true,
                    x: 230,
                    y: 10,
                    width: 210,
                    height: 110,
                    html: 'x: 230, y: 10'
                },
                {
                    xtype: 'panel',
                    title: 'Bottom Panel',
                    frame: true,
                    x: 10,
                    y: 130,
                    anchor: '-20 -140',
                    html: 'x: 10, y: 130 + anchor: "-20 -140"'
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