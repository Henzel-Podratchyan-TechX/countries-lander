import React from "react";
import "./HeaderStyle.scss";

type HeaderProps = {
    onToggleTheme: () => void;
};

const Header: React.FC<HeaderProps> = ({ onToggleTheme }) => {
    return (
        <header className="app-header">
            <h1 className="app-title">Where in the world?</h1>
            <button className="theme-toggle" onClick={onToggleTheme}>
                🌙 Dark Mode
            </button>
        </header>
    );
};

export default Header;
