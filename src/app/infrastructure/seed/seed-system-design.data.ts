import {
  CourseModule,
  Lesson,
  Quiz,
  QuizQuestion,
  Topic,
  Visualization,
} from '../../core/models';

export const SYSTEM_DESIGN_SEED_MODULES: Omit<CourseModule, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'mod-sd-intro',
    courseId: 'course-system-design',
    title: 'Introduction to System Design',
    description: 'HLD vs LLD, functional/non-functional requirements, scalability, and availability.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'mod-sd-lb',
    courseId: 'course-system-design',
    title: 'Load Balancing and Scaling',
    description: 'Horizontal vs vertical scaling, load balancers, health checks, and rate limiting.',
    displayOrder: 4,
    status: 'published',
  },
  {
    id: 'mod-sd-cache',
    courseId: 'course-system-design',
    title: 'Caching',
    description: 'Redis, cache-aside, write-through, TTL, and eviction policies.',
    displayOrder: 5,
    status: 'published',
  },
  {
    id: 'mod-sd-db',
    courseId: 'course-system-design',
    title: 'Database Design',
    description: 'SQL vs NoSQL, indexing, primary-replica replication, and sharding.',
    displayOrder: 6,
    status: 'published',
  },
  {
    id: 'mod-sd-mq',
    courseId: 'course-system-design',
    title: 'Message Queues',
    description: 'Asynchronous decoupling with Kafka, topics, partitions, and dead-letter queues.',
    displayOrder: 8,
    status: 'published',
  },
];

export const SYSTEM_DESIGN_SEED_TOPICS: Topic[] = [
  {
    id: 'topic-sd-scalability',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-intro',
    title: 'Scalability, Availability & Reliability',
    description: 'Core non-functional requirements for large-scale distributed systems.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-sd-load-balancers',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-lb',
    title: 'Load Balancers & Request Distribution',
    description: 'Distributing client traffic reliably across backend servers.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-sd-cache-aside',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-cache',
    title: 'Cache-Aside Pattern with Redis',
    description: 'Reducing database read load with low-latency in-memory caches.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-sd-replication',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-db',
    title: 'Primary-Replica Database Replication',
    description: 'Separating write primary and read replicas for high read throughput.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-sd-kafka',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-mq',
    title: 'Event Streaming with Kafka',
    description: 'Producers, partitioned topics, consumer groups, and retries.',
    displayOrder: 1,
    status: 'published',
  },
];

export const SYSTEM_DESIGN_SEED_LESSONS: Omit<Lesson, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'lesson-sd-scalability',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-intro',
    topicId: 'topic-sd-scalability',
    title: 'HLD vs LLD and Core System Metrics',
    slug: 'hld-vs-lld-core-metrics',
    description: 'Understand throughput, latency, availability SLAs, and scaling dimensions.',
    estimatedMinutes: 10,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-sd-1', type: 'heading', order: 1, data: { text: 'High-Level vs Low-Level Design', level: 2 } },
      {
        id: 'blk-sd-2',
        type: 'comparisonTable',
        order: 2,
        data: {
          headers: ['Dimension', 'High-Level Design (HLD)', 'Low-Level Design (LLD)'],
          rows: [
            { cells: ['Focus', 'Distributed components, data flow, scaling', 'Classes, interfaces, design patterns'] },
            { cells: ['Artifacts', 'Architecture diagrams, capacity estimates', 'UML class diagrams, clean code'] },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-load-balancers',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-lb',
    topicId: 'topic-sd-load-balancers',
    title: 'Understanding Load Balancers',
    slug: 'understanding-load-balancers',
    description: 'How load balancers distribute traffic across multiple application servers.',
    estimatedMinutes: 12,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-lb-1', type: 'heading', order: 1, data: { text: 'What is a Load Balancer?', level: 2 } },
      {
        id: 'blk-lb-2',
        type: 'paragraph',
        order: 2,
        data: {
          text: 'A load balancer sits in front of your servers and routes incoming client requests across healthy backend instances using algorithms such as Round-Robin or Least Connections.',
        },
      },
      { id: 'blk-lb-3', type: 'architectureDiagram', order: 3, data: { visualizationId: 'vis-sd-load-balancer' } },
      {
        id: 'blk-lb-4',
        type: 'keyTakeaways',
        order: 4,
        data: {
          items: [
            'Prevents single-server overload and improves availability',
            'Uses health checks to stop routing to failed nodes',
            'Enables seamless horizontal scaling',
          ],
        },
      },
      { id: 'blk-lb-5', type: 'quiz', order: 5, data: { title: 'Load Balancing Check', quizId: 'quiz-load-balancers' } },
    ],
  },
  {
    id: 'lesson-sd-cache-aside',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-cache',
    topicId: 'topic-sd-cache-aside',
    title: 'Cache-Aside Pattern & Eviction Policies',
    slug: 'cache-aside-pattern-redis',
    description: 'Simulate cache hits, cache misses, and TTL invalidation with Redis.',
    estimatedMinutes: 11,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-ca-1', type: 'heading', order: 1, data: { text: 'How Cache-Aside Works', level: 2 } },
      {
        id: 'blk-ca-2',
        type: 'stepByStep',
        order: 2,
        data: {
          title: 'Cache-Aside Read Flow',
          steps: [
            'Application checks Redis first for the requested key.',
            'On cache HIT, return the cached value immediately without querying the DB.',
            'On cache MISS, read from the database, populate Redis with a TTL, and return the result.',
          ],
        },
      },
      { id: 'blk-ca-3', type: 'architectureDiagram', order: 3, data: { visualizationId: 'vis-sd-cache-aside' } },
    ],
  },
  {
    id: 'lesson-sd-replication',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-db',
    topicId: 'topic-sd-replication',
    title: 'Database Replication & Read Scaling',
    slug: 'database-replication-read-scaling',
    description: 'Route writes to the primary node and scale reads across replicas.',
    estimatedMinutes: 10,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-rep-1', type: 'architectureDiagram', order: 1, data: { visualizationId: 'vis-sd-db-replication' } },
    ],
  },
  {
    id: 'lesson-sd-kafka',
    courseId: 'course-system-design',
    moduleId: 'mod-sd-mq',
    topicId: 'topic-sd-kafka',
    title: 'Async Messaging with Kafka',
    slug: 'async-messaging-with-kafka',
    description: 'Decouple producers and consumers with partitioned event logs.',
    estimatedMinutes: 12,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      { id: 'blk-mq-1', type: 'architectureDiagram', order: 1, data: { visualizationId: 'vis-sd-kafka-queue' } },
    ],
  },
];

export const SYSTEM_DESIGN_SEED_VISUALIZATIONS: Omit<Visualization, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'vis-sd-load-balancer',
    courseId: 'course-system-design',
    topicId: 'topic-sd-load-balancers',
    lessonId: 'lesson-load-balancers',
    title: 'Round-Robin Load Balancer Request Flow',
    rendererType: 'load-balancer',
    schemaVersion: 1,
    initialState: {
      nodes: [
        { id: 'client', label: 'Browser', category: 'client', description: 'End-user web client', position: { x: 80, y: 160 } },
        { id: 'lb', label: 'Load Balancer', category: 'network', description: 'Routes traffic using Round-Robin', position: { x: 300, y: 160 } },
        { id: 'app-1', label: 'App Server 1', category: 'compute', description: 'Stateless API instance #1', position: { x: 540, y: 80 } },
        { id: 'app-2', label: 'App Server 2', category: 'compute', description: 'Stateless API instance #2', position: { x: 540, y: 240 } },
      ],
      edges: [
        { id: 'e1', from: 'client', to: 'lb', label: 'HTTPS Request', kind: 'http' },
        { id: 'e2', from: 'lb', to: 'app-1', label: 'Forward #1', kind: 'http' },
        { id: 'e3', from: 'lb', to: 'app-2', label: 'Forward #2', kind: 'http' },
      ],
    },
    events: [
      { id: 'lb-step-1', type: 'highlightPath', payload: { edgeIds: ['e1', 'e2'], nodeIds: ['client', 'lb', 'app-1'] }, explanation: 'Request #1 enters the Load Balancer and routes to App Server 1.' },
      { id: 'lb-step-2', type: 'highlightPath', payload: { edgeIds: ['e1', 'e3'], nodeIds: ['client', 'lb', 'app-2'] }, explanation: 'Request #2 enters the Load Balancer and routes to App Server 2 via Round-Robin.' },
    ],
    explanation: 'Shows how a load balancer distributes consecutive requests across healthy servers.',
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-sd-cache-aside',
    courseId: 'course-system-design',
    topicId: 'topic-sd-cache-aside',
    lessonId: 'lesson-sd-cache-aside',
    title: 'Redis Cache-Aside Simulation',
    rendererType: 'cache',
    schemaVersion: 1,
    initialState: {
      nodes: [
        { id: 'api', label: 'API Server', category: 'compute', description: 'Handles product lookup', position: { x: 100, y: 160 } },
        { id: 'redis', label: 'Redis Cache', category: 'cache', description: 'In-memory key-value store', position: { x: 350, y: 80 } },
        { id: 'db', label: 'PostgreSQL', category: 'database', description: 'Primary durable storage', position: { x: 350, y: 240 } },
      ],
      edges: [
        { id: 'e-cache', from: 'api', to: 'redis', label: 'GET / SET', kind: 'cache' },
        { id: 'e-db', from: 'api', to: 'db', label: 'SQL Query', kind: 'query' },
      ],
    },
    events: [
      { id: 'ca-1', type: 'cacheMiss', payload: { nodeId: 'redis', edgeIds: ['e-cache'] }, explanation: 'Step 1: Key not found in Redis (Cache MISS).' },
      { id: 'ca-2', type: 'highlightPath', payload: { edgeIds: ['e-db'], nodeIds: ['api', 'db'] }, explanation: 'Step 2: API queries PostgreSQL for the authoritative record.' },
      { id: 'ca-3', type: 'cacheHit', payload: { nodeId: 'redis', edgeIds: ['e-cache'] }, explanation: 'Step 3: Subsequent request finds key in Redis (Cache HIT).' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-sd-db-replication',
    courseId: 'course-system-design',
    topicId: 'topic-sd-replication',
    lessonId: 'lesson-sd-replication',
    title: 'Primary-Replica Database Replication',
    rendererType: 'database',
    schemaVersion: 1,
    initialState: {
      nodes: [
        { id: 'app', label: 'App Service', category: 'compute', description: 'Routes writes to primary and reads to replicas', position: { x: 100, y: 160 } },
        { id: 'primary', label: 'Primary DB', category: 'database', description: 'Accepts all writes', position: { x: 350, y: 90 } },
        { id: 'replica', label: 'Read Replica', category: 'database', description: 'Serves read queries asynchronously', position: { x: 580, y: 230 } },
      ],
      edges: [
        { id: 'e-write', from: 'app', to: 'primary', label: 'INSERT / UPDATE', kind: 'query' },
        { id: 'e-repl', from: 'primary', to: 'replica', label: 'WAL Stream', kind: 'event' },
        { id: 'e-read', from: 'app', to: 'replica', label: 'SELECT', kind: 'query' },
      ],
    },
    events: [
      { id: 'rep-1', type: 'highlightPath', payload: { edgeIds: ['e-write'], nodeIds: ['app', 'primary'] }, explanation: 'Write transaction commits on the Primary DB.' },
      { id: 'rep-2', type: 'highlightPath', payload: { edgeIds: ['e-repl'], nodeIds: ['primary', 'replica'] }, explanation: 'Write-Ahead Log (WAL) changes replicate to Read Replica.' },
      { id: 'rep-3', type: 'highlightPath', payload: { edgeIds: ['e-read'], nodeIds: ['app', 'replica'] }, explanation: 'Read-heavy traffic is offloaded to the Read Replica.' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-sd-kafka-queue',
    courseId: 'course-system-design',
    topicId: 'topic-sd-kafka',
    lessonId: 'lesson-sd-kafka',
    title: 'Kafka Producer-Consumer Event Flow',
    rendererType: 'message-queue',
    schemaVersion: 1,
    initialState: {
      nodes: [
        { id: 'order-svc', label: 'Order Service', category: 'producer', description: 'Publishes OrderCreated events', position: { x: 90, y: 160 } },
        { id: 'kafka', label: 'Kafka Topic', category: 'queue', description: 'Partitioned durable log', position: { x: 340, y: 160 } },
        { id: 'notif-svc', label: 'Notification Worker', category: 'consumer', description: 'Consumes events asynchronously', position: { x: 580, y: 160 } },
      ],
      edges: [
        { id: 'e-pub', from: 'order-svc', to: 'kafka', label: 'Publish Event', kind: 'event' },
        { id: 'e-sub', from: 'kafka', to: 'notif-svc', label: 'Consume Offset', kind: 'message' },
      ],
    },
    events: [
      { id: 'mq-1', type: 'highlightPath', payload: { edgeIds: ['e-pub'], nodeIds: ['order-svc', 'kafka'] }, explanation: 'Order Service appends OrderCreated event to Kafka partition.' },
      { id: 'mq-2', type: 'highlightPath', payload: { edgeIds: ['e-sub'], nodeIds: ['kafka', 'notif-svc'] }, explanation: 'Notification Worker pulls the event asynchronously without blocking checkout.' },
    ],
    status: 'published',
    version: 1,
  },
];

export const SYSTEM_DESIGN_SEED_QUIZZES: Quiz[] = [
  {
    id: 'quiz-load-balancers',
    courseId: 'course-system-design',
    topicId: 'topic-sd-load-balancers',
    lessonId: 'lesson-load-balancers',
    title: 'Load Balancing Fundamentals Check',
    description: 'Verify your understanding of load balancer algorithms and health checks.',
    questionCount: 2,
    status: 'published',
  },
];

export const SYSTEM_DESIGN_SEED_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-lb-1',
    quizId: 'quiz-load-balancers',
    type: 'single_choice',
    question: 'Why do load balancers perform periodic health checks on backend instances?',
    options: [
      'To stop routing traffic to unhealthy or crashed servers',
      'To encrypt SQL queries automatically',
      'To replace the database primary node',
    ],
    explanation: 'Health checks ensure failed instances are removed from the active routing pool.',
    difficulty: 'beginner',
    displayOrder: 1,
  },
  {
    id: 'q-lb-2',
    quizId: 'quiz-load-balancers',
    type: 'single_choice',
    question: 'Which algorithm distributes requests sequentially across servers in a repeating cycle?',
    options: ['Consistent Hashing', 'Round-Robin', 'Write-Back Caching'],
    explanation: 'Round-Robin cycles through healthy servers in order.',
    difficulty: 'beginner',
    displayOrder: 2,
  },
];

export const SYSTEM_DESIGN_ANSWER_KEYS: Record<string, Record<string, number[]>> = {
  'quiz-load-balancers': {
    'q-lb-1': [0],
    'q-lb-2': [1],
  },
};
