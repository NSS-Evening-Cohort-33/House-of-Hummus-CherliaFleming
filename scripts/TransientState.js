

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

//change event listener for radio button selections
