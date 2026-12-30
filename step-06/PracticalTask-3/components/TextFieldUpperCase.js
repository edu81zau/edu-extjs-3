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
            const myElement = this.getEl();

            if(!myElement || !myElement.dom){
                return;
            }

            myElement.on('input', this.myUpperCase, this);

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
    }
);

Ext.reg('textfielduppercase', App.Components.TextFieldUpperCase);

