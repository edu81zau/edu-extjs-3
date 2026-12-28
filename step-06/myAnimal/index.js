Ext.onReady(function (){
    //let myCat = null;

    Ext.QuickTips.init();

    const catsJsonStore = new Ext.data.JsonStore({
        url: 'data/cats.json',
        root: 'items',
        idProperty: 'breed',
        autoLoad: true,
        fields:[
            'breed',
            'origin',
            'coat',
            {
                name: 'min_weight_kg',
                type: 'float'
            },
            {
                name: 'max_weight_kg',
                type: 'float'
            },
            {
                name: 'min_lifespan_years',
                type: 'int'
            },
            {
                name: 'max_lifespan_years',
                type: 'int'
            },
            {
                name: 'average_lifespan_years',
                convert: function (v, record){
                    return (+record.min_lifespan_years + +record.max_lifespan_years)/2;
                }
            }
        ],
        listeners: {
            load: function (store, records) {
                console.log('Загружено записей из JSON:', records.length);
            },
            exception: function (proxy, type, action, options, response) {
                Ext.Msg.alert(
                    'Ошибка загрузки',
                    'Не удалось загрузить cats.json (статус: ' + response.status + ')'
                );
            }
        }

    });

    const catsGrid = new Ext.grid.GridPanel({
        store: catsJsonStore,
        height: 200,
        //autoHeight: true,
        viewConfig: {
            forceFit: true,
            //autoScroll: true
        },
        cm: new Ext.grid.ColumnModel({
            columns:[
                {
                    header: 'Порода',
                    dataIndex: 'breed',
                    sortable: true,
                    width: 200
                },
                {
                    header: 'Страна происхождения',
                    dataIndex: 'origin',
                    sortable: true,
                    width: 120
                },
                {
                    header: 'Тип шерсти',
                    dataIndex: 'coat',
                    sortable: true,
                    width: 200
                },
                {
                    header: 'Мин.вес, кг.',
                    dataIndex: 'min_weight_kg',
                    sortable: true,
                },
                {
                    header: 'Макс.вес, кг.',
                    dataIndex: 'max_weight_kg',
                    sortable: true,
                },
                {
                    header: 'Мин. срок жизни в годах',
                    dataIndex: 'min_lifespan_years',
                    sortable: true,

                },
                {
                    header: 'Макс. срок жизни в годах',
                    dataIndex: 'max_lifespan_years',
                    sortable: true,
                },
                {
                    header: 'Сред. срок жизни в годах',
                    dataIndex: 'average_lifespan_years',
                    sortable: true,
                },
            ]
        })
    });


    const formPanel = new Ext.form.FormPanel({
        frame: true,
        layout: 'form',
        //autoHeight: true,
        defaults:{
            anchor:'100%'
        },
        items:[
            catsGrid,
            {
                xtype: 'textfield',
                name: 'averWeightCat',
                fieldLabel: 'Среднее значение веса кошки',
            },
        ],
        buttons:[
            {
                xtype: 'catbutton',
                //width: 200,
                disabled:true,
                listeners: {
                    /**
                     *
                     * @param {MyCatButton} button
                     */
                    beforerender: function(button){
                        console.log('catButton.beforerender',[this,arguments]);

                        const sm = catsGrid.getSelectionModel();
                        sm.on('selectionchange',
                            /**
                             *
                             * @param {Ext.grid.RowSelectionModel}selectModel
                             */
                            function (selectModel){
                            console.log('catButton.beforerender/selectionchange',[this,arguments]);
                            if (selectModel.hasSelection()){
                                //myCat = new Cat(record.get('breed'),record.get('min_weight_kg'),record.get('max_weight_kg'));
                                button.enable();
                            }else{
                                button.disable();
                            }
                        });


                    },
                    'catcall':function (){
                        //Ext.Msg.alert('Кошачьи новости', myCat.name + myCat.meow()+'</br>'+myCat.breathe());

                        const sm = catsGrid.getSelectionModel();
                        const record = sm.getSelected();

                        if(record) {
                           const myCat = new Cat (
                               record.get('breed'),
                               record.get('min_weight_kg'),
                               record.get('max_weight_kg'),
                           );
                            Ext.Msg.alert('Кошачьи новости', myCat.name + myCat.meow()+'</br>'+myCat.breathe());
                        } else {
                            Ext.Msg.alert('Внимание', 'Пожалуйста, выберите строку в таблице!');
                        }

                        // sm.on('rowselect', function (selectModel, rowIndex, record){
                        //     console.log('Результат выбора',[this,record.get('min_weight_kg')]);
                        //     if (record.length >= 6){
                        //         myCat = new Cat(record.get('breed'),record.get('min_weight_kg'),record.get('max_weight_kg'));
                        //     }
                        // });

                    }
                }
            },
            {
                text:'clear selector',
                handler:function(){
                    console.log('button.clear selector',[this,arguments]);
                    catsGrid.getSelectionModel().clearSelections();
                }
            }
        ],
    });

    new Ext.Window({
        title: 'Window with own classes',
        width: 800,
        height: 400,
        layout: 'fit',
        //autoHeight:true,
        frame: true,
        items: [
            formPanel
        ],
    }).show();

});