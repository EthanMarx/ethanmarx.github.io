// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Papers I have led or contributed significantly to",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Things I&#39;ve Worked On",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-deployed-deep-learning-gravitational-wave-detection-and-parameter-estimation-algorithms-into-production",
          title: 'Deployed deep-learning gravitational-wave detection and parameter estimation algorithms into production',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/deploy/";
            },},{id: "news-defended-my-phd",
          title: 'Defended my PhD!',
          description: "",
          section: "News",},{id: "news-joined-meta-as-a-machine-learning-research-scientist",
          title: 'Joined Meta as a Machine Learning Research Scientist!',
          description: "",
          section: "News",},{id: "projects-aframe",
          title: 'Aframe',
          description: "Detecting Gravitational Waves with Machine Learning",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aframe/";
            },},{id: "projects-amplfi",
          title: 'AMPLFI',
          description: "Parameter Estimation of Gravitational Wave Sources with Likelihood Free Inference",
          section: "Projects",handler: () => {
              window.location.href = "/projects/amplfi/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%65%6D%61%72%78@%6D%69%74.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ethanmarx", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ethan-marx-386044142", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
