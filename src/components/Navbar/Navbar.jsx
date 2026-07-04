import React, { useState } from "react";
import "./Navbar.scss";
import { MdTravelExplore } from "react-icons/md";
import { AiFillCloseCircle } from "react-icons/ai";
import { TbGridDots } from "react-icons/tb";

const Navbar = () => {
    const [active, setActive] = useState("navBar");

    const showNav = () => setActive("navBar activeNavbar");
    const removeNav = () => setActive("navBar");

    return (
        <section className="navBarSection">
            <header className="header flex">
                {/* Logo */}
                <div className="logoDiv">
                    <a href="#" className="logo flex">
                        <MdTravelExplore className="icon" />
                        <h1>Travel.</h1>
                    </a>
                </div>

                {/* Navigation */}
                <nav className={active}>
                    <ul className="navLists">
                        <li className="navItem">
                            <a href="#" className="navLink" onClick={removeNav}>
                                Home
                            </a>
                        </li>

                        <li className="navItem">
                            <a href="#" className="navLink" onClick={removeNav}>
                                Shop
                            </a>
                        </li>

                        <li className="navItem">
                            <a href="#" className="navLink" onClick={removeNav}>
                                About
                            </a>
                        </li>

                        <li className="navItem">
                            <a href="#" className="navLink" onClick={removeNav}>
                                Pages
                            </a>
                        </li>

                        <li className="navItem">
                            <a href="#" className="navLink" onClick={removeNav}>
                                News
                            </a>
                        </li>

                        <li className="navItem">
                            <a href="#" className="navLink" onClick={removeNav}>
                                Contact
                            </a>
                        </li>

                        <li className="navItem">
                            <button className="btn">
                                <a href="#">BOOK NOW</a>
                            </button>
                        </li>
                    </ul>

                    <div className="closeNavbar" onClick={removeNav}>
                        <AiFillCloseCircle className="icon" />
                    </div>
                </nav>

                {/* Hamburger */}
                <div className="toggleNavbar" onClick={showNav}>
                    <TbGridDots className="icon" />
                </div>
            </header>
        </section>
    );
};

export default Navbar;