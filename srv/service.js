
export default function(){

    this.on("getStock", "books",  function(req){ 
        return  SELECT.one.from("books").where({ID:req.params[0].ID}).then((book)=>{
        if(!book){
            req.error("Book not found");
            return;            
    }
    return book.STOCK;
});

}); 

    this.on("addStock", "books", async function(req){ 
        let book = await SELECT.one.from("books").where({ID:req.params[0].ID});
        if(!book){
            req.error("Book not found");
            return;            
        }
        console.log("updating quantity for ", book)
        book.STOCK += req.data.quantity;
        await UPDATE("books").set({STOCK:book.STOCK}).where({ID:req.params[0].ID});
        return book;        
    } );


    this.before("CREATE","books",function(req){
        console.log(req.data)
        if (req.data.STOCK < 100) { 
            // throw new Error("Stock must be grater than 100") 
        } 
    })

    // this.before("PATCH", "Books.drafts",function(req){
    //     req.notify("low stock");
    // })

    // this.on("CREATE","books",function(req){
    //         if(req.data.STOCK > 50) {
    //         req.data.title += " __10% Discount"
    //         req.data.price = req.data.price * .9
    //     } 
    //     return req.data
    // })

    this.before("READ","Authors",function(){
        console.log("Read Authors Before is Triggered")
    })
}
