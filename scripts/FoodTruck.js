import { Sales } from "./Sales.js"
import { Entrees } from "./Entrees.js"
import { Veggies } from "./Vegetables.js"
import { SideDishes } from "./SideDishes.js"


export const FoodTruck = () => {
    const salesHTML = Sales()
    const entreesHTML = Entrees()
    const veggiesHTML = Veggies()
    const sidesHTML = SideDishes()


    return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>
        <article class="choices__base">
        <h2>Entrees</h2>
        ${entreeHTML}
        </article>

            <button id="purchase">Purchase Combo</button>
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `
}
