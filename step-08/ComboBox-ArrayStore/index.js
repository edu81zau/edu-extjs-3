Ext.onReady(function(){

    const departmentsArrayStoreConfig = {
        fields: ['code','name'],
        data: [
            ['MGMT','Management'],
            ['DEV','Development'],
            ['SUP','Support'],
        ],
    };

    const departmentsArrayStore = new Ext.data.ArrayStore(departmentsArrayStoreConfig);

    const employeesArrayStoreConfig = {
        fields: ['id','fullName','deptCode'],
        data: [
            ['101','Ivan Ivanovich (first boss)','MGMT'],
            ['102','Peter Heleven (second boss)','MGMT'],
            ['201','Esa Gorshkov (backend-developer)','DEV'],
            ['202','Eva Sidorova (frontend-developer)','DEV'],
            ['301','Elena Kovalenko (manager support)','SUP'],
            ['302','Natalia Sokolova (manager support)','SUP'],
        ],
    };

    const employeeArrayStore = new Ext.data.ArrayStore(employeesArrayStoreConfig);

    const employeeComboBox = new Ext.form.ComboBox({
        fieldLabel: 'Исполнитель',
        name: 'employee',
        hiddenName: 'employeeId',
        store: employeeArrayStore,
        displayField: 'fullName',
        valueField: 'id',
        mode: 'local',
        triggerAction: 'all',
        editable: true,
        forceSelection: true,
        typeAhead: true,
        allowBlank: false,
        disabled: true,
        emptyText: 'Сначала выберите отдел...',
        anchor: '100%'
    });

    const deptComboBox = new Ext.form.ComboBox({
        fieldLabel: 'Отдел',
        name: 'department',
        hiddenName: 'departmentCode',
        store: departmentsArrayStore,
        displayField: 'name',
        valueField: 'code',
        mode: 'local',
        triggerAction: 'all',
        editable: false,
        allowBlank: false,
        emptyText: 'Выберите отдел...',
        anchor: '100%',
        listeners: {
            select: function ( combo, record ) {

                const selectedDept = record.get('code');
                console.log('1. Выбрали:', deptCode, 'record:', record.data);

                employeeComboBox.clearValue();
                employeeComboBox.enable();

                employeeArrayStore.clearFilter();
                employeeArrayStore.filter('deptCode', selectedDept);

            }
        }
    });

    const formPanel = new Ext.form.FormPanel({
        labelWidth: 100,
        border: false,
        frame: true,
        items:[
            deptComboBox,
            employeeComboBox,
            {
                xtype: 'textfield',
                fieldLabel: 'Задача',
                name: 'taskTitle',
                allowBlank: false,
                emptyText: 'Например: Проверить акт сверки',
                anchor: '100%'
            }
        ],
        buttons: [
            {
                text: 'Назначить',
                handler: function () {
                    const basicForm = formPanel.getForm();

                    if (!basicForm.isValid()) {
                        Ext.Msg.alert('Проверка', 'Заполните все обязательные поля корректно.');
                        return;
                    }

                    const values = basicForm.getValues();
                    Ext.Msg.alert(
                        'Данные формы',
                        'Код отдела: <b>' + values.departmentCode + '</b><br>' +
                        'ID сотрудника: <b>' + values.employeeId + '</b><br>' +
                        'Задача: <b>' + Ext.util.Format.htmlEncode(values.taskTitle) + '</b>'
                    );
                }
            },
            {
                text: 'Сбросить',
                handler: function () {
                    formPanel.getForm().reset();
                    employeeArrayStore.clearFilter();
                    employeeComboBox.disable();
                }
            }
        ]
    });

    const win = new Ext.Window({
        title: 'Назначение задачи (ComboBox в действии)',
        width: 460,
        height: 220,
        layout: 'fit',
        items: [formPanel]
    });

    win.show();
});