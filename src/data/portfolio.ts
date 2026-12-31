export const profile = {
  name: "Raju Goruva",
  title: "Computer Science Graduate | Aspiring Software Engineer | Full-Stack Developer",
  intro: "I am a Computer Science and Engineering graduate passionate about software development and building practical, user-focused applications.",
  about: [
    "I have a strong foundation in Java, Data Structures and Algorithms, Object-Oriented Programming, and full-stack web technologies. I enjoy solving problems, learning new technologies and developing applications that address real-world needs.",
    "I studied Computer Science and Engineering at Anurag University (2022–2026, CGPA 8.86). My interests are software engineering and full-stack development with React.js and Spring Boot, and my projects also span mobile, machine learning and networking.",
    "I practise problem solving on LeetCode and like to break a problem into clear, testable steps.",
  ],
  stack: "Java, React.js, Spring Boot, Python and SQL",
  email: "kraju012393@gmail.com",
  github: "https://github.com/Raju1617-23",
  linkedin: "https://linkedin.com/in/rajugorva",
  leetcode: "https://leetcode.com/u/Goruva_Raju/",
  resume: "/assets/resume/Raju_Goruva_Resume.pdf",
};

export const skills: Record<string, string[]> = {
  "Programming languages": ["Java", "Python", "JavaScript", "SQL"],
  "Web technologies": ["HTML5", "CSS3", "React.js", "Spring Boot", "REST APIs"],
  Database: ["MySQL", "SQL"],
  "Core computer science": ["Data Structures and Algorithms", "Object-Oriented Programming", "Operating Systems", "Database Management Systems"],
  "Tools and frameworks": ["Flutter", "Firebase", "Streamlit", "Git", "GitHub"],
  "Machine learning and NLP": ["TF-IDF", "Logistic Regression", "Intent Classification"],
  Networking: ["OpenFlow", "Mininet", "Open vSwitch", "Ryu / OS-Ken"],
  "Soft skills": ["Effective Communication", "Analytical Thinking", "Team Collaboration"],
};

export type Project = {
  title: string; summary: string; problem: string; tech: string[];
  features: string[]; flow: string[]; repo?: string; note?: string; image: string; caption: string;
};

export const projects: Project[] = [
  { title: "Health Data Information Management System",
    summary: "A mobile app for secure personal health record management, designed around privacy and ease of use.",
    problem: "Health records, vitals, appointments and documents need one private, easy-to-use place.",
    tech: ["Flutter", "Firebase Authentication", "Cloud Firestore"],
    features: ["User registration and authentication", "Personal health record management", "Blood pressure and insulin tracking", "Appointment management and medication reminders", "Medical document storage", "Secure doctor–patient data sharing", "Firebase-backed cloud data"],
    flow: ["Flutter app", "Firebase Authentication", "Cloud Firestore"],
    repo: "https://github.com/Raju1617-23/HealthManagementSystem",
    image: "/projects/health.svg", caption: "Workflow diagram of the app" },
  { title: "AI-Based Interactive Chatbot Using NLP",
    summary: "A web chatbot that classifies the intent of a message and responds in real time.",
    problem: "Rule-based chatbots are rigid; this one learns intents from training examples.",
    tech: ["Python", "NLP", "TF-IDF", "Logistic Regression", "Streamlit"],
    features: ["Custom training data in intents.json", "TF-IDF vectorisation", "Logistic Regression intent classifier", "Interactive Streamlit interface"],
    flow: ["You type a message", "TF-IDF turns text into numbers", "Logistic Regression predicts the intent", "A matching reply is shown in Streamlit"],
    repo: "https://github.com/Raju1617-23/AI-Chatbot",
    image: "/projects/chatbot.svg", caption: "Workflow diagram of the chatbot" },
  { title: "SDN-Based Traffic Monitoring and Anomaly Mitigation",
    summary: "Team project: software-defined networking that detects flooding attacks and blocks them automatically.",
    problem: "Flooding traffic can overwhelm a network before anyone reacts manually.",
    tech: ["Mininet", "OpenFlow", "Open vSwitch", "Ryu / OS-Ken"],
    features: ["Real-time OpenFlow traffic monitoring", "Per-source packet-rate monitoring", "Exponential Moving Average anomaly detection", "Sustained-window checks to reduce false positives", "Automatic blocking of detected flooding traffic"],
    flow: ["OpenFlow statistics", "Per-source packet rate", "EMA and sustained-window check", "Block the flooding source"],
    repo: "https://github.com/Raju1617-23/MajorProject",
    image: "/projects/sdn.png", caption: "Packet rate and EMA over time, from the project logs",
    note: "Simulated ICMP flood test: 100% detection recall, 2.0 s detection and mitigation latency, 35.1 s recovery. These are not a guarantee of real-world performance." },
];

export const education = [
  ["2022–2026", "Anurag University, Hyderabad", "B.Tech, Computer Science and Engineering", "CGPA 8.86"],
  ["2020–2022", "Sri Chaitanya Junior College, Hyderabad", "Higher Secondary Education", "97.7%"],
  ["2019–2020", "Sri Saraswathi CBSE High School, Yerravalli", "Secondary Education", "81.4%"],
];

export const certifications = [
  ["Deterministic Networking", "NPTEL"],
  ["Java Programming and Data Structures and Algorithms", "Coding Ninjas"],
  ["Database Management System", "Coding Ninjas"],
  ["Certificate of Appreciation for completing the Training Program", "Suntek Corp"],
  ["123 problems solved: 55 Easy, 61 Medium, 7 Hard", "LeetCode"],
];
