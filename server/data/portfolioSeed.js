const projects = [
  {
    name: 'Edit Vault / EditorsHub',
    slug: 'edit-vault-editorshub',
    shortDescription:
      'A full-stack platform for video editors to discover and download royalty-free digital assets with authenticated workflows.',
    longDescription:
      'EditorsHub streamlines asset discovery, access control, and download management for creators. It includes user auth, asset verification, cart-to-zip workflow, and account-level history tracking.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcrypt',
      'Multer',
      'Archiver',
      'Material UI',
      'Cloudinary'
    ],
    keyFeatures: [
      'User registration and login with JWT authentication',
      'Asset upload pipeline with admin verification',
      'Asset browsing with cart and ZIP downloads',
      'Download and history tracking per user account',
      'Dark and light mode support',
      'AI-based automatic asset tagging concept'
    ],
    githubUrl: 'https://github.com/your-username/editorshub',
    liveUrl: 'https://editorshub-demo.example.com',
    isFeatured: true,
    status: 'Academic/Personal'
  },
  {
    name: 'CapTrack',
    slug: 'captrack',
    shortDescription:
      'A JavaFX-based capstone/project management desktop platform with relational database integration and software engineering documentation.',
    longDescription:
      'CapTrack supports project lifecycle management for academic teams through a desktop UI backed by Oracle SQL/MySQL and JDBC. The work also included formal software engineering artifacts.',
    technologies: ['Java', 'JavaFX', 'JDBC', 'Oracle SQL', 'MySQL'],
    keyFeatures: [
      'Project and capstone tracking workflows',
      'Relational data modeling with JDBC integration',
      'Software engineering documentation: Charter, WBS, Gantt, RAID, Risk Register, BRD, SRS, FRD',
      'Team collaboration with structured project ownership'
    ],
    teamMembers: ['Prabin Yadav', 'Atharva Kulkarni', 'Ali Al Mubarak'],
    githubUrl: 'https://github.com/your-username/captrack',
    liveUrl: '',
    isFeatured: true,
    status: 'Academic Project'
  },
  {
    name: 'IoT Home Automation',
    slug: 'iot-home-automation',
    shortDescription:
      'An MQTT-driven smart home automation system connecting embedded hardware modules for real-time control.',
    longDescription:
      'This system demonstrates end-to-end IoT architecture using Raspberry Pi, NodeMCU, ESP-01 relays, and sensors with MQTT/Mosquitto communication over local networking.',
    technologies: [
      'Raspberry Pi',
      'NodeMCU',
      'ESP-01',
      'Arduino',
      'MQTT',
      'Mosquitto',
      'IoT MQTT Panel',
      'Wi-Fi Networking'
    ],
    keyFeatures: [
      'Topic-based device control with MQTT',
      'Relay and sensor orchestration across rooms',
      'Networked communication between embedded nodes',
      'Topics: pump/motor, bedroom/light, hall/light1, hall/light2, kitchen/light'
    ],
    githubUrl: 'https://github.com/your-username/iot-home-automation',
    liveUrl: '',
    isFeatured: true,
    status: 'IoT/Embedded'
  },
  {
    name: 'English-to-Hindi Machine Translation',
    slug: 'english-to-hindi-machine-translation',
    shortDescription:
      'An NLP/ML academic project for English-to-Hindi translation using text vectorization approaches.',
    longDescription:
      'The project explores preprocessing and feature engineering for translation using vector-space techniques such as TF-IDF and Bag of Words.',
    technologies: ['Python', 'NLP', 'TF-IDF', 'Bag of Words', 'Machine Translation'],
    keyFeatures: [
      'Text preprocessing for bilingual translation tasks',
      'Feature extraction using vectorization techniques',
      'Model experimentation for translation quality improvements'
    ],
    githubUrl: 'https://github.com/your-username/en-hi-translation',
    liveUrl: '',
    isFeatured: false,
    status: 'Academic ML'
  },
  {
    name: 'Hadoop Word Count',
    slug: 'hadoop-word-count',
    shortDescription:
      'A Big Data practical implementing distributed Word Count with Hadoop MapReduce and HDFS.',
    longDescription:
      'Built on Hadoop 3.5.0 in Linux, this project demonstrates distributed processing fundamentals including mapper/reducer design and HDFS-based execution flow.',
    technologies: ['Hadoop 3.5.0', 'HDFS', 'MapReduce', 'Java', 'Linux'],
    keyFeatures: [
      'Distributed text processing with MapReduce',
      'HDFS input/output workflow',
      'Linux-based Hadoop environment setup and execution'
    ],
    githubUrl: 'https://github.com/your-username/hadoop-word-count',
    liveUrl: '',
    isFeatured: false,
    status: 'Big Data Practical'
  },
  {
    name: 'NoSQL / MongoDB API Project',
    slug: 'nosql-mongodb-api-project',
    shortDescription:
      'A NoSQL API project focused on transforming unstructured JSON into queryable MongoDB collections.',
    longDescription:
      'The project covers schema design decisions for unstructured data and API-level operations for retrieval and updates in a NoSQL workflow.',
    technologies: ['MongoDB', 'JSON', 'NoSQL', 'API'],
    keyFeatures: [
      'JSON-to-NoSQL data conversion',
      'API endpoints for NoSQL operations',
      'Unstructured data handling and querying'
    ],
    githubUrl: 'https://github.com/your-username/nosql-api-project',
    liveUrl: '',
    isFeatured: false,
    status: 'Database/API'
  }
]

const skillCategories = [
  {
    category: 'Programming',
    items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL']
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Material UI']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'JDBC']
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'Oracle SQL']
  },
  {
    category: 'AI/ML',
    items: ['PyTorch', 'NLP', 'Text Vectorization', 'Machine Translation']
  },
  {
    category: 'Big Data',
    items: ['Hadoop', 'HDFS', 'MapReduce']
  },
  {
    category: 'IoT & Embedded',
    items: ['Arduino', 'NodeMCU', 'ESP-01', 'Raspberry Pi', 'MQTT', 'Mosquitto']
  },
  {
    category: 'Tools & Platforms',
    items: ['Linux/Ubuntu', 'Git/GitHub', 'JavaFX']
  }
]

const experiences = [
  {
    title: 'B.Tech Computer Science and Engineering',
    organization: 'Symbiosis Institute of Technology, Pune',
    type: 'education',
    startYear: 2023,
    endYear: 2027,
    details: ['Current Year: 3rd Year / 5th Semester', 'CGPA: 7.22/10'],
    isCurrent: true,
    displayOrder: 1
  },
  {
    title: 'Future Internship / Industry Experience',
    organization: 'Add when available',
    type: 'experience',
    startYear: null,
    endYear: null,
    details: ['Placeholder entry for upcoming professional internships or roles.'],
    isCurrent: false,
    displayOrder: 2
  }
]

const achievements = [
  {
    title: 'Technical Event and Hackathon Operations',
    description:
      'Contributed to planning and operations of college technical events and hackathons with ownership in coordination and quality checks.',
    highlights: [
      'Team coordination and jury evaluation support',
      'Submission management and participant communication',
      'Certificate generation and event documentation',
      'Team file verification and process tracking'
    ],
    category: 'Leadership',
    displayOrder: 1
  },
  {
    title: 'IoT Club Involvement',
    description:
      'Active involvement in IoT-focused collaborative activities and practical hardware/software experimentation.',
    highlights: ['Hands-on IoT discussions and project exposure', 'Embedded systems and networking exploration'],
    category: 'Community',
    displayOrder: 2
  }
]

export { projects, skillCategories, experiences, achievements }
