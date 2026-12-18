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

    const companyCombo = new Ext.form.ComboBox({
        fieldLabel: 'Компания',
        name: 'companyFilter',
        store: companiesJsonStore,
        displayField: 'company',
        valueField: 'company',
        mode: 'local',
        lastQuery: '',
        triggerAction: 'all',
        editable: true,
        emptyText: 'Выберите или введите компанию...',
        listeners: {
            select: function (combo, record) {

                console.log('companyCombo.select',arguments);

                if (!record) {
                    return;
                }
                const selectedCompany = record.get('company');

                companiesJsonStore.clearFilter();
                companiesJsonStore.filter('company', selectedCompany);
            },
            change: function (combo, newValue) {
                console.log('companyCombo.change',arguments);
                if (!newValue) {
                    companiesJsonStore.clearFilter();
                }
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

    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout: 'form',
        autoHeight: true,
        defaults: {
            anchor: '100%'
        },
        items: [
            companyCombo,
            companiesGrid
        ],
        buttons: [
            {
                text: 'Сбросить фильтр',
                handler: function () {
                    companyCombo.reset();
                    companiesJsonStore.clearFilter();
                }
            },
            {
                text: 'Обновить из JSON',
                handler: function () {
                    companyCombo.reset();
                    companiesJsonStore.clearFilter();
                    companiesJsonStore.reload();
                }
            },
            {
                text:'Только рост',
                handler: function () {
                    companiesJsonStore.filterBy(function (record){
                        return record.get('pctChange') > 0;
                    });
                }
            }
        ]
    });

    new Ext.Window({
        title: 'Данные из companies.json',
        width: 650,
        autoHeight: true,
        modal: true,
        items: [formPanel]
    }).show();
});