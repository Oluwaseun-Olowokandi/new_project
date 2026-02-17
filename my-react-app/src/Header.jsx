import './header.css'

function Header() {
    return (
        <header>
            <nav className="navbar">
                <h2 className="logo">MY PORTFOLIO</h2>
                <ul>
                    <li><a href="#about">About</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

            </nav>
        </header>
    );
}

export default Header;

