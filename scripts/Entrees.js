import { setEntree } from "./TransientState.js"

//change event listener for radio button selections; it listens for any change on the page 
document.addEventListener("change", (event) => {
    if (event.target.name === "entreeId") { 
        //change the value from a string to a numbe and store it by adding parseInt()
        setEntree(parseInt(event.target.entreeId))
    }

})


//fetch the entrees from the api 
export const Entrees = async () => {
    const response = await fetch("http://localhost:8088/entrees")
    const entrees = await response.json()


//map() building the array 
//radio input with name="entree" and value is the entree's id 
//**label showing entree's name and price 

const entreeHTMLArray = entrees.map((entree) => {
    return `<div> 
                    <input type="radio" name="entree" value="${entree.id}" /> ${entree.name} ($${entree.price.toFixed(2)})</div>`
})

//join()the array of strings into one big string 
let entreeHTML = entreeHTMLArray.join("")

//wrap in div with class "choices__base" (why? because it matches how it's listed in the test to check)
return `<div class="choices__base"> ${entreeHTML} </div>`
}

