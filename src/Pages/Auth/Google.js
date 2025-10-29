import axios from "axios";
import { useEffect } from "react";

export default function Google(){
    useEffect(()=>{
        try{
            axios.get("http://127.0.0.1:8000/api/auth/google/callback")
        }catch(err){
            console.log(err);
        }
    },[]);
}
