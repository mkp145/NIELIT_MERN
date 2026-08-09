import React from "react";
import { useNavigate } from "react-router-dom";
import {
    FaHome,
    FaArrowLeft,
    FaGraduationCap,
    FaSearch
} from "react-icons/fa";

import "./NotFound.css";

export default function NotFound() {

    const navigate = useNavigate();

    return (

        <div className="not-found-page">

            {/* =========================================
                BACKGROUND DECORATIONS
            ========================================= */}

            <div className="nf-bg-circle nf-circle-one"></div>

            <div className="nf-bg-circle nf-circle-two"></div>

            <div className="nf-bg-grid"></div>


            {/* =========================================
                MAIN CONTENT
            ========================================= */}

            <main className="not-found-content">

                {/* Icon */}

                <div className="nf-icon-box">

                    <FaGraduationCap />

                </div>


                {/* 404 */}

                <div className="nf-number">

                    <span>4</span>

                    <div className="nf-zero">

                        <FaSearch />

                    </div>

                    <span>4</span>

                </div>


                {/* Heading */}

                <h1>
                    Page Not Found
                </h1>


                {/* Description */}

                <p className="nf-description">

                    Oops! The page you're looking for
                    doesn't exist or may have been moved.

                </p>


                {/* Buttons */}

                <div className="nf-buttons">

                    <button
                        className="nf-primary-btn"
                        onClick={() =>
                            navigate("/admin/dashboard")
                        }
                    >

                        <FaHome />

                        Back to Dashboard

                    </button>


                    <button
                        className="nf-secondary-btn"
                        onClick={() =>
                            navigate(-1)
                        }
                    >

                        <FaArrowLeft />

                        Go Back

                    </button>

                </div>


                {/* Small help text */}

                <p className="nf-help">

                    If you believe this is a mistake,
                    please contact the administrator.

                </p>

            </main>


            {/* =========================================
                FOOTER
            ========================================= */}

            <div className="nf-footer">

                <span>
                    NIELIT ERP
                </span>

                <span className="nf-footer-dot">
                    •
                </span>

                <span>
                    Academic Management System
                </span>

            </div>

        </div>

    );
}