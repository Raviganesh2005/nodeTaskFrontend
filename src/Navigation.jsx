
import { Link } from "react-router-dom"

import "./Navigation.css"

function Navigation({token}) {
    
    return (

        <nav>
            <ul>
                <li>
                    <Link to="/home">Home</Link>
                </li>
                <li>
                    <Link to="/register">Register</Link>
                </li>
                {!token && <li>
                    <Link to="/login">Login</Link>
                </li>}
                <li>
                    <Link to="/profile">Profile</Link>
                </li>
                {token && <li>
                    <Link to="/logout">Logout</Link>
                </li>}
            </ul>
        </nav>
    )

}

export default Navigation