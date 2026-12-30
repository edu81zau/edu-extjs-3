/**
 * @type {Ext.Button} MyCatButton
 */
const MyCatButton = Ext.extend(Ext.Button,{
    text: 'my Button',
    handler: function (){
        this.fireEvent('catcall', this);
    }
});

Ext.reg('catbutton', MyCatButton);