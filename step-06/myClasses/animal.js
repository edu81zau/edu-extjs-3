const Animal = Ext.extend(Object, {
    constructor: function (name) {
        this.name = name;
    },
    breathe: function () {
        //console.log(this.name + " дышит");
        return this.name + " дышит";
    }
});

const Cat = Ext.extend(Animal, {
    meow: function () {
        //console.log(this.name + " говорит: Мяу!");
        return " говорит: Мяу!";
    }
});
