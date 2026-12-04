
export const questions = [
  {
    id: 1,
    category: "JavaScript",
    difficulty: "Beginner",
    question: "Which keyword declares a block-scoped variable?",
    options: ["var", "let", "function", "global"],
    answer: "let",
    explanation: "The let keyword declares a variable that is limited to its block scope."
  },
  {
    id: 2,
    category: "JavaScript",
    difficulty: "Intermediate",
    question: "What does === check in JavaScript?",
    options: [
      "Only value",
      "Only type",
      "Value and type",
      "Variable name"
    ],
    answer: "Value and type",
    explanation: "Strict equality checks both the value and data type without implicit type conversion."
  },
  {
    id: 3,
    category: "React",
    difficulty: "Beginner",
    question: "What is JSX?",
    options: [
      "Database language",
      "JavaScript XML syntax",
      "Backend framework",
      "CSS library"
    ],
    answer: "JavaScript XML syntax",
    explanation: "JSX allows developers to write HTML-like syntax inside JavaScript."
  },
  {
    id: 4,
    category: "React",
    difficulty: "Intermediate",
    question: "Which React hook manages component state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
    explanation: "useState creates and manages state in a functional component."
  },
  {
    id: 5,
    category: "Node.js",
    difficulty: "Beginner",
    question: "Node.js is built on which JavaScript engine?",
    options: ["SpiderMonkey", "V8", "Java Engine", "Chakra"],
    answer: "V8",
    explanation: "Node.js uses Google's V8 JavaScript engine."
  },
  {
    id: 6,
    category: "Express.js",
    difficulty: "Intermediate",
    question: "What is Express middleware?",
    options: [
      "A database",
      "A function in the request-response cycle",
      "A CSS framework",
      "An operating system"
    ],
    answer: "A function in the request-response cycle",
    explanation: "Middleware can inspect or modify requests and responses, and pass control using next()."
  },
  {
    id: 7,
    category: "MongoDB",
    difficulty: "Beginner",
    question: "MongoDB stores records primarily as what?",
    options: ["Rows", "Documents", "Tables", "Worksheets"],
    answer: "Documents",
    explanation: "MongoDB stores data as BSON documents inside collections."
  },
  {
    id: 8,
    category: "MongoDB",
    difficulty: "Intermediate",
    question: "Which method retrieves documents from a MongoDB collection?",
    options: ["insertOne()", "find()", "deleteOne()", "updateOne()"],
    answer: "find()",
    explanation: "The find() method retrieves documents matching a query."
  },
  {
    id: 9,
    category: "JavaScript",
    difficulty: "Advanced",
    question: "What is a closure?",
    options: [
      "A CSS selector",
      "A function with access to its lexical scope",
      "A loop",
      "A database connection"
    ],
    answer: "A function with access to its lexical scope",
    explanation: "A closure allows a function to retain access to variables from its outer lexical environment."
  },
  {
    id: 10,
    category: "React",
    difficulty: "Advanced",
    question: "Why should React list elements have stable keys?",
    options: [
      "For CSS styling",
      "To help React identify elements between renders",
      "For database storage",
      "To encrypt data"
    ],
    answer: "To help React identify elements between renders",
    explanation: "Stable keys help React reconcile list items correctly when items change."
  }
];
