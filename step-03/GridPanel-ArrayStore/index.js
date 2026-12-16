Ext.onReady(function () {

    const
        employeesArrayStoreConfig = {
            fields: ['id', 'fullName', 'codeDept'],
            data: [
                ['101', 'Ivan Ivanovich (first boss)', 'MGMT'],
                ['102', 'Peter Heleven (second boss)', 'MGMT'],
                ['201', 'Esa Gorshkov (backend-developer)', 'DEV'],
                ['202', 'Eva Sidorova (frontend-developer)', 'DEV'],
                ['301', 'Elena Kovalenko (manager support)', 'SUP'],
                ['302', 'Natalia Sokolova (manager support)', 'SUP']
            ]
    };

    const employeeArrayStore = new Ext.data.ArrayStore(employeesArrayStoreConfig);

    const
        employeeColumnsConfig = [
            {
                header: 'ID',
                dataIndex: 'id',
                width: 60
            },
            {
                id: 'fullName',
                header: 'Сотрудник',
                dataIndex: 'fullName',
                width: 220
            },
            {
                header: 'Отдел',
                dataIndex: 'codeDept',
                width: 90
            }
    ];

    const employeeColumnModelConfig = {
        defaults: {
            sortable: true
        },
        columns: employeeColumnsConfig
    };

    const employeeColumnModel = new Ext.grid.ColumnModel(employeeColumnModelConfig);

    const employeeGridConfig = {
        store: employeeArrayStore,
        cm: employeeColumnModel,
        autoExpandColumn: 'fullName'
    };

    const grid = new Ext.grid.GridPanel(employeeGridConfig);

    new Ext.Window({
        title: 'Сотрудники',
        width: 520,
        height: 260,
        layout: 'fit',
        items: [grid]
    }).show();
});