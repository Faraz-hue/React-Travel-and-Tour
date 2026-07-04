import React, { useEffect, useState } from "react";
import video from "../../assets/video.mp4";
import "./Home.scss";

import { GrLocation } from "react-icons/gr";
import { HiFilter } from "react-icons/hi";
import { FiFacebook } from "react-icons/fi";
import { AiOutlineInstagram } from "react-icons/ai";
import { SiTripadvisor } from "react-icons/si";
import { BsListTask } from "react-icons/bs";
import { TbApps } from "react-icons/tb";

import Aos from "aos";
import "aos/dist/aos.css";

const Home = () => {
    useEffect(() => {
        Aos.init({ duration: 2000 });
    }, []);

    const [maxPrice, setMaxPrice] = useState(5000);

    return (
        <section className="home">
            <div className="overlay"></div>

            <video
                src={video}
                muted
                autoPlay
                loop
                playsInline
            >
                Your browser does not support the video tag.
            </video>

            <div className="homeContent container">
                <div className="textDiv">
                    <span data-aos="fade-up" className="smallText">
                        Our Package
                    </span>

                    <h1 data-aos="fade-up" className="homeTitle">
                        Search Your Holiday
                    </h1>
                </div>

                <div data-aos="fade-up" className="cardDiv grid">
                    {/* Destination */}
                    <div className="destinationInput">
                        <label htmlFor="city">Search your destination</label>

                        <div className="input flex">
                            <input
                                type="text"
                                id="city"
                                placeholder="Enter name here..."
                            />
                            <GrLocation className="icon" />
                        </div>
                    </div>

                    {/* Date */}
                    <div className="dateInput">
                        <label htmlFor="date">Select your date</label>

                        <div className="input flex">
                            <input type="date" id="date" />
                        </div>
                    </div>

                    {/* Price */}
                    <div className="priceInput">
                        <div className="label_total flex">
                            <label htmlFor="price">Max Price:</label>
                            <h3 className="total">${maxPrice}</h3>
                        </div>

                        <div className="input flex">
                            <input
                                id="price"
                                type="range"
                                min={1000}
                                max={5000}
                                step={100}
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                            />
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="searchOptions flex">
                        <HiFilter className="icon" />
                        <span>MORE FILTERS</span>
                    </div>
                </div>

                <div data-aos="fade-up" className="homeFooterIcons flex">
                    <div className="rightIcons">
                        <FiFacebook className="icon" />
                        <AiOutlineInstagram className="icon" />
                        <SiTripadvisor className="icon" />
                    </div>

                    <div className="leftIcons">
                        <BsListTask className="icon" />
                        <TbApps className="icon" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;