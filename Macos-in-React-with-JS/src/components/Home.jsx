import { locations } from "#constants"
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import React, { useCallback } from "react";

const projects = locations.work?.children ?? [];

const Home = React.memo(() => {

  const setActiveLocation = useLocationStore(state => state.setActiveLocation);
  const openWindow = useWindowStore(state => state.openWindow);

  const handleOpenProjectFinder = useCallback((project) => {
    setActiveLocation(project);
    openWindow("finder");
  }, [setActiveLocation, openWindow]);

  useGSAP(() => {
    // Skip GSAP animations on mobile for better performance
    if (window.innerWidth <= 640) return;
    
    Draggable.create('.folder')
  }, []);


  return (
    <section id="home">

      <ul className="desktop-folders">
        {projects.map((project) => (
          <li 
            key={project.id} 
            className="group folder"
            onClick={() => handleOpenProjectFinder(project)}
          >
            <img 
              src="/images/folder.webp"
              alt={project.name}
              loading='lazy'
            />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
});

Home.displayName = 'Home';

export default Home
