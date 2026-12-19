const products = [
    {title: "Видеокамера ", ID: "V-31 ", category:"Видео ", status:"В наличии ", description:""},
    {title: "Штатив ", ID: "V-42 ", category:"Видео ", status:"В наличии ", description:""},
    {title: "Клавиатура ", ID:"A-24 ", category:"Текст ", status:"Выдано ", description:""},
    {title: "Мышь проводная ", ID:"M-56 ", category:"Мышь ", status:"В наличии ", description:""},
    {title: "Мышь беспроводная ", ID:"M-68 ", category:"Мышь ", status:"Выдано ", description:""}
]

const Category = document.querySelector('#Category')
const CheckBoxStatus = document.getElementById('CheckBoxStatus')
const Devises = document.getElementById('Devises')
const AllTitles = document.getElementById('AllTitles')
const searchform = document.getElementById('searchform')
const SearchButton = document.getElementById('SearchButton')

CheckBoxStatus.addEventListener("change", () => {
    renderCategoryDevises()    
})

function renderCategoryDevises(){
    Devises.innerHTML = '';

    

    products.forEach((prods) =>{
        const item = document.createElement('li')
        const title = document.createElement('span')
        title.textContent = prods.title

        const ID = document.createElement('span')
        ID.textContent = prods.ID

        const category = document.createElement('span')
        category.textContent = prods.category

        const status = document.createElement('span')
        status.textContent = prods.status

        if(CheckBoxStatus.checked){
            if (status.prods == "В наличии") {
                Devises.append(item)
            }
        } else {
            Devises.append(item)
            Devises.innerHTML = ' '
        }
        item.append(title, ID, category, status)
        
    })
}
renderCategoryDevises()