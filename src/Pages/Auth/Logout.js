import axios from "axios";
import Cookies from "universal-cookie";

export default function Logout(){
    const cookie=new Cookies();
    const token=cookie.get("Bearer");
    async function handlelog(){
        try{
            await axios.post("http://127.0.0.1:8000/api/logout",null,{
                headers:{
                    Authorization:"Bearer " + cookie.get("Bearer")
                },
                
            });
            cookie.remove("Bearer");
            window.location.pathname="/login"
        }catch(err){
            console.log(err);
        }
    }
    return(
        <button onClick={handlelog}>Logout</button>
    );
}