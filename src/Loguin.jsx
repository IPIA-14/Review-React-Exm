import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Loguin() {
    const [datos, setDatos] = useState("")
    const navigate = useNavigate()

    const iniciar = () => {
        if (datos){
            navigate("/home", {state: {datos}})
        }
        else{
            alert("Debes ingresar datos")
        }
    }

    return(
        <div>
            <h1>Loguin</h1>
            <label>Ingrese su nombre</label><br></br>
            <input type="text" placeholder="Nombre" onChange={(e) => setDatos(e.target.value)}></input>
            <button onClick={iniciar}>Enviar</button>
        </div>
    )
}
export default Loguin