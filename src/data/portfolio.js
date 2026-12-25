export const experiences = [
  {
    company: 'Cornell Electric Vehicles',
    role: 'Software Engineer',
    date: 'November 2025-Present' ,
    summary: 'Built reliable telemetry systems for Cornell Electric Vehicles, from live sensor streaming to remote networking. Last year, I helped build the telemetry system using ROS DDS over Starlink, and this year, I migrated that system over to Zenoh and built the redundant low-power cellular alternative.',
    images: [],
   description: `\u2022 Architected a ROS2 telemetry pipeline over Starlink and Tailscale VPN, achieving 200 Hz sensor streaming and <30 ms end-to-end latency from shared-memory buffers to a live dashboard, informing decisions for 15+ race engineers. Ported entire system over to Zenoh to account for autonomous algorithms and reduce overhead.
\u2022 Led development of low-power cellular system with SIM7600 LTE modems, QMI, and Linux kernel networking, cutting vehicle power draw by 25% and streaming data at 50 Hz while maintaining remote IP connectivity.
\u2022 Team won the $3000 Data and Telemetry first place award at 2026 Shell-Eco Marathon Americas `,
  },


//to get a 95% accuracy
  {
    company: 'Center for Smart StreetScapes, Rutgers WINLAB',
    role: 'Software Engineering Intern',
    date: 'May 2026-August 2026',
    summary: 'Built infrastructure for a multi-agent system (OpenRouter) that answers questions about a live four-camera smart space. My work focused on reliable agent orchestration and secure code execution in a privacy-based runtime environment called CityOS.',
    images: [],
    description: `\u2022 Built multi-agent system to answer natural-language questions about a live 4-camera smart space
    \u2022 Designed core harness infrastructure for LLM agents to autonomously plan workflows, generate and execute code, and orchestrate tool calls across camera data, reaching 87.8% accuracy on 150+ automated test queries
    \u2022 Built secure Docker sandbox to execute agent generated code and an intent-classification cache to reuse template agent workflows before deploying the agents, reducing end-to-end runtime from 20 minutes to 20 to 30 seconds 
    \u2022 Integrated Tracefix (CS3 TLA+ Verification Protocol) to validate 120+ agent workflows, repaired 23 invalid protocols`
  },

 {
    company: 'ZealGrit',
    role: 'Software Developer',
    date: 'April 2026 - Present',
    summary: 'Work with Hack4Impact client to build a full-stack mobile app to digitize feminine health education for 1.850+ women in India. I receive feedback from the clients on a regular basis and work with 3 other developers and 3 designers.',
    images: [],
    description: `\u2022 Engineer ZealGrit’s first digital platform (Express, React Native, Expo, TypeScript) to scale existing 550+ in-person sessions serving 1,850+ women into a mobile app for feminine health education across rural communities in India
    \u2022 Implemented authenticated REST API endpoints using Express middleware and Firebase Admin SDK to verify tokens and map Firebase UIDs to MongoDB user profiles created when a user first signs in
    \u2022 Built a validated PATCH endpoint that limits profile edits to display name and English/Hindi language preference,
preventing clients from overwriting any other account fields stored in MongoDB database`},

  
 
  {
    company: 'Khanjur R&D',
    role: 'Medical Device Engineering Intern',
    date: 'September 2023 - December 2025',
    summary: 'Worked on designing Shape Memory Alloy (SMA) heart stents and prosthetics using Autodesk Fusion 360. Published white papers on the biocompatibility and degradability of SMAs',
    images: [],
    technologies: [],
    description: `\u2022 Published 2 white papers; 1 on integrating Shape Memory Alloys as a prosthetic for the Chordae Tendineae (heartstrings) through the antagonistic method of actuation and geometric orientation of the alloy and 2. Industrial biocompatibility of materials. 
    \u2022  Worked with a team of 6 undergraduates/masters students to write an NIH grant for non-invasive add-on sensors measuring blood pressure post surgery.
    \u2022 Created Shape Memory Alloy lab for ~100 students across 4 grade levels at JHU Applied Physics Laboratory, and an Earth Day Lab for ~100 Maryland high school students across 4 grade levels. 
`,
  },
]

export const projects = [
  {
    id: 'cervicheck',
    title: 'CerviCheck Device',
    github: 'https://github.com/gz266/Cervicheck',
    category: '',
    description: 'Build live visualizations for a pre-term birth diagnosis device',
    details: 'Extended a Python control GUI to automate pressure sweeps up to -20 kPa, integrating impedance-based contact detection to quantify cervical-tissue stress and strain, deformation, and effective modulus for pre-term birth prediction. Built live visualization and curve fitting, benchmark tests achieved 95% accuracy in detecting differences in gel thickness. ',
    tools: 'Python · STM32',
    image: '/projects/cervicheck.png',
    accent: 'ochre',
  },
  {
    id: 'ego-memory-ego-exo4d',
    title: 'EgoMemory for Meta Ego-Exo4D',
    github: 'https://github.com/shreyaasanjay/Ego-Memory',
    category: '',
    description: 'Memory retrieval system for ego-centric videos (personal extension of my summer internship)',
    details: "Built a multimodal episodic-memory retrieval system for egocentric video, storing metadata in PostgreSQL and embedding visual frames (CLIP), transcripts, and motion trajectories into a shared vector space for similarity search via FAISS. Conducted a modality experiment across 50 validated queries to evaluate retrieval performance across different input types. Multimodal retrieval achieved 84% Recall@5 versus 30% (vision-only) and 18% (motion-only), quantifying language and motion’s contribution to accurate memory retrieval",
    
    tools: 'Python · CLIP · FAISS',
    image: '/projects/ego-memory.png.png',
    accent: 'sage',
  },
  {
    id: 'camelride',
    title: 'CamelRide',
    github: 'https://github.com/sabrinaz25/CamelRide',
    category: '',
    description: 'An OCaml remake of the popular side-scroller game Jetpack Joyride.',
    details: 'Camelride is a remake of the side-scrolling game Jetpack Joyride, built in OCaml.',
    problem: '',
    process: '',
    image: '/projects/camel-ride.png',
    tools: 'OCaml',
    accent: 'blue',
  },
  {
    id: "NASA L'SPACE NPWEE Proposal",
    title: "NASA L'SPACE NPWEE Proposal",
    category: '',
    description: 'Project Manager for the AI, Robotics, Autonomy team',
    details: "Wrote a research proposal as part of the Fall 2025 NASA L'SPACE program. Currently, creating training data for autonomous systems is time-consuming and resource-intensive, and GenAI can instead rapidly create synthetic training data that autonomous or manned robotic systems can use. We proposed an end-to-end AI model for the synthetic training data creation, visualization tools for this data, and a human-in-the-loop assessment systems for quality assurance.",
    image: '/projects/nasa-npwee.png',
    tools: '',
    accent: 'red',
  },
  {
    id: 'tinyrvl-processor',
    title: 'TinyRV1 Single-Cycle Processor',
    category: '',
    description: 'Designed Data path and Control unit and an Accumulate Accelerater using the TinyRV1 ISA (Subset of RISC-V)',
    details: 'Verilog/RTL synthesized in Quartus and compared on area and timing. I verified all modules with directed, randomized, and X-propagation testbenches.',
    tools: 'Verilog/RTL, FPGA',
    image: '/projects/fpga.png',
    accent: 'sage',
  },]


export const research = [
  {
    lab: 'Bonassar Research Group',
    role: 'Undergraduate Researcher;',
    date: 'September 2025 - Present',
    focus: '',
    summary:
      
       `\u2022 Currently building a graphical interface for a PID-controlled bioprinting system that uses a patented SmartSyringe to measure the impedance of the cells stepper motor and extrusion-rate data. The tool connects to the Raspberry Pi, starts device scripts, visualizes data live, and exports CSV files for further analysis.
\u2022   Designed a closed-loop PID controller using real time impedance feedback to regulate extrusion for cartilage bioprinting and tuned using the Ziegler-Nicholas method `,

    attachments: [
      {
        label: '',
        href: 'https://bonassar.research.engineering.cornell.edu/',
      },
    ],
  },
  {
    lab: 'Stonybrook University Biopolymer Lab',
    role: 'Garcia Summer Scholars Program (10% Acceptance Rate);',
    date: 'May 2024 - August 2024',
    focus: '',
    summary:
     `\u2022 Iterated and finalized IOS App for acoustic neuroma detection based on heatmap of muscle Movements measurements.
\u2022  Ran DISC and histogram analysis on in-vivo mice to measure wound healing progress of collagen-fibrin graf 30 ms latency reading from a shared memory buffer and writing to a live subscriber database.
\u2022 Developed a bio-printed collagen blood vessel on cross-linked F-127 substrate for tissue implantation.`,
    attachments: [
      { label: '', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181033' },
      { label: '', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181395' },
      { label: '', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181491' },
      { label: '', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181026' },
    ],
  },
  {
    lab: 'NASA SEES Air Quality Initiative',
    role: 'Summer Research Internship (20% Acceptance Rate);',
    date: 'May 2023- August 2023',
    focus: '',
    summary:
       `\u2022 Selected as 1 of 100 interns conducting satellite and data science research under Dr. Yitong Jiang at UT Austin.
\u2022  Developed data graphs using Igor9Pro and ArcGIS mapping from PM 2.5 sensor to predict air quality trends.
\u2022 Focused on effect of coastal proximity on air quality due to pollutants, air speed, wind color, humidity, etc).`,
    attachments: [
      { label: '', href: 'https://doi.org/10.35248/2332-2594.22.12(1).1-3' },
      { label: '', href: '' },
    ],
  },
]
export const skillGroups = [
  { label: 'Languages', items: ['Python', 'C++', 'C', 'JavaScript/TypeScript', 'Rust', 'Ocaml'] },
  { label: 'Libraries', items: ['React', 'React Native', 'Expo', 'Express', 'FastAPI', 'NumPy', 'SciPy', 'ROS2', 'Zenoh'] },
  { label: 'Tools', items: ['Git', 'Linux', 'Docker', 'PostgreSQL', 'MongoDB', 'Firebase', 'TLA+'] },
  { label: 'Systems/Hardware', items: ['systemd', 'RTL/Verilog', 'FPGA', 'RISC-V Assembly'] },
  
]






