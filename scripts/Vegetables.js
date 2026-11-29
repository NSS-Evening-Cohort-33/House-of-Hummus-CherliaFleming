export const Veggies = () => {

    return html
}



//fetch the entrees from the api 
export const Entrees = async () => {
    const entree = await fetch("http://localhost:8088/orders").then(res => res.json())

}
//map() over array coverted above 

//radio input with name="entree" and vaue is the entree's id 
//**label showing entree's name and price 

//join()the array of strings into one big string 

//wrap in div with class "choices__base" (why? because it matches how it's listed in the test to check)

//return the html