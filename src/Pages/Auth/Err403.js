import { Link } from "react-router-dom";

export default function Err403(){
    return(
        <div style={{textAlign:"center"}}>
            <div style={{marginBlock:"20px",fontSize:"70px",color:"red"}}>
                403 - ACCESS DENIED
            </div>
            <div style={{fontSize:"50px",color:"rgb(13, 110, 253)"}}>
                Oops, You don't have permission to access this page
            </div>
                <Link className="gohome" style={{width:"fit-content"}} to={"/"}>Go to home page</Link>
        </div>
    );
}