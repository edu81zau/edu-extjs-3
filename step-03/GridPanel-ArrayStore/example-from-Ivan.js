Ext.onReady(function (){

    Ext.QuickTips.init();

    const companiesArrayStoreConfig = {
        storeId: 'companiesStore',
        idIndex: 0,
        fields: [
            'company',
            {
                name: 'price',
                type: 'float',
            },
            {
                name: 'change',
                type: 'float'
            },
            {
                name: 'pctChange',
                type: 'float'
            },
            {
                name: 'lastChange',
                type: 'date',
                dateFormat: 'n/j h:ia'
            },
        ],
        data: [
            ['3m Co', 71.72, 0.02, 0.03, '9/1 12:00am'],
            ['Alcoa Inc', 29.01, 0.42, 1.47, '9/1 12:00am'],
            ['Boeing Co.', 75.43, 0.53, 0.71, '9/1 12:00am'],
            ['Hewlett-Packard Co.', 36.53, -0.03, -0.08, '9/1 12:00am'],
            ['Wal-Mart Stores, Inc.', 45.45, 0.73, 1.63, '9/1 12:00am']
        ]
    };

    const companiesArrayStore = new Ext.data.ArrayStore(companiesArrayStoreConfig);

    const companiesColumnsConfig = [
        {
            header : '-company-',
            sortable : true,
            dataIndex : 'company',
            width : 200,
            // renderer: function (value, metaData,record){
            //     console.log("company.renderer", arguments);
            //     const companyName = value;
            //     const companyPrice = record.get('price');
            //     return '<b>' + companyName + '</b> <span style="color: green;">$' + companyPrice+ '</span>';
            // }
        },
        {
            header : '-change-',
            sortable : true,
            dataIndex : 'change',
        },
        {
            header : '-pctChange-',
            sortable : true,
            dataIndex : 'pctChange',
        },
        {
            header : '-lastChange-',
            sortable : true,
            dataIndex : 'lastChange',
            width : 120,
            renderer : Ext.util.Format.dateRenderer('d.m.Y H:i:s')
        }
    ];

    const companiesColumnModelConfig = {
        columns: companiesColumnsConfig
    };

    const companiesColumnModel = new Ext.grid.ColumnModel(companiesColumnModelConfig);

    const companiesGridConfig = {
        store: companiesArrayStore,
        cm: companiesColumnModel,
        autoHeight: true,
        viewConfig:{
            forceFit: true,
            scrollOffset: 0
        }
    };

    const companiesGrid = new Ext.grid.GridPanel(companiesGridConfig);

    function add2log(msg) {
        if (!formPanel || typeof formPanel.getForm !== 'function') {
            return;
        }


        const fieldLog = formPanel.getForm().findField('fieldLog');
        if (!fieldLog) {
            console.warn('Поле fieldLog не найдено в форме');
            return;
        }

         const safeMsg = (msg === undefined || msg === null) ? '' : String(msg);
         const currentText = fieldLog.getValue() || '';
        // const timestamp = Ext.util.Format.date(new Date(), 'Y-m-d H:i:s');
        // const line = '[' + timestamp + '] ' + safeMsg;

        const newText = '[' + new Date() + '] ' + safeMsg;// + "\n" + fieldLog.getValue();

        console.log('add2log.msg', newText);

        fieldLog.setValue(currentText ? (newText + '\n' + currentText) : newText);
    }

    function showJsonMessage(title, payload) {
        const jsonText = JSON.stringify(payload, null, 2);
        Ext.Msg.show({
            title: title,
            msg: '<pre>' + Ext.util.Format.htmlEncode(jsonText) + '</pre>',
            buttons: Ext.Msg.OK,
            icon: Ext.Msg.INFO
        });
    }
    function createComboSelectListener(comboName) {
        return {
            select: function(field, record) {
                add2log(comboName + '/select: ');
                const payload = {
                    combo: comboName,
                    value: field.getValue(),
                    record: record ? record.data : null
                };
                //showJsonMessage('Выбрана запись (' + comboName + ')', payload);
            }
        };
    }

    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout: 'form',
        autoHeight: true,
        width: 600,
        defaults:{
            anchor: '100%'
        },
        items:[
            {
                xtype: 'fieldset',
                title:'Операции над "combo" с разными настройками',
                layout:'form',
                defaults: {
                    anchor: '100%',
                },
                items:[
                    {
                        xtype:'combo',
                        fieldLabel:'combo1',
                        name:'combo1',
                        valueField: 'company',
                        displayField:'company',
                        mode:'local',
                        lastQuery: '',
                        store: companiesArrayStore,
                        triggerAction: 'all',
                        listeners: createComboSelectListener('combo1')
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: 'combo2',
                        name: 'combo2',
                        valueField: 'company',
                        displayField: 'company',
                        mode: 'local',
                        lastQuery: '',
                        store: companiesArrayStore,
                        selectOnFocus : true,
                        triggerAction : 'all',
                        listeners: createComboSelectListener('combo2')
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: 'combo3',
                        name: 'combo3',
                        valueField: 'company',
                        displayField: 'company',
                        mode: 'local',
                        lastQuery: '',
                        store: companiesArrayStore,
                        editable : false, // Запрещаем редактирование (нет автоподстановки, нельзя вносить несуществующие значения)
                        //в стандартном Ext.form.ComboBox в Ext JS 3.4 такого свойства нет
                        //isAllowRawValue : true, // Допускается отображение значения, которого нет в списке
                        triggerAction : 'all',
                        listeners: createComboSelectListener('combo3')
                    },
                ]
            },
            {
                xtype :'compositefield',
                layout:'form',
                defaults:{
                    anchor:'100%'
                },
                items:[
                    {
                        xtype: 'textfield',
                        name: 'fieldFilterText',
                        fieldLabel:' Фильтр по "company"',
                        flex: 1
                    },
                    {
                        xtype: 'checkbox',
                        hideLabel: true,
                        boxLabel:'Вкл/Откл',
                        width:60,
                        listeners:{
                            'check' :function (field, checked){
                                if(checked){
                                    companiesArrayStore.filter('company', formPanel.getForm().findField('fieldFilterText').getValue());
                                    add2log('filter UP');
                                } else{
                                    companiesArrayStore.clearFilter();
                                    add2log('filter DN');
                                }
                            }
                        },
                    }
                ]
            },
            companiesGrid,

            {
                xtype: 'fieldset',
                title:'Вывод выбранной информации в "combo" с разными настройками',
                layout:'form',
                defaults: {
                    anchor: '100%',
                },
                items:[
                    {
                        xtype : 'textarea',
                        name : 'fieldLog',
                        readOnly : true,
                        height : 200,
                        hideLabel : true
                    }
                ]
            }

        ]

    });

    const win = new Ext.Window({
        title: 'Набор данных',
        modal: true,
        layout: 'fit',
        border: false,
        frame: true,
        height: 500,
        autoHeight: true,
        width: 600,
        shadow: false,
        items:[formPanel],
        buttons : [
            {
                text : 'Submit',
                handler : function() {
                    //console.log("submit.handler",arguments);
                },

            },
            {
                text : 'Close',
                handler : function() {
                    //console.log("close.handler",arguments);
                    win.close();
                },

            }
        ]
    }).show();

});