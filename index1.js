const products = [
    {title: "Видеокамера", ID: "V-31", category:"Видео", status:"В наличии", description:""},
    {title: "Штатив", ID: "V-42", category:"Видео", status:"В наличии", description:""},
    {title: "Клавиатура", ID:"A-24", category:"Текст", status:"Выдано", description:""},
    {title: "Мышь проводная", ID:"M-56", category:"Мышь", status:"В наличии", description:""},
    {title: "Мышь беспроводная", ID:"M-68", category:"Мышь", status:"Выдано", description:""}
]

const Category = document.querySelector('#Category')
const CheckBox = document.getElementById('CheckBox')
const Devises = document.getElementById('Devises')
const AllTitles = document.getElementById('AllTitles')
const searchform = document.getElementById('searchform')
const SearchButton = document.getElementById('SearchButton')

function renderCategoryDevises(){
    Devises.innerHTML = '';

    products.forEach((prods) =>{
        const item = document.createElement('li')
        const title = document.createElement('span')
        title.textContent = products.title

        const ID = document.createElement('span')
        ID.textContent = products.ID

        const category = document.createElement('span')
        category.textContent = products.category

        const status = document.createElement('span')
        status.textContent = products.status
        item.append(title, ID, category, status)
        append(item)
    })
}
renderCategoryDevises()