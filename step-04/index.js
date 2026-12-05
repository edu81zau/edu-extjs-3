function formatLocalISO(date) {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
        return null;
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

Ext.onReady(function () {
    Ext.QuickTips.init();

    const dateFormPanel = new Ext.form.FormPanel({
        frame: true,
        monitorValid: true,
        defaults: {
            msgTarget: 'under',
            anchor: '100%'
        },
        items: [
            {
                xtype: 'datefield',
                fieldLabel: 'Happy Date',
                name: 'happyDate',
                format: 'd.m.Y',
                altFormats: 'd.m.y|Y-m-d|d/m/Y',
                //minValue: '01.01.2020',
                //maxValue: '31.12.2026',
                value: new Date(),
                allowBlank: false
            },
            {
                xtype: 'textarea',
                fieldLabel: 'Result JSON',
                name: 'resultJSON',
                height: 120
            }
        ],
        buttons: [
            {
                text: 'Export Date',
                formBind: true,
                handler: function () {
                    const form = dateFormPanel.getForm();
                    if (!form.isValid()) {
                        return;
                    }

                    const values = form.getValues();
                    delete values.resultJSON;

                    /**
                     * @type {Ext.form.DateField}
                     */
                    //const dateField = dateFormPanel.find('name', 'happyDate')[0];
                    const dateField1 = dateFormPanel.getForm().findField('happyDate');

                    const jsDateObj = dateField1 ? dateField1.getValue() : null;

                    // console.log( 'ISO-date', ( new Date()).format('c') );
                    // ( new Date()).format('Y_Y-m-d');


                    //Ext.util.Format.date(new Date(), 'Y')


                    const jsonOutput = JSON.stringify({
                        formValues: values,
                        isoDate: formatLocalISO(jsDateObj)
                    }, null, 2);

                    form.setValues({ resultJSON: jsonOutput });
                    console.log(jsonOutput);
                }
            }
        ]
    });

    new Ext.Window({
        title: 'DateField Demo',
        width: 440,
        autoHeight: true,
        items: [dateFormPanel]
    }).show();
});