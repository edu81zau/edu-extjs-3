Ext.onReady(function () {

    const myCat = new Cat("Мурка");

    // const myPanel = new Ext.Panel({
    //     items: [
    //         {
    //             xtype: 'supbutton',
    //             width: 200,
    //             listeners: {
    //                 'catcall': function(btn) {
    //                     Ext.Msg.alert('Кошачьи новости', myCat.name + ' говорит: Мяу!');
    //                 }
    //             }
    //         }
    //     ]
    // });


    new Ext.Window({
        title: 'Окно с кнопкой',
        width: 400,
        height: 200,
        modal: true,
        //items: [myPanel],
        buttons:[
            {
                xtype: 'supbutton',
                width: 200,
                listeners: {
                    'catcall': function() {
                        //Ext.Msg.alert('Кошачьи новости', myCat.name + myCat.meow());
                        Ext.Msg.alert('Кошачьи новости', myCat.name + myCat.meow()+'</br>'+myCat.breathe());
                    }
                }
            }
        ],
    }).show();
});