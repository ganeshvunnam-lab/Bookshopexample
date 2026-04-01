using { bookstore as my } from '../db/schema.cds';

@path : '/service/bookstoreService'
service bookstoreService
{
// @restict:[{grant: 'READ'},
//         {grant:'WRITE', to: 'Manager_Role'}]
    entity books as projection on my.books actions{
        function getStock() returns Integer;
        action addStock(quantity:Integer) returns books;
    };
    // @requires:['Manager_RoleCDS']
    entity Authors as projection on my.Authors;
}

annotate bookstoreService.books with @(
    odata.draft.enabled: true,
    fiori.draft.enabled: true,
    odata.draft.bypass: true,
    UI.LineItem:[
        {
        $type : 'UI.DataField',
        Label : 'title',
        Value : title

        },

        {
        $type : 'UI.DataField',
        Label : 'Description',
        Value : description

        }
    ],
    UI.SelectionFields: [
        title
    ],
    UI.HeaderInfo: {
        Title: {
            $Type: 'UI.DataField',
            Value : title,
        },
        TypeName: 'Book',
        TypeNamePlural: 'Books',
        Description :{
            $Type: 'UI.DataField',
            Value: description  
        }
    }
) ;

annotate bookstoreService.Authors with @(
    odata.draft.enabled: true,
    fiori.draft.enabled: true,
    odata.draft.bypass: true,
    ui.lineItem:[
        {
        $type : 'UI.DataField',
        Label : 'title',
        Value : name

        }
    ],
    UI.SelectionFields: [
        name
    ]
) ;

annotate bookstoreService with @requires :
[
    'authenticated_user'
];
