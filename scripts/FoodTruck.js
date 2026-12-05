import { Sales } from "./Sales.js"
import { Entrees } from "./Entrees.js"
import { Veggies } from "./Vegetables.js"
import { SideDishes } from "./SideDishes.js"

//adding asyc to the arrow function and await to new declared variable to receive the promises made in other modules 
//FoodTruck is now async so it can hand back a promise too
export const FoodTruck = async () => {
    const salesHTML = await Sales()
    const entreeHTML = await Entrees()
    const veggieHTML = await Veggies()
    const sidesHTML = await SideDishes()

    return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>
        <article class="choices">
        <section class="options">
        <h2>Entrees</h2>
        ${entreeHTML}
        </section>
        <section class="options">
        <h2>Vegetables</h2>
        ${veggieHTML}
        </section>
        <section class="options">
        <h2>Sides</h2>
        ${sidesHTML}
        </section>
        </article>
        <article>
         <button id="purchase">Purchase Combo</button>
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `
}
