//Сделать индексный навигатор по шагам, дабы потом было понятно, где что рассматривалось
// Каждый layout в своем js файле
// Можно сделать в index.html panel с buttons, по нажатии на каждую из которых будет
// появляться отдельное окно со своим layout
//  function layoutFitDemo (){
//  const win = new Ext.window
// win.show();
// return win;
//  }
Ext.onReady(function(){

    const tabFit = {
        title: '1. fit',
        layout: 'fit',
        frame: true,
        items: [
            {
                xtype: 'textarea',
                frame: true,
                value: 'Потяните за край окна — textarea растянется на всю вкладку.',
            }
        ]
    };

    const tabForm = {
        title:'2. form',
        xtype: 'form',
        labelWidth: 90,
        frame: true,
        defaults: {
            anchor: '100%'
        },
        items: [
            {
                xtype: 'textfield',
                fieldLabel: 'Name',
                name: 'name',
            },
            {
                xtype: 'textfield',
                fieldLabel: 'Surname',
                name: 'surname',
            }
        ]
    };

    const tabHboxFlex = {
        title:'3. hbox + flex',
        layout: 'hbox',
        frame: true,
        layoutConfig: {
            align: 'stretch',
        },
        items: [
            {
                xtype: 'panel',
                title: 'Left (flex: 1)',
                flex: 1,
                html: '1 share'
            },
            {
                xtype: 'panel',
                title: 'Right (flex: 1)',
                flex: 2,
                html: '2 share'
            }
        ]
    };

    const tabBorder = {
        title:'4. border',
        layout: 'border',
        items: [
            {
                region: 'north',
                height: 45,
                html: '<b> Hat (north)</b>'
            },
            {
                region: 'west',
                width: 150,
                split: true,
                collapsible: true,
                title: 'Menu (west)',
                html: 'Menu items'
            },
            {
                region: 'center',
                html: '<b> Main area (center)</b>',
            },
            {
                region: 'south',
                height: 45,
                html: '<b> Foot (south)</b>'
            }
        ]
    };

    const tabPanel = {
        xtype: 'tabpanel',
        activeTab: 0,
        frame: true,
        items: [
            tabFit,
            tabForm,
            tabHboxFlex,
            tabBorder
        ]
    };


    const windowConfig = {
        title:'Inspection layout in Ext JS 3.4',
        width: 620,
        height: 400,
        layout: 'fit',
        frame: true,
        items: [
            tabPanel
        ]
    };

    new Ext.Window(windowConfig).show()
});