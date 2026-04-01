
module.exports = function(){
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
