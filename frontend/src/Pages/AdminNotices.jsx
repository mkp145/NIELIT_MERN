import React from "react";
import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import AddNotice from "../Components/AddNotice";
import NoticeList from "../Components/NoticeList";

// import "./AdminNotices.css";

export default function AdminNotices() {

    const [open, setOpen] = useState(false);

    return (

        <div className="dashboard-container">

            {/* =====================================
                SIDEBAR
            ===================================== */}

            <Sidebar open={open}
                setOpen={setOpen}
            />


            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <div className="dashboard-content">

                <Topbar
                    title="Notice Management"
                />


                {/* =====================================
                    CREATE NOTICE
                ===================================== */}

                <AddNotice
                    admin={true}
                />


                {/* =====================================
                    NOTICE LIST
                ===================================== */}

                <NoticeList />

            </div>

        </div>

    );

}