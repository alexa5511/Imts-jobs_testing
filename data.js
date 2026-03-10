const jobs = [
    { title: "Senior Frontend Engineer", company: "Aether AI", location: "Remote", salary: "$140k - $180k", tags: ["React", "TypeScript", "Tailwind"], posted: "2d ago" },
    { title: "System Architect", company: "Nebula Core", location: "New York", salary: "$190k - $240k", tags: ["C++", "Rust", "Distributed Systems"], posted: "5h ago" },
    { title: "Full Stack Developer", company: "Echo Logic", location: "Austin, TX", salary: "$130k - $170k", tags: ["Node.js", "Next.js", "Postgres"], posted: "1d ago" },
    { title: "AI Researcher", company: "DeepMind Clone", location: "London", salary: "$150k - $200k", tags: ["Python", "PyTorch", "NLP"], posted: "3d ago" },
    { title: "Mobile Developer", company: "SwiftWave", location: "Hybrid", salary: "$110k - $150k", tags: ["React Native", "Firebase"], posted: "4d ago" },
    { title: "Cloud Security Lead", company: "Fortress", location: "Washington DC", salary: "$180k - $230k", tags: ["AWS", "Terraform", "Security"], posted: "6h ago" }
];

const companies = [
    {
        name: "Google",
        process: "3 Technical + 1 HR (Googliness)",
        eligibility: "60%+ or CGPA 7.0+ (No Backlogs)",
        pattern: "DP, Graphs, and System Design focus",
        syllabus: ["Arrays & Strings", "Complexity Analysis", "Sorting/Searching", "Dynamic Programming", "Graph Theory", "Behavioral (Googliness)"]
    },
    {
        name: "Amazon",
        process: "2 OA + 3 Tech (SDE 1)",
        eligibility: "BS/MS in CS or related",
        pattern: "Leadership Principles (LP) & Coding",
        syllabus: ["Object Oriented Design (LLD)", "Leadership Principles", "Hashing/Heaps", "Binary Trees", "Priority Queues"]
    },
    {
        name: "Microsoft",
        process: "OA + 3 Virtual Onsite",
        eligibility: "CGPA 7.5+",
        pattern: "DS Foundations & Logic",
        syllabus: ["Linked Lists", "Recursion", "Tries", "Bit Manipulation", "Operating Systems", "Networking"]
    },
    {
        name: "Netflix",
        process: "Culture Fit + 3 Technical",
        eligibility: "High Seniority Preferred",
        pattern: "System Architecture & Performance",
        syllabus: ["Distributed Systems", "Caching", "Load Balancing", "Microservices", "Culture Deck understanding"]
    }
];

const dsaTopics = [
    { name: "Arrays & Hashing", count: 15, status: "Solved", problems: ["Two Sum", "Anagram", "Contains Duplicate"] },
    { name: "Two Pointers", count: 10, status: "Solved", problems: ["Valid Palindrome", "3Sum", "Container with Water"] },
    { name: "Linked Lists", count: 12, status: "In Progress", problems: ["Reverse List", "Merge Lists", "Cycle Detection"] },
    { name: "Binary Search", count: 12, status: "To Do", problems: ["Search Matrix", "Koko Eating", "Rotated Array"] },
    { name: "Trees", count: 20, status: "To Do", problems: ["Invert Tree", "LCA", "Diameter"] },
    { name: "Graphs", count: 18, status: "To Do", problems: ["Islands", "Course Schedule", "Clone Graph"] },
    { name: "Dynamic Programming", count: 25, status: "To Do", problems: ["Climbing Stairs", "House Robber", "LCS"] }
];

const prepNotes = [
    { category: "Aptitude", topics: ["Profit & Loss", "Time & Work", "Probability", "Logical Syllogisms"], icon: "brain" },
    { category: "Technical", topics: ["OS Scheduling", "DBMS Normalization", "Computer Networks", "OOPs Concepts"], icon: "terminal" },
    { category: "HR Interview", topics: ["Introduction Strategies", "STARR Method", "Salary Negotiation", "Handling Conflicts"], icon: "users" }
];
