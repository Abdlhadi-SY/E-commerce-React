import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faStar as regularStar} from "@fortawesome/free-regular-svg-icons"
import {faHeart, faStar as solid} from "@fortawesome/free-solid-svg-icons"
import axios from "axios";
import { useEffect, useState } from "react";
import { data, useParams } from "react-router-dom";
import { Container } from "react-bootstrap";
import Cookies from "universal-cookie";

export default function SingleProduct(){
    const {Product_id}=useParams();
    const [product,setProduct]=useState({});
    const [favorites,setFavorites]=useState([]);
    const [count,setCount]=useState(0);
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    useEffect(()=>{
        axios.get(`http://127.0.0.1:8000/api/getProduct`,{
            params:{
                id:Product_id
            }
        })
        .then((data)=>setProduct(data.data))
    },[])
     useEffect(()=>{
        if(token)
            axios.get(`http://127.0.0.1:8000/api/showAllProductsInFavorite`,{
                headers:{
                    Authorization:"Bearer "+ token
                }
            })
            .then((data)=>setFavorites(data.data))
    },[])
    function handlePlusCount(){
        setCount((pre)=>pre+1)
    }
    function handleMinusCount(){
        if(count>0)
            setCount((pre)=>pre-1)
    }
    function handleCart(){       
        let find=false;
        product.quantity=count;
        const items=JSON.parse(localStorage.getItem("products"))||[]
        items.map((item)=>{   
            if(item.id==product.id){
                item.quantity=count;
                find=true;
            }
        });
        const realItems=items.filter((item)=>item.quantity!==0)
        if(!find)
            realItems.push(product)        
        localStorage.setItem("products",JSON.stringify(realItems))
    }    
    return(
        <Container>
            <h1 style={{marginTop:"20px",color:"blue"}}>Details</h1>
            <div style={{background:"white",padding:"20px",border:"3px solid blue",borderRadius:"12px"}} className="d-flex align-items-center justify-content-around">
                <img style={{borderRadius:"6px"}} src={`http://127.0.0.1:8000/${product.image}`} alt="" width="50%"></img>
                <div style={{padding:"10px"}}>
                    <p style={{fontSize:"20px"}}>{product.name}</p>
                    <p style={{fontSize:"20px"}}>{product.description}</p>
                    <div className="d-flex align-items-center justify-content-between">
                        <p style={{fontSize:"20px",color:"orange"}}>{product.price}$</p>
                        <div className="d-flex" style={{gap:"3px"}}>
                            {Array.from({length:product.rate}).map((_,index)=><FontAwesomeIcon key={index} icon={solid} style={{color:"gold"}}></FontAwesomeIcon>)}
                            {Array.from({length:5-product.rate}).map((_,index)=><FontAwesomeIcon key={index} icon={regularStar}></FontAwesomeIcon>)}
                        </div>
                    </div>
                    {
                        favorites.find((item)=>item.id===product.id)?
                            <FontAwesomeIcon icon={faHeart} style={{fontSize:"20px",color:"red"}}></FontAwesomeIcon>
                        :
                            <FontAwesomeIcon icon={faHeart} style={{fontSize:"20px"}}></FontAwesomeIcon>
                    }   
                    <div style={{marginBlock:"10px"}}>
                        <button onClick={handleMinusCount} className="butt-item" style={{background:"red",fontSize:"20px"}}>-</button>
                        <span style={{marginInline:"20px"}}>{count}</span>
                        <button onClick={handlePlusCount} className="butt-item" style={{background:"blue" ,fontSize:"20px",marginRight:"15px"}}>+</button>
                        <button onClick={handleCart} style={{background:"green",color:"white"}} className="butt-item">Add to Cart</button>
                    </div>
                </div>
            </div>
        </Container>
    );
}