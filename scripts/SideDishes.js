import { setSideDish } from "./TransientState.js"

//change event listener for radio button selections; it listens for any change on the page 
document.addEventListener("change", (event) => {
    if (event.target.name === "sideDish") { 
        //change the value from a string to a numbe and store it by adding parseInt()
        setSideDish(parseInt(event.target.value))
    }
    
})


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