/**
 * @type {Ext.form.TwinTriggerField} UserInfo
 */

Ext.ns('App.Components');

App.Components.UserInfo = Ext.extend(Ext.form.TwinTriggerField, {

    trigger1Class: 'x-form-arrow-trigger',
    trigger2Class: 'x-form-clear-trigger',

    initComponent: function() {

        //this.readOnly = true;
        App.Components.UserInfo.superclass.initComponent.call(this);
    },


    onTrigger1Click: function() {
        // Логика первого триггера
        console.log('Trigger 1 clicked');
    },
    onTrigger2Click: function() {
        // Логика второго триггера
        console.log('Trigger 2 clicked');
    },

});

Ext.reg('userinfofield', App.Components.UserInfo);