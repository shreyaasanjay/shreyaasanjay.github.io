export const experiences = [
  {
    company: 'Cornell Electric Vehicles',
    role: 'Software Engineer',
    date: 'November 2025-Present' ,
    summary: 'I build reliable telemetry systems for Cornell Electric Vehicles, from live sensor streaming to remote networking. My work helps race engineers make faster, data-informed decisions.',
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
    summary: 'I built infrastructure for a multi-agent system that answers questions about a live four-camera smart space. The work focused on reliable orchestration, secure execution, and fast responses.',
    images: [],
    description: `\u2022 Built multi-agent system to answer natural-language questions about a live 4-camera smart space
    \u2022 Designed core harness infrastructure for LLM agents to autonomously plan workflows, generate and execute code, and orchestrate tool calls across camera data, reaching 87.8% accuracy on 150+ automated test queries
    \u2022 Built secure Docker sandbox to execute agent generated code and an intent-classification cache to reuse template agent workflows before deploying the agents, reducing end-to-end runtime from 20 minutes to 20 to 30 seconds ,`},
  

 {
    company: 'CerviCheck',
    role: 'Software Engineer',
    date: 'April 2026 - Present',
    summary: 'I help develop clinician-friendly software for a non-invasive device that predicts pre-term birth. My work connects pressure sensing, real-time analysis, and a clearer interface for care teams.',
    images: [],
    description: `\u2022 Core software member of startup building a device to diagnose pre-term birth using an non-invasive pressure probe.
    \u2022 Extended a Python control GUI to automate pressure sweeps up to -20 kPa, integrating impedance-based contact detection to quantify cervical-tissue stress and strain, deformation, and effective modulus for pre-term birth prediction
    \u2022 Redesigned GUI for clinician use and collaborate with local Ithaca clinicians. Team was selected for the e-Lab Startup Accelerator`,
  },

  
 
]

export const projects = [
  {
    id: 'cervicheck',
    title: 'CerviCheck Device',
    category: 'Software + AI',
    description: 'Software for GUI and STM32 Pressure Board',
    details: 'A device designed to help predict pre-term birth using cervix deformation.',
    problem: 'Create clinician-friendly software that can interpret pressure-sensor data from the CerviCheck device in real time.',
    process: `• Built the GUI for clinicians.
• Connected the STM32 pressure board.
• Implemented live pressure plotting.
• Packaged the application for clinician use.`,
    tools: 'Python · STM32 · Pressure sensors · GUI development',
    accent: 'ochre',
  },
  {
    id: 'ego-memory-ego-exo4d',
    title: 'EgoMemory for Ego-Exo4D',
    category: 'Multimodal AI',
    description: 'Episodic-memory retrieval for egocentric video',
    details: 'A multimodal episodic-memory retrieval system for egocentric video that pairs CLIP visual embeddings with aligned transcripts, temporal context, and motion features.',
    problem: 'Enable people to quickly retrieve a specific moment from long first-person videos using more than visual similarity alone.',
    process: `• Built a FAISS retrieval pipeline across CLIP visual embeddings, transcripts, temporal context, and trajectory/motion features.
• Evaluated 50 manually validated Ego-Exo4D queries; full multimodal retrieval reached 84% Recall@5, compared with 30% for vision-only and 18% for motion-only retrieval.
• Developed a native desktop interface showing ranked memory windows, modality evidence, synchronized captions, and retrieved video segments.`,
    tools: 'Python · CLIP · FAISS · Tkinter · Ego-Exo4D',
    accent: 'sage',
  },
  {
    id: 'bonassar-lab-gui',
    title: 'Bonassar Lab GUI',
    category: 'Research Tools',
    description: 'A graphical interface designed to measure live stepper motor rate based on cell density of bioink',
    details: 'Built a live tracker of the PID controlled system measuring impedance (cell concentration) and extrusion rate of the bioprinter',
    problem: 'There was no clear way of tracking if the PID controller was changing the motor speed to the degree that it should be and tracking/gaining the data',
    process: 'First, we connected the PI to the stepper motor and impedance sensor and created scripts to start both from the GUI, then designed the GUI for connection of device and live plotting of the data. Also added a CSV download feature for further analysis.',
    tools: 'Rasberry PI, C++, Python, pandas, matplotlib',
    accent: 'blue',
  },
  {
    id: 'TeLLMe and Agentic Stack',
    title: 'TeLLMe Smart Room',
    category: 'Agentic Stack',
    description: 'Full stack user interface for real time querying of a 4-camera smart space',
    details: 'Describe the research question, the tools you used, and the most interesting result.',
    problem: 'LLM agent workflows can be variable and produce incorrect resuls with no way of determining the exact cause of error',
    process: 'Applied and tuned TraceFIX,a protocol thtat uses TLA+/TLC to verify the agent protcol and ensures that there are no conflicts or deadlocks in the topology.',
    tools: 'LLM API Keys (OPEN ROUTER), Python, JavaScript',
    accent: 'red',
  },
  {
    id: 'software portfolio',
    title: 'Software Portfolio',
    category: 'personal website',
    description: 'Interactive personal portfolio website',
    details: 'Design interactive camera component and consistently maintain',
    problem: 'Needed a singular place to display my expereince, projects and research', 
    process: `First sketched out a basic design and generated a PRD, then started building with camera segment, then portfolio section, and then the interaction to connect the two`,
    tools: 'React, Vite, HTML, CSS',
    accent: 'sage',
  },]


export const research = [
  {
    lab: 'Stonybrook University Biopolymer Lab Research Scholar',
    role: 'Garcia Summer Program (10% Acceptance Rate)',
    date: 'May 2025 â€“ August 2025',
    focus: 'Bioprinting, Cell Assay and Imaging',
    summary:
     `\u2022 Iterated and finalized IOS App for acoustic neuroma detection based on heatmap of muscle Movements measurements.
\u2022  Ran DISC and histogram analysis on in-vivo mice to measure wound healing progress of collagen-fibrin graf 30 ms latency reading from a shared memory buffer and writing to a live subscriber database.
\u2022 Developing a bio-printed collagen blood vessel on cross-linked F-127 substrate for tissue implantation.`,
    attachments: [
      { label: 'Paper 1', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181033' },
      { label: 'Paper 2', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181395' },
      { label: 'Paper 3', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181491' },
      { label: 'Paper 4', href: 'https://www.mrs.org/meetings-events/annual-meetings/archive/meeting/presentations/view/2024-fall-meeting/2024-fall-meeting-4181026' },
    ],
  },
  {
    lab: 'NASA SEES Air Quality Initiative Team',
    role: 'Research Student ',
    date: 'May 2024- August 2024',
    focus: 'Data Science Â· Visualization',
    summary:
       `\u2022 Selected as 1 of 100 interns conducting satellite and data science research under Dr. Yitong Jiang at UT Austin.
\u2022  Developed data graphs using Igor9Pro and ArcGIS mapping from PM 2.5 sensor to predict air quality trends.
\u2022 Focused on effect of coastal proximity on air quality due to pollutants, air speed, wind color, humidity, etc).`,
    attachments: [
      { label: 'Abstract', href: '' },
      { label: 'Presentation', href: '' },
    ],
  },
]
export const skillGroups = [
  { label: 'Languages', items: ['Python', 'C++', 'C', 'JavaScript/TypeScript', 'Rust', 'Ocaml'] },
  { label: 'Libraries', items: ['React', 'React Native', 'Expo', 'Express', 'FastAPI', 'NumPy', 'SciPy', 'ROS2', 'Zenoh'] },
  { label: 'Tools', items: ['Git', 'Linux', 'Docker', 'PostgreSQL', 'MongoDB', 'Firebase', 'TLA+'] },
  { label: 'Systems/Hardware', items: ['systemd', 'RTL/Verilog', 'FPGA', 'RISC-V Assembly'] },
  
]






