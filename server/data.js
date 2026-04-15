// In-memory data. Resets on container restart.

const courses = [
  {
    id: 'cloud',
    title: 'Cloud Computing Fundamentals',
    instructor: 'Dr. Anita Sharma',
    emoji: '☁️',
    short: 'Learn AWS, GCP, and Azure essentials — from EC2 to serverless.',
    popular: true,
    description:
      'A hands-on introduction to cloud computing covering IaaS, PaaS, and SaaS models. You will deploy real applications to AWS, understand networking, storage, and security in the cloud, and learn how modern teams ship software at scale.',
    syllabus: [
      'Module 1: Introduction to Cloud Models (IaaS, PaaS, SaaS)',
      'Module 2: Virtual Machines and EC2 Deep Dive',
      'Module 3: Object Storage with S3 and GCS',
      'Module 4: Networking, VPCs, and Security Groups',
      'Module 5: Serverless Computing with Lambda',
      'Module 6: Monitoring, Logging, and Cost Management',
    ],
  },
  {
    id: 'docker',
    title: 'Docker & Kubernetes in Practice',
    instructor: 'Prof. Rajeev Menon',
    emoji: '🐳',
    short: 'Containerize apps and orchestrate them at scale with Kubernetes.',
    popular: true,
    description:
      'From writing your first Dockerfile to running production-grade workloads on Kubernetes. Covers images, registries, networking, volumes, and the full K8s object model including Deployments, Services, and Ingress.',
    syllabus: [
      'Module 1: Containers vs Virtual Machines',
      'Module 2: Writing Dockerfiles and Multi-stage Builds',
      'Module 3: Docker Compose for Local Development',
      'Module 4: Kubernetes Architecture and Pods',
      'Module 5: Deployments, Services, and Ingress',
      'Module 6: ConfigMaps, Secrets, and Persistent Volumes',
    ],
  },
  {
    id: 'react',
    title: 'React Fundamentals',
    instructor: 'Sneha Iyer',
    emoji: '⚛️',
    short: 'Build modern web apps with components, hooks, and state management.',
    popular: true,
    description:
      'Master React from the ground up. Learn JSX, components, props, state, hooks, and how to build interactive single-page applications that users love.',
    syllabus: [
      'Module 1: JSX and Component Basics',
      'Module 2: Props, State, and Event Handling',
      'Module 3: The useState and useEffect Hooks',
      'Module 4: Lists, Keys, and Conditional Rendering',
      'Module 5: Forms and Controlled Components',
      'Module 6: Fetching Data and Building a Real App',
    ],
  },
  {
    id: 'sysdesign',
    title: 'System Design Interview Prep',
    instructor: 'Arjun Kapoor',
    emoji: '🏗️',
    short: 'Design scalable systems like Twitter, Uber, and WhatsApp.',
    popular: false,
    description:
      'Tackle system design interviews with confidence. Learn to reason about scale, consistency, caching, load balancing, and database choices through real-world case studies.',
    syllabus: [
      'Module 1: Scalability and Load Balancing',
      'Module 2: Caching Strategies (Redis, CDN)',
      'Module 3: Databases — SQL vs NoSQL Trade-offs',
      'Module 4: Message Queues and Async Processing',
      'Module 5: Designing a URL Shortener',
      'Module 6: Designing a Chat Application',
    ],
  },
];

const quizzes = {
  cloud: [
    { id: 1, question: 'Which AWS service provides resizable virtual servers?', options: ['S3', 'EC2', 'RDS', 'Lambda'], answer: 1 },
    { id: 2, question: 'What does IaaS stand for?', options: ['Internet as a Service', 'Infrastructure as a Service', 'Integration as a Service', 'Identity as a Service'], answer: 1 },
    { id: 3, question: 'Which service is best for object storage on AWS?', options: ['EBS', 'EFS', 'S3', 'Glacier only'], answer: 2 },
    { id: 4, question: 'A serverless compute service on AWS is:', options: ['EC2', 'Lambda', 'Fargate only', 'Elastic Beanstalk'], answer: 1 },
    { id: 5, question: 'Which component controls inbound traffic to an EC2 instance?', options: ['IAM Role', 'Security Group', 'Route Table', 'NACL only'], answer: 1 },
  ],
  docker: [
    { id: 1, question: 'What does Docker primarily use to package applications?', options: ['Virtual Machines', 'Containers', 'Snapshots', 'Hypervisors'], answer: 1 },
    { id: 2, question: 'Which file defines how a Docker image is built?', options: ['docker.yml', 'Dockerfile', 'image.conf', 'build.json'], answer: 1 },
    { id: 3, question: 'In Kubernetes, the smallest deployable unit is a:', options: ['Container', 'Pod', 'Node', 'Service'], answer: 1 },
    { id: 4, question: 'Which K8s object exposes pods over the network?', options: ['Deployment', 'ConfigMap', 'Service', 'Ingress only'], answer: 2 },
    { id: 5, question: 'Multi-stage builds help Docker images by:', options: ['Adding debug tools', 'Reducing final image size', 'Encrypting layers', 'Speeding up pulls only'], answer: 1 },
  ],
  react: [
    { id: 1, question: 'JSX is a syntax extension for:', options: ['HTML', 'JavaScript', 'CSS', 'JSON'], answer: 1 },
    { id: 2, question: 'Which hook manages local state in a function component?', options: ['useEffect', 'useState', 'useContext', 'useMemo'], answer: 1 },
    { id: 3, question: 'Props in React are:', options: ['Mutable', 'Read-only', 'Global', 'Async only'], answer: 1 },
    { id: 4, question: 'useEffect runs by default:', options: ['Before render', 'After every render', 'Only once ever', 'Never'], answer: 1 },
    { id: 5, question: 'Keys in lists help React with:', options: ['Styling', 'Identifying changed items', 'Sorting', 'Validation'], answer: 1 },
  ],
  sysdesign: [
    { id: 1, question: 'A load balancer primarily helps with:', options: ['Data encryption', 'Distributing traffic', 'Storing sessions', 'Caching DNS only'], answer: 1 },
    { id: 2, question: 'Which is an in-memory data store often used as a cache?', options: ['PostgreSQL', 'Redis', 'S3', 'Kafka'], answer: 1 },
    { id: 3, question: 'Sharding a database means:', options: ['Backing it up', 'Splitting data across machines', 'Replicating reads', 'Indexing columns'], answer: 1 },
    { id: 4, question: 'Message queues are useful for:', options: ['Sync calls only', 'Decoupling producers and consumers', 'Compressing data', 'Routing DNS'], answer: 1 },
    { id: 5, question: 'CAP theorem trade-off is between:', options: ['Cost, Access, Power', 'Consistency, Availability, Partition tolerance', 'Cache, API, Persistence', 'Capacity, Agility, Performance'], answer: 1 },
  ],
};

const upcomingClasses = [
  { id: 1, courseId: 'cloud', title: 'Live: S3 vs EBS vs EFS deep dive', date: 'Tomorrow, 5:00 PM' },
  { id: 2, courseId: 'docker', title: 'Lab: Deploy a multi-container app', date: 'Thu, 6:30 PM' },
  { id: 3, courseId: 'react', title: 'Workshop: Building a todo app with hooks', date: 'Sat, 11:00 AM' },
];

// Mutable enrollment state — resets on restart
const enrolled = new Set(['cloud', 'docker']); // pre-enrolled so dashboard isn't empty

// Fake progress for enrolled courses
const progress = { cloud: 60, docker: 35, react: 0, sysdesign: 0 };

module.exports = { courses, quizzes, upcomingClasses, enrolled, progress };
