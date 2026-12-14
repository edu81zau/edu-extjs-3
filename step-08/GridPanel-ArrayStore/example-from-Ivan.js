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
            renderer: function (value, metaData,record){
                const companyName = value;
                const companyPrice = record.get('price');
                return '<b>' + companyName + '</b> <spam style="color: green;">$' + companyPrice+ '</spam>';
            }
        },
        {
            header : '-change-',
            sortable : true,
            dataIndex : 'change'
        },
        {
            header : '-pctChange-',
            sortable : true,
            dataIndex : 'pctChange'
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

    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout: 'form',
        autoHeight: true,
        //height: 500,
        width: 600,
        defaults:{
            anchor: '100%'
        },
        items : [
            companiesGrid
        ]
    });

    const win = new Ext.Window({
        title: 'grid',
        modal: true,
        layout: 'fit',
        border: false,
        frame: true,
        //height: 500,
        autoHeight: true,
        width: 600,
        items:[formPanel],
        buttons : [ {
            text : 'Ok',
            handler : function() {
                win.close();
            }
        } ]
    }).show();

});