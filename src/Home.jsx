import { useLocation } from "react-router-dom"

function Home(){

    const location = useLocation()

    return(
        <div>
            <h1>Home {location.state?.datos}</h1>
        </div>
    )
}
export default Home