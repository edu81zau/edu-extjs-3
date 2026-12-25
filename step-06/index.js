const Ext = {
    extend: function (superclass, overrides) {
        const subclass = function () {
            if (overrides.constructor !== Object.prototype.constructor) {
                overrides.constructor.apply(this, arguments);
            } else {
                superclass.apply(this, arguments);
            }
        };
        subclass.prototype = Object.create(superclass.prototype);
        for (let key in overrides) {
            subclass.prototype[key] = overrides[key];
        }
        return subclass;
    },
    onReady: function (fn) {
        fn();
    }
};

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
});