# DOCUMENT 5 — UNIVERSAL VISUALIZATION ENGINE

## 5.1 Objective

AlgoVista must support interactive visualizations for DSA concepts, coding problems and System Design topics.

The visualization engine must be reusable across courses.

Do not create a separate custom visualization component for every lesson.

## 5.2 Visualization Categories

### A. DSA Visualizations

- Arrays
- Strings
- Linked Lists
- Stacks
- Queues
- Trees
- Binary Search Trees
- Heaps
- Graphs
- Tries
- Hash Tables
- Recursion
- Backtracking
- Sorting
- Searching
- Dynamic Programming

### B. System Design Visualizations

- Client-server communication
- API request lifecycle
- Load balancing
- Horizontal scaling
- Vertical scaling
- Cache-aside
- Redis caching
- Database replication
- Database sharding
- Message queues
- Kafka producers and consumers
- Microservices communication
- Service discovery
- API Gateway
- Circuit breakers
- Rate limiting
- Distributed transactions
- Event-driven architecture
- CDN request flow
- Authentication flow

### C. LLD Visualizations

- Class diagrams
- Object relationships
- Inheritance
- Composition
- Dependency injection
- SOLID principles
- Design pattern execution flows

## 5.3 Visualization Player Controls

Every supported visualization should provide:

- Play
- Pause
- Next step
- Previous step
- Reset
- Playback speed
- Timeline
- Current step number
- Total step count
- Explanation for each step
- Highlighted code line where applicable
- Current state
- Full-screen mode where appropriate

## 5.4 Visualization Event Architecture

Use a reusable event model.

Example:

```json
{
  "schemaVersion": 1,
  "rendererType": "array",
  "initialState": {
    "items": [10, 20, 30, 40]
  },
  "events": [
    {
      "id": "step-1",
      "type": "compare",
      "indices": [0, 1],
      "explanation": "Compare the first two values."
    },
    {
      "id": "step-2",
      "type": "swap",
      "indices": [0, 1],
      "explanation": "Swap the values."
    }
  ]
}
```

The event schema must be validated before publication.

Each renderer should have:

- Supported event types
- Input validation
- State transition logic
- Playback support
- Reset support
- Error handling
- Schema version

## 5.5 System Design Diagram Renderer

The platform should support a generic node-and-edge architecture renderer.

Example nodes:

- Browser
- Mobile Client
- API Gateway
- Load Balancer
- Application Server
- Redis
- Database
- Kafka
- External Services

Example connections:

- HTTP request
- Response
- Event
- Database query
- Cache lookup
- Message delivery

Support:

- Add/remove nodes
- Connect components
- Component labels
- Connection labels
- Directional arrows
- Node grouping
- Highlight request path
- Animate request movement
- Display component explanations
- Zoom and pan

Use a structured diagram format such as a validated JSON node/edge schema.

Do not allow arbitrary JavaScript or HTML to be supplied as lesson content.

## 5.6 Automatic Code Visualization

Future enhancement:

Build language-specific instrumentation adapters for JavaScript, Python, Java and C++.

Possible architecture:

1. Receive source code.
2. Parse using a language-specific parser.
3. Instrument supported syntax.
4. Execute in isolated infrastructure.
5. Capture trace events.
6. Convert trace to the visualization event schema.
7. Display the execution.

Important:

- Never use `eval` or `Function` to run untrusted code in the browser.
- Never execute arbitrary submissions inside the API process.
- Use isolated workers or sandboxed execution infrastructure.
- Enforce CPU, memory, time and output limits.
- Disable network access and host filesystem access.
- Keep hidden test cases private.

Secure code execution is a separate infrastructure project and must not be assumed to be safely provided by Firebase alone.
