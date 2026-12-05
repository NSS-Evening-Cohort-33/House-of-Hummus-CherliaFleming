

//hold the choices in one object 
const transientState = {
    //Choices start at null until a combo is purchased 
    entreeId: null,
    vegetableId: null,
    sideId: null

}

//When an entree is selected store it in the state's entree slot
//This function is exported because radio buttons in other modules need to call it
export const setEntree = (selectedEntree) => {
//store the new selection; if something else is selected the previous selection is replaced
    transientState.entreeId = selectedEntree
}

export const setVegetable = (selectedVegetable) => {
    transientState.vegetableId = selectedVegetable
}

export const setSideDish = (selectedSideDish) => {
    transientState.sideId = selectedSideDish
}

//build PurchaseCombo component to save order purchased
export const purchaseCombo = async () => {
    
//Check if all 3 food options are selected? 
    if (transientState.entreeId && transientState.vegetableId && transientState.sideId) {

//Send the object to local api POST Method | store as permanant state in local api
await fetch("http://localhost:8088/purchases", {
    method:"POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transientState)
})

//reset state/ 3 ids | user choices should be cleared from transient state
transientState.entreeId = null
transientState.vegetableId = null
transientState.sideId = null

//re-render the page to show new receipt | represented HTML below monthly sales 
document.dispatchEvent(new CustomEvent("PurchaseCreated"))
}
}