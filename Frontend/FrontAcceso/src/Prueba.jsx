import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";
function Prueba(){
    const {token}=useAuth();
    const {nombre}= useAuth();  
    useEffect(()=>{
        traer();
    }, [])
    async function traer() {
        fetch("https://localhost:4000/api/prueba",{
            method:"GET",
            ///////////////
            headers:{
                Authorization:"Bearer"+token
            }
        })
        const res = await respuesta.json();
        console.log(res)
    }
    return(
        <div>
            <h1>Prueba</h1>
            {nombre}
        </div>
    )
}
export default Prueba;