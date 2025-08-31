import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import frontend from "../../assets/Frontend.png"
import cpp from "../../assets/C++.png"
import dsa from "../../assets/dsa.png"
const About = () => {
  return (
   <div id="about">
      <div className="leftabout">
        <div className="circle-line">
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
            
        </div>
        <div className="aboutdetails">
            <div className="personalinfo">
                <h1>Personal Info</h1>
                <ul>
                    <li>
                      <span>NAME</span>: SRISHTI TRIPATHI
                    </li>
                    <li>
                      <span>AGE</span>: 21 YEARS
                    </li>
                    <li>
                      <span>GENDER</span>: FEMALE
                    </li>
                    <li>
                      <span>LANGUAGE</span>: ENGLISH,HINDI
                    </li>
                </ul>
            </div>
            <div className="education">
                <h1>Education</h1>
                <ul>
                    <li>
                      <span>DEGREE</span>:  BTECH
                    </li>
                    <li>
                      <span>BRANCH</span>: ELECTRICAL ENGINEERING
                    </li>
                    <li>
                      <span>CGPA</span>: 8.14
                    </li>
                </ul>
            </div>
            <div className="skills">
                <h1>Skills</h1>
                <ul>
                    <li>
                      FRONTEND DEVELOPER
                    </li>
                    <li>
                      DSA
                    </li>
                    <li>
                      C++
                    </li>

                </ul>
            </div>
        </div>
      </div>
      <div className="rightabout">
       <Card title="FRONTEND WEB DEVELOPMENT" image={frontend}/>
       <Card title="C++" image={cpp}/>
       <Card title="DSA" image={dsa}/>
      </div>

   </div>
  )
}

export default About
