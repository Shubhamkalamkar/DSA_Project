import { CourseModule, Lesson, Topic, Visualization } from '../../../core/models';

export const DSA_NONLINEAR_MODULES: Omit<CourseModule, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'mod-dsa-trees',
    courseId: 'course-dsa-roadmap',
    title: 'Trees',
    description:
      'Binary tree traversals (preorder, inorder, postorder, BFS level-order), height, LCA, and tree DP.',
    displayOrder: 13,
    status: 'published',
  },
  {
    id: 'mod-dsa-bst',
    courseId: 'course-dsa-roadmap',
    title: 'Binary Search Trees',
    description:
      'BST invariant, O(h) search/insert/delete, inorder sorted output, validation, and AVL/Red-Black balance.',
    displayOrder: 14,
    status: 'published',
  },
  {
    id: 'mod-dsa-heaps',
    courseId: 'course-dsa-roadmap',
    title: 'Heaps and Priority Queues',
    description:
      'Complete binary tree array representation, heapify O(N), sift-up/sift-down O(log N), and Top-K streams.',
    displayOrder: 15,
    status: 'published',
  },
  {
    id: 'mod-dsa-graphs',
    courseId: 'course-dsa-roadmap',
    title: 'Graphs',
    description:
      'Adjacency lists, BFS shortest paths, DFS cycle detection, Topological Sort, Dijkstra, and MST.',
    displayOrder: 16,
    status: 'published',
  },
  {
    id: 'mod-dsa-greedy',
    courseId: 'course-dsa-roadmap',
    title: 'Greedy Algorithms',
    description:
      'Greedy choice property, interval scheduling, exchange arguments, jump game, and Huffman encoding.',
    displayOrder: 17,
    status: 'published',
  },
  {
    id: 'mod-dsa-dp',
    courseId: 'course-dsa-roadmap',
    title: 'Dynamic Programming',
    description:
      'Optimal substructure, overlapping subproblems, top-down memoization, bottom-up tabulation, and 0/1 Knapsack.',
    displayOrder: 18,
    status: 'published',
  },
  {
    id: 'mod-dsa-tries',
    courseId: 'course-dsa-roadmap',
    title: 'Tries',
    description:
      'Prefix trees for O(L) dictionary lookup, autocomplete suggestions, word search II, and bitwise XOR tries.',
    displayOrder: 19,
    status: 'published',
  },
  {
    id: 'mod-dsa-advanced',
    courseId: 'course-dsa-roadmap',
    title: 'Advanced Data Structures',
    description:
      'Disjoint Set Union (Union-Find with path compression), Fenwick Trees, and Segment Trees for range queries.',
    displayOrder: 20,
    status: 'published',
  },
];

export const DSA_NONLINEAR_TOPICS: Topic[] = [
  {
    id: 'topic-dsa-trees',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-trees',
    title: 'Binary Trees & DFS / BFS Traversals',
    description: 'Preorder, inorder, postorder, and queue-driven level-order exploration.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-bst',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-bst',
    title: 'BST Search, Insertion & Invariant Checks',
    description: 'Using value bounds to eliminate half the tree per step.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-heaps',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-heaps',
    title: 'Binary Heaps, Priority Queues & Top-K',
    description: 'Implicit index math (2i+1, 2i+2) and maintaining min/max heap ordering.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-graphs',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-graphs',
    title: 'Graph Traversal: BFS & Shortest Paths',
    description: 'Representing vertices/edges and exploring connected components layer by layer.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-greedy',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-greedy',
    title: 'Interval Scheduling & Greedy Proofs',
    description: 'Sorting by earliest finish time or ratio to guarantee global optimality.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-dp',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-dp',
    title: 'DP State Transitions & Tabulation Grids',
    description: 'From recursive recurrence to iterative bottom-up state tables.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-tries',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-tries',
    title: 'Prefix Trees (Tries) & Autocomplete',
    description: 'Sharing common character prefixes for instant prefix matching.',
    displayOrder: 1,
    status: 'published',
  },
  {
    id: 'topic-dsa-advanced',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-advanced',
    title: 'Union-Find (DSU) & Segment Trees',
    description: 'Near-O(1) dynamic connectivity and O(log N) range queries with updates.',
    displayOrder: 1,
    status: 'published',
  },
];

export const DSA_NONLINEAR_LESSONS: Omit<Lesson, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'lesson-dsa-trees',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-trees',
    topicId: 'topic-dsa-trees',
    title: 'Binary Trees: Traversals, Depth & Recursive Properties',
    slug: 'binary-trees-and-traversals',
    description:
      'Start Trees from zero—understand folders & org-charts analogy, Preorder/Inorder/Postorder/Level-Order in plain English, and tree recursion.',
    estimatedMinutes: 25,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-tree-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: What Is a Tree? (Folder Hierarchy Analogy)' },
      },
      {
        id: 'blk-tree-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Unlike arrays or linked lists that sit in a single straight line, a Tree branches downward like your laptop folders or a family org chart: ONE top Root node splits into Left and Right child nodes, which split into their own children until reaching Leaf nodes (nodes with zero children).',
            'Magic superpower of Binary Trees: every Left subtree and Right subtree is ITSELF a smaller Binary Tree! So 90% of tree problems dissolve into two lines: ask Left child for its answer, ask Right child for its answer, and combine them at Root.',
          ],
        },
      },
      {
        id: 'blk-tree-3',
        type: 'comparisonTable',
        order: 3,
        data: {
          headers: ['Traversal', 'Visit Order', 'Intuition / When To Use'],
          rows: [
            { cells: ['Preorder (DFS)', 'Root -> Left -> Right', 'Copy/serialize a tree top-down from root first'] },
            { cells: ['Inorder (DFS)', 'Left -> Root -> Right', 'Reads a Binary Search Tree in ascending sorted order!'] },
            { cells: ['Postorder (DFS)', 'Left -> Right -> Root', 'Bottom-up math: height, subtree size, safe deletion'] },
            { cells: ['Level-Order (BFS)', 'Top level -> bottom via Queue', 'Shortest depth to a leaf, right-side view'] },
          ],
        },
      },
      {
        id: 'blk-tree-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Binary Tree DFS Preorder Traversal',
          visualizationId: 'vis-dsa-tree-dfs',
        },
      },
      {
        id: 'blk-tree-5',
        type: 'code',
        order: 5,
        data: {
          language: 'typescript',
          code: 'function maxDepth(root: TreeNode | null): number {\n  // Base case: empty tree has depth 0\n  if (!root) return 0;\n  // Ask left and right subtrees, then add 1 for current root\n  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}',
        },
      },
      {
        id: 'blk-tree-6',
        type: 'keyTakeaways',
        order: 6,
        data: {
          items: [
            'Always handle `if (!root) return ...` as the very first line of tree recursion.',
            'DFS (Pre/In/Postorder) uses recursion stack; Level-Order BFS uses a FIFO Queue.',
            'Time complexity of visiting every node once is O(N); Space is O(Height) — O(log N) balanced, O(N) skewed.',
          ],
        },
      },
      {
        id: 'blk-tree-7',
        type: 'practiceProblem',
        order: 7,
        data: {
          title: 'Practice Problem: Invert Binary Tree',
          problemSlug: 'invert-binary-tree',
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-bst',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-bst',
    topicId: 'topic-dsa-bst',
    title: 'Binary Search Trees: Ordering Invariant & Operations',
    slug: 'binary-search-trees',
    description:
      'Learn BSTs from scratch—how comparing values cuts search work in half on every step, and the #1 global bound mistake beginners make.',
    estimatedMinutes: 22,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-bst-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: A Sorted Tree Built for Fast Searching' },
      },
      {
        id: 'blk-bst-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'A Binary Search Tree (BST) follows one strict ordering law at every node: ALL values in the Left subtree are smaller than the node, and ALL values in the Right subtree are larger.',
            'Think of it like Binary Search baked directly into a tree: at root 20 searching for 25, since 25 > 20 you immediately throw away the ENTIRE left half and move right to 30! On a balanced tree of 1,000,000 items, lookup/insert takes ~20 hops O(log N).',
          ],
        },
      },
      {
        id: 'blk-bst-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Search for Key = 25 Starting at Root 20',
          steps: [
            'At root 20: 25 > 20 -> cannot possibly exist anywhere on the left! Go right to 30.',
            'At node 30: 25 < 30 -> take the left branch.',
            'Arrive at 25 == target -> Found in 3 comparisons!',
          ],
        },
      },
      {
        id: 'blk-bst-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: BST Guided Search for Key = 25',
          visualizationId: 'vis-dsa-bst',
        },
      },
      {
        id: 'blk-bst-5',
        type: 'code',
        order: 5,
        data: {
          language: 'python',
          code: 'def is_valid_bst(node, low=float("-inf"), high=float("inf")) -> bool:\n    if not node:\n        return True\n    # Current node MUST lie inside ancestor bounds (low, high)\n    if not (low < node.val < high):\n        return False\n    return is_valid_bst(node.left, low, node.val) and is_valid_bst(node.right, node.val, high)',
        },
      },
      {
        id: 'blk-bst-6',
        type: 'callout',
        order: 6,
        data: {
          variant: 'warning',
          title: 'Beginner Trap: Checking Only Immediate Children!',
          text: 'Suppose root is 20, right child is 30, and 30’s left child is 15. Even though 15 < 30 looks valid locally, 15 is on 20’s RIGHT side so it breaks the BST! Always pass `(low, high)` ancestor ranges down recursion.',
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-heaps',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-heaps',
    topicId: 'topic-dsa-heaps',
    title: 'Heaps & Priority Queues: Sift-Up, Heapify & Top-K',
    slug: 'heaps-and-priority-queues',
    description:
      'Learn Priority Queues from zero—hospital ER triage analogy, why heaps live inside flat arrays with (2i+1, 2i+2) math, and Top-K streams.',
    estimatedMinutes: 24,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-heap-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Hospital ER Triage vs Regular Line' },
      },
      {
        id: 'blk-heap-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'A normal Queue serves people strictly by arrival time. A Priority Queue (implemented by a Heap) works like a hospital Emergency Room: the highest-urgency patient is ALWAYS treated next, even if they walked in last!',
            'Clever trick: a Binary Heap is conceptually a complete binary tree, yet stored inside a tiny flat array with ZERO pointers! At index `i`: Parent sits at `floor((i - 1) / 2)`, Left child at `2*i + 1`, and Right child at `2*i + 2`. In a Max-Heap, index 0 always holds the largest value for O(1) peek!',
          ],
        },
      },
      {
        id: 'blk-heap-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Push 50 Into Max-Heap [45, 30, 35, 10, 20]',
          steps: [
            'Append 50 at the end -> index 5. Heap: [45, 30, 35, 10, 20, 50].',
            'Find parent of index 5: floor((5 - 1)/2) = index 2 (value 35).',
            'Since 50 > 35, swap index 5 and 2 -> 50 climbs up to index 2!',
            'Compare with new parent index 0 (value 45): 50 > 45 -> swap! 50 becomes the new Max root in O(log N)!',
          ],
        },
      },
      {
        id: 'blk-heap-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Max-Heap Insert 50 & Sift-Up',
          visualizationId: 'vis-dsa-heap',
        },
      },
      {
        id: 'blk-heap-5',
        type: 'comparisonTable',
        order: 5,
        data: {
          headers: ['Operation', 'Time Complexity', 'Notes'],
          rows: [
            { cells: ['peek() min/max', 'O(1)', 'Read index 0 directly'] },
            { cells: ['push(val)', 'O(log N)', 'Append at end & sift-up'] },
            { cells: ['pop()', 'O(log N)', 'Move last item to root & sift-down'] },
            { cells: ['heapify(array)', 'O(N)', 'Bottom-up Floyd algorithm converges to linear time'] },
          ],
        },
      },
      {
        id: 'blk-heap-6',
        type: 'keyTakeaways',
        order: 6,
        data: {
          items: [
            'Counter-intuitive rule: to find the K LARGEST elements, use a MIN-Heap of size K and kick out the smallest!',
            'Heaps do NOT sort the whole array — they only guarantee the min/max at root and parent >= child order.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-graph-bfs',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-graphs',
    topicId: 'topic-dsa-graphs',
    title: 'Graphs, BFS Shortest Paths, DFS & Topological Sort',
    slug: 'graph-traversal-bfs-dfs',
    description:
      'Learn Graphs from zero—Google Maps & social network analogy, Adjacency Lists, ripple-wave BFS shortest path, DFS, and cycle safety.',
    estimatedMinutes: 28,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-gr-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Cities & Roads (Nodes + Edges)' },
      },
      {
        id: 'blk-gr-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Think of Google Maps or Instagram followers: cities/users are Vertices (Nodes), and roads/follows are Edges connecting them. Unlike a tree, graphs can have loops (cycles) and multiple paths between two places!',
            'To explore a graph safely without walking in circles forever, maintain a `seen` (visited) Set. Breadth-First Search (BFS) uses a Queue to expand outward like ripples on water (all 1-hop neighbors first, then 2-hop, then 3-hop) — guaranteeing the shortest hop path!',
          ],
        },
      },
      {
        id: 'blk-gr-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'Dry Run: Shortest Hops From A to F Using BFS Queue',
          steps: [
            'Mark A as visited (distance 0) and enqueue [A].',
            'Dequeue A: discover unvisited neighbors B (d=1) and C (d=1). Queue: [B, C].',
            'Dequeue B: discover D (d=2) and E (d=2). Queue: [C, D, E].',
            'Dequeue C: neighbor E is ALREADY in seen -> skip so we never double-visit!',
            'Dequeue D: discover target F at d=3! Shortest path A -> B -> D -> F takes 3 hops.',
          ],
        },
      },
      {
        id: 'blk-gr-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: Complete 6-Node Graph BFS with Queue State',
          visualizationId: 'vis-graph-bfs',
        },
      },
      {
        id: 'blk-gr-5',
        type: 'code',
        order: 5,
        data: {
          language: 'python',
          code: 'from collections import deque\n\ndef bfs(start, adj):\n    q = deque([start])\n    seen = {start}       # Mark visited IMMEDIATELY on enqueue!\n    dist = {start: 0}\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if v not in seen:\n                seen.add(v)\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return dist',
        },
      },
      {
        id: 'blk-gr-6',
        type: 'comparisonTable',
        order: 6,
        data: {
          headers: ['Algorithm', 'Graph Type', 'Time', 'Primary Purpose'],
          rows: [
            { cells: ['BFS', 'Unweighted', 'O(V + E)', 'Shortest path by hop count, level exploration'] },
            { cells: ['DFS', 'Directed / Undirected', 'O(V + E)', 'Connected components, cycle detection, topological DFS'] },
            { cells: ['Kahn Topological Sort', 'DAG (Directed Acyclic)', 'O(V + E)', 'Course prerequisites, build dependencies'] },
            { cells: ['Dijkstra', 'Non-negative weights', 'O((V+E) log V)', 'Shortest weighted road distance with Min-Heap'] },
          ],
        },
      },
      {
        id: 'blk-gr-7',
        type: 'practiceProblem',
        order: 7,
        data: {
          title: 'Practice Problem: Shortest Path via BFS',
          problemSlug: 'bfs-shortest-path',
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-greedy',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-greedy',
    topicId: 'topic-dsa-greedy',
    title: 'Greedy Choice Property & Interval Scheduling',
    slug: 'greedy-algorithms',
    description:
      'Understand Greedy thinking from zero—why grabbing the earliest-ending meeting works, and a counterexample showing when Greedy fails.',
    estimatedMinutes: 20,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-grd-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: When Does Grabbing the Best Now Win Globally?' },
      },
      {
        id: 'blk-grd-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'Suppose you have 5 meetings today and want to attend as many non-overlapping meetings as possible. Should you pick the shortest meeting or the earliest-starting meeting? Neither! Picking the meeting that ENDS EARLIEST frees up your calendar as early as possible for every meeting after it.',
            'Greedy algorithms sort choices smartly first, then take one straight O(N) pass making the locally best choice without ever backtracking.',
          ],
        },
      },
      {
        id: 'blk-grd-3',
        type: 'visualization',
        order: 3,
        data: {
          title: 'Interactive Trace: Activity Selection by Earliest Finish Time',
          visualizationId: 'vis-dsa-greedy',
        },
      },
      {
        id: 'blk-grd-4',
        type: 'callout',
        order: 4,
        data: {
          variant: 'warning',
          title: 'Critical Check: Greedy Does NOT Always Work!',
          text: 'For Coin Change with coins [1, 3, 4] making target 6: Greedy picks 4 + 1 + 1 (3 coins), whereas optimal is 3 + 3 (2 coins)! Always test a counterexample — if local choice can block better combos, switch to Dynamic Programming.',
        },
      },
      {
        id: 'blk-grd-5',
        type: 'code',
        order: 5,
        data: {
          language: 'javascript',
          code: 'function maxNonOverlapping(intervals) {\n  // Sort strictly by END time ascending\n  intervals.sort((a, b) => a[1] - b[1]);\n  let count = 0;\n  let lastEnd = -Infinity;\n  for (const [start, end] of intervals) {\n    if (start >= lastEnd) {\n      count++;\n      lastEnd = end;\n    }\n  }\n  return count;\n}',
        },
      },
      {
        id: 'blk-grd-6',
        type: 'practiceProblem',
        order: 6,
        data: {
          title: 'Practice Problem: Merge Intervals',
          problemSlug: 'merge-intervals',
        },
      },
    ],
  },
  {
    id: 'lesson-dp-intro',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-dp',
    topicId: 'topic-dsa-dp',
    title: 'Dynamic Programming: Memoization, Tabulation & Knapsack',
    slug: 'dynamic-programming-fundamentals',
    description:
      'Demystify Dynamic Programming from zero—"remembering answers you already solved" vs naive recursion, 0/1 Knapsack intuition, and 2D tables.',
    estimatedMinutes: 30,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-dp-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: DP Is Just Recursion With a Notebook!' },
      },
      {
        id: 'blk-dp-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'If someone asks "What is 1+1+1+1+1?" you count to 5. Then they write "+1" on the end and ask "Now what is it?" You immediately answer "6" because you REMEMBERED 5 — you did not recount from zero!',
            'That is literally Dynamic Programming (DP): solve each subproblem ONCE, save its answer in a table or map (`memo`), and reuse it instead of repeating exponential recursive trees. Whenever a problem asks for "maximum/minimum value" or "number of ways" and choices overlap, DP turns O(2^N) into O(N * W)!',
          ],
        },
      },
      {
        id: 'blk-dp-3',
        type: 'stepByStep',
        order: 3,
        data: {
          title: 'The 4-Step DP Recipe for Beginners',
          steps: [
            '1. Define State in plain English: e.g. `dp[i][w]` = best total value using first `i` items with bag limit `w`.',
            '2. Write the Pick-vs-Skip choice: either SKIP item i (`dp[i-1][w]`) OR TAKE item i if it fits (`value[i] + dp[i-1][w - weight[i]]`), and take `max(...)`.',
            '3. Fill Base Cases: 0 items or 0 bag capacity always gives value 0.',
            '4. Loop row by row left to right (Tabulation) so every sub-answer is already ready before you need it.',
          ],
        },
      },
      {
        id: 'blk-dp-4',
        type: 'visualization',
        order: 4,
        data: {
          title: 'Interactive Trace: 0/1 Knapsack 2D DP Table Fill',
          visualizationId: 'vis-dp-table',
        },
      },
      {
        id: 'blk-dp-5',
        type: 'code',
        order: 5,
        data: {
          language: 'python',
          code: 'def knapsack(weights: list[int], values: list[int], cap: int) -> int:\n    n = len(weights)\n    dp = [[0] * (cap + 1) for _ in range(n + 1)]\n    for i in range(1, n + 1):\n        w_i, v_i = weights[i - 1], values[i - 1]\n        for w in range(1, cap + 1):\n            dp[i][w] = dp[i - 1][w]  # Option 1: Skip item i\n            if w >= w_i:\n                dp[i][w] = max(dp[i][w], v_i + dp[i - 1][w - w_i])  # Option 2: Take item i\n    return dp[n][cap]',
        },
      },
      {
        id: 'blk-dp-6',
        type: 'practiceProblem',
        order: 6,
        data: {
          title: 'Practice Problem: Climbing Stairs',
          problemSlug: 'climbing-stairs',
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-tries',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-tries',
    topicId: 'topic-dsa-tries',
    title: 'Tries (Prefix Trees): Dictionary Lookup & Autocomplete',
    slug: 'tries-prefix-trees',
    description:
      'Understand Prefix Trees from zero—why search-bar autocomplete uses Tries instead of Hash Maps, step-by-step word insertion, and code.',
    estimatedMinutes: 20,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-trie-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: How Search Bar Autocomplete Works Instantly' },
      },
      {
        id: 'blk-trie-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            'When you type "ca" into a search bar, how does it suggest "cat", "car", and "cart" in milliseconds across millions of words? A HashSet can check whether exact word "ca" exists, but cannot jump straight to all words STARTING with "ca"!',
            'A Trie (pronounced "try") stores words character by character along a tree path: "cat" and "car" SHARE the exact same path `root -> c -> a`, only branching at `t` vs `r`! Each node keeps a tiny `isEnd` flag telling us whether a complete dictionary word ends here.',
          ],
        },
      },
      {
        id: 'blk-trie-3',
        type: 'visualization',
        order: 3,
        data: {
          title: 'Interactive Trace: Inserting "cat" & Sharing Prefix "ca" for "car"',
          visualizationId: 'vis-dsa-trie',
        },
      },
      {
        id: 'blk-trie-4',
        type: 'code',
        order: 4,
        data: {
          language: 'java',
          code: 'class TrieNode {\n  TrieNode[] next = new TrieNode[26];\n  boolean isEnd = false; // Marks whether a complete word ends here\n}\nvoid insert(TrieNode root, String word) {\n  TrieNode cur = root;\n  for (char c : word.toCharArray()) {\n    int idx = c - \'a\';\n    if (cur.next[idx] == null) cur.next[idx] = new TrieNode();\n    cur = cur.next[idx];\n  }\n  cur.isEnd = true;\n}',
        },
      },
      {
        id: 'blk-trie-5',
        type: 'keyTakeaways',
        order: 5,
        data: {
          items: [
            'Insert, search, and startsWith all run in O(L) where L is word length — independent of dictionary size!',
            'Always set `cur.isEnd = true` at the final character so prefixes like "ca" are not mistaken for full words unless inserted.',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-dsa-advanced',
    courseId: 'course-dsa-roadmap',
    moduleId: 'mod-dsa-advanced',
    topicId: 'topic-dsa-advanced',
    title: 'Disjoint Set Union (Union-Find) & Segment Trees',
    slug: 'union-find-and-segment-trees',
    description:
      'Demystify advanced interview structures—Friend Groups (Union-Find with path compression) and Mutable Range Sum queries (Segment Trees).',
    estimatedMinutes: 26,
    displayOrder: 1,
    status: 'published',
    version: 1,
    contentBlocks: [
      {
        id: 'blk-adv-1',
        type: 'heading',
        order: 1,
        data: { text: '1. From Zero: Two Superpowers for Dynamic Queries' },
      },
      {
        id: 'blk-adv-2',
        type: 'richText',
        order: 2,
        data: {
          paragraphs: [
            '**Disjoint Set Union (Union-Find)** answers "Are Alice and Bob in the same friend circle?" in virtually O(1) time even while new friendships keep forming! Every group elects one team leader (`parent[x]`). Path Compression flattens everyone to point straight at their team leader on `find()`, and Union by Size attaches the smaller group under the bigger leader.',
            '**Segment Trees** solve a classic array limitation: Prefix Sums answer Range Sum `[L..R]` in O(1), but if you UPDATE one number `arr[i] = val`, you must rebuild O(N) prefix sums! A Segment Tree caches sums of halves `[0..3]`, `[0..1]`, `[2..3]` in a binary tree so BOTH updates and range queries finish in O(log N)!',
          ],
        },
      },
      {
        id: 'blk-adv-3',
        type: 'visualization',
        order: 3,
        data: {
          title: 'Interactive Trace: Segment Tree Range Sum Query [1..3]',
          visualizationId: 'vis-dsa-segment-tree',
        },
      },
      {
        id: 'blk-adv-4',
        type: 'code',
        order: 4,
        data: {
          language: 'cpp',
          code: 'int find(int x, vector<int>& parent) {\n  // Path Compression: flatten directly to the root leader!\n  return parent[x] == x ? x : parent[x] = find(parent[x], parent);\n}\nbool unite(int a, int b, vector<int>& parent, vector<int>& sz) {\n  a = find(a, parent); b = find(b, parent);\n  if (a == b) return false; // Already connected (cycle detected!)\n  if (sz[a] < sz[b]) swap(a, b);\n  parent[b] = a;\n  sz[a] += sz[b];\n  return true;\n}',
        },
      },
      {
        id: 'blk-adv-5',
        type: 'keyTakeaways',
        order: 5,
        data: {
          items: [
            'Use Union-Find for dynamic connectivity, Kruskal’s MST, and undirected cycle detection in O(alpha(N)).',
            'Use Segment Trees whenever a problem mixes BOTH frequent array updates AND range queries (sum/min/max).',
          ],
        },
      },
    ],
  },
];

export const DSA_NONLINEAR_VISUALIZATIONS: Omit<Visualization, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'vis-dsa-tree-dfs',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-trees',
    lessonId: 'lesson-dsa-trees',
    title: 'Binary Tree Preorder DFS Traversal',
    rendererType: 'tree',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'function preorder(node) {\n  if (!node) return;\n  visit(node);\n  preorder(node.left);\n  preorder(node.right);\n}',
    initialState: {
      nodes: [
        { id: 'n1', label: '1', x: 340, y: 45 },
        { id: 'n2', label: '2', x: 185, y: 145 },
        { id: 'n3', label: '3', x: 495, y: 145 },
        { id: 'n4', label: '4', x: 105, y: 265 },
        { id: 'n5', label: '5', x: 265, y: 265 },
        { id: 'n6', label: '6', x: 415, y: 265 },
        { id: 'n7', label: '7', x: 575, y: 265 },
      ],
      edges: [
        { id: 't12', from: 'n1', to: 'n2' },
        { id: 't13', from: 'n1', to: 'n3' },
        { id: 't24', from: 'n2', to: 'n4' },
        { id: 't25', from: 'n2', to: 'n5' },
        { id: 't36', from: 'n3', to: 'n6' },
        { id: 't37', from: 'n3', to: 'n7' },
      ],
      auxLabel: 'Preorder Output',
      auxItems: [],
    },
    events: [
      { id: 'tr-1', type: 'visitNode', codeLine: 3, payload: { nodeId: 'n1', badge: '#1', auxItems: ['1'] }, explanation: 'Visit root 1 first before descending left.' },
      { id: 'tr-2', type: 'highlightEdge', codeLine: 4, payload: { edgeIds: ['t12'], nodeIds: ['n2'], auxItems: ['1', '2'] }, explanation: 'Go left -> visit node 2.' },
      { id: 'tr-3', type: 'highlightEdge', codeLine: 4, payload: { edgeIds: ['t24'], nodeIds: ['n4'], auxItems: ['1', '2', '4'] }, explanation: 'Go left -> visit leaf 4 (left/right null, backtrack).' },
      { id: 'tr-4', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['t25'], nodeIds: ['n5'], auxItems: ['1', '2', '4', '5'] }, explanation: 'Back at 2, go right -> visit leaf 5.' },
      { id: 'tr-5', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['t13'], nodeIds: ['n3'], auxItems: ['1', '2', '4', '5', '3'] }, explanation: 'Left subtree of 1 finished -> go right to 3.' },
      { id: 'tr-6', type: 'highlightEdge', codeLine: 4, payload: { edgeIds: ['t36'], nodeIds: ['n6'], auxItems: ['1', '2', '4', '5', '3', '6'] }, explanation: 'Go left of 3 -> visit leaf 6.' },
      { id: 'tr-7', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['t37'], nodeIds: ['n7'], auxItems: ['1', '2', '4', '5', '3', '6', '7'] }, explanation: 'Go right of 3 -> visit leaf 7. Complete order: [1,2,4,5,3,6,7].' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-bst',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-bst',
    lessonId: 'lesson-dsa-bst',
    title: 'BST Search Path for Key = 25',
    rendererType: 'tree',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'while curr:\n  if target == curr.val: return curr\n  curr = curr.left if target < curr.val else curr.right',
    initialState: {
      nodes: [
        { id: 'b20', label: '20', x: 340, y: 45 },
        { id: 'b10', label: '10', x: 185, y: 145 },
        { id: 'b30', label: '30', x: 495, y: 145 },
        { id: 'b5', label: '5', x: 105, y: 265 },
        { id: 'b15', label: '15', x: 265, y: 265 },
        { id: 'b25', label: '25', x: 415, y: 265 },
        { id: 'b40', label: '40', x: 575, y: 265 },
      ],
      edges: [
        { id: 'be1', from: 'b20', to: 'b10', weight: '<20' },
        { id: 'be2', from: 'b20', to: 'b30', weight: '>20' },
        { id: 'be3', from: 'b10', to: 'b5' },
        { id: 'be4', from: 'b10', to: 'b15' },
        { id: 'be5', from: 'b30', to: 'b25', weight: '<30' },
        { id: 'be6', from: 'b30', to: 'b40', weight: '>30' },
      ],
      auxLabel: 'Decision Trail',
      auxItems: ['target = 25'],
    },
    events: [
      { id: 'bst-1', type: 'visitNode', codeLine: 1, payload: { nodeId: 'b20', badge: '25>20', auxItems: ['at 20: 25 > 20'] }, explanation: 'Start at root 20. Since 25 > 20, discard entire left subtree!' },
      { id: 'bst-2', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['be2'], nodeIds: ['b30'], auxItems: ['at 20 -> R', 'at 30: 25 < 30'] }, explanation: 'Move right to node 30. Compare 25 < 30 -> take left child.' },
      { id: 'bst-3', type: 'highlightEdge', codeLine: 2, payload: { edgeIds: ['be5'], nodeIds: ['b25'], auxItems: ['20 -> 30 -> 25 (FOUND)'] }, explanation: 'Arrive at node 25 == target! Found in 3 O(h) steps.' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-heap',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-heaps',
    lessonId: 'lesson-dsa-heaps',
    title: 'Max-Heap Push(50) & Sift-Up',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'heap.push(val);\nlet i = heap.length - 1;\nwhile (i > 0) {\n  const p = (i - 1) >> 1;\n  if (heap[p] >= heap[i]) break;\n  swap(heap, p, i); i = p;\n}',
    initialState: { items: [45, 30, 35, 10, 20] },
    events: [
      { id: 'hp-1', type: 'push', codeLine: 1, payload: { value: 50, pointers: { i: 5 }, metrics: { rule: 'parent(5)=2' } }, explanation: 'Append 50 at index 5. parent = floor((5 - 1) / 2) = index 2 (value 35).' },
      { id: 'hp-2', type: 'compare', indices: [2, 5], codeLine: 5, payload: { pointers: { p: 2, i: 5 } }, explanation: 'Compare parent heap[2]=35 with child heap[5]=50. 50 > 35 violates Max-Heap!' },
      { id: 'hp-3', type: 'swap', indices: [2, 5], codeLine: 6, payload: { pointers: { i: 2 }, metrics: { rule: 'parent(2)=0' } }, explanation: 'Sift-Up swap(2, 5) -> 50 moves to index 2. New parent is index 0 (45).' },
      { id: 'hp-4', type: 'compare', indices: [0, 2], codeLine: 5, payload: { pointers: { p: 0, i: 2 } }, explanation: 'Compare root heap[0]=45 with heap[2]=50. 50 > 45 -> must swap again!' },
      { id: 'hp-5', type: 'swap', indices: [0, 2], codeLine: 6, payload: { pointers: { i: 0 } }, explanation: 'Sift-Up swap(0, 2) -> 50 becomes new Max-Heap root at index 0!' },
      { id: 'hp-6', type: 'markSorted', indices: [0], codeLine: 3, payload: { pointers: { max: 0 }, metrics: { max: 50, size: 6 } }, explanation: 'i == 0 terminates loop. Max-Heap property restored: [50, 30, 45, 10, 20, 35].' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-graph-bfs',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-graphs',
    lessonId: 'lesson-graph-bfs',
    title: '6-Node Graph Breadth-First Search with Queue',
    rendererType: 'graph',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'q = deque(["A"]); seen = {"A"}\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if v not in seen: seen.add(v); q.append(v)',
    initialState: {
      nodes: [
        { id: 'A', label: 'A', x: 90, y: 170 },
        { id: 'B', label: 'B', x: 250, y: 80 },
        { id: 'C', label: 'C', x: 250, y: 260 },
        { id: 'D', label: 'D', x: 430, y: 80 },
        { id: 'E', label: 'E', x: 430, y: 260 },
        { id: 'F', label: 'F', x: 585, y: 170 },
      ],
      edges: [
        { id: 'e-ab', from: 'A', to: 'B' },
        { id: 'e-ac', from: 'A', to: 'C' },
        { id: 'e-bd', from: 'B', to: 'D' },
        { id: 'e-ce', from: 'C', to: 'E' },
        { id: 'e-be', from: 'B', to: 'E' },
        { id: 'e-df', from: 'D', to: 'F' },
        { id: 'e-ef', from: 'E', to: 'F' },
      ],
      auxLabel: 'BFS Queue',
      auxItems: ['A (dist 0)'],
    },
    events: [
      { id: 'bfs-1', type: 'visitNode', codeLine: 3, payload: { nodeId: 'A', badge: 'd=0', auxItems: ['(popping A)'] }, explanation: 'Dequeue A (distance 0) and inspect neighbors B and C.' },
      { id: 'bfs-2', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['e-ab', 'e-ac'], nodeIds: ['B', 'C'], auxItems: ['B (d=1)', 'C (d=1)'] }, explanation: 'Discover B and C at hop distance 1; enqueue both.' },
      { id: 'bfs-3', type: 'visitNode', codeLine: 3, payload: { nodeId: 'B', badge: 'd=1', auxItems: ['C (d=1)'] }, explanation: 'Dequeue B (d=1). Explore unvisited neighbors D and E.' },
      { id: 'bfs-4', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['e-bd', 'e-be'], nodeIds: ['D', 'E'], auxItems: ['C (d=1)', 'D (d=2)', 'E (d=2)'] }, explanation: 'Discover D and E via B at distance 2.' },
      { id: 'bfs-5', type: 'visitNode', codeLine: 4, payload: { nodeId: 'C', badge: 'd=1', auxItems: ['D (d=2)', 'E (d=2)'] }, explanation: 'Dequeue C (d=1). Neighbor E is already in seen -> skip!' },
      { id: 'bfs-6', type: 'visitNode', codeLine: 3, payload: { nodeId: 'D', badge: 'd=2', auxItems: ['E (d=2)'] }, explanation: 'Dequeue D (d=2) and discover final target F at distance 3.' },
      { id: 'bfs-7', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['e-df'], nodeIds: ['F'], auxItems: ['E (d=2)', 'F (d=3)'] }, explanation: 'Enqueue F (d=3) -> shortest path A -> B -> D -> F found!' },
      { id: 'bfs-8', type: 'visitNode', codeLine: 2, payload: { nodeId: 'F', badge: 'd=3', auxItems: [] }, explanation: 'Queue drains after processing E and F. All shortest paths computed in O(V+E).' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-greedy',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-greedy',
    lessonId: 'lesson-dsa-greedy',
    title: 'Greedy Interval Scheduling (Earliest End Time)',
    rendererType: 'array',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'sorted.sort((a, b) => a.end - b.end);\nif (interval.start >= lastEnd) { pick(interval); lastEnd = interval.end; }',
    initialState: { items: ['[1,2]', '[2,4]', '[1,6]', '[4,7]', '[5,9]'] },
    events: [
      { id: 'gd-1', type: 'markSorted', indices: [0], codeLine: 2, payload: { pointers: { pick: 0 }, metrics: { picked: 1, lastEnd: 2 } }, explanation: 'Intervals pre-sorted by end time. Pick [1,2]: start 1 >= -inf, lastEnd = 2.' },
      { id: 'gd-2', type: 'markSorted', indices: [1], codeLine: 2, payload: { pointers: { pick: 1 }, metrics: { picked: 2, lastEnd: 4 } }, explanation: 'Check [2,4]: start 2 >= lastEnd(2) -> PICK! Update lastEnd = 4.' },
      { id: 'gd-3', type: 'compare', indices: [2], codeLine: 2, payload: { pointers: { skip: 2 }, metrics: { picked: 2, lastEnd: 4 } }, explanation: 'Check [1,6]: start 1 < lastEnd(4) -> OVERLAPS, skip!' },
      { id: 'gd-4', type: 'markSorted', indices: [3], codeLine: 2, payload: { pointers: { pick: 3 }, metrics: { picked: 3, lastEnd: 7 } }, explanation: 'Check [4,7]: start 4 >= lastEnd(4) -> PICK! Update lastEnd = 7.' },
      { id: 'gd-5', type: 'compare', indices: [4], codeLine: 2, payload: { pointers: { skip: 4 }, metrics: { picked: 3, lastEnd: 7 } }, explanation: 'Check [5,9]: start 5 < lastEnd(7) -> OVERLAPS, skip! Maximum = 3 meetings.' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dp-table',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-dp',
    lessonId: 'lesson-dp-intro',
    title: '0/1 Knapsack Bottom-Up DP Table (cap=4)',
    rendererType: 'dp-table',
    schemaVersion: 1,
    codeLanguage: 'python',
    codeSnippet:
      'dp[i][w] = dp[i - 1][w]\nif w >= wt:\n    dp[i][w] = max(dp[i][w], val + dp[i - 1][w - wt])',
    initialState: {
      grid: [
        { cells: ['wt\\cap', 0, 1, 2, 3, 4] },
        { cells: ['0 items', 0, 0, 0, 0, 0] },
        { cells: ['(w1,v15)', 0, 0, 0, 0, 0] },
        { cells: ['(w3,v20)', 0, 0, 0, 0, 0] },
        { cells: ['(w4,v30)', 0, 0, 0, 0, 0] },
      ],
    },
    events: [
      { id: 'dp-1', type: 'setCell', codeLine: 3, payload: { row: 2, col: 2, value: 15 }, explanation: 'Item 1 (wt=1, val=15) fits in cap=1 -> max value = 15.' },
      { id: 'dp-2', type: 'setCell', codeLine: 3, payload: { row: 2, col: 4, value: 15 }, explanation: 'With only Item 1 available, capacities 2..4 also achieve max 15.' },
      { id: 'dp-3', type: 'setCell', codeLine: 3, payload: { row: 2, col: 5, value: 15 }, explanation: 'Row 1 cap=4 is 15.' },
      { id: 'dp-4', type: 'setCell', codeLine: 1, payload: { row: 3, col: 2, value: 15 }, explanation: 'Item 2 (wt=3, val=20) too heavy for cap=1 -> inherit 15 from above.' },
      { id: 'dp-5', type: 'setCell', codeLine: 3, payload: { row: 3, col: 4, value: 20 }, explanation: 'At cap=3: max(15, 20 + dp[1][0]) = 20.' },
      { id: 'dp-6', type: 'setCell', codeLine: 3, payload: { row: 3, col: 5, value: 35 }, explanation: 'At cap=4: pick Item 2 (20) + dp[1][cap=1]=15 -> 35!' },
      { id: 'dp-7', type: 'setCell', codeLine: 1, payload: { row: 4, col: 4, value: 20 }, explanation: 'Item 3 (wt=4, val=30) cannot fit in cap=3 -> keep 20.' },
      { id: 'dp-8', type: 'setCell', codeLine: 3, payload: { row: 4, col: 5, value: 35 }, explanation: 'At cap=4: max(keep=35, take=30+0) = 35. Optimal value = 35!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-trie',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-tries',
    lessonId: 'lesson-dsa-tries',
    title: 'Trie Prefix Sharing: "cat" & "car"',
    rendererType: 'tree',
    schemaVersion: 1,
    codeLanguage: 'javascript',
    codeSnippet:
      'let cur = root;\nfor (const ch of word) {\n  cur = cur.next[ch] ??= new Node();\n}\ncur.isWord = true;',
    initialState: {
      nodes: [
        { id: 'root', label: '*', x: 340, y: 45 },
        { id: 'c', label: 'c', x: 340, y: 125 },
        { id: 'a', label: 'a', x: 340, y: 205 },
        { id: 't', label: 't$', x: 220, y: 290 },
        { id: 'r', label: 'r$', x: 460, y: 290 },
      ],
      edges: [
        { id: 'tc', from: 'root', to: 'c' },
        { id: 'ca', from: 'c', to: 'a' },
        { id: 'at', from: 'a', to: 't' },
        { id: 'ar', from: 'a', to: 'r' },
      ],
      auxLabel: 'Current Operation',
      auxItems: ['insert("cat") & insert("car")'],
    },
    events: [
      { id: 'tri-1', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['tc'], nodeIds: ['c'], auxItems: ['prefix: c'] }, explanation: 'Insert "cat": traverse/create edge "c" from root *.' },
      { id: 'tri-2', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['ca'], nodeIds: ['a'], auxItems: ['prefix: ca'] }, explanation: 'Advance from "c" along "a".' },
      { id: 'tri-3', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['at'], nodeIds: ['t'], auxItems: ['stored "cat" ($)'] }, explanation: 'Create leaf "t" and mark terminal isWord = true.' },
      { id: 'tri-4', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['tc', 'ca'], nodeIds: ['c', 'a'], auxItems: ['reuse "ca" for "car"'] }, explanation: 'Insert "car": reuse existing "c -> a" prefix instead of duplicating nodes!' },
      { id: 'tri-5', type: 'highlightEdge', codeLine: 5, payload: { edgeIds: ['ar'], nodeIds: ['r'], auxItems: ['stored "car" ($)', 'autocomplete("ca") -> cat, car'] }, explanation: 'Branch only at "r" and mark isWord = true. Autocomplete("ca") returns [cat, car]!' },
    ],
    status: 'published',
    version: 1,
  },
  {
    id: 'vis-dsa-segment-tree',
    courseId: 'course-dsa-roadmap',
    topicId: 'topic-dsa-advanced',
    lessonId: 'lesson-dsa-advanced',
    title: 'Segment Tree Range Sum Query [1..3]',
    rendererType: 'tree',
    schemaVersion: 1,
    codeLanguage: 'cpp',
    codeSnippet:
      'int query(int node, int l, int r, int ql, int qr) {\n  if (qr < l || r < ql) return 0;\n  if (ql <= l && r <= qr) return tree[node];\n  int m = (l + r) / 2;\n  return query(2*node, l, m, ql, qr) + query(2*node+1, m+1, r, ql, qr);\n}',
    initialState: {
      nodes: [
        { id: 's03', label: '16', x: 340, y: 45 },
        { id: 's01', label: '6', x: 185, y: 145 },
        { id: 's23', label: '10', x: 495, y: 145 },
        { id: 's0', label: '2', x: 105, y: 265 },
        { id: 's1', label: '4', x: 265, y: 265 },
        { id: 's2', label: '3', x: 415, y: 265 },
        { id: 's3', label: '7', x: 575, y: 265 },
      ],
      edges: [
        { id: 'se1', from: 's03', to: 's01', weight: '[0..1]' },
        { id: 'se2', from: 's03', to: 's23', weight: '[2..3]' },
        { id: 'se3', from: 's01', to: 's0', weight: '[0]' },
        { id: 'se4', from: 's01', to: 's1', weight: '[1]' },
        { id: 'se5', from: 's23', to: 's2', weight: '[2]' },
        { id: 'se6', from: 's23', to: 's3', weight: '[3]' },
      ],
      auxLabel: 'Range Sum [1..3] on [2, 4, 3, 7]',
      auxItems: ['sum = 0'],
    },
    events: [
      { id: 'seg-1', type: 'visitNode', codeLine: 4, payload: { nodeId: 's03', auxItems: ['[0..3] partial overlap -> split'] }, explanation: 'Root [0..3] partially overlaps [1..3]; recurse into left [0..1] and right [2..3].' },
      { id: 'seg-2', type: 'highlightEdge', codeLine: 2, payload: { edgeIds: ['se1', 'se3'], nodeIds: ['s0'], auxItems: ['[0] outside -> 0'] }, explanation: 'Leaf [0] is outside [1..3] -> returns identity 0.' },
      { id: 'seg-3', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['se4'], nodeIds: ['s1'], badge: '+4', auxItems: ['[1] inside -> +4'] }, explanation: 'Leaf [1] lies inside [1..3] -> contributes 4!' },
      { id: 'seg-4', type: 'highlightEdge', codeLine: 3, payload: { edgeIds: ['se2'], nodeIds: ['s23'], badge: '+10', auxItems: ['+4', '[2..3] TOTAL overlap -> +10'] }, explanation: 'Node [2..3] is COMPLETELY inside [1..3]! Return cached 10 directly without visiting leaves!' },
      { id: 'seg-5', type: 'visitNode', codeLine: 5, payload: { nodeId: 's03', auxItems: ['4 + 10 = 14'] }, explanation: 'Combine answers: 4 + 10 = 14 in O(log N)!' },
    ],
    status: 'published',
    version: 1,
  },
];
