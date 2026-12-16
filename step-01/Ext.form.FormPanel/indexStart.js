Ext.onReady(function(){
    const JSON_PATH = 'data/data1.json';
    const statusText = new Ext.Toolbar.TextItem('Ready');

    function formatReadableSummary(values){
        return [
            'Name: ' + (values.userName || ''),
            'Job: ' + (values.role || ''),
            'Comment: ' + (values.comment || '')
        ].join('\n');
    }

    function loadJsonData(){
        statusText.setText('Read' + JSON_PATH + '....');
        /**
         * 1) formPanel - это экземпляр класса Ext.form.FormPanel
         * 2) getForm() - это метод класса Ext.form.FormPanel,
         * который возвращает экземпляр класса Ext.form.BasicForm
         * 3) load() - это метод Ext.form.BasicForm
         */

        formPanel.getForm().load({
            url: JSON_PATH,
            method: 'GET',
            success: function(){
                statusText.setText('Data loaded from ' + JSON_PATH);
            },
            failure: function(){
                statusText.setText('Error reading ' + JSON_PATH + '(run via a local server)');
            }
        });
    }

    const formPanelConfig = {
        title: "Form with JSON reading and writing",
        width: 440,
        bodyStyle: "padding: 12px;",
        labelWidth: 110,
        renderTo: Ext.getBody(),

        defaults:{
            // Запрещено запихивать в defaults xtype.
            // Приводит к трудноулавливаемых ошибок при копировании кусков кода
            //xtype: 'textfield',
            anchor: '100%',
        },
        items:  [
            {
                xtype: 'textfield',
                fieldLabel: "*** Name",
                name: 'userName',
                allowBlank: false,
            },
            {
                xtype: 'textfield',
                fieldLabel: "*** Job title ",
                name: "role",
                allowBlank: false,
            },
            {
                xtype: "textarea",
                fieldLabel: "*** Comment",
                name: 'comment',
                allowBlank: false,
                height: 70
            },
            {
                xtype: "textarea",
                fieldLabel: "JSON for records",
                name: 'jsonPreview',
                height: 110
            }
        ],
        bbar:[statusText],
        buttons:[
            {
                text: 'Read JSON',
                handler: loadJsonData,
            },
            {
                text: 'Generate JSON',
                handler: function(){
                    const form = formPanel.getForm();

                    if(!form.isValid()) {
                        statusText.setText('Please fill in the fields with ***');
                        return;
                    }

                    const rawValues = form.getValues();
                    delete rawValues.jsonPreview;

                    const readableText = formatReadableSummary(rawValues);
                    const jsonOutput = JSON.stringify({
                        success: true,
                        data: rawValues
                    }, null, 2);

                    form.setValues({ jsonPreview: readableText });
                    console.log( 'Formed JSON: \n', jsonOutput);
                    statusText.setText('Readable summary is generated below and JSON is output to the console.');
                }
            },
            {
                text: 'Save to file',
                handler: async function(){
                    const form = formPanel.getForm();

                    if (!form.isValid()){
                        statusText.setText('Please fill in the fields with ***');
                        return;
                    }

                    if(!window.showSaveFilePicker){
                        statusText.setText('The browser does not support writing the file directly.');
                        return;
                    }

                    const rawValues = form.getValues();
                    delete rawValues.jsonPreview;

                    const jsonOutput = JSON.stringify({
                       success: true,
                        data: rawValues,
                    }, null, 2);

                    try {
                        const handle = await window.showSaveFilePicker({
                            suggestedName: 'data.json',
                            types:[{
                                description: 'JSON file',
                                accept: { 'application/json': ['.json'] },
                            }],
                        });

                        const writable = await handle.createWritable();
                        await writable.write(jsonOutput);
                        await writable.close();

                        form.setValues({jsonPreview: jsonOutput});
                        statusText.setText('The file has been successfully saved to disk.');
                    } catch (err){
                        if (err && err.name === 'AbortError') {
                            statusText.setText('Save cancelled');
                        } else {
                            statusText.setText('Error writing to file');
                            console.error(err);
                        }
                    }
                }
            }
        ]
    };

    const formPanel = new Ext.form.FormPanel(formPanelConfig);

    loadJsonData();
});