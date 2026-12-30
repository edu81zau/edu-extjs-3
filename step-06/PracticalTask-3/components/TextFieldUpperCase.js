/**
 * @type {Ext.form.TextField} TextFieldUpperCase
*/

Ext.ns('App.Components');

    App.Components.TextFieldUpperCase = Ext.extend(Ext.form.TextField, {

        enableKeyEvents: true,
        upperCaseOnInput: true,

        initComponent: function() {
            App.Components.TextFieldUpperCase.superclass.initComponent.call(this);

            if(this.upperCaseOnInput){
                this.on('afterrender', this.myNativeInput, this);
            }
        },

        myNativeInput: function (){
            if (this.el && this.el.dom) {
                this.el.on('input', this.myUpperCase, this);
            }
        },

        myUpperCase: function () {
            const myElement = this.getEl();

            if (!myElement || !myElement.dom) {
                return;
            }

            const myDomElement = myElement.dom;
            const myStart = myDomElement.selectionStart;
            const myEnd = myDomElement.selectionEnd;
            const myUpper = myDomElement.value.toUpperCase();

            if (myDomElement.value !== myUpper) {
                this.suspendEvents();
                this.setValue(myUpper);
                this.resumeEvents();

                if (typeof myStart === 'number' && typeof myEnd === 'number') {
                    myDomElement.setSelectionRange(myStart, myEnd);
                }
            }
        },
        setValue: function(value) {
            let upperValue = value ? value.toUpperCase() : value;

            return App.Components.TextFieldUpperCase.superclass.setValue.call(this, upperValue);
        },
    }
);

Ext.reg('textfielduppercase', App.Components.TextFieldUpperCase);

