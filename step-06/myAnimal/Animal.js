const Animal = Ext.extend(Ext.util.Observable, {
    constructor : function (name){
        this.name = name;
    },
    breathe: function (){
        return this.name + ' дышит';
    }
});

const Cat = Ext.extend(Animal,{

    constructor: function (name, minWeight, maxWeight){
        Cat.superclass.constructor.call(this, name);
        this.minWeight = minWeight;
        this.maxWeight = maxWeight;
    },

    getAverageWeight: function (){
        return (+this.minWeight + +this.maxWeight)/2;
    },

    meow: function (){
        return ' говорит: мяу!';
    }
});