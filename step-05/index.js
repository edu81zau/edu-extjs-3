
Ext.onReady(function () {
    Ext.QuickTips.init();

    const individualCheckConfig = {
        items:[
            {
                xtype: 'fieldset',
                title: 'Индивидуальные checkboxes',
                autoHeight: true,
                //border: false,
                defaults: {
                    msgTarget: 'side',
                    anchor: '95%'
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: '1-group',
                        fieldLabel: 'Checkbox'
                    },
                    {
                        xtype: 'checkbox',
                        fieldLabel: 'Favorite Animals',
                        boxLabel: 'Dog',
                        name: 'dog',
                        // inputValue: 'dog'
                    },
                    {
                        xtype: 'checkbox',
                        fieldLabel: '',
                        labelSeparator: '',
                        boxLabel: 'Cat',
                        name: 'cat',
                        // inputValue: 'cat'
                    },
                    {
                        xtype: 'checkbox',
                        checked: true,
                        hideLabel: true,
                        boxLabel: 'Monkey',
                        name: 'monkey',
                        //inputValue: 'monkey'
                    },
                ],
            }
        ]
    };

    const individualRadioConfig = {
        items:[
            {
                xtype: 'fieldset',
                title: 'Индивидуальные radios',
                autoHeight: true,
                //border: false,
                defaults: {
                    msgTarget: 'under',
                    anchor: '95%'
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: '2 group',
                        fieldLabel: 'Radio'
                    },
                    {
                        xtype: 'radio',
                        checked: true,
                        fieldLabel: 'Favorite Color',
                        boxLabel: 'Red',
                        name: 'fav-color',
                        inputValue: 'red',
                    },
                    {
                        xtype: 'radio',
                        fieldLabel: '',
                        labelSeparator: '',
                        boxLabel: 'Blue',
                        name: 'fav-color',
                        inputValue: 'blue'
                    },
                    {
                        xtype: 'radio',
                        hideLabel: true,
                        boxLabel: 'Green',
                        name: 'fav-color',
                        inputValue: 'green'
                    }
                ],
            },
        ]
    };

    const hideCheckboxesConfig = {
        xtype: 'fieldset',
        title: 'Hide Checkboxs',
        autoHeight: true,
        layout: 'form',
        collapsed: true,
        collapsible: true,
        border: false,
        items: [
            {
                xtype: 'textfield',
                name: '3 group',
                fieldLabel: 'Check',
                //anchor: '95%'
            },
            {
                xtype: 'checkboxgroup',
                fieldLabel: 'Auto layout',
                items: [
                    {
                        boxLabel: 'Check 1',
                        name: 'ch-auto-1',
                        inputValue: 'check-1/1'
                    },
                    {
                        boxLabel: 'Check 2',
                        name: 'ch-auto-2',
                        inputValue: 'check-1/2'
                    },
                    {
                        boxLabel: 'Check 3',
                        name: 'ch-auto-3',
                        inputValue: 'check-1/3'
                    },
                    {
                        boxLabel: 'Check 4',
                        name: 'ch-auto-4',
                        inputValue: 'check-1/4'
                    },
                    {
                        boxLabel: 'Check 5',
                        name: 'ch-auto-5',
                        checked: true,
                        inputValue: 'check-1/5'
                    },
                ]
            },
            {
                xtype: 'checkboxgroup',
                fieldLabel: '2 columns',
                columns: 2,
                items: [
                    {
                        boxLabel: 'Check 1',
                        name: 'ch-column-1',
                        inputValue: 'check-2/1'
                    },
                    {
                        boxLabel: 'Check 2',
                        name: 'ch-column-2',
                        inputValue: 'check-2/2'
                    },
                    {
                        boxLabel: 'Check 3',
                        name: 'ch-column-3',
                        checked: true,
                        inputValue: 'check-2/3'
                    },
                    {
                        boxLabel: 'Check 4',
                        name: 'ch-column-4',
                        inputValue: 'check-2/4'
                    },
                ]
            },
            {
                xtype: 'checkboxgroup',
                fieldLabel: 'Много колонок <br /> (ширина настраивается)',
                columns: [100, 100],
                vertical : true,
                items: [
                    {
                        boxLabel: 'Check 1',
                        name: 'ch-custwidth',
                        inputValue: 'check-3-1',
                    },
                    {
                        boxLabel: 'Check 2',
                        name: 'ch-custwidth',
                        inputValue: 'check-3-2',
                        checked: true
                    },
                    {
                        boxLabel: 'Check 3',
                        name: 'ch-custwidth',
                        inputValue: 'check-3-3',
                    },
                    {
                        boxLabel: 'Check 4',
                        name: 'ch-custwidth',
                        inputValue: 'check-3-4',
                    },
                ]
            }
        ],
    }


    const switchesFormPanel = new Ext.form.FormPanel({
        frame: true,
        monitorValid: true,
        items: [
            {
                xtype: 'container',
                layout: 'column',
                defaults: {
                    columnWidth: '.5'
                },
                items: [
                    individualCheckConfig,
                    individualRadioConfig,{
                        xtype: 'checkboxgroup',
                        fieldLabel: 'Multi-Column<br />(custom widths)',
                        // Specify exact column widths (could also include float values for %)
                        columns: [100, 100],
                        vertical: true,
                        items: [
                            {boxLabel: 'Item 1', name: 'cb-custwidth', inputValue: 1},
                            {boxLabel: 'Item 2', name: 'cb-custwidth', inputValue: 2, checked: true},
                            {boxLabel: 'Item 3', name: 'cb-custwidth', inputValue: 3},
                            {boxLabel: 'Item 4', name: 'cb-custwidth', inputValue: 4},
                            {boxLabel: 'Item 5', name: 'cb-custwidth', inputValue: 5}
                        ]
                    },
                ]
            },
            hideCheckboxesConfig,
        ],
        buttons: [
            {
                xtype: 'button',
                text: 'submit',
                handler: ()=>{
                    switchesFormPanel.getForm().submit('/some-controller/some-action');
                }
            },
            {
                text: 'Show',
                handler: function (){

                    const form = switchesFormPanel.getForm();
                    const values = form.getValues();

                    const labelsMap = {
                        dog: 'Dog',
                        cat: 'Cat',
                        monkey: 'Monkey'
                    };

                    const lines = Object.keys(values).map(function (key) {
                        const title = labelsMap[key] || key;
                        const rawVal = values[key];

                        const formattedVal = rawVal === 'on'
                            ? 'выбрано'
                            : Ext.util.Format.ellipsis(
                                Ext.util.Format.htmlEncode(String(rawVal)),
                                40
                            );

                        return '<b>' + Ext.util.Format.htmlEncode(title) + ':</b> ' + formattedVal;
                    });

                    lines.push('<pre>' + JSON.stringify(values, null, 2 ) + '</pre>');

                    const userMessage = lines.length > 0
                        ? lines.join('<br/>')
                        : 'Ничего не выбрано и не заполнено.';

                    Ext.Msg.show({
                        title: 'Выбранные значения',
                        msg: userMessage,
                        width: 400,
                        buttons: Ext.Msg.OK,
                        icon: Ext.MessageBox.INFO
                    });                },
            }
        ]
    });

    new Ext.Window({
        title: 'Check Demo',
        width: 600,
        autoHeight: true,
        items: [switchesFormPanel]
    }).show();
});