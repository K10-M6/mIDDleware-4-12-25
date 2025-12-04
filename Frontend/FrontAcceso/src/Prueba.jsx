import { useEffect } from "react";

function Prueba(){
    useEffect(()=>{
        traer();
    }, [])
    async function traer() {
        fetch("https://localhost:4000/api/prueba")
        const res = respuesta.json();
        console.log(res)
    }
    return(
        <div>
            <h1>Prueba</h1>
        </div>
    )
}