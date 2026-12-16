
Ext.onReady(function () {

    const tabBaseConfig = {
        title: 'Base',
        anchor: '100%',
        itemId: 'base',
        frame: true,
        items: [
            {
                xtype: 'fieldset',
                itemId: 'baseFieldSet',
                title: 'Base Panel',
                autoHeight: true,
                layout: 'form',
                border: false,
                collapsible: true,
                collapsed: true,
                items: [
                    {
                        xtype: 'textfield',
                        itemId: 'textBase',
                        anchor: '100%',
                        name: 'textBase',
                        fieldLabel: 'Basic information',
                    },
                    {
                        xtype: 'checkboxgroup',
                        itemId: 'groupChooseGender',
                        fieldLabel: 'Choose gender',
                        anchor: '50%',
                        items: [
                            {
                                boxLabel: 'M',
                                name: 'gender',
                                checked: true,
                                inputValue:'male',
                            },
                            {
                                boxLabel: 'W',
                                name: 'gender',
                                inputValue:'women',
                            }
                        ]
                    },
                ]
            }
        ]
    };

    const tabInfoConfig = {
        title: 'Info',
        anchor: '100%',
        itemId: 'info',
        frame: true,
        items:[
            {
                xtype: 'container',
                layout: 'form',
                anchor: '100%',
                items: [
                    {
                        xtype:'textarea',
                        name: 'usualInfo',
                        height: 300,
                        anchor: '100%',
                        fieldLabel: 'Usual information',
                    }
                ]
            }
        ]
    };

    const tabPanelConfig = {
        activeTab: 0,
        height: 150,
        enableTabScroll: true,
        frame: true,
        items: [
                tabBaseConfig,
                tabInfoConfig,
        ]
    };

    const tabPanel = new Ext.TabPanel(tabPanelConfig);

    const mainFormPanelConfig = {
        width: 500,
        frame: true,
        layout: 'form',
        border: false,
        items: [
            tabPanel,
            {
                xtype: 'button',
                text: 'Show',
                handler: function () {
                    const form = mainFormPanel.getForm();
                    if(!form.isValid()) {
                        return;
                    }

                    const values = form.getValues();
                    delete values.usualInfo;

                    //console.log('Values = ',  values);

                    let arrayCheckes = [];

                    if(values.gender){
                        arrayCheckes = Ext.isArray(values.gender) ? values.gender : [values.gender];
                    }

                    const tempStr = Ext.apply({}, values,{
                        gender: arrayCheckes
                    });

                    const jsonText = JSON.stringify(tempStr,null,2);

                    form.setValues(
                        {
                            usualInfo: jsonText,
                        }
                    );

                    //console.log('arrayCheckes = ',  arrayCheckes);
                    tabPanel.setActiveTab('info');
                }
            }
        ]
    };

    const mainFormPanel = new Ext.form.FormPanel(mainFormPanelConfig);

    new Ext.Window({
        title: 'Demo window',
        width: 500,
        frame: true,
        items: [
            mainFormPanel,
        ]
    }).show();

});