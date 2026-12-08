import { useLanguage } from '../../context/languageContext';
import './skills.css'

const title = {
  Español: "Lenguajes y tecnologías",
  English: "Skills ​​and technologys"
};

export function Skills() {
  const { language } = useLanguage();

  const skills = [
    {
      "icon": "icons/html-5.png",
      "lenguaje": "HTML",
      "color": "#ff5722",
      "ani": 4
    },
    {
      "icon": "icons/css-3.png",
      "lenguaje": "CSS",
      "color": "#2196f3",
      "ani": 3
    },
    {
      "icon": "icons/js.png",
      "lenguaje": "JavaScript",
      "color": "#ffdf00",
      "ani": 10
    },
    {
      "icon": "icons/typescript.png",
      "lenguaje": "TypeScript",
      "color": "#ffdf00",
      "ani": 10
    },
    {
      "icon": "icons/php.png",
      "lenguaje": "PHP",
      "color": "#777bb3",
      "ani": 3
    },
    {
      "icon": "icons/mysql.png",
      "lenguaje": "MySQL",
      "color": "#00608c",
      "ani": 5
    },
    {
      "icon": "icons/mongodb.png",
      "lenguaje": "MongoDB",
      "color": "#00608c",
      "ani": 7
    },
    {
      "icon": "icons/react.png",
      "lenguaje": "ReactJS",
      "color": "#00d8ff",
      "ani": 5
    },
    {
      "icon": "icons/nodejs.png",
      "lenguaje": "NodeJS",
      "color": "#8bc500",
      "ani": 6
    },
    {
      "icon": "icons/express2.png",
      "lenguaje": "Express",
      "color": "#8bc500",
      "ani": 7
    },
    {
      "icon": "icons/python.png",
      "lenguaje": "Python",
      "color": "#009688",
      "ani": 6
    }
  ]

  const technologies = [
    {
      category: "Frontend",
      description: "Desarrollo web",
      icon: "monitor",
      skills: [
        { name: "React", icon: "icons/react.png" },
        { name: "TypeScript", icon: "icons/typescript.png" },
        { name: "JavaScript", icon: "icons/js.png" },
        { name: "Vite", icon: "icons/vite.png" },
        { name: "HTML5", icon: "icons/html-5.png" },
        { name: "CSS3", icon: "icons/css-3.png" }
      ]
    },
    {
      category: "Backend",
      description: "Lado del servidor",
      icon: "server",
      skills: [
        { name: "Node.js", icon: "icons/nodejs.png" },
        { name: "Express", icon: "icons/express2.png" },
        { name: "APIs REST", icon: "icons/api-rest.png" },
        { name: "JWT / OAuth", icon: "icons/jwt.png" },
        { name: "PHP (básico)", icon: "icons/php.png" }
      ]
    },
    {
      category: "Bases de datos",
      description: "Gestión de datos",
      icon: "database",
      skills: [
        { name: "MySQL", icon: "icons/mysql.png" },
        { name: "MongoDB", icon: "icons/mongodb.png" },
        { name: "SQL", icon: "icons/sql.png" }
      ]
    },
    {
      category: "Datos y herramientas",
      description: "Herramientas",
      icon: "wrench",
      skills: [
        { name: "Python", icon: "icons/python.png" },
        { name: "Business Intelligence", icon: "icons/bi.png" },
        { name: "Git", icon: "icons/git.png" },
        { name: "GitHub", icon: "icons/github.png" },
        { name: "Postman", icon: "icons/postman.png" },
        { name: "Vercel", icon: "icons/vercel.png" }
      ]
    }
  ];

  const iconsFrontend = (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
  )

  const iconsBackend = (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"></rect><rect width="20" height="8" x="2" y="14" rx="2" ry="2"></rect><line x1="6" x2="6.01" y1="6" y2="6"></line><line x1="6" x2="6.01" y1="18" y2="18"></line></svg>
  )

  const iconsDatabase = (
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
  )

  const iconsTools = (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z"></path></svg>
  )

  return (
    // <section className="lenguaje">

    //     <h1 className='title-section'>{title[language]}</h1>

    //     <div className="lenguaje-content">
    //         {skills.map((tech, index) => (
    //             <div className="lenguaje-icon" key={`item${index}`}>
    //                 <div className='tech-icon'>
    //                     <img src={tech.icon}  alt="" />
    //                     <div className="lenguaje-text">
    //                         <span style={{ animation: `teclear 0.3s steps(${tech.ani}), border 0.5s step-end infinite alternate` }}>
    //                             {tech.lenguaje}
    //                         </span>
    //                     </div>
    //                 </div>
    //             </div>
    //         ))}
    //     </div>
    // </section>
    <section className="skills-container"  >
      <h1 className='title-section'>{title[language]}</h1>
      <div className='skills-grid'>
        {technologies.slice(0, 4).map((tech, index) => (
          <div className="skills-content" key={`tech${index}`}>
            <header>
              <div className='icon-skill'>
                {tech.category === "Frontend" ? iconsFrontend : tech.category === "Bases de datos" ? iconsDatabase  : tech.category === "Backend" ? iconsBackend : tech.category === "Datos y herramientas" ? iconsTools : null }
              </div>
              <h3>{tech.category}</h3>
            </header>
            <div className="skills-list">
              {tech.skills.map((skill, index) => (
                <div className="skill-item" key={`item${index}`}>
                  <img src={skill.icon} alt="" />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>

        ))}
      </div>
    </section>
  )
}