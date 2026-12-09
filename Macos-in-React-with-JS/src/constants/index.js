const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  /* {
    id: 1,
    img: "/icons/wifi.svg",
  }, */
  {
    id: 2,
    img: "/icons/search.svg",
    type: "safari"
  },
  {
    id: 3,
    img: "/icons/music.svg",
    type: "music",
  },
  {
    id: 4,
    img: "/icons/user.svg",
    type: "finder",
    action: "about",
  },
  /* {
    id: 5,
    img: "/icons/mode.svg",
  }, */

];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.webp",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.webp",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.webp",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.webp",
    canOpen: true,
  },
  {
    id: "vscode",
    name: "VS Code",
    icon: "code2.webp",
    canOpen: true,
  },
  {
    id: "music",
    name: "Music", // was "Trash"
    icon: "music.webp",
    canOpen: true,
  },
  {
    id: "game",
    name: "Games",
    icon: "game.webp",
    canOpen: true,
  },
  {
    id: "trash", // unique id to avoid duplicate keys in Dock
    name: "Trash",
    icon: "trash.webp",
    canOpen: true,
    action: "trash",
  },
];

const blogPosts = [

  {
    id: 2,
    date: "July 5, 2025",
    title: "Mastering Frontend Performance: Speed Up Your Website",
    image: "/images/blog3.png",
    link: "https://swastiksharma15.github.io/Portfolio/blogs.html#post-4",
  },
  {
    id: 1,
    date: "June 10, 2025",
    title: "Developing Dynamic Web Experiences Using React",
    image: "/images/blog1.png",
    link: "https://swastiksharma15.github.io/Portfolio/blogs.html#post-1",
  },
  {
    id: 3,
    date: "May 20, 2025",
    title: "CSS Animations: Bringing Your Website to Life",
    image: "/images/blog2.png",
    link: "https://swastiksharma15.github.io/Portfolio/blogs.html#post-3",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "JavaScript", "TypeScript", "HTML5", "Vite"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "GSAP", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "REST APIs"],
  },
  {
    category: "Database",
    items: ["SQL"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Axios", "Jest", "Figma"],
  }
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/xuannn0708",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/dexuan-ding-939443124/",
  },
  {
    id: 2,
    text: "Youtube",
    icon: "/icons/youtube.svg",
    bg: "#4bcb63",
    link: "https://www.youtube.com/@SpeedX_",
  },
  {
    id: 3,
    text: "Discord",
    icon: "/icons/discord.svg",
    bg: "#ff866b",
    link: "https://discord.com/users/832824940586729482",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/gal2.webp",
  },
  {
    id: 2,
    img: "/images/gal3.jpg",
  },
  {
    id: 3,
    img: "/images/gal5.webp",
  },
  {
    id: 4,
    img: "/images/gal4.webp",
  },
  {
    id: 5,
    img: "/images/gal1.webp",
  },
  {
    id: 6,
    img: "/images/gal6.webp",
  },
  {
    id: 7,
    img: "/images/wallpaper.webp",
  },
  {
    id: 8,
    img: "/images/gal7.webp",
  },
  {
    id: 9,
    img: "/images/gal8.jpg",
  },
  {
    id: 10,
    img: "/images/gal15.webp",
  },
  {
    id: 11,
    img: "/images/gal10.jpg",
  },
  {
    id: 12,
    img: "/images/gal11.jpg",
  },
  {
    id: 13,
    img: "/images/gal12.jpg",
  },
  {
    id: 14,
    img: "/images/gal13.webp",
  },
  {
    id: 15,
    img: "/images/gal14.webp",
  },
  {
    id: 16,
    img: "/images/gal9.webp",
  },
  {
    id: 17,
    img: "/images/gal16.webp",
  }
];

const songs = [

  {
    id: 1,
    title: "I Really Want to Stay at Your House",
    author: "Rosa Walton (with Hallie Coggins)",
    src: "/audio/lucysong.mp3",
    cover: "/images/lucysong.jpg",
  },
  {
    id: 2,
    title: "City Ruins - Rays of Light",
    author: "NieR: Automata OST",
    src: "/audio/City Ruins - Rays of Light (NieR_Automata Original Soundtrack)Audio.mp3",
    cover: "/images/city.webp",
  },
  {
    id: 3,
    title: "Feel It",
    author: "D4vd",
    src: "/audio/feelit.mp3",
    cover: "/images/feelit.jpg",
  },
  {
    id: 4,
    title: "Ma Meilleure Ennemie",
    author: "Arcane OST",
    src: "/audio/arcane.mp3",
    cover: "/images/arcane.jpg",
  },
  {
    id: 5,
    title: "Fire Again",
    author: "VALORANT",
    src: "/audio/fireagain.mp3",
    cover: "/images/fireagain.jpg",
  },
  {
    id: 6,
    title: "Die For You",
    author: "VALORANT",
    src: "/audio/dieforyou.mp3",
    cover: "/images/dieforyou.jpg",
  },
  {
    id: 7,
    title: "Ticking Away",
    author: "VALORANT",
    src: "/audio/Ticking Away.mp3",
    cover: "/images/tickingAway.jpg",
  },
  {
    id: 8,
    title: "Be a flower",
    author: "Ryokuoushoku Shakai",
    src: "/audio/Be a flower.mp3",
    cover: "/images/maomao.jpg",
  },
  {
    id: 9,
    title: "Anytime Anywhere",
    author: "Milet",
    src: "/audio/Anytime Anywhere.mp3",
    cover: "/images/anytimeanywhere.jpg",
  },
  {
    id: 10,
    title: "MAGIC",
    author: "Ado",
    src: "/audio/ADO_magic.mp3",
    cover: "/images/magic.jpg",
  },
  {
    id: 11,
    title: "Idol",
    author: "YASOBI",
    src: "/audio/YASOBI_oshi_s1.mp3",
    cover: "/images/Oshi_i_s1.jpg",
  },
  {
    id: 12,
    title: "Test Me",
    author: "Chanmina",
    src: "/audio/oshi_s3.mp3",
    cover: "/images/Oshi_i_s3.jpg",
  },
  {
    id: 13,
    title: "Burning",
    author: "Hitsujibungaku",
    src: "/audio/oshi_s2.mp3",
    cover: "/images/Oshi_i_s2.jpg",
  },
  {
    id: 14,
    title: "The Path to Becoming a Hero",
    author: "ZZZ Miyabi's OST",
    src: "/audio/The Path to Becoming a Hero.mp3",
    cover: "/images/miyabi.jpg",
  },
  {
    id: 15,
    title: "Dandelion",
    author: "Go!go!vanillas",
    src: "/audio/Dandelion.mp3",
    cover: "/images/dandelion.jpg",
  },
  {
    id: 16,
    title: "Abunaikioku (feat. Aoi Koga)",
    author: "Masayuki Suzuki",
    src: "/audio/kaguya.mp3",
    cover: "/images/kaguya.jpg",
  },
  {
    id: 17,
    title: "Fukashigi no KARTE",
    author: "Mai Sakurajima (VA: Sami Seto)",
    src: "/audio/Fukashigi no KARTE_Mai Sakurajima_CVAsami Seto.mp3",
    cover: "/images/mai.jpg",
  },
  {
    id: 18,
    title: "Kiminosei",
    author: "The Peggies",
    src: "/audio/kiminosei_the peggies.mp3",
    cover: "/images/kimi.jpg",
  },
  {
    id: 19,
    title: "RED and BLUE",
    author: "Kaguya Shinomiya (VA: Aoi Koga)",
    src: "/audio/kaguya2.mp3",
    cover: "/images/kaguya2.jpg",
  },

  {
    id: 20,
    title: "Voices of The Chord (feat. Greta G)",
    author: "Tom Dabrowski",
    src: "/audio/86.mp3",
    cover: "/images/86.jpg",
  },
  {
    id: 21,
    title: "Odoriko",
    author: "Vaundy",
    src: "/audio/odoriko.mp3",
    cover: "/images/odorika.jpg",
  },
  {
    id: 22,
    title: "Something Super Sweet",
    author: "Rory Webley",
    src: "/audio/something-super-sweet.mp3",
    cover: "/images/sweet.jpg",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
  songs,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [

    // ▶ Project 1 Kurae
    {
      id: 5,
      name: "Kurae",
      icon: "/images/folder.webp",
      kind: "folder",
      position: "top-10 left-0",
      windowPosition: "top-[25vh] left-60",
      children: [
        {
          id: 1,
          name: "Kurae.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-50 left-70",
          description: [
            "Kurae is an AI-powered visual bookmark manager designed to transform your browser bookmarks into a beautiful visual gallery.",
            "Instead of plain, text-heavy bookmark lists, it allows users to import saved links from Chrome, Safari, or Edge and organize them visually with AI assistance.",
            "It features semantic search functionality, allowing users to search and discover saved links by meaning and context rather than exact keyword matches.",
            "Built with modern web technologies, it offers a responsive, high-performance UI with smooth gallery layouts, dark mode aesthetics, and smart categorization."
          ],
        },
        {
          id: 2,
          name: "Kurae.com",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://kurae.vercel.app",
          position: "top-5 left-10",
        },
        {
          id: 4,
          name: "Kurae.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-60 left-20",
          imageUrl: "/images/kurae.webp",
        },
        {
          id: 5,
          name: "Kurae.github",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/SwastikSharma15/Kurae",
          position: "top-15 right-30",
        },
      ],
    },

    // ▶ Project 2 PentaGo Online
    {
      id: 6,
      name: "PentaGo Online",
      icon: "/images/folder.webp",
      kind: "folder",
      position: "top-10 right-5",
      windowPosition: "top-[10vh] left-40",
      children: [
        {
          id: 1,
          name: "PentaGo Online.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-67 right-85",
          description: [
            "PentaGo Online is a real-time multiplayer strategy game I built using React, TypeScript, and Socket.io.",
            "The game is based on the Pentago board system, where players not only place pieces but also rotate sections of the board, which makes state management and game logic significantly more complex than traditional grid-based games. I implemented complete game logic including turn handling, quadrant rotation, and win detection.",
            "One of the key challenges was maintaining real-time synchronization between players. I used Socket.io to handle room-based connections and ensure both players see consistent game states without lag or desync issues.",
            "On the frontend, I focused on smooth UI interactions and animations using Framer Motion, along with efficient state management using Zustand to handle complex game states cleanly.",
            "This project helped me gain strong experience in real-time systems, state management, and building interactive, performance-focused applications rather than static interfaces."
          ],
        },
        {
          id: 2,
          name: "PentaGo Online.com",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://pentagoonline.vercel.app",
          position: "top-25 left-30",
        },
        {
          id: 4,
          name: "PentaGo Online.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-60 right-20",
          imageUrl: "/images/pentagoonline.png",
        },
        {
          id: 5,
          name: "PentaGo Online.github",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/SwastikSharma15/PentaGo-Online",
          position: "top-10 right-20",
        },
      ],
    },

    // ▶ Project 3 Cyberpunk
    {
      id: 8,
      name: "Cyberpunk",
      icon: "/images/folder.webp",
      kind: "folder",
      position: "top-45 right-80",
      windowPosition: "top-[10vh] left-15", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "Cyberpunk Edgerunners.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-60 right-70 ",
          description: [
            "A cinematic tribute website inspired by Cyberpunk: Edgerunners, built to capture the neon chaos and raw emotion of Night City.",
            "Instead of a simple fan page, it delivers an immersive experience with animated visuals, dynamic video transitions, and a UI styled straight out of the Cyberpunk universe.",
            "Think of it like stepping into Lucy and David’s world glitchy, vibrant, and alive with every interaction echoing the feel of the anime.",
            "It’s built with React, GSAP, and Tailwind CSS, ensuring smooth animations, fast performance, and a visually striking interface across all screen sizes.",
          ],
        },
        {
          id: 2,
          name: "Cyberpunk Edgerunners.com",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://lucycyberpunk.vercel.app/",
          position: "top-20 left-20",
        },
        {
          id: 4,
          name: "Cyberpunk Edgerunners.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/cyberpunk.png",
        },
        {
          id: 5,
          name: "Cyberpunk Edgerunners.github",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/SwastikSharma15/CyberPunk",
          position: "top-5 right-10",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/swastik_2.jpeg",
    },
    {
      id: 2,
      name: "Dexuan.linkedin",
      icon: "/images/safari.webp",
      kind: "file",
      fileType: "url",
      href: "https://www.linkedin.com/in/dexuan-ding-939443124/",
      position: "top-60 left-50",
    },
    {
      id: 3,
      name: "Dexuan.github",
      icon: "/images/plain.png",
      kind: "file",
      fileType: "fig",
      href: "https://github.com/xuannn0708",
      position: "top-60 left-95",
    },
    {
      id: 4,
      name: "AboutMe.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-18 left-50",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/dexuan-contact.png",
      description: [
        "I’m Dexuan, a frontend developer based in India, focused on building fast, responsive, and visually sharp web interfaces. I work mainly with React, JavaScript, and modern tooling to craft smooth user experiences backed by clean, maintainable code.",
        "I care about performance, clarity, and UI polish whether it’s reducing load times, solving annoying UX problems, or animating micro-interactions with GSAP. If something feels slow or clunky, I fix it. Simple.",
        "Outside coding, I work on video editing. It sharpens my eye for pacing, composition, and visual flow skills I carry directly into UI design and motion on the web. Whether it’s timing cuts in a timeline or timing animations in GSAP, the mindset is the same: make every frame feel intentional.",
      ],
    },
    {
      id: 5,
      name: "TechStack.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-10 left-95",
      subtitle: "Tech Stack",
      description: [
        "⚙️ Frontend:",
        "React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, GSAP",
        "",
        "🧠 State Management:",
        "Redux, Redux Toolkit, Zustand",
        "",
        "🛠️ Tools & Build Systems:",
        "Vite, npm, Git, GitHub, Axios, Jest, Figma",
        "",
        "🎨 UI & Workflow:",
        "Responsive Design, Component Architecture, Animations, Micro-interactions, Performance Optimization, Accessibility Basics",
        "",
        "📡 APIs & Data:",
        "REST APIs, TMDB API, JSON handling, Async data fetching",
        "",
        "📱 Other / Supporting:",
        "Python, SQL, Machine Learning, React Native",
      ],
    },
    {
      id: 6,
      name: "me2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-55 left-5",
      imageUrl: "/images/swastik.webp",
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 4,
      name: "Trash4.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-65 left-80",
      imageUrl: "/images/trash-4.jpg",
    },
    {
      id: 3,
      name: "Trash3.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-55 left-30",
      imageUrl: "/images/trash-3.jpg",
    },
    {
      id: 2,
      name: "Trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-20 left-55",
      imageUrl: "/images/trash-2.jpg",
    },
    {
      id: 5,
      name: "Old Portfolio.com",
      icon: "/images/safari.webp",
      kind: "file",
      fileType: "url",
      href: "https://github.com/xuannn0708/Portfolio",
      position: "top-10 right-10",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  vscode: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  music: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  game: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  trash: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
