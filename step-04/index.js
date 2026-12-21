Ext.onReady(function (){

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
            }
        ],
        listeners: {
            load: function (store, records) {
                console.log('Загружено записей из JSON:', records.length);
            },
            exception: function (proxy, type, action, options, response) {
                Ext.Msg.alert(
                    'Ошибка загрузки',
                    'Не удалось загрузить companies.json (статус: ' + response.status + ')'
                );
            }
        }
    });

    const companiesGrid = new Ext.grid.GridPanel({
        store: companiesJsonStore,
        autoHeight: true,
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
                    renderer: function(value){
                        return value > 0 ? 'Yes': 'No';
                    }
                }
            ]
        })
    });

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
        const newText = '[' + new Date() + '] ' + safeMsg;
        console.log('add2log.msg', newText);

        fieldLog.setValue(currentText ? (newText + '\n' + currentText) : newText);
    }

    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout:'form',
        autoHeight: true,
        defaults:{
            anchor:'100%'
        },
        items:[
            {
                xtype:'compositefield',
                items:[
                    {
                        xtype:'textfield',
                        name:'fieldFilterText',
                        fieldLabel:'Фильтр по "company"',
                        flex:1
                    },
                    {
                        xtype:'checkbox',
                        hideLabel: true,
                        boxLabel:'On/Off',
                        width: 90,
                        listeners:{
                            check: function (field,checked){
                                const filterText = formPanel.getForm().findField('fieldFilterText').getValue();

                                if(checked){
                                    companiesJsonStore.filter('company', filterText);
                                } else {
                                    companiesJsonStore.clearFilter();
                                }

                                formPanel.fireEvent(
                                    'filterapplied',
                                    formPanel,
                                    checked,
                                    filterText,
                                    companiesJsonStore.getCount()
                                );
                            }
                        },
                    }
                ],
            },
            companiesGrid,
            {
                xtype:'textarea',
                name: 'fieldLog',
                readOnly: true,
                height: 150,
                hideLabel: true
            }
        ],
    });

    formPanel.addEvents('filterapplied');

    formPanel.on('filterapplied', function (panel, isEnabled, text, count){
        if (isEnabled) {
            add2log('Найдено строк: ' + count);
        } else {
            add2log('Всего строк: ' + count);
        }
    });

    new Ext.Window({
        title: 'Данные из companies.json',
        width: 650,
        autoHeight: true,
        modal: true,
        items: [formPanel]
    }).show();

});