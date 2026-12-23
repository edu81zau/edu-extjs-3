Ext.onReady(function () {

    Ext.QuickTips.init();

    const companiesJsonStore = new Ext.data.JsonStore({
        url: 'data/companies.json',
        root: 'items',
        idProperty: 'company',
        autoLoad: true,
        fields: [
            'company',
            {
                name: 'price',
                type: 'float'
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
            {
                name: 'is_grow',
                type: 'boolean',
                // Это работает в новых версиях ExtJs
                // calculate: function(data) {
                //     console.log('------------', data);
                //     return data.pctChange > 0;
                // }
            }
        ],
        listeners: {
            load: function (store, records) {
                console.log('Загружено записей из JSON:', records.length);

                // Вычисляем значения на уровне Store
                records.forEach(function (record) {
                    const
                        pctChange = record.get('pctChange'),
                        is_grow = pctChange > 0
                    ;
                    record.set('is_grow', is_grow)
                })
            },
            exception: function (proxy, type, action, options, response) {
                Ext.Msg.alert(
                    'Ошибка загрузки',
                    'Не удалось загрузить companies.json (статус: ' + response.status + ')'
                );
            }
        }
    });

    function calculationPct(value) {
        return value > 0 ? 'Yes (growth)' : 'No (down)';
    }

    const companiesGrid = new Ext.grid.GridPanel({
        store: companiesJsonStore,
        height: 150,
        viewConfig: {
            forceFit: true,
            scrollOffset: 0
        },
        cm: new Ext.grid.ColumnModel({
            columns: [
                {
                    header: 'Компания',
                    dataIndex: 'company',
                    sortable: true,
                    width: 200
                },
                {
                    header: 'Цена',
                    dataIndex: 'price',
                    sortable: true
                },
                {
                    header: 'Изменение',
                    dataIndex: 'change',
                    sortable: true
                },
                {
                    header: '% изм.',
                    dataIndex: 'pctChange',
                    sortable: true
                },
                {
                    header: 'Обновлено',
                    dataIndex: 'lastChange',
                    sortable: true,
                    width: 130,
                    renderer: Ext.util.Format.dateRenderer('d.m.Y H:i:s')
                },
                {
                    header: 'Рост?',
                    dataIndex: 'pctChange',
                    renderer: calculationPct
                },
                {
                    header: 'Рост2?',
                    dataIndex: 'pctChange',
                    renderer: function (value) {
                        return value > 0;
                    }
                },
                {
                    header: 'is_grow renderer',
                    dataIndex: 'is_grow',
                    renderer: function (value, metaData, record, rowIndex, colIndex, store) {
                        return value ? 'T' : 'F';
                    }
                },
            ]
        })
    });

    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout: 'form',
        autoHeight: true,
        defaults: {
            anchor: '100%',
        },
        xtype: 'compositefield',
        items: [
            {
                xtype: 'textfield',
                name: 'fieldFilterText',
                fieldLabel: 'Компания',
                flex: 1
            },
            {
                xtype: 'numberfield',
                name: 'fieldPrice',
                fieldLabel: 'Цена',
                flex: 1,
                readOnly: true,
                allowDecimals: true,
                decimalPrecision: 2,
                decimalSeparator: '.',
                allowNegative: false,
                minValue: 0,
            },
            {
                xtype: 'numberfield',
                name: 'fieldChange',
                fieldLabel: 'Изменение',
                flex: 1,
                readOnly: true,
                allowDecimals: true,
                decimalPrecision: 2,
                decimalSeparator: '.',
                allowNegative: true,
                minValue: 0,
            },
            {
                xtype: 'numberfield',
                name: 'fieldPercent',
                fieldLabel: '% изм.',
                flex: 1,
                readOnly: true,
                allowDecimals: true,
                decimalPrecision: 2,
                decimalSeparator: '.',
                allowNegative: true,
                minValue: 0,
            },
            {
                xtype: 'datefield',
                name: 'dateOnlyRead',
                fieldLabel: 'Дата',
                format: 'd.m.Y',
                altFormats: 'Y-m-d H:i:s|Y-m-d|d.m.Y',
                flex: 1,
                //readOnly: true,
                //hideTrigger: true,
            },
            {
                xtype: 'checkbox',
                name: 'myCheck',
                boxLabel: 'Рост?',
                width: 90,
            }
        ]

    });

    companiesGrid.getSelectionModel().on('selectionchange', function (selectionModel) {

        const selectRecord = selectionModel.getSelected();

        if (selectRecord) {
            console.log('companiesGrid|getSelectionModel|on|selectRecord', selectRecord.data);
            const newValues = {
                fieldFilterText: selectRecord.data.company,
                fieldPrice: selectRecord.data.price,
                fieldChange: selectRecord.data.change,
                fieldPercent: selectRecord.data.pctChange,
                dateOnlyRead: selectRecord.data.lastChange
            };
            formPanel.getForm().setValues(newValues);
        }

    });

    companiesGrid.getSelectionModel().on(
        'rowselect',
        /**
         *
         * @param sm
         * @param rowIndex
         * @param {Ext.data.Record} record
         */
        function (sm, rowIndex, record) {
            console.log('companiesGrid|getSelectionModel|on|rowselect', [this, arguments]);
            const myCheck = formPanel.getForm().findField('myCheck');
            myCheck.setValue(record.get('is_grow'));

        }
    );

    new Ext.Window({
        title: 'Practical task 2',
        width: 650,
        autoHeight: true,
        modal: true,
        items: [
            companiesGrid,
            formPanel,
        ],
        buttons: [
            {
                text: 'clear',
                handler: function () {
                    console.log('companiesGrid|getStore|getSelected|before', companiesGrid.getSelectionModel().getSelected());
                    companiesGrid.getStore().removeAll();
                    console.log('companiesGrid|getStore|getSelected|after', companiesGrid.getSelectionModel().getSelected());
                }
            },
            {
                text: 'load',
                handler: function () {
                    companiesGrid.getStore().reload();
                }
            }
        ]
    }).show();

});