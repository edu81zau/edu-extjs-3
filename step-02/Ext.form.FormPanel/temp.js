// Ext.onReady(function () {
//
//
//     function formatReadableSummary(values){
//         return [
//             'Login: ' + (values.login || ''),
//             'Password: ' + (values.password ?  '***' : ''),
//             'Email: ' + (values.email || ''),
//             'Country: ' + (values.country || ''),
//             'City: ' + (values.city || ''),
//             'Street: ' + (values.street || ''),
//             'House: ' + (values.house || ''),
//             'Apartment: ' + (values.apartment || '')
//         ].join('\n');
//     }
//
//     const panelLoginConfig = {
//         title: 'Login Details',
//         layout: 'form',
//         anchor: '100%',
//         style: 'margin-bottom: 10px;',
//         bodyStyle: 'padding: 10px;',
//         defaults: {
//             xtype: 'textfield',
//             anchor: '100%',
//         },
//         items: [
//             {
//                 fieldLabel: 'Login',
//                 name: 'login',
//                 allowBlank: false,
//             },
//             {
//                 fieldLabel: 'Password',
//                 name: 'password',
//                 inputType: 'password',
//                 allowBlank: false,
//             },
//             {
//                 fieldLabel: 'Email',
//                 name: 'email',
//                 vtype: 'email',
//                 allowBlank: false,
//             }
//         ]
//     };
//
//     const loginDetailsPanel = new Ext.Panel(panelLoginConfig);
//
//     const formPanelConfig = {
//
//         title: 'Create Account',
//         width: 500,
//         layout: 'form',
//         anchor: '100%',
//         bodyStyle: 'padding: 10px;',
//         renderTo: Ext.getBody(),
//         items:[
//             loginDetailsPanel,
//             {
//                 xtype: 'panel',
//                 title: 'Address Details',
//                 layout: 'form',
//                 anchor: '100%',
//                 style: ' margin-bottom: 10px;',
//                 bodyStyle: 'padding: 10px;',
//                 items: [
//                     {
//                         xtype:'panel',
//                         layout: 'form',
//                         labelAlign: 'top',
//                         border: false,
//                         anchor:'100%',
//                         style: ' margin-bottom: 10px;',
//                         bodyStyle: 'padding: 0;',
//                         items: [
//                             {
//                                 xtype: 'textfield',
//                                 fieldLabel: 'Country',
//                                 name: 'country',
//                                 anchor: '100%',
//                             }
//                         ]
//                     }
//                 ]
//             },
//             {
//                 xtype: 'panel',
//                 //title: 'Details',
//                 layout: 'form',
//                 anchor: '100%',
//                 bodyStyle: 'padding: 10px;',
//                 defaults: {
//                     xtype: 'textfield',
//                     anchor: '100%',
//                 },
//                 items: [
//                     { fieldLabel: 'City', name: 'city' },
//                     { fieldLabel: 'Street', name: 'street' },
//                     { fieldLabel: 'House', name: 'house' },
//                     { fieldLabel: 'Apartment', name: 'apartment' }
//                 ],
//             },
//             {
//                 xtype: 'textarea',
//                 fieldLabel: 'Notes',
//                 name: 'notes',
//                 anchor: '100%',
//                 height: 80,
//             },
//         ],
//         buttons: [
//             {
//                 text: 'Submit',
//                 handler: function () {}
//             },
//             {
//                 text: 'Close',
//                 handler: function () {}
//             }
//         ],
//     };
//
//     const registrationForm = new Ext.form.FormPanel(formPanelConfig);
// });


// Ext.onReady(function () {
//
//     function formatReadableSummary(values) {
//
//         return [
//             'Login: ' + (values.login || ''),
//             'Password: ' + (values.password ?  '***' : ''),
//             'Email: ' + (values.email || ''),
//             'Country: ' + (values.country || ''),
//             'City: ' + (values.city || ''),
//             'Street: ' + (values.street || ''),
//             'House: ' + (values.house || ''),
//             'Apartment: ' + (values.apartment || '')
//         ].join('\n');
//
//     }
//
//     const panelLoginConfig = {
//
//         title: 'Login Details',
//         layout: 'form',
//         labelWidth: 80,
//         anchor: '100%',
//         bodyStyle: 'padding: 8px 10px;',
//         defaults: {
//             xtype: 'textfield',
//             anchor: '100%',
//         },
//         items: [
//             {
//                 fieldLabel: 'Login',
//                 name: 'login',
//                 allowBlank: false,
//             },
//             {
//                 fieldLabel: 'Password',
//                 name: 'password',
//                 inputType: 'password',
//                 allowBlank: false,
//             },
//             {
//                 fieldLabel: 'Email',
//                 name: 'email',
//                 vtype: 'email',
//                 allowBlank: false,
//             }
//         ]
//     }
//     const loginDetailsPanel = new Ext.Panel(panelLoginConfig);
//
//     const addressDetailsPanel = {
//         xtype: 'panel',
//         title: 'Address Details',
//         layout: 'form',
//         anchor: '100%',
//         style: 'margin-bottom: 10px;',
//         bodyStyle: 'padding: 10px;',
//         items:[
//             {
//                 xtype: 'panel',
//                 layout: 'form',
//                 labelAlign: 'top',
//                 border:false,
//                 anchor: '100%',
//                 style: 'margin-bottom: 10px;',
//                 bodyStyle: 'padding: 0',
//                 items: [
//                     {
//                         xtype:'textfield',
//                         fieldLabel: 'Country',
//                         name: 'country',
//                         anchor: '99%',
//                     }
//                 ]
//             },
//             {
//                 xtype: 'panel',
//                 layout: 'form',
//                 anchor: '100%',
//                 bodyStyle: 'padding: 10px;',
//                 defaults: {
//                     xtype: 'textfield',
//                     anchor: '100%',
//                 },
//                 items: [
//                     { fieldLabel: 'City', name: 'city' },
//                     { fieldLabel: 'Street', name: 'street' },
//                     { fieldLabel: 'House', name: 'house' },
//                     { fieldLabel: 'Apartment', name: 'apartment' }
//                 ]
//             }
//         ]
//     };
//
//     const formPanelConfing = {
//         title: 'Create Account',
//         width: 460,
//         autoHeight: true,
//         layout: 'form',
//         labelWidth: 80,
//         bodyStyle: 'padding: 10px;',
//         renderTo: Ext.getBody(),
//         items: [
//             loginDetailsPanel,
//             addressDetailsPanel,
//             {
//                 xtype: 'textarea',
//                 fieldLabel: 'Notes',
//                 name: 'notes',
//                 anchor: '100%',
//                 height: 90
//             }
//         ],
//         buttons: [
//             {
//                 text: 'Submit',
//                 handler: function () {
//                     //
//                 }
//             },
//             {
//                 text: 'Cancel',
//                 handler: function () {
//                     //
//                     registrationForm.hide();
//                 }
//             }
//         ]
//     }
//
//     const registrationForm = new Ext.form.FormPanel(formPanelConfing);
//
// });

// Ext.onReady(function(){
//
//     function formatReadableSummary(values) {
//
//         return [
//             'Login: ' + (values.login || ''),
//             'Password: ' + (values.password ?  '***' : ''),
//             'Email: ' + (values.email || ''),
//             'Country: ' + (values.country || ''),
//             'City: ' + (values.city || ''),
//             'Street: ' + (values.street || ''),
//             'House: ' + (values.house || ''),
//             'Apartment: ' + (values.apartment || '')
//         ].join('\n');
//
//     }
//
//     const panelLoginConfig = {
//
//         title: 'Login Details',
//         layout: 'form',
//         labelWidth: 80,
//         anchor: '100%',
//         //bodyStyle: 'padding: 0',
//         defaults: {
//             xtype: 'textfield',
//             anchor: '100%',
//         },
//         items: [
//             {
//                 fieldLabel: 'Login',
//                 name: 'login',
//                 allowBlank: false,
//             },
//             {
//                 fieldLabel: 'Password',
//                 name: 'password',
//                 inputType: 'password',
//                 allowBlank: false,
//             },
//             {
//                 fieldLabel: 'Email',
//                 name: 'email',
//                 vtype: 'email',
//                 allowBlank: false,
//             }
//         ]
//     }
//
//     const loginDetailsPanel = new Ext.Panel(panelLoginConfig);
//
//     const formPanelConfing = {
//         title: 'Create Account',
//         width: 460,
//         autoHeight: true,
//         layout: 'form',
//         labelWidth: 80,
//         frame: true,
//         //bodyStyle: 'padding: 10px;',
//         renderTo: Ext.getBody(),
//         items: [
//             loginDetailsPanel,
//             {
//                 xtype: 'panel',
//                 title: 'Address Details',
//                 layout: 'form',
//                 labelWidth: 80,
//                 anchor: '100%',
//                 //bodyStyle: 'padding: 8px 10px;',
//                 items: [
//                     {
//                         xtype: 'panel',
//                         layout: 'form',
//                         labelAlign: 'top',
//                         border: false,
//                         anchor: '100%',
//                         //bodyStyle: 'padding: 0 0 6px 0;',
//                         items: [
//                             {
//                                 xtype: 'textfield',
//                                 fieldLabel: 'Country',
//                                 name: 'country',
//                                 anchor: '100%',
//                             }
//                         ]
//                     },
//                     {
//                         xtype: 'panel',
//                         layout: 'form',
//                         labelWidth: 80,
//                         border: false,
//                         anchor: '100%',
//                         //bodyStyle: 'padding: 0;',
//                         defaults: {
//                             xtype: 'textfield',
//                             anchor: '100%',
//                         },
//                         items: [
//                             { fieldLabel: 'City', name: 'city' },
//                             { fieldLabel: 'Street', name: 'street' },
//                             { fieldLabel: 'House', name: 'house' },
//                             { fieldLabel: 'Apartment', name: 'apartment' }
//                         ]
//                     }
//                 ]
//             },
//             {
//                 xtype: 'panel',
//                 layout: 'form',
//                 labelWidth: 80,
//                 border: false,
//                 anchor: '100%',
//                 //bodyStyle: 'padding: 8 px 0 0 0;',
//                 items: [
//                     {
//                         xtype: 'textarea',
//                         fieldLabel: 'Notes',
//                         name: 'notes',
//                         anchor: '100%',
//                         height: 75
//                     }
//                 ]
//             }
//         ],
//         buttons: [
//             {
//                 text: 'Submit',
//                 handler: function(){
//                     //
//                 }
//             },
//             {
//                 text: 'Close',
//                 handler: function(){
//                     registrationForm.hide();
//                 }
//             }
//         ]
//     };
//     const registrationForm = new Ext.form.FormPanel(formPanelConfing);
// });

//
// new Ext.Window({
//     title: 'Create Account 1',
// }).show();
// new Ext.Window({
//     title: 'Create Account 2',
// }).show();


// {
//     xtype: 'textfield',
//         anchor: '-20',
//     fieldLabel: 'Login',
//     name: 'login',
//     allowBlank: false,
// },
// {
//     xtype: 'textfield',
//         anchor: '-20',
//     fieldLabel: 'Password',
//     name: 'password',
//     inputType: 'password',
//     allowBlank: false,
// },
// {
//     xtype: 'textfield',
//         anchor: '-20',
//     fieldLabel: 'Email',
//     name: 'email',
//     vtype: 'email',
//     allowBlank: false,
// }

// formLoginDetails1,
//     {
//         xtype: 'form',
//         title: 'Address Details',
//         layout: 'form',
//         items: [
//             {
//                 xtype: 'container',
//                 layout: 'form',
//                 labelAlign: 'top',
//                 border: false,
//                 items: [
//                     {
//                         xtype: 'textfield',
//                         anchor: '-20',
//                         fieldLabel: 'Country',
//                         name: 'country',
//                     }
//                 ]
//             },
//             {
//                 xtype: 'panel',
//                 layout: 'form',
//                 border: false,
//                 items: [
//                     {
//                         xtype: 'textfield',
//                         anchor: '-20',
//                         fieldLabel: 'City',
//                         name: 'city'
//                     },
//                     {
//                         xtype: 'textfield',
//                         anchor: '-20',
//                         fieldLabel: 'Street',
//                         name: 'street'
//                     },
//                     {
//                         xtype: 'textfield',
//                         anchor: '-20',
//                         fieldLabel: 'House',
//                         name: 'house'
//                     },
//                     {
//                         xtype: 'textfield',
//                         anchor: '-20',
//                         fieldLabel: 'Apartment',
//                         name: 'apartment'
//                     }
//                 ]
//             }
//         ]
//     },
//     {
//         xtype: 'textarea',
//         anchor: '-20',
//         fieldLabel: 'Notes',
//         name: 'notes',
//     }

// buttons: [
//     {
//         text: 'Submit',
//     },
//     {
//         text: 'Close',
//         handler: function () {
//             createAccountWin1.hide();
//         }
//     }
// ]
// buttons: [
//     {
//         text: 'Submit',
//     },
//     {
//         text: 'Close',
//         handler: function () {
//             createAccountWin1.hide();
//         }
//     }
// ]

// const formLoginDetails2 = new Ext.form.FormPanel(formLoginDetailsConfig);
//
// const createAccountWin2 = new Ext.Window({
//     title: 'Create Account 2',
//     autoHeight: true,
//     layout: 'vbox',
//     items: [
//         formLoginDetails2,
//         {}
//     ]
// });

//createAccountWin2.show();

// {
//     xtype: 'panel',
//         layout:'form',
//     border: false,
//     items: [
//     {
//         xtype: 'textfield',
//         anchor: '-20',
//         fieldLabel: 'Login',
//         name: 'login',
//         allowBlank: false,
//     },
//     {
//         xtype: 'textfield',
//         anchor: '-20',
//         fieldLabel: 'Password',
//         name: 'password',
//         allowBlank: false,
//     },
//     {
//         xtype: 'textfield',
//         anchor: '-20',
//         fieldLabel: 'Email',
//         name: 'email',
//         vtype:'email',
//         allowBlank: false,
//     }
// ]
// },
// {
//     xtype: 'panel',
//         layout:'form',
//     border: false,
//     items: []
// },
// {
//     xtype: 'textarea',
//         anchor: '-20',
//     fieldLabel: 'Notes',
//     name: 'notes',
// }

// {
//     xtype: 'panel',
//         title: 'Login Details',
//     layout:'form',
//     border: false,
//     items: [
//     {
//         xtype: 'textfield',
//         anchor: '-20',
//         fieldLabel: 'Login',
//         name: 'login',
//         allowBlank: false,
//     },
//     {
//         xtype: 'textfield',
//         anchor: '-20',
//         fieldLabel: 'Password',
//         name: 'password',
//         allowBlank: false,
//     },
//     {
//         xtype: 'textfield',
//         anchor: '-20',
//         fieldLabel: 'Email',
//         name: 'email',
//         vtype:'email',
//         allowBlank: false,
//     }
// ]
// },
// {
//     xtype: 'panel',
//         layout:'form',
//     border: false,
//     items: []
// },
// {
//     xtype: 'textarea',
//         anchor: '-20',
//     fieldLabel: 'Notes',
//     name: 'notes',
// }


// handler: function () {
//     const form = formLoginDetails1.getForm();
//     if (!form.isValid()) {
//         return;
//     }
//
//     const values = form.getValues();
//     delete values.notes; // не отправляем notes
//
//     console.log('Отправляем без notes:', values);
// }