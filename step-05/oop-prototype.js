//TODO: изучить динамический this

const
    Animal = {
        className: 'class-Animal',
        showInfo: function () {
            console.log('className', this.className);
            console.log('a', this.a);
        },
        __proto__: {
            a: 'a1val',
            __proto__: {
                a: 'a0val',
            }
        }
    },
    Dog = function () {
        this.className = 'class-Dog';
    }
;
Dog.prototype = Animal;
//const sharik = new Animal();
const bobik = new Dog();
console.log('bobik', bobik);
bobik.showInfo();
console.log('bobik.__proto__', bobik.__proto__);
console.log('bobik.__proto__.a', bobik.__proto__.a);
// console.log('bobik.__proto__.__proto__.a', bobik.__proto__.__proto__.a);

