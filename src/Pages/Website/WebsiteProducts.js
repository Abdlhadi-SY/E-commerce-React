import {faStar as regularStar} from "@fortawesome/free-regular-svg-icons"
import {faHeart,faStar as solid} from "@fortawesome/free-solid-svg-icons"
import {faHeart as solidHeart} from "@fortawesome/free-solid-svg-icons"
import { faStar } from "@fortawesome/free-regular-svg-icons";
import { faStarAndCrescent } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useContext, useEffect, useRef, useState } from "react";
import { data, Link, useParams } from "react-router-dom";
import {searchProducts} from "../../Contexts/SearchContext";
import Cookies from "universal-cookie";

export default function WebsiteProducts(){
    const {id}=useParams();
    const [products,setProducts]=useState([]);
    const [favoriteProducts,setFavoriteProducts]=useState([]);
    const [Items,setItems]=useState(false);
    const {products : filterProducts}=useContext(searchProducts);
    let filterData=products.filter((product)=>filterProducts.find((item)=>item.name===product.name));
    const cookie=new Cookies();
    const message=useRef(null);
    const token=cookie.get("Bearer");
    if(filterData.length===0)
        filterData=products;
    useEffect(()=>{
        if(token)
            axios.get(`http://127.0.0.1:8000/api/showAllProductsInFavorite`,{
                headers:{
                    Authorization:"Bearer "+ token
                }
            })
            .then((data)=>setFavoriteProducts(data.data))
    },[Items])
    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/getProductsForCategory",{
            params:{
                id:id
            }
        })
        .then((data)=>setProducts(data.data))
    },[id]);
    function handleFavorite(id){      
        if(!favoriteProducts.find((item)=>item.id===id)){
            if(!token)
                message.current.style.display="block";
            else{
                    axios.post(`http://127.0.0.1:8000/api/addProductToFavorite`,{product_id:id},
                    {
                        headers:{
                            Authorization:"Bearer "+ token
                        }
                    }
                )
                .then(()=>setItems((pre)=>!pre))
        }
        }
        else{
            axios.post(`http://127.0.0.1:8000/api/removeProductFromFavorite`,{product_id:id},
                    {
                        headers:{
                            Authorization:"Bearer "+ token
                        }
                    }
                )
                .then(()=>setItems((pre)=>!pre))
        }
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
            {
                favoriteProducts.find((item)=>item.id===product.id)?
                    <FontAwesomeIcon onClick={()=>handleFavorite(product.id)} icon={faHeart} style={{fontSize:"20px",cursor:"pointer",color:"red"}}></FontAwesomeIcon>
                :
                    <FontAwesomeIcon onClick={()=>handleFavorite(product.id)} icon={faHeart} style={{fontSize:"20px",cursor:"pointer",color:"black"}}></FontAwesomeIcon>
            }       
        </div>
    </div>
    );
    if(products.length)
        return(
        <>
            <div className="w-100" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(400px,1fr))"}}>
                {showProducts}
            </div>
            <div className="message" ref={message}>
                <div style={{position:"relative",padding:"30px"}}>
                    <p style={{margin:0}}>Please Sign Up or Login to complete this action</p>
                    <button onClick={(e)=>e.target.parentElement.parentElement.style.display="none"} className="butt-item" style={{position:"absolute",top: "-10px",right: "-10px",background:"red"}}>X</button>
                </div>
            </div>
        </>
        );
}