/**
 * @type {Ext.form.TriggerField} UserInfo
 */

Ext.ns('App.Components');

App.Components.UserInfo = Ext.extend(Ext.form.TriggerField, {

    initComponent: function() {

        this.readOnly = true;
        App.Components.UserInfo.superclass.initComponent.call(this);
    },

});

Ext.reg('userinfofield', App.Components.UserInfo);