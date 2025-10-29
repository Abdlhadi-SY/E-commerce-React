import { Container, DropdownButton, DropdownItem } from "react-bootstrap";
import Logout from "../Auth/Logout";
import Navbar from "./Navbar";
import WebsiteCategories from "./WebsiteCategories";
import WebsiteProducts from "./WebsiteProducts";
import { data, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Cookies from "universal-cookie";
import axios from "axios";

export default function Home(){
    return(
        <>
            <div style={{boxShadow:"0 0 25px 0 rgb(13, 110, 253)"}}>
                <Navbar></Navbar>
            </div>
            <div style={{background:"#e8e5e5",minHeight:"85vh"}}>
            <Container>
                <WebsiteCategories></WebsiteCategories>
                <Outlet></Outlet>
            </Container>
            </div>
        </>
    )
}