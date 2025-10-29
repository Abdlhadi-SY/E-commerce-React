import {faPlus, faUsers,faCartShopping, faTruckFast} from"@fortawesome/free-solid-svg-icons";

export const Nav=[
    {
        to:"users",
        className:"nav",
        icon:faUsers,
        title:"Users"
    },
    {
        to:"/dashboard/user/add",
        className:"nav",
        icon:faPlus,
        title:"Add User"
    },
    {
        to:"/dashboard/categories",
        className:"nav",
        icon:faCartShopping,
        title:"Categories"
    },
    {
        to:"/dashboard/category/add",
        className:"nav",
        icon:faPlus,
        title:"Add Category"
    },
    {
        to:"/dashboard/products",
        className:"nav",
        icon:faTruckFast,
        title:"Products"
    },
    {
        to:"/dashboard/product/add",
        className:"nav",
        icon:faPlus,
        title:"Add Product"
    },
]