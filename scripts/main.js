//Starts the app and renders the html
import { FoodTruck } from "./FoodTruck.js"
import { purchaseCombo } from "./TransientState.js"

//event listener to save the order when purchaseCombo button is clicked 
document.addEventListener("click", (event) => {
    if (event.target.id === "purchase") {
        purchaseCombo()
    }
})

//change event listener to re-render page after purchase is created
document.addEventListener("PurchaseCreated", () => {
    renderAllHTML()
})

const mainContainer = document.querySelector("#container")

//added async and await for main.js to receive FoodTruck promise
const renderAllHTML = async () => {
    mainContainer.innerHTML = await FoodTruck()
}

renderAllHTML()

