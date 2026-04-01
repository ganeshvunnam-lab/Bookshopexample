namespace bookstore;

@odata.draft.enabled

entity books { 
    key ID : UUID;
        title : String(100);
        description : String(100);
        price : Integer;
        STOCK : Integer;
        Author : Association to one Authors;
}


entity Authors { 
    key ID : UUID;
        name : String(100);
        book : Association to many books on book.Author = $self;
}
