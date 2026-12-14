import React from "react";
import Navbar from "../components/navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import TechStack from "../components/techStack";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import FooterSection from "../components/FooterSection";

const Home = ({ isDarkMode, onToggleTheme }) => {

    return (
        <>
            <Navbar isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />
            <HeroSection />
            <AboutSection />
            <TechStack />
            <ProjectsSection />
            <ContactSection />
            <FooterSection />
        </>
    )
}

export default Home;