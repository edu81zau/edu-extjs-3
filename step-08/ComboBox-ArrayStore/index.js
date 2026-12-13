Ext.onReady(function () {

    const departmentsArrayStoreConfig = {
        fields: ['code', 'name'],
        data: [
            ['MGMT', 'Management'],
            ['DEV', 'Development'],
            ['SUP', 'Support'],
        ],
    };

    const employeesArrayStoreConfig = {
        fields: ['id', 'fullName', 'codeDept'],
        data: [
            ['101', 'Ivan Ivanovich (first boss)', 'MGMT'],
            ['102', 'Peter Heleven (second boss)', 'MGMT'],
            ['201', 'Esa Gorshkov (backend-developer)', 'DEV'],
            ['202', 'Eva Sidorova (frontend-developer)', 'DEV'],
            ['301', 'Elena Kovalenko (manager support)', 'SUP'],
            ['302', 'Natalia Sokolova (manager support)', 'SUP'],
        ],
    };

    const departmentsArrayStore = new Ext.data.ArrayStore(departmentsArrayStoreConfig);
    const employeeArrayStore = new Ext.data.ArrayStore(employeesArrayStoreConfig);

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
            select: function (combo, record) {

                const selectedDept = record.get('code');
                console.log('1. Выбрали:', selectedDept, 'record:', record.data);

                employeeComboBox.clearValue();
                employeeComboBox.enable();

                employeeArrayStore.clearFilter();
                employeeArrayStore.filter('codeDept', selectedDept);

            }
        }
    });

    const employeeComboBox = new Ext.form.ComboBox({
        fieldLabel: 'Исполнитель',
        name: 'employee',
        hiddenName: 'employeeId',
        store: employeeArrayStore,
        displayField: 'fullName',
        valueField: 'id',
        mode: 'local',
        lastQuery: '',
        triggerAction: 'all',
        editable: true,
        forceSelection: true,
        typeAhead: true,
        allowBlank: false,
        disabled: true,
        emptyText: 'Сначала выберите отдел...',
        anchor: '100%'
    });

    const containerFindEmployeeConfig = (() => {
        const
            buttonFindConfig = {
                xtype: 'button',
                text: 'find',
                flex: 1,
                handler: function (btn) {

                    // При поиске полей формы используют findField формы, а не getComponent
                    // getComponent используется при поиске контейнеров.
                    //const hboxContainer = btn.ownerCt;
                    //const searchField = hboxContainer.getComponent('fieldSearch');

                    const searchField = formPanel.getForm().findField('fieldSearch');
                    const searchStr = searchField.getValue().trim();

                    if (searchStr === '') {
                        Ext.Msg.alert('Проверка', 'Заполните поле поиска.', function () {
                            searchField.focus();
                        });
                        return;
                    }

                    // Метод find не позволяет искать по точному соответствию id
                    // Например, при поиске "2" находит первое вхождение "2" в id ("102")
                    // Если нужно искать точное соответствие, то нужно использовать findExact
                    const foundIndex = employeeArrayStore.find('id', searchStr);

                    if (foundIndex == -1) {
                        Ext.Msg.alert('Проверка', 'Сотрудника по этому id не найдено.');
                        return;
                    }

                    Ext.Msg.alert(
                        'Результат',
                        'Найден индекс: <b>' + foundIndex + '</b>'
                    );
                }
            },
            buttonFindByConfig = {
                xtype: 'button',
                text: 'findBy',
                flex: 1,
                handler: function (btn) {

                    const searchField = formPanel.getForm().findField('fieldSearch');
                    const searchStr = searchField.getValue().trim();

                    if (searchStr === '') {
                        Ext.Msg.alert('Проверка', 'Заполните поле поиска.', function () {
                            searchField.focus();
                        });
                        return;
                    }

                    const recordIndex = employeeArrayStore.findBy(function (record) {
                        console.log("-- findBy", record);
                        const searchId = record.get('id').toLowerCase();

                        // Поиск по частичному совпадению
                        return searchId.indexOf(searchStr.toLowerCase()) !== -1;
                    });

                    if (recordIndex == -1) {
                        Ext.Msg.alert('Проверка', 'Сотрудника по этому id не найдено.');
                        return;
                    }

                    Ext.Msg.alert(
                        'Результат',
                        'Найден индекс: <b>' + recordIndex + '</b>'
                    );

                }
            },
            buttonFindExactConfig = {
                xtype: 'button',
                text: 'findExact',
                flex: 1,
                handler: function (btn) {

                    const searchField = formPanel.getForm().findField('fieldSearch');
                    const searchStr = searchField.getValue().trim();

                    if (searchStr === '') {
                        Ext.Msg.alert('Проверка', 'Заполните поле поиска.', function () {
                            searchField.focus();
                        });
                        return;
                    }

                    const foundIndex = employeeArrayStore.findExact('id', searchStr);
                    if (foundIndex == -1) {
                        Ext.Msg.alert('Проверка', 'Сотрудника по этому id не найдено.');
                        return;
                    }

                    Ext.Msg.alert(
                        'Результат',
                        'Найден индекс: <b>' + foundIndex + '</b>'
                    );
                }
            },
            res = {
                xtype: 'panel',
                layout: 'form',
                items: [
                    employeeComboBox,
                    {
                        xtype: 'container',
                        fieldLabel: 'Поиск',
                        layout: 'hbox',
                        anchor: '100%',
                        layoutConfig: {
                            align: 'middle'
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                itemId: 'fieldSearch',
                                name: 'fieldSearch',
                                emptyText: 'Введите id сотрудника для поиска',
                                width: 200
                            },
                            buttonFindConfig,
                            buttonFindByConfig,
                            buttonFindExactConfig,
                        ]
                    },
                ],
            }
        ;
        return res;
    })();

    const formPanel = new Ext.form.FormPanel({
        labelWidth: 100,
        border: false,
        frame: true,
        items: [
            deptComboBox,
            containerFindEmployeeConfig,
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
        width: 550,
        height: 220,
        layout: 'fit',
        items: [formPanel]
    });

    win.show();
});