import React from "react"
import "./header.css"
export default function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg  " >
                <div className="container-fluid">
                    <img src="./white-internee.png" alt="logo" className="logo" />
                    <ul className="nav nav-nabar">
                        <li className="nav-item"><a href="#" className="nav-link active">Home</a></li>
                        <li className="nav-item"><a href="#" className="nav-link active">Internship</a></li>
                        <li className="nav-item"><a href="#" className="nav-link active">Graduate Program</a></li>
                        <li className="nav-item"><a href="#" className="nav-link active">Student Ambassador</a></li>
                    </ul>
                    <button className="btn btn-outline-success btn1">Job portal</button>
                    <button className="btn btn-outline-success">Dishboard</button>
                    <span>M</span>

                </div>
            </nav>
        </>
    )

}