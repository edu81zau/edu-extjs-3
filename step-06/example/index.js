const mySuperButton = Ext.extend(Ext.Button, {
    text: 'My Button',
    handler: function(){
        console.log('Press my supper button');
    }
});

Ext.reg('supbutton', mySuperButton);

const Animal = Ext.extend(Object, {
    constructor: function (name) {
        this.name = name;
    },
    breathe: function () {
        console.log(this.name + " дышит");
    }
});

const Cat = Ext.extend(Animal, {
    meow: function () {
        console.log(this.name + " говорит: Мяу!");
    }
});

Ext.onReady(function () {
    const myCat = new Cat("Мурка");
    myCat.breathe();
    myCat.meow();

    const myPanel = new Ext.Panel({
        items: [
            {
                xtype: 'supbutton',
                width: 200
            }
        ]
    });

    new Ext.Window({
        title: 'Окно с кнопкой',
        width: 400,
        height: 200,
        modal: true,
        items: [myPanel]
    }).show();
});