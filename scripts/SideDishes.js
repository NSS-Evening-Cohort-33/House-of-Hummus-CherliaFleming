
export const SideDishes = async () => {
    const response = await fetch("http://localhost:8088/sides")
    const sides = await response.json()



const sidesHTMLArray = sides.map((side) => {
    return `<div> 
                    <input type="radio" name="sideDish" value="${side.id}" /> ${side.title} ($${side.price.toFixed(2)})</div>`
})

//join()the array of strings into one big string 
let sidesHTML = sidesHTMLArray.join("")

//wrap in div with class "choices__sides" (why? because it matches how it's listed in the test to check)
return `<div class="choices__sides"> ${sidesHTML} </div>`

}