( function (){

    let win = null;

    window.layoutColumnDemo = function( ) {

        if(win && !win.isDestroyed){
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title:'Example 8: layout column',
            width:520,
            height:280,
            layout:'column',
            frame:true,
            autoScroll:true,
            items:[
                {
                    xtype: 'panel',
                    title: 'Column 1 (35%)',
                    columnWidth: 0.35,
                    height: 150,
                    frame: true,
                    html: 'columnWidth: 0.35',
                },
                {
                    xtype: 'panel',
                    title: 'Column 2 (65%)',
                    columnWidth: 0.65,
                    height: 150,
                    frame: true,
                    html: 'columnWidth: 0.65',
                },
                {
                    xtype: 'panel',
                    title: 'Fixed width (140px)',
                    width: 140,
                    height: 90,
                    frame: true,
                    html: 'width: 140',
                },
                {
                    xtype: 'panel',
                    title: 'Remaining width',
                    columnWidth: 1,
                    height: 90,
                    frame: true,
                    html: 'Если сумма columnWidth в строке меньше/больше 1 или есть фиксированный width, элементы переносятся по строкам'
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