
import {LOGO_URL} from "../utils/constants.js";
import { useState } from "react";

export const Header2 = () => {
    return (
        <div className="main">I am Header2</div>
    );
}
const Header = () => {
    const [buttonName, setButtonName] = useState("Login");
    
    return (
        <div className="main">
            <div className="header">
                <div className="logo-container">
                    <img className="logo" src={LOGO_URL} alt="Logo" />
                </div>
                <nav className="nav">
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/cart">Cart</a></li>
                        <button className="btn" onClick={() => {
                            if (buttonName === "Login") {
                                setButtonName("Logout");
                            } else {
                                setButtonName("Login");
                            }
                        }}>
                            {buttonName}
                        </button>
                    </ul>
                </nav>
            </div>
        </div>
    );
};

export default Header
