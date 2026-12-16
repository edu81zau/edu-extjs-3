( function (){

    let win = null;

    window.layoutAccordionDemo = function (){

        if(win && !win.isDestroyed){
            if(!win.isVisible()){
                win.show();
            }
            win.toFront();
            return win;
        }

        win = new Ext.Window({
            title: 'Example 6: layout accordion',
            width: 450,
            height: 320,
            layout: 'accordion',
            frame: true,
            layoutConfig: {
                animate: true,
                activeOnTop: false,
                fill:true,
                titleCollapse: true,
            },
            items: [
                {
                    xtype: 'panel',
                    title: 'Section 1: General',
                    html: 'Содержимое первой секции аккордеона.'
                },
                {
                    xtype: 'panel',
                    title: 'Section 2: Settings',
                    html: 'Содержимое второй секции аккордеона.'
                },
                {
                    xtype: 'panel',
                    title: 'Section 3: Details',
                    html: 'Содержимое третьей секции аккордеона.'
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
    }
    })();