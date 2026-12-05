
export const Veggies = async () => {
    const response = await fetch("http://localhost:8088/vegetables")
    const vegetables = await response.json()


// map join return 
const veggieHTMLArray = vegetables.map((vegetable) => {
    return `<div> 
                    <input type="radio" name="vegetable" value="${vegetable.id}" /> ${vegetable.type} ($${vegetable.price.toFixed(2)})</div>`
})

//join()the array of strings into one big string 
let veggieHTML = veggieHTMLArray.join("")

//wrap in div with class "choices__veggies" (why? because it matches how it's listed in the test to check)
return `<div class="choices__veggies"> ${veggieHTML} </div>`
}
