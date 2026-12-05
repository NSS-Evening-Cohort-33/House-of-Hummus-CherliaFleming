//Shows past purchases | calculates the total by looking up prices through _expand
export const Sales = async () => {
    //updated endpoint in url to purchases to match database; was originally orders
    //added _expand= to endpoint url to "find the matching entree and add the whole object" 
    const sales = await fetch("http://localhost:8088/purchases?_expand=entree&_expand=vegetable&_expand=side").then(res => res.json())

    //make one receipt per purchase 
    let salesDivs = sales.map((purchase) => {
        //get total of purchase 
        const totalPrice = purchase.entree.price + purchase.vegetable.price + purchase.side.price
        //
        return `<div>Receipt #${purchase.id} = $${totalPrice.toFixed(2)}</div>`
    })

    salesDivs = salesDivs.join("")

    return salesDivs
}

