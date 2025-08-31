import React from 'react'
import Card from '../Card/Card'
import "./Projects.css"
import Chatbot from "../../assets/Chatbot.png"
import fitness from "../../assets/fw.png"
import weather from "../../assets/weather.png"
import netflix from "../../assets/NetflixClone.png"
const Projects = () => {
  return (
    <div id="projects">
        <h1 id="para">2+ YEARS EXPERIENCED IN PROJECTS</h1>
        <div className="slider">
          <Card title="AI CHATBOT" image={Chatbot}/>
          <Card title="FITNESS TRACKER WEBSITE" image={fitness}/>
          <Card title="AI WEATHER FORECAST" image={weather}/>
          <Card title="NETFLIX CLONE" image={netflix}/>

        </div>
    </div>
  )
}

export default Projects
