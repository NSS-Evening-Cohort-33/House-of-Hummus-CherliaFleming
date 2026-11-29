import { Sales } from "./Sales.js"
import { Entrees } from "./Entrees.js"


export const FoodTruck = () => {
    const salesHTML = Sales()
    const entreesHTML = Entrees()

    return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>
        <article class="choices">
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
