//Starts the app and renders the html
import { FoodTruck } from "./FoodTruck.js"
import { }

const mainContainer = document.querySelector("#container")

//added async and await for main.js to receive FoodTruck promise
const renderAllHTML = async () => {
    mainContainer.innerHTML = await FoodTruck()
}

renderAllHTML()

