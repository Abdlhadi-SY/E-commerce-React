import { faHeart } from "@fortawesome/free-solid-svg-icons";
import {faStar as regularStar} from "@fortawesome/free-regular-svg-icons"
import {faStar as solid} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "universal-cookie";
import { searchProducts } from "../../Contexts/SearchContext";

export default function Favorites(){
    const [favorites,setFavorites]=useState([]);
    const [items,setItems]=useState([]);
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    const{products :search}=useContext(searchProducts)
    let filterData=favorites.filter((favorite)=>search.find((item)=>item.name===favorite.name));
    if(filterData.length===0)
        filterData=favorites;
    useEffect(()=>{
        if(token)
            axios.get(`http://127.0.0.1:8000/api/showAllProductsInFavorite`,{
                headers:{
                    Authorization:"Bearer "+ token
                }
            })
            .then((data)=>setFavorites(data.data))
    },[items])
    function handleFavorite(id){      
            axios.post(`http://127.0.0.1:8000/api/removeProductFromFavorite`,{product_id:id},
                    {
                        headers:{
                            Authorization:"Bearer "+ token
                        }
                    }
                )
                .then(()=>setItems((pre)=>!pre))
    }
    const showProducts=filterData.map((product,index)=><div key={index} style={{background:"white",borderRadius:"12px",zIndex:"2",margin:"20px",position: "relative",border:"3px solid rgb(13, 110, 253)"}}>
        <Link to={`product/${product.id}`}><img style={{borderRadius:"6px"}} src={`http://127.0.0.1:8000/${product.image}`} alt="" width="100%"></img></Link>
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
            <FontAwesomeIcon onClick={()=>handleFavorite(product.id)} icon={faHeart} style={{fontSize:"20px",cursor:"pointer",color:"red"}}></FontAwesomeIcon>
        </div>
    </div>
    );
    return (
        <>
            <h1 style={{color:"blue"}}>Favorites</h1>
            <div className="w-100" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(400px,1fr))"}}>
                {showProducts}
            </div>
        </>
    );
}