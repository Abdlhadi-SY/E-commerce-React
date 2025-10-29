import { createContext, useState} from "react";

export const searchProducts=createContext([]);
export default function SearchContext({children}){
    const [products,setProducts]=useState([]);
    return <searchProducts.Provider value={{products,setProducts}}>{children}</searchProducts.Provider>
}