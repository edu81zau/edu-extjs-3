// Работа с createDelegate()

Ext.onReady( function() {
    const app = {

        name: 'Demo app 1',
        panel: undefined,
        modules: [
            {
                name: 'module1',
                showInfo: function (){
                    console.log('Module: ', this.name, '| Application: ', app.name);
                }
            }
        ],

        run: function() {

            const targetModule = this.modules[0];

            const onBtnClick = function (btn) {
                this.showInfo();
                if(app.panel){
                    app.panel.setTitle("Active: " + this.name + " (createDelegate)");
                }
            }.createDelegate(targetModule);

            this.panel = new Ext.Panel({
                title: "Example with createDelegate",
                width: 400,
                height: 150,
                buttons: [{
                    text: 'Выполнить через create',
                    handler: onBtnClick,
                }]
            });

            new Ext.Window({
                title: 'Window 1',
                width: 450,
                height: 220,
                x: 50,
                y: 80,
                //modal: true,
                items: [this.panel]
            }).show();
        }
    };
    app.run();
});

// Работа с bind()

Ext.onReady( function(){

    const app = {
        name: "Demo app 1",
        panel: undefined,
        modules: [
            {
                name: "module1",
                showInfo: function(){
                    console.log('Modul: ', this.name, '| Application: ', app.name);
                }
            }
        ],

        run: function() {
            const targetModule = this.modules[0];

            const onBtnClick = function(btn){
                this.showInfo();
                if (app.panel){
                    app.panel.setTitle('Active: ' + this.name + ' (bind)');
                }
            }.bind(targetModule);

            this.panel = new Ext.Panel({
                title: 'Example with bind',
                width: 400,
                height: 150,
                buttons:[
                    {
                        text: 'Выполнить через bind',
                        handler: onBtnClick,
                    }
                ],
            });

            new Ext.Window({
                title: 'Window 2',
                width: 450,
                height: 220,
                x: 520,
                y: 80,
                //modal: true,
                items: [this.panel]
            }).show();
        }
    };
    app.run();
});