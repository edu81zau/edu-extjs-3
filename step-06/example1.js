const myCounter = {
    count:0,
    seconds:0,
    increment:function (){
        this.count = ++this.count;
        console.log(this.count);
    },
    start: function (){
        setTimeout(function(){
            this.seconds++;
            console.log(this.seconds);
        }.bind(myCounter),1000);

    }
};

myCounter.start();
//
// const myInc = myCounter.increment.bind(myCounter);
//
// myInc();