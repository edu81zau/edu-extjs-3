( function () {

    let win = null;
    window.layoutBorderDemo = function () {
        if(win && !win.isDestroyed) {
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 2: layout border',
            width: 450,
            height: 250,
            layout: 'border',
            frame: true,
            defaults:{
                frame: true,
            },
            items: [
                {
                    region      : 'north',
                    split       : true,
                    minHeight   : 25,
                    html        : '<b> Hat (north)</b>'
                },
                {
                    region      : 'west',
                    width       : 150,
                    split       : true,
                    collapsible : true,
                    title       : 'Menu (west)',
                    html        : 'Menu items'
                },
                {
                    region      : 'east',
                    width       : 150,
                    split       : true,
                    collapsible : true,
                    title       : 'Menu (east)',
                    html        : 'Menu items'
                },
                {
                    region      : 'center',
                    html        : '<b> Main area (center)</b>',
                },
                {
                    region      : 'south',
                    minHeight   : 25,
                    split       : true,
                    html        : '<b> Foot (south)</b>'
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