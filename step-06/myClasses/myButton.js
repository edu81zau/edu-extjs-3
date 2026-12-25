const mySuperButton = Ext.extend(Ext.Button, {
    text: 'My Button',
    handler: function(){
        this.fireEvent('catcall', this);
    }
});

Ext.reg('supbutton', mySuperButton);
