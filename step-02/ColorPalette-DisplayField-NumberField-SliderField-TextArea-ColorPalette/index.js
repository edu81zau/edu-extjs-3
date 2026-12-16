Ext.onReady(function(){
    Ext.QuickTips.init();

    // Выбранный цвет из палитры храним отдельно, так как ColorPalette — не поле формы
    let selectedColor = '000000';

    const demoForm = new Ext.form.FormPanel({

        frame: true,
        monitorValid: true,
        defaults: {
            msgTarget: 'under',
            anchor: '100%'
        },
        items:[
            {
// 1. Ext.form.DisplayField - текст только для чтения
                xtype: 'displayfield',
                fieldLabel: 'Status',
                name: 'statusInfo',
                value:'Ready for input'
            },
            {
// 2. Ext.form.NumberField - число с границами и точностью
                xtype: 'numberfield',
                fieldLabel: 'Quantity',
                name: 'quantity',
                value: 1,
                minValue: 1,
                maxValue: 100,
                decimalPrecision: 0,
                allowBlank: false,
            },
            {
// 3. Ext.form.SliderField - выбор значения ползунком
                xtype: 'sliderfield',
                fieldLabel: 'Level (%)',
                name: 'level',
                value: 50,
                minValue: 0,
                maxValue: 100,
                increment: 5,
            },
            {
// 4. Ext.form.TextArea - многострочный текст
                xtype: 'textarea',
                fieldLabel: 'Notes',
                name: 'notes',
                height: 80,
                value: 'Initial note',
            },
            {
                xtype: 'container',
                fieldLabel: 'Accent Color',
                items: [
                    {
// 5. Ext.ColorPalette - выбор цвета из палитры
                        xtype: 'colorpalette',
                        value: selectedColor,
                        listeners: {
                            select: function(palette, colorHex) {
                                selectedColor = colorHex;
                                demoForm.getForm().setValues({
                                    statusInfo: 'Selected color: #' + colorHex
                                });
                            }
                        }
                    }
                ]
            }
        ],
        buttons: [
            {
                text: 'Show JSON',
                handler: function () {

                    const basicForm = demoForm.getForm();
                    if (!basicForm.isValid()) {
                        return;
                    }

                    const values = basicForm.getValues();
                    values.accentColor = '#' + selectedColor;

                    const jsonOutput = JSON.stringify({
                        data: values,
                    }, null, 2);

                    console.log(jsonOutput);
                }
            }
        ]
    });

    new Ext.Window({
        title:'Form Fields Demo',
        width: 420,

// Либо autoHeight: true либо layout: 'fit' и height: с жесткими параметрами

        //height: 500,
        //layout: 'fit',

        autoHeight: true,
        items: [demoForm]

    }).show();

});