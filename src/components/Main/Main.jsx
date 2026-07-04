
import React, { useEffect } from 'react'
import './Main.scss'
import { HiOutlineLocationMarker } from "react-icons/hi"
import { HiOutlineClipboardCheck } from "react-icons/hi"
import Aos from 'aos'
import 'aos/dist/aos.css'

const Data = [
    {
        id: 1,
        imgSrc: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
        desTitle: "Paris",
        location: {
            country: "France"
        },
        grade: ["Cultural", "Relax"],
        fees: "$1,500",
        description:
            "Experience the romance of Paris with its iconic landmarks, charming cafés, world-class museums, and scenic river cruises."
    },
    {
        id: 2,
        imgSrc: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
        desTitle: "Tokyo",
        location: {
            country: "Japan"
        },
        grade: ["Cultural", "Adventure"],
        fees: "$1,900",
        description:
            "Explore the vibrant blend of traditional temples, futuristic skylines, delicious cuisine, and exciting shopping districts."
    },
    {
        id: 3,
        imgSrc: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80",
        desTitle: "Santorini",
        location: {
            country: "Greece"
        },
        grade: ["Relax", "Romantic"],
        fees: "$1,700",
        description:
            "Enjoy breathtaking sunsets, whitewashed villages, crystal-clear waters, and luxurious seaside accommodations."
    },
    {
        id: 4,
        imgSrc: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
        desTitle: "Bali",
        location: {
            country: "Indonesia"
        },
        grade: ["Relax", "Nature"],
        fees: "$1,200",
        description:
            "Relax on tropical beaches, visit ancient temples, discover lush rice terraces, and immerse yourself in Balinese culture."
    },
    {
        id: 5,
        imgSrc: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=800&q=80",
        desTitle: "Dubai",
        location: {
            country: "United Arab Emirates"
        },
        grade: ["Luxury", "Cultural"],
        fees: "$1,600",
        description:
            "Experience luxury shopping, desert safaris, modern architecture, and rich Arabian traditions in one destination."
    },
    {
        id: 6,
        imgSrc: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80",
        desTitle: "Cape Town",
        location: {
            country: "South Africa"
        },
        grade: ["Adventure", "Nature"],
        fees: "$1,400",
        description:
            "Discover stunning coastlines, Table Mountain, wildlife, vineyards, and vibrant local culture."
    },
    {
        id: 7,
        imgSrc: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        desTitle: "Maldives",
        location: {
            country: "Maldives"
        },
        grade: ["Relax", "Luxury"],
        fees: "$2,300",
        description:
            "Escape to overwater villas, turquoise lagoons, coral reefs, and peaceful island resorts."
    },
    {
        id: 8,
        imgSrc: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
        desTitle: "New York City",
        location: {
            country: "United States"
        },
        grade: ["Urban", "Cultural"],
        fees: "$1,800",
        description:
            "Visit iconic attractions, Broadway shows, world-famous museums, diverse neighborhoods, and incredible dining."
    }
];
const Main = () => {


    useEffect(() => {
        Aos.init({ duration: 2000 })
    }, [])
    return (
        <section className="main section container">
            <div className="secTitle">
                <h3 data-aos='fade-right'
                    className="title">Most Visited Destinations</h3>
            </div>

            <div className="secContent grid">
                {Data.map(({ id, imgSrc, desTitle, location, grade, fees, description }) => (
                    <div key={id} className="singleDestination">
                        <div className="imageDiv">
                            <img src={imgSrc} alt={desTitle} />
                        </div>

                        <div className="cardInfo">
                            <h4 className="destTitle">{desTitle}</h4>

                            <span className="continent flex">
                                <HiOutlineLocationMarker className="icon" />
                                <span className="name">
                                    {location.country}
                                </span>
                            </span>

                            <div className="fees flex">
                                <div className="grade">
                                    <span>
                                        {grade.join(" • ")}
                                        <small>+1</small>
                                    </span>
                                </div>

                                <div className="price">
                                    <h5>{fees}</h5>
                                </div>
                            </div>

                            <div className="desc">
                                <p>{description}</p>
                            </div>

                            <button className="btn flex">
                                DETAILS
                                <HiOutlineClipboardCheck
                                    className="icon" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Main;
