import { Icons } from "@/components/icons";
import { FolderIcon, GraduationCapIcon, BriefcaseIcon, HomeIcon, icons, UserIcon, CodeIcon, GitBranchIcon, FolderGitIcon, FileTextIcon, TrophyIcon} from "lucide-react";
import { title } from "process";

export const DATA = {
  name: "Akib Jawad Nafis",
  initials: "AJN",
  url: "https://akibjawad.github.io",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "I build system software to train and serve AI, and enjoy attacking software and AI.",
  summary:
  `I write systems software, and for the last few years the system has been AI. At [Polymath](https://polymathlabs.ai) I build RL environments that find where coding agents fail. I built an LLM inference platform (vLLM, Ray, LiteLLM) used to train and evaluate frontier coding agents on inference engineering tasks. I also added in-memory video support to [Hugging Face Transformers](https://github.com/huggingface/transformers/pull/39494) and built screen-capture and input-injection subsystems for computer-use agents.

  The habit of working one layer below the API is older than that. At Samsung Research I designed a Bluetooth Low Energy transport protocol and over-the-air updates for smartwatches. At Syracuse University I fuzzed Wi-Fi/Bluetooth firmware under QEMU, emulated software-defined networks, attacked VPN tunnels and the Linux networking stack, and researched IoT and LLM security, with papers at IEEE CNS and SecDev and a poster at USENIX Security.

  I'm most useful where the model meets the machine: the infrastructure that trains and serves it, and the tests and attacks that find where it breaks.`,
  avatarUrl: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/portrait.jpg?v=2",
  bibfile: "/ref.bib",
  resumeUrl: "/resume.pdf",
  skills: [], //take skills from skillmap.tsx
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "#about", icon: Icons.user, label: "About" },
    { href: "#work", icon: Icons.briefcase, label: "Work" },
    { href: "#education", icon: Icons.graduationCap, label: "Education" },
    { href: "#skills", icon: Icons.code, label: "Skills" },
    { href: "#open-source", icon: Icons.gitBranch, label: "OSS" },
    { href: "#projects", icon: Icons.folder, label: "Projects" },
    { href: "#acomplishments", icon: Icons.fileText, label: "Publications" },
    { href: "#award", icon: Icons.trophy, label: "Awards" },
    { href: "#contact", icon: Icons.email, label: "Contact" },
  ],
  contact: {
    email: "a.j.nafis@gmail.com",
    tel: "#",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/akibjawad",
        icon: Icons.github,
        navbar: false,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/anafis",
        icon: Icons.linkedin,
        navbar: false,
      },
      email: {
        name: "Email",
        url: "a.j.nafis@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
      google: {
        name:"Google Scholar",
        url:"https://scholar.google.com/citations?user=j48ym2MAAAAJ&hl=en",
        icon: Icons.scholar,
        navbar: false
      }
    },
  },

  work: [
    {
      company: "Polymath AI Labs (YC W26)",
      href: "https://polymathlabs.ai",
      badges: ["Coding Agents", "RL Environments", "LLM Inference"],
      location: "San Francisco, CA, USA",
      title: "Research Software Engineer",
      logoUrl: "/polymath_ai_labs.svg",
      start: "July 2026",
      end: "Current",
      description:
        `I developed a self-managed LLM inference platform with OpenWebUI, LiteLLM, Ray, and vLLM for RL
        training and evaluation of coding agents on inference engineering tasks.
        I designed RL environments and tasks to discover where coding agents fail.
        `,
    },
    {
      company: "Stealth AI Startup",
      href: "#",
      badges: ["Agentic AI", "Computer Use Agents"],
      location: "New York, NY, USA, Irving, TX, USA",
      title: "Research Software Engineer",
      logoUrl: "/stealth_startup.jpeg",
      start: "July 2025",
      end: "July 2026",
      description:
        `I developed core infrastructure for computer-use agent including screen capture and keyboard-mouse controller module.
        Received compute grant worth 1M USD for developing LLMs and VLMs for medical imaging through NVIDIA Academic Grant Program.
        In parallel, I was responsible for developing an Agentic AI application for hospital information management system.
        `,
    },
    {
      company: "TechX Labs",
      href: "https://techx.dev",
      badges: ["Open Source Contribution", "Hugging Face Transformers"],
      location: "Jersey City, NJ, USA",
      title: "AI/ML Engineer Intern",
      logoUrl: "/techx.png",
      start: "May 2025",
      end: "July 2025",
      description:
        `I contributed to the multi-modal chat_template processing pipeline and video pre-processing pipeline of the Hugging Face Transformers library.
        I also contributed to the test-suite of Vision Language Models (VLMs) including the InternVL, Qwen 2 family of VLMs.
        `,
    },
    {
      company: "Syracuse University",
      href: "https://www.syracuse.edu",
      badges: ["AI Safety", "Network Security", "Distributed Systems"],
      location: "Syracuse, NY, USA",
      title: "Systems and Security Researcher",
      logoUrl: "/su.jpeg",
      start: "August 2021",
      end: "May 2025",
      description:
        `AI Safety and Security Research: Representation engineering, preventing harmful information generation, embedding space attacks, and prompt injection attacks.
        Networking and IoT Security: Automating IoT security testing, security testing of the networking subsystem of Linux, and distributed systems.
        Operating Systems: Teaching system call implementation, cross-compilation, and mentoring NSF REU students.
        `,
    },
    {
      company: "Samsung R&D Institute Bangladesh",
      href: "https://research.samsung.com/srbd",
      badges: ["iOS & Android Development", "Embedded Linux"],
      location: "Dhaka, Bangladesh",
      title: "System Software Engineer",
      logoUrl: "/sr.jpeg",
      start: "May 2019",
      end: "August 2021",
      description:
        `
        My primary contribution was developing a software update mechanism for smartwatches using internet from the companion smartphone application.
        For this feature, I developed a custom Bluetooth Low Energy (BLE) transport protocol to transfer the watch software, from the smartphone to watch, over BLE.
        I implemented this feature on both iOS and Android versions of Samsung Heartwise project.
        Moreover, I developed custom file-logging libraries, on both iOS and Android, to aid developers and testers in tracking software issues.
        Apart from mobile application development, I developed remote procedure call (RPC) mechanism on Tizen (an embedded Linux) OS. 
        `,
    },
    
  ],
  education: [
    {
      school: "Syracuse University",
      href: "https://ecs.syracuse.edu",
      degree: "Masters in Computer Science (MSCS)",
      logoUrl: "/su.jpeg",
      start: "2021",
      end: "2024",
    },
    {
      school: "Bangladesh University of Engineering and Technology (BUET)",
      href: "https://cse.buet.ac.bd",
      degree: "Bachelor of Science in Computer Science and Engineering (BSc in CSE)",
      logoUrl: "/buet.jpeg",
      start: "2015",
      end: "2019",
    }
  ],
  openSourceContributions: [
    {
      title: "Hugging Face Transformers",
      subtitle: "Core Library Contributor",
      href: "https://github.com/huggingface/transformers",
      technologies: ["Python", "AI/ML", "Multi-modal", "VLM", "Transformers"],
      dates: "May 2025 - Aug 2025",
      description: `Contributed to the multi-modal chat_template processing pipeline and video pre-processing pipeline. 
      Enhanced test-suite for Vision Language Models (VLMs) including InternVL and QWEN2 family of VLMs. 
      Improved the library's capabilities for handling video and image-text interactions.`,
      // image: "https://huggingface.co/front/assets/huggingface_logo.svg",
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/transformers-contribution/huggingface_logo-noborder.png",
      links: [
        {
          type: "PR Link",
          href: "https://github.com/huggingface/transformers/pull/39494",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Slide Deck",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/transformers-contribution/huggingface_contribution.pptx",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Video Playback",
          href: "https://www.linkedin.com/posts/anafis_firstabropenabrsourceabrcontribution-activity-7358521488821440514-ZIRe?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAACVbOdUBL54VTHvTkAeZ6atZvjyelwDQfrs",
          icon: <Icons.linkedin className="size-3" />,
        }
      ],
    },
    {
      title: "Software Defined Networking (SDN) Emulator",
      href: "https://seedsecuritylabs.org/emulator/",
      dates: "Jan 2024 - Present",
      active: true,
      description:
        `SEED Emulator is a python framework that emulates operations of a real world internet. I am developing a module of the emulator which emulates
        oeprations of the SDN. In my implementation, I am using faucet (formarly known as RYU) as SDN controller and OpenVSwitch as virtual sdn enabled switch. 
        `,
      technologies: [
        "SDN Controller",
        "BGP",
        "OpenVSwitch",
        "Python",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/seed-labs/seed-emulator/tree/master/experiments/sdn/initial-exp",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Slide Deck",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/sdn/sdn.pptx",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/sdn/sdn.png",
    },
    {
      title: "VetIoT",
      href: "https://github.com/syne-lab/vetiot",
      dates: "Aug 2021 - Oct 2023",
      active: true,
      description:
        `A framework to automatically test efficacy of security solutions proposed for IoT systems.
        With this framework researchers or developers of IoT security solutions can automatically generate test-cases and
        evaluate efficacy of their solutions and compare them with existing similar solutions intuitively.
        A regular user of IoT system can use VetIoT to pin-point security issues in the system and develop security policies for that. 
        `,
      technologies: [
        "Python3",
        "Antlr G4",
        "Shell Script",
        "Docker",
        "Vagrant"
      ],
      links: [
        {
          type: "Github",
          href: "https://github.com/syne-lab/vetiot",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Paper",
          href: "https://arxiv.org/pdf/2308.12417",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Poster",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/vetiot/poster/vetiot-poster-ecs-research-day-2023.pdf",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Slide Deck",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/vetiot/slides/VetIoT-cns2023-final.pptx",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/vetiot/vetiot.png",
    },
  ],
  projects: [
    {
      title: "Computer Use Agent",
      href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/computer-use/computer-use.png",
      dates: "Oct 2025 - Dec 2025",
      active: true,
      description: `Developed core infrastructure (screen capture and actuator module) for computer use agents.
      Screen capture module enables AI to observe user's screen and actuator module enables AI to control user's keyboard and mouse to complete part of user's workflow.
      `,
      technologies: ["PyObjC Framework", "MacOS Qwartz", "OpenAI API"],
      image:"https://s3.us-west-2.amazonaws.com/portfolio.ajawad/computer-use/computer-use.png",
      links: [],
    },
    {
      title: "Breaking circuit breakers",
      href: "https://github.com/akibjawad/circuit-breakers",
      dates: "Nov 2024 - Jan 2025",
      active: true,
      // description: `In this project, I implemented attacks against a defense mechanism, named circuit breaker,
      // that limits harmful response generation in LLMs.
      // Circuit breaker defend against harmful prompts by fine-tuning LLMs to not generate any harmful token.
      // I implemented embedding space attack to bypass the defense of circuit breaker and force LLMs to generate harmful responses.
      // LLMs recognize hamrful prompts by observing the corresponsding embedding matrix for that prompt. 
      // Given a harmful prompt, I developed programs to find an embedding matrix that can trick circuit breaker tuned LLM to not consider the prompt as harmful.
      // `,
      description: `Implemented embedding space attacks to bypass circuit breaker defense mechanisms in LLMs. 
      Developed programs that find embedding matrices to trick fine-tuned LLMs into not recognizing harmful prompts, 
      forcing them to generate harmful responses despite safety measures.`,
      technologies:['Pytorch', 'Transformers', 'LLM', 'OpenAIAPI'],
      links: [
        {
          type: "Github",
          href: "https://github.com/akibjawad/circuit-breakers",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Project Report",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/breaking-circuit-breaker/attacking_circuit_breaker.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image:'https://s3.us-west-2.amazonaws.com/portfolio.ajawad/breaking-circuit-breaker/breaking-circuit-breaker.png',

    },
    {
      title: "Discovering remote code execution (RCE) bugs in Wifi/Bluetooth combo firmware",
      href: "https://github.com/akibjawad/frankenstein-report",
      dates: "Sep 2021 - Dec 2021",
      active: false,
      description:
        `Broadcom Wifi/Bluetooth combo chip is used in many smartphones and laptops including iPhones, Samsung phones, and Macbooks.
        In this project, I emulated the firmware of the combo chip using qemu and fuzzed the firmware with randomly generated bluetooth packets.
        During fuzzing I found 2 CVEs: one crashing the firmware and another creating heap corruption error.
        `,
      technologies: [
        "QEMU",
        "Wireless Firmware Fuzzing",
        "Linux Bluetooth Stack",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akibjawad/predict-flight-landing",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Project Report",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/firmware-fuzzing/main.pdf",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Slide Deck",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/firmware-fuzzing/Project-Proposal-Frankenstein.pptx",
          icon: <Icons.globe className="size-3" />
        }
      ],
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/firmware-fuzzing/firm-fuzz.png",
    },
    {
      title: "Testing VPNs against leaking tunnel attack",
      href: "https://github.com/akibjawad/vpn-leak-test/tree/main",
      dates: "April 2024 - May 2024",
      active: false,
      description:
        `VPN client applications or built-in VPN configurators of popular OSs can leak data outside of VPN tunnel.
        In this project, I created a malicious wifi network. If a user connects to this malicious wifi access point,
        I can force user's traffic to follow a path outside of the VPN tunnel.
        In a more perilious scenario, this attack can be formed remotely by pairing with a dns hijacking
        `,
      technologies: [
        "VPN",
        "Bypassing Tunnels",
        "create_ap script",
        "nginx",
        "AWS",
        "DNS Hijacking",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akibjawad/vpn-leak-test/tree/main",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Slide Deck",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/vpn-attacks/slides/vpn-test.pptx",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Project Report",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/vpn-attacks/report/vpn-test-report.pdf",
          icon: <Icons.globe className="size-3" />,
        },
        
      ],
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/vpn-attacks/vpn-attack.png",
    },
    {
      title: "Predicting arrival status of flights arriving at SYR airport 3 days earlier than actual arrival",
      href: "https://github.com/akibjawad/predict-flight-landing",
      dates: "April 2024 - May 2024",
      active: false,
      description:
        `Built a tree based machine learning model to predict arrival status of flights arriving at SYR (Hancock Internation) airport from
        JFK (New York, NY), MCO (Orlando,FL), and ORD (Chicago, IL). To increase accuracy, we incorporated both historical weather data
        and flight arrival data from transtats. During prediction, we dynamically injected weather forcasting data to query.
        `,
      technologies: [
        "XGBoost",
        "Hybrid Modeling",
        "Regularization",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akibjawad/predict-flight-landing",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Project Report",
          href: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/treeML/flight_arrival_prediction.pdf",
          icon: <Icons.globe className="size-3" />,
        },
        
      ],
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/treeML/flight-result.png",
    },
    {
      title: "Full Stack Project Management Website",
      href: "https://llm.report",
      dates: "Jul 2024 - Jul 2024",
      active: false,
      description:
        `Developed a Full-stack (front-end: React, Backend: Django) website with complete authentication and deployed it in AWS with apropriate scalability.
        `,
      technologies: [
        "React.js",
        "Django",
        "PostgreSQL",
        "Nginx",
        "AWS EC2",
        "AWS S3",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/akibjawad/django-react",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "https://s3.us-west-2.amazonaws.com/portfolio.ajawad/react-django/dep-arch.png",
    },
  ],
  hackathons: [],
  awards: [
    {
      "title":"Nvidia Academic Grant Program",
      "dates": "Dec 2025",
      "description":`Received 32000hr (worthy of 1M USD) of 8 Nvidia A100 GPU cluster for my project (with Dr.Ashikuzzaman) on developing state of the art LLMs and VLMs for medical imaging`,
      "image":"/nvidia-white-text.png",
      "imageBg":"black",
      "links":[
        {
          title:"Awad News",
          icon:<Icons.globe className="size-3"/>,
          href:"https://research.umkc.edu/mighty-lab/news/mighty-lab-receives-nvidia-academic-research-grant"
        },
        {
          title:"Nvidia Academic Grant Program",
          icon:<Icons.globe className="size-3"/>,
          href:"https://www.nvidia.com/en-us/industries/higher-education-research/academic-grant-program/"
        },
        {
          title:"Associated Faculty: Dr. Ashikuzzaman",
          icon:<Icons.globe className="size-3"/>,
          href:"https://sse.umkc.edu/profiles/ashikuzzaman-md.html"
        }
      ]
    },
    {
      "title":"Google Cloud Research Credit",
      "dates": "Nov 2025",
      "description":`Received Google Cloud Research Credit for my project (with Dr.Ashikuzzaman) on developing state of the art LLMs and VLMs for medical imaging`,
      "image":"/supercloud.png",
      "links":[
        {
          title:"LinkedIn",
          icon:<Icons.linkedin className="size-3"/>,
          href:"https://www.linkedin.com/posts/md-ashikuzzaman-_googlecloud-researchcredits-medicalimaging-activity-7387303016455933952-lM_z?utm_source=share&utm_medium=member_desktop&rcm=ACoAACVbOdUBL54VTHvTkAeZ6atZvjyelwDQfrs"
        },
        {
          title:"Google Cloud Research Program",
          icon:<Icons.globe className="size-3"/>,
          href:"https://cloud.google.com/edu/researchers?hl=en"
        },
        {
          title:"Associated Faculty: Dr. Ashikuzzaman",
          icon:<Icons.globe className="size-3"/>,
          href:"https://sse.umkc.edu/profiles/ashikuzzaman-md.html"
        }
      ]
    },
    {
      "title":"SRBD Icon of the Month",
      "dates": "JUN 2020",
      "description":`Awarded for identifying and resolving a concurrency issue
      in the Samsung Heartwise mobile (both iOS and Android) Application.`,
      "image":"sr.jpeg",
      "links":[]
    },
    {
      "title": "Runner-Up: Research Presentation",
      "description": `Awarded for presenting my research on IoT security at
      ECS Research Day, Syracuse University`,
      "dates":"MAR 2023",
      "image":"su.jpeg", //"https://s3.us-west-2.amazonaws.com/portfolio.ajawad/awards/ecs.png",
      "links":[
        {
          title:"ECS Research Day 2023 Awards",
          icon: <Icons.globe className="size-3" />,
          href:"https://ecs.syracuse.edu/about/news/2023-engineering-and-computer-science-research-day-award-winners-announced"
        }
      ]
    },
    {
      "title": "NSF Student Travel Grant",
      "description": `Awarded student travel grant to present my research on IoT security at the
      IEEE Conference on Communication and Security(CNS) at FL,USA.`,
      "dates": "OCT 2023",
      "image":"/nsf.png",
      "links":[]
    }
  ],

} as const;
