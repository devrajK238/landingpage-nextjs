"use client";
import React, { useEffect, useState } from "react";
import "../../styles/form/form.css";

function Form() {

    const [isHidden, setIsHidden] = useState(false);
    const [isSlideRight, setIsSlideRight] = useState(false);

    // Open Form
    const openForm = () => {

        setIsSlideRight(false);
        setIsHidden(false);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    };

    // Close Form
    const closeBox = () => {
        setIsSlideRight(true);
    };

    // Mobile Scroll
    const scrollToForm = (e) => {
        e.preventDefault();
        const form = document.getElementById("home");

        if (form) {
            window.scrollTo({
                top: form.offsetTop - 85,
                behavior: "smooth",
            });
        }

    };

    useEffect(() => {

        // Resize Event
        const handleResize = () => {
            if (window.innerHeight < 767) {
                setIsSlideRight(false);
            }
        };

        // Scroll Event
        const handleScroll = () => {
            if (window.innerWidth > 768) {
                if (window.scrollY > 300) {
                    setIsHidden(true);
                } else {
                    setIsHidden(false);
                }
            }

        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    return (

        <div className="fullForm">

            {/* form */}

            <div className="topenq desktop"
                onClick={openForm}>

                <button className="btn">
                    Enquire Now
                </button>

            </div>

            <div className="topenq1 mobile">

                <button
                    className="btn"
                    onClick={scrollToForm}
                >
                    Enquire Now
                </button>

            </div>

            <div className={`form-sec  ${isSlideRight ? "slide-righta" : ""} ${isHidden ? "hides" : ""}`} id="home" >

                <button
                    type="button"
                    className="close"
                    onClick={closeBox}
                >
                    ×
                </button>

                <div className="form">

                    {/* form code start here */}

                    <div
                        className="adm-txt"
                        style={{ color: "#000000" }}
                    >

                        <h3 className="text-center">
                            Admission 2026
                        </h3>

                    </div>

                    {/* Name */}
                    <div className="form-group Name">

                        <input
                            type="text"
                            className="input"
                            id="name"
                            placeholder="Name"
                        />

                        <span className="error error-name"></span>

                    </div>

                    {/* Email */}
                    <div className="form-group email">

                        <input
                            type="email"
                            className="input"
                            id="email"
                            placeholder="Email"
                            required
                        />

                        <span className="error error-email"></span>

                    </div>

                    {/* Mobile */}
                    <div className="form-group Mobile">

                        <input
                            type="text"
                            className="input"
                            id="mobile"
                            placeholder="Mobile Number"
                            onBlur={(e) =>
                                (e.target.placeholder = "Mobile No*")
                            }
                        />

                        <span className="error error-mobile"></span>

                    </div>

                    {/* State */}
                    <div className="form-group State">

                        <select
                            className="input"
                            name="state"
                            id="mx_State"
                        >

                            <option value="">
                                Select State
                            </option>

                        </select>

                        <span className="error error-mx_state"></span>

                    </div>

                    {/* City */}
                    <div className="form-group State">

                        <select
                            className="input"
                            name="city"
                            id="mx_City"
                        >

                            <option value="">
                                Select City
                            </option>

                        </select>

                        <span className="error error-mx_city"></span>

                    </div>

                    {/* School */}
                    <div className="form-group State">

                        <input
                            className="input"
                            name="mx_stream"
                            id="mx_stream"
                            placeholder="School Name"
                        />

                        <span className="error error-mx_stream"></span>

                    </div>

                    {/* Submit */}
                    <div className="sb-btn-sec">

                        <div className="term">

                            <label className="checkbox-label">

                                I agree to receive information.

                                <input
                                    type="checkbox"
                                    id="agree"
                                />

                                <span className="checkmark"></span>

                                <span className="error error-agree"></span>

                            </label>

                        </div>

                        <input
                            type="button"
                            className="sbt"
                            id="Submit_btn_lp"
                            value="Apply Now"
                        />

                    </div>

                    {/* form code end here */}

                </div>

            </div>

            {/* form end */}

        </div>
    );
}

export default Form;