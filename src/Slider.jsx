import React from "react"
import "./slider.css"
export default function Slider() {
    return (
        <>
            <div className="row" style={{ overflowX: "hidden" }}>
                <div className="col-1"></div>
                <div className="col-5">
                    <div className="container">
                        <h1>Looking for  dream internship?</h1>
                        <p>Internee.pk kickstart student's tech careers with first internships, providing industry exposure, practical skills, and networking opportunities.</p>
                        <button className="btn btn-success" style={{ margin: "10px" }}>Our Job Portal</button>
                        <button className="btn btn-success">Dishboard</button>
                    </div>
                </div>
                <div className="col-5">
                    <img src="./Group71.webp" alt="" style={{ width: "100%" }} />
                </div>
                <div className="col-1"></div>
            </div>
        </>
    )
}