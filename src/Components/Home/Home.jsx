import React from 'react'
import "./Home.css"
import girl from "../../assets/girl.png"
import {ReactTyped} from "react-typed"

const Home = () => {
  return (
    <div id="home">
       <div className="lefthome">
         <div className="homedetails">
            <div className="line1">I'M</div>
            <div className="line2">SRISHTI TRIPATHI</div>
            <div className="line3">
            <ReactTyped
             strings={["WEB DEVELOPER", "SOFTWARE DEVELOPER"]}
             typeSpeed={100}
             backSpeed={50}
             loop
              cursorChar="_"
           />
            </div>
            <button>HIRE ME</button>
         </div>
       </div>
       <div className="righthome">
        <img src={girl} alt="" />
       </div>

    </div>
  )
}

export default Home
