import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
    return (
    <header className="header">
    <div className="logo">
        <h1>🍔 Meal Explorer</h1>
    </div>

    <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/meals">Meals</Link>
        <Link to="/about">About</Link>
    </nav>
    </header>
);
}

export default Header;