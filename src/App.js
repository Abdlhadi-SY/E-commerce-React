import { Route, Routes } from "react-router-dom";
import Register from "./Pages/Auth/Register";
import Login from "./Pages/Auth/Login";
import Home from "./Pages/Website/Home";
import "./index.css";
import "./Pages/Css/Components/form.css"
import "./all.min.css";
import "bootstrap/dist/css/bootstrap.min.css"
import Google from "./Pages/Auth/Google";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Users from "./Pages/Dashboard/Users/Users";
import AddUser from "./Pages/Dashboard/Users/AddUser";
import RequireAuth from "./Pages/Auth/RequireAuth";
import Err404 from "./Pages/Auth/Err404";
import RequireBack from "./Pages/Auth/RequireBack";
import Categories from "./Pages/Dashboard/Categories/Categories";
import AddCategory from "./Pages/Dashboard/Categories/AddCategory";
import Category from "./Pages/Dashboard/Categories/Category";
import User from "./Pages/Dashboard/Users/User";
import Products from "./Pages/Dashboard/Products/Products";
import AddProduct from "./Pages/Dashboard/Products/AddProduct";
import Product from "./Pages/Dashboard/Products/Product";
import WebsiteProducts from "./Pages/Website/WebsiteProducts";
import SingleProduct from "./Pages/Website/SingleProduct";
import Favorites from "./Pages/Website/Favorites";

export default function App(){
  return (
      <Routes>
        <Route element={<RequireBack/>}>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
        </Route>

        <Route path="/auth/google/callback" element={<Google/>}/>

        <Route path="/*" element={<Err404/>}/>

          <Route path="/" element={<Home/>}>
            <Route path="products/:id" element={<WebsiteProducts></WebsiteProducts>}></Route>
            <Route path="products/:id/product/:Product_id" element={<SingleProduct></SingleProduct>}></Route>
            <Route path="favorites/product/:Product_id" element={<SingleProduct></SingleProduct>}></Route>
            <Route path="favorites" element={<Favorites></Favorites>}></Route>
          </Route>
        
        <Route element={<RequireAuth allowedrole={["admin"]}/>}>
            <Route path="/dashboard" element={<Dashboard/>}>
              <Route path="users" element={<Users/>}></Route>
              <Route path="user/add" element={<AddUser/>}></Route>
              <Route path="users/:id" element={<User/>}></Route>
              <Route path="categories" element={<Categories/>}></Route>
              <Route path="category/add" element={<AddCategory/>}></Route>
              <Route path="categories/:id" element={<Category/>}></Route>
              <Route path="products" element={<Products/>}></Route>
              <Route path="product/add" element={<AddProduct/>}></Route>
              <Route path="products/:id" element={<Product/>}></Route>
            </Route>
        </Route>
        
      </Routes>
  );
}