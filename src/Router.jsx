import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hero from "./Hero/Hero";
import About from "./About/About";
import Header_Footer from "./Header_Footer/Header_Footer";
import ServicesPage from "./Services/ServicesPage";
import TeamPage from "./Team/Team";
import TrainingPage from "./Training/Trainings";
 
const RouterProject = () => {
  return (
       <Routes>
        {/* Layout with Header + Footer */}
        <Route path="/" element={<Header_Footer />}>
          {/* Home (default index route) */}
          <Route index element={<Hero />} />

          {/* About Page */}
          <Route path="about" element={<About />} />

          <Route path="/services"  element={<ServicesPage />}/>

          <Route path="/team" element={<TeamPage />} />

          <Route path="/training" element={<TrainingPage />} />
        </Route>
      </Routes>
   );
};

export default RouterProject;
