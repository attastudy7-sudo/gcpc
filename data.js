/*
 * ALL site content lives here. Edit this file to change tiers, tasks, links,
 * WhatsApp group links and help text. No other file needs to change.
 *
 * Structure: tier -> steps (a week or a topic) -> tasks (one checkbox each).
 * Clicking a task's link opens it and ticks the task. The checkbox can still
 * be toggled by hand, and a task without a `url` is a plain checkbox.
 *
 * Every step and every task needs a unique, stable `id`. Progress is saved by
 * task id. Never reuse or rename an id once people have ticked it. Labels and
 * links can change freely.
 */

/* CSES Introductory Problems, in the order the problem set lists them.
   Each row: [task id, title, beginner description, skills practised].
   Summaries are paraphrased from the problem pages (time limit is 1 s for all). */
var CSES_INTRO = [
  [1068, "Weird Algorithm", "A number game. Keep changing a number using a simple rule until you reach 1, and print every step along the way.", "Loops, if/else decisions, basic arithmetic"],
  [1083, "Missing Number", "You are given a list of numbers that should run from 1 to n, but one is missing. Find the missing one.", "Reading input, adding numbers up, keeping track of what you have seen"],
  [1069, "Repetitions", "Look through a string of letters and find the longest stretch where the same letter repeats.", "Strings, loops, keeping a running count"],
  [1094, "Increasing Array", "Make a list of numbers never go down, by adding to the smaller ones, using as few additions as possible.", "Loops, comparing neighbours, large numbers (use 64-bit integers)"],
  [1070, "Permutations", "Arrange the numbers 1 to n in a row so that no two neighbours differ by exactly 1.", "Finding a pattern and building an answer from it"],
  [1071, "Number Spiral", "Numbers are written in a spiral on a grid. Given a row and column, work out which number sits in that cell.", "Spotting a pattern and turning it into a formula"],
  [1072, "Two Knights", "Count the ways to place two chess knights on a board so they cannot attack each other, for every board size.", "Counting, simple formulas"],
  [1092, "Two Sets", "Split the numbers 1 to n into two groups with the same total, or say it cannot be done.", "Sums, thinking through cases, building an answer"],
  [1617, "Bit Strings", "Count how many different strings of 0s and 1s you can make of a given length.", "Powers, working with remainders (modular arithmetic)"],
  [1618, "Trailing Zeros", "Find how many zeros a factorial ends with, without calculating the factorial itself.", "Math reasoning, finding a shortcut"],
  [1754, "Coin Piles", "You have two piles of coins and a fixed way of removing them. Decide whether both piles can be emptied.", "Math reasoning, finding the rule behind a puzzle"],
  [1755, "Palindrome Reorder", "Rearrange the letters of a word so it reads the same backwards, or say it cannot be done.", "Counting letters, strings"],
  [2205, "Gray Code", "List every string of 0s and 1s of a given length so that each one differs from the next in exactly one place.", "Binary numbers, recursion or bit tricks"],
  [2165, "Tower of Hanoi", "The classic puzzle of moving a stack of disks between three pegs. Print the moves.", "Recursion (a problem that solves smaller copies of itself)"],
  [1622, "Creating Strings", "List every different word you can make by rearranging the letters of a given word.", "Trying every arrangement (permutations), recursion"],
  [1623, "Apple Division", "Split a set of apples into two groups so their total weights are as close as possible.", "Trying every combination (brute force)"],
  [1624, "Chessboard and Queens", "Count the ways to place 8 queens on a chessboard so that none can attack another.", "Backtracking (trying options and undoing bad ones)"],
  [3399, "Raab Game I", "A card game with a target score. Decide whether the score is possible and show how to get it.", "Building an answer step by step, logical thinking"],
  [3419, "Mex Grid Construction", "Fill a grid following a simple rule: each cell gets the smallest number that is missing from its row and column so far.", "Grids, patterns, building an answer"],
  [3217, "Knight Moves Grid", "Find the fewest chess-knight moves needed to reach every square of a board from the top-left corner.", "Grids, breadth-first search (BFS)"],
  [3311, "Grid Coloring I", "Recolour a grid with letters so that every cell changes and no two neighbouring cells match.", "Grids, building an answer"],
  [2431, "Digit Queries", "Write all numbers one after another into one long string, then find the digit at a given position.", "Math with number lengths, large numbers"],
  [1743, "String Reorder", "Rearrange the letters of a word so no two equal letters touch, picking the one that comes first alphabetically.", "Counting letters, greedy choices (picking the best option at each step)"],
  [1625, "Grid Path Description", "Count the routes across a grid that follow a given pattern of moves.", "Backtracking, cutting off dead ends early"]
];

function csesTasks(from, to) {
  return CSES_INTRO.slice(from, to).map(function (p) {
    return {
      id: "cses-" + p[0], label: p[1], url: "https://cses.fi/problemset/task/" + p[0],
      source: "CSES Problem Set",
      summary: p[2], skills: p[3],
      todo: "Write your program, submit it, and keep trying until the site says Accepted. That means it passed every test."
    };
  });
}

/* CSES sections used by Practice tasks: problem count and the first titles,
   read from the CSES problem set page. */
var CSES_SECTIONS = {
  sorting: { name: "Sorting and Searching", count: 35, topic: "putting data in order and finding things quickly", first: ["Distinct Numbers", "Apartments", "Ferris Wheel", "Concert Tickets", "Restaurant Customers", "Movie Festival"] },
  dp: { name: "Dynamic Programming", count: 23, topic: "solving a big problem by breaking it into smaller ones and remembering the answers (dynamic programming)", first: ["Dice Combinations", "Minimizing Coins", "Coin Combinations I", "Coin Combinations II", "Removing Digits", "Grid Paths I"] },
  graph: { name: "Graph Algorithms", count: 36, topic: "networks of connected points, such as roads between cities, and finding routes through them", first: ["Counting Rooms", "Labyrinth", "Building Roads", "Message Route", "Building Teams", "Round Trip"] },
  range: { name: "Range Queries", count: 25, topic: "answering questions about parts of a list quickly, even when the list keeps changing", first: ["Static Range Sum Queries", "Static Range Minimum Queries", "Dynamic Range Sum Queries", "Dynamic Range Minimum Queries", "Range Xor Queries", "Range Update Queries"] },
  tree: { name: "Tree Algorithms", count: 16, topic: "tree-shaped structures, like a family tree or a company chart", first: ["Subordinates", "Tree Matching", "Tree Diameter", "Tree Distances I", "Tree Distances II", "Company Queries I"] },
  string: { name: "String Algorithms", count: 21, topic: "searching and processing text efficiently", first: ["Word Combinations", "String Matching", "Finding Borders", "Finding Periods", "Minimal Rotation", "Longest Palindrome"] },
  adv: { name: "Advanced Techniques", count: 25, topic: "clever tricks that make slow solutions fast", first: ["Meet in the Middle", "Hamming Distance", "Corner Subgrid Check", "Corner Subgrid Count", "Reachable Nodes", "Reachability Queries"] },
  geo: { name: "Geometry", count: 16, topic: "points, lines and shapes", first: ["Point Location Test", "Line Segment Intersection", "Polygon Area", "Point in Polygon", "Polygon Lattice Points", "Minimum Euclidean Distance"] }
};

/* Which task points at which CSES section. */
var CSES_SECTION_FOR = {
  "f4-sorting": "sorting", "i1-cses": "sorting", "i2-cses": "range", "i4-cses": "dp", "a8-cses": "dp",
  "i5-cses": "graph", "i11-cses": "graph", "a1-cses": "range", "a2-cses": "tree", "a3-cses": "string",
  "a5-cses-adv": "adv", "a5-cses-geo": "geo"
};

var U_GUIDE = "https://usaco.guide/";
var CPALG = "https://cp-algorithms.com/";
var CSES = "https://cses.fi/problemset/";
var CF_PROBLEMS = "https://codeforces.com/problemset";
var CF_CONTESTS = "https://codeforces.com/contests";
var NEETCODE = "https://neetcode.io/roadmap";


/* Task helpers: keep the roadmap compact. */
function X(id,label,url,source,summary,todo){return {id:id,label:label,url:url,source:source,summary:summary,todo:todo||"Open the link and read it."};}
function U(id,label,slug,summary,todo){return X(id,label,"https://usaco.guide/"+slug,"USACO Guide",summary,todo||"Read the lesson and try its practice problems.");}
function C(id,label,path,summary,todo){return X(id,label,CPALG+path,"CP-Algorithms",summary,todo||"Read the article and try its example.");}
function L(lang,t){t.lang=lang;return t;}

window.CPC_DATA = {
  // Sites that refuse to be shown inside another page. Their lessons open in a
  // new tab instead of the in-app reader. Host names without "www.".
  // To force one lesson to a new tab, give that task `embed: false`.
  noEmbed: ["codeforces.com", "cs50.harvard.edu", "leetcode.com"],

  /* One-line description of each linked site, shown in the task dialog.
     Keyed by the exact task url. A task can override with its own `source` / `about`. */
  about: {
    "https://usaco.guide/": { name: "USACO Guide", about: "Free lessons organised by topic and level, each with practice problems." },
    "https://usaco.guide/general": { name: "USACO Guide: general", about: "The general section covers the basics, including input and output." },
    "https://cses.fi/problemset/": { name: "CSES Problem Set", about: "A free collection of practice problems grouped by topic, from beginner to advanced. You write a program, submit it, and the site runs it on secret test cases and tells you whether it is correct." },
    "https://cp-algorithms.com/": { name: "CP-Algorithms", about: "Articles that explain algorithms and data structures. Use it to look up a topic when you are stuck, rather than reading it front to back." },
    "https://codeforces.com/problemset": { name: "Codeforces problemset", about: "A large archive of problems you can filter by rating and tag." },
    "https://codeforces.com/contests": { name: "Codeforces contests", about: "Timed contests. You can join one live, or replay an old one in your own time." },
    "https://codeforces.com/edu/courses": { name: "Codeforces EDU", about: "Courses with lessons and practice problems." },
    "https://neetcode.io/roadmap": { name: "NeetCode roadmap", about: "A roadmap of interview topics, with problems on LeetCode." },
    "https://leetcode.com/": { name: "LeetCode", about: "A practice platform for interview-style problems." },
    "https://icpc.global/": { name: "ICPC", about: "The official ICPC site, with regionals, eligibility and dates." },
    "https://www.learncpp.com/": { name: "LearnCpp", about: "A free website that teaches C++ step by step, from your first program to advanced topics. Each lesson is short and has examples." },
    "https://en.cppreference.com/": { name: "cppreference", about: "The standard reference for C++. It is not a course. Use it to look up exactly how a function or container works." },
    "https://java-programming.mooc.fi/": { name: "Helsinki Java MOOC", about: "A free beginner Java course from the University of Helsinki, split into parts with exercises. The course is no longer updated, but the basics have not changed." },
    "https://docs.oracle.com/javase/tutorial/": { name: "Java Tutorials", about: "Oracle's official Java lessons, written in short sections. They were written for an older Java version, but the basics and collections still apply." },
    "https://algs4.cs.princeton.edu/": { name: "Algorithms, 4th Edition", about: "The free companion website of a well-known algorithms textbook from Princeton. All the code is in Java." },
    "https://greenteapress.com/": { name: "Think Java and Think Python", about: "Free programming books by Allen Downey. The Think Java and Think Python books explain ideas slowly, from the very start." },
    "https://chrismayfield.github.io/ThinkJava2/": { name: "Think Java 2e (online)", about: "The free online version of the Think Java book, with interactive code you can run in the page." },
    "https://docs.python.org/3/": { name: "Python documentation", about: "The official Python documentation. The tutorial is a good first read, and the library pages explain every built-in tool." },
    "https://cs50.harvard.edu/": { name: "Harvard CS50", about: "Harvard's free introductory computer science courses. You can follow the lectures and problem sets for free." },
    "https://ocw.mit.edu/": { name: "MIT OpenCourseWare", about: "Free university course material from MIT, including video lectures, notes and problem sets." },
    "https://visualgo.net/": { name: "VisuAlgo", about: "Free animations that show step by step how data structures and algorithms work. Good for seeing an idea before you code it." },
    "https://opendatastructures.org/": { name: "Open Data Structures", about: "A free textbook that explains how common data structures work inside, with a version for each language." },
    "https://python.swaroopch.com/": { name: "A Byte of Python", about: "A free online book that teaches Python to beginners, one idea at a time." },
    "https://www.py4e.com/": { name: "Python for Everybody", about: "A free beginner Python course by Charles Severance, with a book you can read online and lecture videos." },
    "https://math.hws.edu/javanotes/": { name: "Javanotes", about: "A free online Java textbook by David Eck, written for beginners." },
    "https://cses.fi/book/": { name: "Competitive Programmer's Handbook", about: "A free book by Antti Laaksonen that introduces competitive programming. It is also available as a PDF." },
    "https://jeffe.cs.illinois.edu/": { name: "Algorithms by Jeff Erickson", about: "A free algorithms textbook and lecture notes. It is demanding and assumes you already know basic data structures." }
  },

  languages: [
    { id: "cpp", name: "C++", note: "The most common choice in contests and the one ICPC teams use." },
    { id: "java", name: "Java", note: "A good choice if you already know it from school." },
    { id: "python", name: "Python", note: "Easiest to start with. Some contest problems can run slowly in it." }
  ],

  site: {
    name: "Ghana CP Community",
    headline: "Learn competitive programming, step by step",
    tagline: "A free roadmap from your first program to ICPC. Follow the path, tick off lessons, and ask the community when you are stuck."
  },

  start: {
    intro: "Know the basics of C++, Java or Python? Start at Foundations, module 1. New to programming? Begin at module 0.",
    guidance:
      "Move up after about 30 solved beginner problems (Foundations to Intermediate), or around Codeforces 1600 (Intermediate to Advanced). Guidelines, not rules."
  },

  /* The roadmap. Each tier is a list of modules (steps) taken in order.
     A module has a `goal`, then lessons ("Learn"), lessons in your language
     (tasks with `lang`), and practice. Every link was opened and checked. */
  tiers: [
    {
      id: "foundations",
      name: "Foundations",
      title: "Foundations",
      who: "New to competitive programming.",
      focus: "Know the basics of a language? Start at module 1.",
      notes: [
        "Already comfortable with variables, loops, functions and arrays in your language? Skip module 0.",
        "C++ is the ICPC standard and the fastest. Python is fine to start."
      ],
      resources: [
        { label: "USACO Guide (general)", url: "https://usaco.guide/general" },
        { label: "CSES Problem Set", url: CSES },
        { label: "Competitive Programmer's Handbook (PDF)", url: "https://cses.fi/book/book.pdf" },
        { label: "Codeforces problemset", url: CF_PROBLEMS },
        { label: "AtCoder", url: "https://atcoder.jp/" },
        { label: "CP-Algorithms (reference only)", url: CPALG }
      ],
      tipsTitle: "Habits",
      tips: [
        "Try a problem for 30 minutes before reading the editorial.",
        "After the editorial, close it and rewrite the solution from scratch.",
        "Keep a notebook of problems and ideas.",
        "Post your wins in the group."
      ],
      steps: [
        {
          id: "f0", title: "0. Syntax check",
          goal: "You can write a program with variables, if statements, loops, functions and arrays in your language. If you can, skip this module.",
          tasks: [
            U("f0-choose", "Read: which language to choose", "general/choosing-lang", "Explains which languages contests allow, whether every problem can be solved in each one, and which to start with. It is written for the USACO contest, but the advice on C++, Java and Python applies here too.", "Read it, then choose your language at the top of this page."),
            { id: "f1-language", label: "Choose your language", source: "Getting started", skills: "Making a decision and sticking to it",
              summary: "To write programs you need a programming language. Pick one below and stay with it for now, because switching often slows you down. C++ and Python are the two most popular choices in contests.",
              todo: "Choose your language below. This task then ticks itself, and you can change it any time from the Language menu at the top." },
            U("f0-run", "Learn: running code online and on your computer", "general/running-code-online", "Shows where to write and run code: online editors you can use straight away, and how to set up your own computer. You need one of these before your first problem.", "Pick one way to run code and run a short program that prints a message."),
            U("f0-expected", "Check: what you are expected to know", "general/expected-knowledge", "A short list of what you should know before you start. If something on the list is new to you, use the lessons below to learn it.", "Read the list and mark what you already know."),
            L("cpp", X("f0-cpp-learn", "Learn: LearnCpp, chapters 1 to 8", "https://www.learncpp.com/", "LearnCpp", "A free step-by-step C++ course. These chapters cover the basics, functions, data types, operators and control flow (if statements and loops).", "Work through chapters 1 to 8 and try each example yourself.")),
            L("cpp", X("f0-cpp-cph", "Read: Competitive Programmer's Handbook, chapter 1", "https://cses.fi/book/index.php", "CSES", "A free book written for people learning contest programming. Its code examples are in C++. The first chapter is an introduction to contest programming.", "Read chapter 1 and see how the examples are written.")),
            L("java", X("f0-java-mooc", "Learn: Helsinki Java MOOC, parts 1 and 2", "https://java-programming.mooc.fi/part-1", "Helsinki Java MOOC", "A free beginner Java course. Part 1 covers printing, reading input, variables and if statements. Part 2 covers loops and methods.", "Read parts 1 and 2 and do the exercises.")),
            L("java", X("f0-java-oracle", "Learn: Oracle Java Tutorials, Learning the Java Language", "https://docs.oracle.com/javase/tutorial/java/index.html", "Java Tutorials", "Oracle's official lessons on the core of the language. Use them to look up anything the course above does not explain well.", "Skim the lessons on variables, operators and control flow.")),
            L("java", X("f0-java-eck", "Read: Javanotes, chapters 2 to 4", "https://math.hws.edu/javanotes/", "Javanotes", "A free book for beginners by David Eck. Chapters 2 to 4 cover names and values, control (if statements and loops) and subroutines (methods).", "Read chapters 2 to 4 and try the examples.")),
            L("python", X("f0-py-tutorial", "Learn: Python Tutorial, chapters 3 and 4", "https://docs.python.org/3/tutorial/introduction.html", "Python documentation", "The official Python tutorial. These two chapters cover numbers, text, lists, if statements, loops and functions. It assumes you have seen programming before.", "Read chapters 3 and 4 and try the examples in a Python shell.")),
            L("python", X("f0-py-cs50", "Watch: CS50P, weeks 0 to 3", "https://cs50.harvard.edu/python/", "Harvard CS50", "A free Harvard course for beginners. Weeks 0 to 3 cover functions and variables, conditions, loops and exceptions.", "Watch the lectures for weeks 0 to 3 and do the problem sets.")),
            L("python", X("f0-py-byte", "Read: A Byte of Python", "https://python.swaroopch.com/", "A Byte of Python", "A free book for beginners that teaches Python one idea at a time. It covers operators, control flow, functions, data structures and object-oriented programming.", "Read it up to the chapter on data structures and try the examples."))
          ]
        },
        {
          id: "f1", title: "1. Your first problems",
          goal: "Read input, print output, and get your first Accepted on a judge.",
          tasks: [
            X("f1-cp", "Watch: what competitive programming is and how to start", "https://www.youtube.com/watch?v=xAeiXy8-9Y8", "YouTube, Errichto", "A beginner video by Errichto, a well-known competitive programmer and teacher. It explains what competitive programming is and how to get started.", "Watch the video. Note the sites and habits he recommends."),
            { id: "f1-verdicts", label: "Learn: what the judge's answers mean", source: "Getting started", skills: "Reading a verdict and knowing what to fix",
              summary: "After you submit, the judge replies with a verdict. Accepted means every test passed. Wrong Answer means your output was different on at least one test. Time Limit Exceeded means your program was too slow. Memory Limit Exceeded means it used too much memory. Runtime Error means it crashed, often by reading past the end of an array or dividing by zero. Compilation Error means the code could not be built.",
              todo: "Submit a solution you know is wrong once and see which verdict you get. Then fix it." },
            { id: "f1-io", label: "Learn: input and output", url: "https://usaco.guide/general/input-output", source: "USACO Guide",
              summary: "Every contest problem gives you input to read and expects an answer printed in a set format. This lesson shows how that works.",
              todo: "Write a program that reads two numbers and prints their sum." },
            U("f1-fastio", "Learn: fast input and output", "general/fast-io", "Slow reading and printing can make a correct solution run out of time. This lesson shows how to avoid that.", "Read the lesson and apply it to your input code.")
          ].concat(csesTasks(0, 5))
        },
        {
          id: "f2", title: "2. Complexity and arrays",
          goal: "Tell whether a solution is fast enough before you write it, and use arrays and strings.",
          tasks: [
            X("f2-complexity", "Watch: introduction to Big-O (time complexity)", "https://www.youtube.com/watch?v=zUUkiEllHG0", "YouTube, WilliamFiset", "A video that explains Big-O notation, the way programmers describe how the running time of a program grows as the input gets bigger. This is the same idea as the time limits you will meet in contests.", "Watch the video. Pause and try the examples yourself."),
            U("f2-types", "Learn: data types", "general/data-types", "Numbers in a program have limits. If your answer can be bigger than about 2 billion you need a 64-bit type, or you will get a wrong answer.", "Read the lesson and note when to use 64-bit integers."),
            U("f2-ds", "Learn: introduction to data structures", "bronze/intro-ds", "Introduces dynamic arrays (lists that grow), pairs and tuples. These are the tools you will use in almost every problem."),
            L("cpp", X("f2-cpp-vector", "Learn: LearnCpp, std::vector and arrays", "https://www.learncpp.com/cpp-tutorial/introduction-to-containers-and-arrays/", "LearnCpp", "In C++ the main growing list is called std::vector. This lesson introduces containers and arrays, and the next lessons cover vector in detail.", "Read lesson 16.1, then continue with the vector lessons after it.")),
            L("cpp", X("f2-cpp-string", "Learn: LearnCpp, std::string", "https://www.learncpp.com/cpp-tutorial/introduction-to-stdstring/", "LearnCpp", "How to store and work with text in C++.", "Read the lesson and write a program that reads a word and prints it backwards.")),
            L("java", X("f2-java-mooc", "Learn: Helsinki Java MOOC, part 3 (lists, arrays and strings)", "https://java-programming.mooc.fi/part-3", "Helsinki Java MOOC", "Covers lists, arrays and strings in Java, with exercises.", "Read part 3 and do the exercises.")),
            L("java", X("f2-java-eck", "Read: Javanotes, chapter 7 (arrays and ArrayLists)", "https://math.hws.edu/javanotes/", "Javanotes", "The free Java book again. Chapter 7 covers arrays and ArrayLists.", "Read chapter 7 and try the examples.")),
            L("python", X("f2-py-ds", "Learn: Python Tutorial, data structures", "https://docs.python.org/3/tutorial/datastructures.html", "Python documentation", "Lists, tuples, sets and dictionaries in Python. It also shows how to use a list as a stack or a queue.", "Read the chapter and try each example.")),
            L("cpp", X("f2-cph2", "Read: Competitive Programmer's Handbook, chapter 2 (Time complexity)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 2 of the free Competitive Programmer's Handbook covers how to estimate how fast a program is from its code. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 2 in the contents. Read it and try the examples."))
          ].concat(csesTasks(5, 12))
        },
        {
          id: "f3", title: "3. Sets, maps and sorting",
          goal: "Use sorting, sets and maps to remove duplicates, count things and look things up fast.",
          tasks: [
            U("f3-sort", "Learn: introduction to sorting", "bronze/intro-sorting", "Why sorting is useful and how to sort in contest problems."),
            U("f3-sets", "Learn: sets and maps", "bronze/intro-sets", "A set remembers which values you have seen. A map connects a key to a value, like a phone book. This lesson shows when to use each."),
            L("cpp", X("f3-cpp-ref", "Look up: cppreference, containers", "https://en.cppreference.com/w/cpp/container", "cppreference", "A reference page listing every C++ container, including set and map. Use it to look up how to use one, not to learn from scratch.", "Find the pages for set and map and read the list of functions each one has.")),
            L("cpp", X("f3-cpp-algo", "Learn: LearnCpp, standard library algorithms", "https://www.learncpp.com/cpp-tutorial/introduction-to-standard-library-algorithms/", "LearnCpp", "C++ comes with ready-made algorithms, including sort and find. This lesson introduces them. The chapter it belongs to is still being written.", "Read the lesson and sort a vector of numbers with std::sort.")),
            L("java", X("f3-java-coll", "Learn: Java Tutorials, the Collections trail", "https://docs.oracle.com/javase/tutorial/collections/index.html", "Java Tutorials", "Java's built-in containers for lists, sets and maps. The trail explains the ideas and how to use each kind.", "Read the introduction, the interfaces lesson and the implementations lesson.")),
            L("java", X("f3-java-sort", "Read: Algorithms 4th Edition, elementary sorts", "https://algs4.cs.princeton.edu/21elementary", "Algorithms, 4th Edition", "Explains simple sorting methods with Java code, so you see what sorting does inside.", "Read the section and run the example code.")),
            L("python", X("f3-py-coll", "Look up: Python documentation, the collections module", "https://docs.python.org/3/library/collections.html", "Python documentation", "Extra containers that come with Python, such as deque (a fast queue), Counter and defaultdict. Use it as a reference.", "Read about deque, Counter and defaultdict.")),
            { id: "f4-sorting", label: "Practice: CSES Sorting and Searching", url: CSES, todo: "Open the Sorting and Searching section and solve the first problems on the list." },
            L("cpp", X("f3-cph4", "Read: Competitive Programmer's Handbook, chapter 4 (Data structures)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 4 of the free Competitive Programmer's Handbook covers the C++ containers such as vectors, sets and maps, and what each one costs. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 4 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "f6", title: "4. How data structures work",
          goal: "See what lists, stacks, queues, hash tables, trees and heaps do inside, so you know why each is fast at some jobs and slow at others.",
          tasks: [
            X("f6-list", "Watch: VisuAlgo, linked lists, stacks and queues", "https://visualgo.net/en/list", "VisuAlgo", "Animations of a linked list (items chained together by links), a stack (add and remove at the top) and a queue (join at the back, leave from the front).", "Add and remove some items and watch what changes each time."),
            X("f6-stackq", "Read: Algorithms 4th Edition, stacks and queues", "https://algs4.cs.princeton.edu/13stacks", "Algorithms, 4th Edition", "Explains stacks and queues and builds each one in two ways: with a growing array and with a linked list. The code is Java, but the pictures and ideas apply in every language.", "Read the section and note what each operation costs."),
            X("f6-hash-v", "Watch: VisuAlgo, hash tables", "https://visualgo.net/en/hashtable", "VisuAlgo", "A hash table stores items in numbered slots, using a formula on each key to choose the slot. Sets and maps in many languages work this way. The animation shows what happens when two keys land in the same slot.", "Insert several keys and watch for collisions."),
            X("f6-hash", "Read: Algorithms 4th Edition, hash tables", "https://algs4.cs.princeton.edu/34hash", "Algorithms, 4th Edition", "Explains how a hash table finds an item in about one step on average, and how it copes when two keys want the same slot. The code is Java.", "Read the section on separate chaining."),
            X("f6-bst-v", "Watch: VisuAlgo, binary search trees", "https://visualgo.net/en/bst", "VisuAlgo", "A binary search tree keeps items in order by putting smaller ones on the left and larger ones on the right, so you can search, add and remove without sorting again. The same page shows AVL trees, which keep the tree balanced.", "Insert numbers in sorted order, then in shuffled order, and compare how tall the tree gets."),
            X("f6-bst", "Read: Algorithms 4th Edition, binary search trees", "https://algs4.cs.princeton.edu/32bst", "Algorithms, 4th Edition", "How a search tree works in code, and why the order you add items matters. Ordered sets and maps in C++ and Java are built on balanced versions of this idea. The code is Java.", "Read the section."),
            X("f6-heap-v", "Watch: VisuAlgo, binary heaps", "https://visualgo.net/en/heap", "VisuAlgo", "A binary heap is the structure behind a priority queue. It keeps the smallest (or largest) item on top, and adding or removing an item takes only a few steps.", "Insert some numbers, then remove the top item a few times."),
            X("f6-cs50", "Watch: CS50x, week 5 on data structures", "https://cs50.harvard.edu/x/weeks/5/", "Harvard CS50", "Harvard's lecture on arrays, linked lists, hash tables, tries and trees. The code is in C, but the lecture explains each idea from scratch with drawings. Optional if the lessons above were clear.", "Watch the lecture, or skim it."),
            { id: "f6-build", label: "Build: write your own stack, queue and hash table", source: "Your own practice", skills: "Turning an idea into working code",
              summary: "The best way to understand a data structure is to build it. Write a stack and a queue on top of an array, then a simple hash table that stores numbers in slots using the remainder of a division.",
              todo: "Write them in your language without using the built-in versions, then test each with a few adds and removes." }
          ]
        },
        {
          id: "f4", title: "5. Complete search and recursion",
          goal: "Try every possibility when the input is small, using loops and recursion.",
          tasks: [
            U("f4-sim", "Learn: simulation", "bronze/simulation", "Some problems just describe a process. You solve them by coding the process step by step."),
            U("f4-complete", "Learn: basic complete search", "bronze/intro-complete", "Complete search means checking every possible answer. It is slow, but fine when the input is small."),
            U("f4-rect", "Learn: rectangle geometry", "bronze/rect-geo", "Problems about rectangles whose sides line up with the grid: finding how much two rectangles overlap and how much area they cover. They are common in early contests and need no advanced maths.", "Read the lesson and try its practice problems."),
            U("f4-rec", "Learn: complete search with recursion", "bronze/complete-rec", "Uses recursion to go through every subset or every ordering of a set of items."),
            L("cpp", X("f4-cpp-rec", "Learn: LearnCpp, recursion", "https://www.learncpp.com/cpp-tutorial/recursion/", "LearnCpp", "Explains recursion in C++ with small examples.", "Read the lesson and write a recursive function that adds the numbers from 1 to n.")),
            L("java", X("f4-java-eck", "Read: Javanotes, chapter 9 (linked data and recursion)", "https://math.hws.edu/javanotes/", "Javanotes", "Chapter 9 of the free Javanotes book explains recursion, along with linked data structures.", "Read the recursion sections of chapter 9 and trace the examples on paper.")),
            L("cpp", X("f4-cph5", "Read: Competitive Programmer's Handbook, chapter 5 (Complete search)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 5 of the free Competitive Programmer's Handbook covers trying every possibility, including subsets and permutations with recursion. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 5 in the contents. Read it and try the examples."))
          ].concat(csesTasks(12, 24))
        },
        {
          id: "f5", title: "6. Your first contests",
          goal: "Compete on a clock, review your mistakes, and learn from problems you missed.",
          tasks: [
            U("f5-debug", "Learn: how to debug", "general/debugging-checklist", "A checklist of what to try when your solution gives a wrong answer or crashes.", "Read it and keep it open during your next contest."),
            U("f5-strategy", "Learn: contest strategy", "general/contest-strategy", "How to use your time in a contest: which problems to read first and when to move on.", "Read it before your first contest."),
            { id: "f3-cf800", todo: "Use the rating filter to find problems rated 800, and solve 10 of them.", label: "Practice: 10 Codeforces problems rated 800", url: CF_PROBLEMS },
            { id: "f3-round", todo: "Register for a Div. 3 or Div. 4 round. Join live or as a virtual contest.", label: "Contest: enter a Div. 3 or Div. 4 round (live or virtual)", url: CF_CONTESTS },
            { id: "f4-upsolve", todo: "After each contest, solve the problems you missed.", label: "Upsolve every contest problem you missed", url: CF_CONTESTS }
          ]
        }
      ]
    },

    {
      id: "intermediate",
      name: "Intermediate",
      title: "Intermediate",
      who: "About 30 beginner problems solved.",
      focus: "Core topics, on the contest or interview track.",
      notes: [],
      resources: [
        { label: "USACO Guide", url: U_GUIDE },
        { label: "Codeforces contests", url: CF_CONTESTS }
      ],
      tipsTitle: "Habit",
      tips: ["After each contest, post the one problem you could not solve and ask for hints, not code."],
      steps: [
        {
          id: "i1", track: "Contest", title: "1. Binary search and two pointers",
          goal: "Cut a search in half each step, and sweep a list with two markers.",
          tasks: [
            X("i1-bs-sorted", "Watch: binary search", "https://www.youtube.com/watch?v=GU7DpgHINWQ", "YouTube, Errichto", "Errichto explains binary search with code in C++ and Python. Binary search finds a value in a sorted list by halving the part you still need to check, so it is very fast.", "Watch the video. Pause and try the examples yourself."),
            U("i1-bs", "Learn: binary search on an answer", "silver/binary-search", "Binary search also works when you are searching for the best answer, not a value in a list. This lesson shows how."),
            U("i1-twoptr", "Learn: two pointers", "silver/two-pointers", "Move two markers through a list in one pass instead of checking every pair."),
            C("i1-cpalg", "Read: CP-Algorithms, binary search", "num_methods/binary_search.html", "A second explanation of binary search, with code."),
            L("python", X("i1-py-bisect", "Look up: Python documentation, the bisect module", "https://docs.python.org/3/library/bisect.html", "Python documentation", "Python's built-in tools for binary search in a sorted list.", "Read the page and try bisect_left and bisect_right on a small list.")),
            { id: "i1-cses", label: "Practice: CSES Sorting and Searching", url: CSES, todo: "Solve problems from the Sorting and Searching section." }
          ]
        },
        {
          id: "i2", track: "Contest", title: "2. Prefix sums and sliding window",
          goal: "Answer \"what is the sum of this part of the list?\" instantly, and track a moving window.",
          tasks: [
            U("i2-prefix", "Learn: prefix sums", "silver/prefix-sums", "A trick that lets you add up any part of a list instantly after one pass of preparation."),
            U("i2-prefix2", "Learn: more on prefix sums", "silver/more-prefix-sums", "Extends prefix sums to the largest sum of a part of a list, and to grids (2D)."),
            U("i2-window", "Learn: sliding window", "gold/sliding-window", "Keep track of a value over a window of neighbouring items as the window moves along the list."),
            L("cpp", X("i2-cph9", "Read: Competitive Programmer's Handbook, chapter 9 (Range queries)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 9 of the free Competitive Programmer's Handbook covers answering questions about a stretch of an array, starting with prefix sums. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 9 in the contents. Read it and try the examples.")),
            { id: "i2-cses", label: "Practice: CSES Range Queries", url: CSES, todo: "Solve the first problems in the Range Queries section, the ones about sums and minimums over ranges." },
            { id: "i2-cf", todo: "Solve problems rated 1000 to 1300.", label: "Practice: Codeforces 1000 to 1300", url: CF_PROBLEMS }
          ]
        },
        {
          id: "i3", track: "Contest", title: "3. Greedy and custom sorting",
          goal: "Pick the best-looking option at each step, and sort things in your own order.",
          tasks: [
            X("i3-greedy", "Watch: introduction to greedy algorithms", "https://www.youtube.com/watch?v=ARvQcqJ_-NY", "YouTube, Abdul Bari", "A short lecture on the greedy method: building an answer by always taking the best choice available right now. It shows when this works and how to set a problem up for it.", "Watch the video. Pause and try the examples yourself."),
            U("i3-greedysort", "Learn: greedy algorithms with sorting", "silver/greedy-sorting", "Many greedy problems become easy once the data is sorted first."),
            U("i3-custom", "Learn: custom comparators and coordinate compression", "silver/sorting-custom", "How to sort in your own order, and how to replace huge values by small ranks."),
            U("i3-casework", "Learn: casework", "bronze/casework", "Split a problem into a few cases and handle each one."),
            L("cpp", U("i3-cpp-lambda", "Learn: C++ lambda expressions", "general/lambda-funcs", "A short way to write a small function in place. It is handy for custom sorting in C++.", "Read the lesson and use a lambda in a sort.")),
            L("java", X("i3-java-merge", "Read: Algorithms 4th Edition, mergesort", "https://algs4.cs.princeton.edu/22mergesort", "Algorithms, 4th Edition", "Explains mergesort, a fast sorting method, with Java code.", "Read the section and trace the example on paper.")),
            U("i3-adhoc", "Learn: ad hoc problems", "bronze/ad-hoc", "Some problems fit no standard topic. You solve them by finding the one observation that makes them easy. This lesson shows how to think about them.", "Read the lesson and try its practice problems."),
            { id: "i3-cf", todo: "Solve Div. 2 problems A to C.", label: "Practice: Codeforces Div. 2 A to C", url: CF_PROBLEMS },
            L("cpp", X("i3-cph6", "Read: Competitive Programmer's Handbook, chapter 6 (Greedy algorithms)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 6 of the free Competitive Programmer's Handbook covers solving problems by always taking the best choice available right now. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 6 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "i12", track: "Contest", title: "4. How sorting works",
          goal: "See how fast sorting methods work inside, and use the same split-and-combine idea on other problems.",
          tasks: [
            X("i12-visual", "Watch: VisuAlgo, sorting", "https://visualgo.net/en/sorting", "VisuAlgo", "Animations of the main sorting methods: bubble, selection, insertion, merge, quick, counting and radix sort. Watching them run shows why some need about n times n steps and others about n log n.", "Run bubble sort and merge sort on the same list and compare how many steps each takes."),
            X("i12-merge", "Read: Algorithms 4th Edition, mergesort", "https://algs4.cs.princeton.edu/22mergesort", "Algorithms, 4th Edition", "Mergesort splits a list in half, sorts each half, then merges the two sorted halves. It is the classic example of divide and conquer. The code is Java, but the idea works in every language.", "Read the section and trace the example on paper."),
            X("i12-quick", "Read: Algorithms 4th Edition, quicksort", "https://algs4.cs.princeton.edu/23quicksort", "Algorithms, 4th Edition", "Quicksort picks a pivot, puts smaller items on one side and larger ones on the other, then repeats on each side. It is usually the fastest in practice. The page also shows why a bad pivot makes it slow.", "Read the section."),
            { id: "i12-inv", label: "Build: write mergesort and count the inversions", source: "Your own practice", skills: "Divide and conquer, counting while merging",
              summary: "An inversion is a pair of items that are in the wrong order. You can count them while merging in mergesort, which is a well-known divide-and-conquer trick. It takes about n log n steps instead of checking every pair.",
              todo: "Write mergesort yourself, then change the merge step to also count inversions. Test it on a list in reverse order." },
            { id: "i12-cses", label: "Practice: CSES Sorting and Searching", url: CSES, todo: "Keep working through the Sorting and Searching section, now that you know how sorting works inside." }
          ]
        },
        {
          id: "i4", track: "Contest", title: "5. Stacks, queues and heaps",
          goal: "Use a stack to undo and match things, and a priority queue to always get the smallest or largest item.",
          tasks: [
            X("i4-stacks", "Watch: stacks", "https://www.youtube.com/watch?v=L3ud3rXpIxA", "YouTube, WilliamFiset", "A video that explains the stack, a list where you can only add and remove at one end (last in, first out). It shows what stacks are used for and how they work inside.", "Watch the video. Pause and try the examples yourself."),
            X("i4-pq", "Watch: priority queues", "https://www.youtube.com/watch?v=wptevk0bshY", "YouTube, WilliamFiset", "A video that explains the priority queue, a structure that always hands you the smallest (or largest) item first. It is used in Dijkstra's algorithm and many greedy solutions.", "Watch the video. Pause and try the examples yourself."),
            L("cpp", X("i4-cpp-ref", "Look up: cppreference, stack, queue and priority_queue", "https://en.cppreference.com/w/cpp/container", "cppreference", "The container list page also covers the adaptors stack, queue and priority_queue. Use it to look up how to use them.", "Find the pages for stack, queue and priority_queue and read their function lists.")),
            L("java", X("i4-java-stack", "Read: Algorithms 4th Edition, stacks and queues", "https://algs4.cs.princeton.edu/13stacks", "Algorithms, 4th Edition", "Explains stacks and queues and shows Java code for them.", "Read the section and run the example code.")),
            L("java", X("i4-java-pq", "Read: Algorithms 4th Edition, priority queues", "https://algs4.cs.princeton.edu/24pq", "Algorithms, 4th Edition", "Explains priority queues and heaps with Java code.", "Read the section and run the example code.")),
            L("python", X("i4-py-heap", "Look up: Python documentation, the heapq module", "https://docs.python.org/3/library/heapq.html", "Python documentation", "Python's built-in priority queue, which works on a normal list.", "Read the page and try heappush and heappop on a small list.")),
            C("i4-minstack", "Read: CP-Algorithms, minimum stack and minimum queue", "data_structures/stack_queue_modification.html", "Shows how to make a stack or a queue report its smallest item instantly, and how that solves sliding-window minimum problems.", "Read the article and implement a minimum stack."),
            { id: "i4-cf", todo: "Use the tag filter for data structures and solve problems rated 1000 to 1400.", label: "Practice: Codeforces, data structures, 1000 to 1400", url: CF_PROBLEMS }
          ]
        },
        {
          id: "i5", track: "Contest", title: "6. Number theory and bit tricks",
          goal: "Work with remainders, divisors, primes and bits.",
          tasks: [
            U("i5-div", "Learn: divisibility", "gold/divisibility", "How divisibility works and how to find the factors of a number."),
            U("i5-mod", "Learn: modular arithmetic", "gold/modular", "Working with remainders, which is how contest problems keep answers small (for example, \"print the answer modulo 1000000007\")."),
            U("i5-bit", "Learn: bitwise operators", "silver/intro-bitwise", "Six operators that work on the individual bits of a number, and what they are used for."),
            X("i5-binexp", "Watch: binary exponentiation", "https://www.youtube.com/watch?v=L-Wzglnm4dM", "YouTube, Errichto", "Errichto shows how to compute a power such as a to the power n in about log n steps by squaring, including how to do it with a modulus.", "Watch the video. Pause and try the examples yourself."),
            C("i5-gcd", "Read: CP-Algorithms, Euclidean algorithm (GCD)", "algebra/euclid-algorithm.html", "The standard fast way to find the greatest common divisor of two numbers."),
            C("i5-sieve", "Read: CP-Algorithms, sieve of Eratosthenes", "algebra/sieve-of-eratosthenes.html", "A fast way to find all the prime numbers up to a limit."),
            { id: "i5-cf", todo: "Use the tag filter for math and number theory and solve problems rated 1000 to 1400.", label: "Practice: Codeforces, math, 1000 to 1400", url: CF_PROBLEMS },
            L("cpp", X("i5-cph10", "Read: Competitive Programmer's Handbook, chapter 10 (Bit manipulation)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 10 of the free Competitive Programmer's Handbook covers working with the individual bits of a number. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 10 in the contents. Read it and try the examples.")),
            L("cpp", X("i5-cph21", "Read: Competitive Programmer's Handbook, chapter 21 (Number theory)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 21 of the free Competitive Programmer's Handbook covers primes, divisors, modular arithmetic and related tools. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 21 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "i6", track: "Contest", title: "7. Graphs: BFS and DFS",
          goal: "Store a graph, visit every point in it, and find the shortest route when every step costs the same.",
          tasks: [
            U("i6-intro", "Learn: introduction to graphs", "bronze/intro-graphs", "What a graph is and how to store one in a program."),
            X("i6-trav", "Watch: depth-first search (DFS)", "https://www.youtube.com/watch?v=7fujbpJ0LB4", "YouTube, WilliamFiset", "A video that explains depth-first search, which explores a graph by going as deep as possible down one path before backing up. It shows how DFS works and what it is used for.", "Watch the video. Pause and try the examples yourself."),
            U("i6-flood", "Learn: flood fill", "silver/flood-fill", "Finding connected regions in a grid, such as islands on a map."),
            X("i6-bfs", "Watch: breadth-first search (BFS) and shortest paths", "https://www.youtube.com/watch?v=oDqjPvD54Ss", "YouTube, WilliamFiset", "A video that explains breadth-first search, which visits a graph one layer at a time. When every edge has the same length, this finds the shortest path.", "Watch the video. Pause and try the examples yourself."),
            C("i6-cp-bfs", "Read: CP-Algorithms, breadth-first search", "graph/breadth-first-search.html", "A second explanation of BFS, with code and a list of problems.", "Read the article after the USACO lesson."),
            C("i6-cp-dfs", "Read: CP-Algorithms, depth-first search", "graph/depth-first-search.html", "A second explanation of DFS, with code and a list of problems.", "Read the article after the USACO lesson."),
            L("java", X("i6-java-graph", "Read: Algorithms 4th Edition, undirected graphs", "https://algs4.cs.princeton.edu/41graph", "Algorithms, 4th Edition", "Graphs and graph searching explained with Java code.", "Read the section and run the example code.")),
            C("i6-cc", "Read: CP-Algorithms, connected components", "graph/search-for-connected-components.html", "How to find the separate groups of points in a graph, where every point in a group can reach every other."),
            C("i6-cycle", "Read: CP-Algorithms, finding a cycle", "graph/finding-cycle.html", "How to tell whether a graph contains a loop, and how to print it. Many problems reduce to this."),
            C("i6-bip", "Read: CP-Algorithms, checking a graph is bipartite", "graph/bipartite-check.html", "A graph is bipartite if you can colour every point with two colours so no connected points match. BFS or DFS checks this quickly."),
            L("cpp", X("i6-cph12", "Read: Competitive Programmer's Handbook, chapter 12 (Graph traversal)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 12 of the free Competitive Programmer's Handbook covers visiting every node of a graph with depth-first and breadth-first search. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 12 in the contents. Read it and try the examples.")),
            { id: "i5-cses", label: "Practice: CSES Graph Algorithms", url: CSES, todo: "Solve the first problems in the Graph Algorithms section, such as Counting Rooms and Labyrinth." }
          ]
        },
        {
          id: "i9", track: "Contest", title: "8. Trees and union-find",
          goal: "Work with tree-shaped data, and keep track of which items belong to the same group.",
          tasks: [
            U("i9-tree", "Learn: introduction to tree algorithms", "silver/intro-tree", "What a tree is and how to walk through one."),
            X("i9-dsu", "Watch: union-find (disjoint set union)", "https://www.youtube.com/watch?v=ibjEGG7ylHk", "YouTube, WilliamFiset", "A video that introduces union-find, a structure that keeps track of which items belong to the same group and lets you merge groups quickly.", "Watch the video. Pause and try the examples yourself."),
            C("i9-cp-dsu", "Read: CP-Algorithms, disjoint set union", "data_structures/disjoint_set_union.html", "A second explanation of DSU, with code.", "Read the article and implement it once yourself."),
            L("java", X("i9-java-uf", "Read: Algorithms 4th Edition, union-find", "https://algs4.cs.princeton.edu/15uf", "Algorithms, 4th Edition", "The union-find idea explained step by step, with Java code.", "Read the section and run the example code.")),
            { id: "i6-cf", todo: "Solve problems rated 1200 to 1600.", label: "Practice: Codeforces 1200 to 1600", url: CF_PROBLEMS },
            L("cpp", X("i9-cph14", "Read: Competitive Programmer's Handbook, chapter 14 (Tree algorithms)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 14 of the free Competitive Programmer's Handbook covers traversing trees and answering questions about them. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 14 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "i10", track: "Contest", title: "9. Dynamic programming basics",
          goal: "Solve a big problem by solving smaller versions of it first and remembering the answers.",
          tasks: [
            X("i10-intro", "Watch: introduction to dynamic programming", "https://www.youtube.com/watch?v=YBSt1jYwVfU", "YouTube, Errichto", "Errichto's first dynamic programming lecture. It starts from the Fibonacci numbers and shows why saving answers you have already computed turns a very slow solution into a fast one.", "Watch the video. Pause and try the examples yourself."),
            U("i10-grid", "Learn: paths on grids", "gold/paths-grids", "Counting routes across a grid, a classic first DP problem."),
            X("i10-knap", "Watch: the 0/1 knapsack problem", "https://www.youtube.com/watch?v=cJ21moQpofY", "YouTube, WilliamFiset", "A video that works through the knapsack problem: choosing items with weights and values to get the most value without going over a weight limit. It is the standard example of dynamic programming over a table.", "Watch the video. Pause and try the examples yourself."),
            C("i10-cp", "Read: CP-Algorithms, introduction to dynamic programming", "dynamic_programming/intro-to-dp.html", "Another explanation of the same idea, with worked examples.", "Read the article and redo its examples in your language."),
            { id: "i4-edu", todo: "Find the dynamic programming material in the courses and work through it.", label: "Learn: Codeforces EDU, dynamic programming", url: "https://codeforces.com/edu/courses" },
            L("cpp", X("i10-cph7", "Read: Competitive Programmer's Handbook, chapter 7 (Dynamic programming)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 7 of the free Competitive Programmer's Handbook covers breaking a problem into smaller overlapping problems and remembering the answers. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 7 in the contents. Read it and try the examples.")),
            { id: "i4-cses", label: "Practice: CSES Dynamic Programming", url: CSES, todo: "Solve problems from the Dynamic Programming section, starting with Dice Combinations." }
          ]
        },
        {
          id: "i11", track: "Contest", title: "10. Shortest paths and spanning trees",
          goal: "Find the cheapest route when steps have different costs, and order tasks that depend on each other.",
          tasks: [
            X("i11-sp", "Watch: Dijkstra's shortest path algorithm", "https://www.youtube.com/watch?v=pSqmAO-m7Lk", "YouTube, WilliamFiset", "A video that explains Dijkstra's algorithm step by step, with a priority queue. It finds the shortest route from one node to all others when no edge has a negative weight.", "Watch the video. Pause and try the examples yourself."),
            X("i11-topo", "Watch: topological sort", "https://www.youtube.com/watch?v=eL-KzMXSXXI", "YouTube, WilliamFiset", "A video that explains topological sort, which puts the nodes of a directed graph with no cycles into an order where every edge points forwards. Think of the order you must take courses when some are required first.", "Watch the video. Pause and try the examples yourself."),
            X("i11-mst", "Watch: Kruskal's algorithm with union-find", "https://www.youtube.com/watch?v=JZBQLXgSGfs", "YouTube, WilliamFiset", "A video on finding a minimum spanning tree, the cheapest set of edges that connects every node. It uses union-find to decide which edges to take.", "Watch the video. Pause and try the examples yourself."),
            C("i11-cp-dij", "Read: CP-Algorithms, Dijkstra", "graph/dijkstra.html", "A second explanation of Dijkstra's algorithm, with code."),
            C("i11-topo2", "Read: CP-Algorithms, topological sort", "graph/topological-sort.html", "A second explanation of ordering tasks so each comes after the ones it depends on, with code."),
            C("i11-kruskal", "Read: CP-Algorithms, Kruskal's algorithm", "graph/mst_kruskal.html", "Builds a minimum spanning tree by taking the cheapest edge that does not make a loop. It uses union-find."),
            X("i11-bf", "Watch: Bellman-Ford", "https://www.youtube.com/watch?v=lyw4FaxrwHg", "YouTube, WilliamFiset", "A video that explains the Bellman-Ford algorithm, which finds shortest paths even when some edges have negative weights, and can detect negative cycles.", "Watch the video. Pause and try the examples yourself."),
            X("i11-fw", "Watch: Floyd-Warshall", "https://www.youtube.com/watch?v=4NQ3HnhyNfQ", "YouTube, WilliamFiset", "A video that explains the Floyd-Warshall algorithm, which finds the shortest path between every pair of nodes using dynamic programming.", "Watch the video. Pause and try the examples yourself."),
            C("i11-01", "Read: CP-Algorithms, 0-1 BFS", "graph/01_bfs.html", "A faster shortest-path method for graphs where every edge costs 0 or 1."),
            L("cpp", X("i11-cph13", "Read: Competitive Programmer's Handbook, chapter 13 (Shortest paths)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 13 of the free Competitive Programmer's Handbook covers finding the cheapest route between nodes in a weighted graph. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 13 in the contents. Read it and try the examples.")),
            { id: "i11-cses", label: "Practice: CSES Graph Algorithms", url: CSES, todo: "Continue the Graph Algorithms section with the shortest-path and spanning-tree problems." }
          ]
        },
        {
          id: "i7", track: "Interview", title: "NeetCode roadmap on LeetCode",
          goal: "Interview problems use the same ideas as the contest track. The roadmap orders them by topic.",
          tasks: [
            { id: "i7-arrays", todo: "Work through the arrays and hashing problems on the roadmap.", label: "Arrays and hashing", url: NEETCODE },
            { id: "i7-twoptr", todo: "Work through the two pointers problems on the roadmap.", label: "Two pointers", url: NEETCODE },
            { id: "i7-stacks", todo: "Work through the stacks problems on the roadmap.", label: "Stacks", url: NEETCODE },
            { id: "i7-bsearch", todo: "Work through the binary search problems on the roadmap.", label: "Binary search", url: NEETCODE },
            { id: "i7-trees", todo: "Work through the trees problems on the roadmap.", label: "Trees", url: NEETCODE },
            { id: "i7-graphs", todo: "Work through the graphs problems on the roadmap.", label: "Graphs", url: NEETCODE },
            { id: "i7-dp", todo: "Work through the dynamic programming problems on the roadmap.", label: "Dynamic programming", url: NEETCODE },
            { id: "i7-window", todo: "Work through the sliding window problems on the roadmap.", label: "Sliding window", url: NEETCODE },
            { id: "i7-linked", todo: "Work through the linked list problems on the roadmap.", label: "Linked list", url: NEETCODE },
            { id: "i7-heap", todo: "Work through the heap and priority queue problems on the roadmap.", label: "Heap / priority queue", url: NEETCODE },
            { id: "i7-backtrack", todo: "Work through the backtracking problems on the roadmap.", label: "Backtracking", url: NEETCODE },
            { id: "i7-tries", todo: "Work through the trie problems on the roadmap.", label: "Tries", url: NEETCODE },
            { id: "i7-greedy", todo: "Work through the greedy problems on the roadmap.", label: "Greedy", url: NEETCODE },
            { id: "i7-intervals", todo: "Work through the intervals problems on the roadmap.", label: "Intervals", url: NEETCODE },
            { id: "i7-bits", todo: "Work through the bit manipulation problems on the roadmap.", label: "Bit manipulation", url: NEETCODE },
            { id: "i7-leetcode", todo: "Solve the roadmap problems on LeetCode.", label: "Practice on LeetCode", url: "https://leetcode.com/" }
          ]
        },
        {
          id: "i8", track: "Interview", title: "Mock interviews",
          tasks: [
            { id: "i8-mock", label: "Do a 45-minute mock interview with a partner, explaining your thinking aloud", source: "Interview practice", skills: "Explaining your thinking clearly under time pressure",
              summary: "In a real coding interview you must talk through your thinking, not only write code. A mock interview is a practice run with a friend. One of you plays the interviewer and gives a problem. The other solves it while explaining out loud.",
              todo: "Arrange a partner from the community, do one 45-minute session, then swap roles." }
          ]
        }
      ]
    },

    {
      id: "advanced",
      name: "Advanced",
      title: "Advanced & ICPC",
      who: "Around Codeforces 1600, or ICPC-bound.",
      focus: "Advanced algorithms and team practice.",
      notes: ["ICPC: teams of 3, one computer, about 5 hours."],
      resources: [
        { label: "CP-Algorithms", url: CPALG },
        { label: "CSES Problem Set", url: CSES },
        { label: "USACO Guide", url: U_GUIDE },
        { label: "ICPC official site", url: "https://icpc.global/" }
      ],
      tipsTitle: "",
      tips: [],
      steps: [
        {
          id: "a8", title: "1. More dynamic programming",
          goal: "Move from simple tables to harder DP: subsequences, ranges, bitmasks and digits.",
          tasks: [
            X("a8-lis", "Watch: longest increasing subsequence", "https://www.youtube.com/watch?v=fV-TF4OvZpk", "YouTube, Back To Back SWE", "A video that explains the longest increasing subsequence problem and builds the dynamic programming solution step by step.", "Watch the video. Pause and try the examples yourself."),
            U("a8-range", "Learn: DP on ranges", "gold/dp-ranges", "DP where the state is a piece of a list, such as everything between positions l and r."),
            U("a8-mask", "Learn: DP with bitmasks", "gold/dp-bitmasks", "Uses the bits of a number to remember which items out of a small set are already used."),
            U("a8-digit", "Learn: digit DP", "gold/digit-dp", "Counting numbers with a given property by building them one digit at a time."),
            C("a8-cp-lis", "Read: CP-Algorithms, longest increasing subsequence", "dynamic_programming/longest_increasing_subsequence.html", "A second explanation of LIS, including the fast version."),
            { id: "a8-cses", label: "Practice: CSES Dynamic Programming", url: CSES, todo: "Finish the Dynamic Programming section." }
          ]
        },
        {
          id: "a10", title: "2. DP speed-ups and matrix exponentiation",
          goal: "Make slow DP fast with optimisation tricks, and use matrices to jump far ahead in a repeating pattern.",
          tasks: [
            C("a10-knap", "Read: CP-Algorithms, knapsack", "dynamic_programming/knapsack.html", "The knapsack problem in depth, with the variants that come up in contests."),
            C("a10-dc", "Read: CP-Algorithms, divide and conquer DP", "dynamic_programming/divide-and-conquer-dp.html", "A trick that speeds up some DP problems by splitting the work in halves, when the best choice moves in one direction."),
            C("a10-knuth", "Read: CP-Algorithms, Knuth's optimization", "dynamic_programming/knuth-optimization.html", "Another DP speed-up, for problems that split a range into two parts."),
            U("a10-cht", "Learn: convex hull trick", "plat/cht", "A way to find the best of many straight lines at a given point very quickly. It speeds up DP transitions that look like a line."),
            C("a10-cht2", "Read: CP-Algorithms, convex hull trick", "geometry/convex_hull_trick.html", "A second explanation of the convex hull trick, with code."),
            X("a10-matrix", "Watch: matrix exponentiation", "https://www.youtube.com/watch?v=eMXNWcbw75E", "YouTube, Errichto", "Errichto explains how to compute the n-th Fibonacci number in about log n steps using matrix powers. The same idea speeds up many sequences defined by a recurrence.", "Watch the video. Pause and try the examples yourself."),
            { id: "a10-cf", label: "Practice: Codeforces, dp tag, 1800 and up", url: CF_PROBLEMS, source: "Codeforces problemset", summary: "Harder dynamic programming problems on Codeforces. Expect to need an optimisation trick or a clever state.", todo: "Use the tag filter for dp and try problems rated 1800 or higher." },
            L("cpp", X("a10-cph23", "Read: Competitive Programmer's Handbook, chapter 23 (Matrices)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 23 of the free Competitive Programmer's Handbook covers using matrices in algorithms, including fast powers. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 23 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "a1", title: "3. Segment trees and Fenwick trees",
          goal: "Answer questions about parts of a list, even while the list keeps changing.",
          tasks: [
            X("a1-purs", "Watch: Fenwick tree, point updates and range sums", "https://www.youtube.com/watch?v=RgITNht_f4Q", "YouTube, WilliamFiset", "A video on the Fenwick tree (binary indexed tree), a short structure that answers range sum queries and handles point updates in log n time.", "Watch the video. Pause and try the examples yourself."),
            C("a1-fenwick", "Read: CP-Algorithms, Fenwick tree", "data_structures/fenwick.html", "A short and fast structure for sums over ranges with updates."),
            C("a1-segtree", "Read: CP-Algorithms, segment tree", "data_structures/segment_tree.html", "A more flexible structure that handles many kinds of range questions."),
            C("a1-sparse", "Read: CP-Algorithms, sparse table", "data_structures/sparse-table.html", "A structure for fast range questions when the list never changes."),
            U("a1-sqrt", "Learn: square root decomposition and Mo's algorithm", "plat/sqrt", "Splitting data into blocks of about square-root size makes updates and queries both fairly fast. Mo's algorithm uses the same idea to answer many questions about parts of a list offline."),
            C("a1-sqrt-cp", "Read: CP-Algorithms, square root decomposition", "data_structures/sqrt_decomposition.html", "A second explanation of blocking, with code."),
            C("a1-treap", "Read: CP-Algorithms, treap", "data_structures/treap.html", "A search tree that stays balanced by giving each item a random priority. A harder structure, so treat it as optional."),
            L("cpp", X("a1-cph28", "Read: Competitive Programmer's Handbook, chapter 28 (Segment trees revisited)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 28 of the free Competitive Programmer's Handbook covers more on segment trees, building on the range queries chapter. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 28 in the contents. Read it and try the examples.")),
            { id: "a1-cses", label: "Practice: CSES Range Queries", url: CSES, todo: "Solve problems from the Range Queries section." }
          ]
        },
        {
          id: "a2", title: "4. Trees, LCA and tree DP",
          goal: "Solve problems on trees, including distances and common ancestors.",
          tasks: [
            U("a2-dp", "Learn: DP on trees", "gold/dp-trees", "Calculating an answer for every node by combining the answers of its children."),
            U("a2-roots", "Learn: rerooting (all roots)", "gold/all-roots", "Getting the answer as if every node were the root, without redoing all the work each time."),
            U("a2-euler", "Learn: Euler tour of a tree", "gold/tree-euler", "Turning a tree into a list so that list tools work on subtrees."),
            X("a2-lca", "Watch: lowest common ancestor (LCA)", "https://www.youtube.com/watch?v=dOAxrhAUIhA", "YouTube, Errichto", "Errichto explains how to find the lowest common ancestor of two nodes in a tree, which is the deepest node that is above both.", "Watch the video. Pause and try the examples yourself."),
            U("a2-diam", "Learn: tree diameter", "gold/tree-diameter", "Finding the longest path in a tree."),
            C("a2-cp-lca", "Read: CP-Algorithms, LCA with binary lifting", "graph/lca_binary_lifting.html", "Another way to find the lowest common ancestor."),
            U("a2-hld", "Learn: heavy-light decomposition", "plat/hld", "Cuts a tree into a few long chains so questions about paths can use a segment tree. It is a hard topic, so come back to it after the others."),
            U("a2-centroid", "Learn: centroid decomposition", "plat/centroid", "Repeatedly splits a tree at its middle point, which lets you count or answer questions about paths efficiently."),
            L("cpp", X("a2-cph18", "Read: Competitive Programmer's Handbook, chapter 18 (Tree queries)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 18 of the free Competitive Programmer's Handbook covers answering questions about paths and subtrees in a tree. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 18 in the contents. Read it and try the examples.")),
            { id: "a2-cses", label: "Practice: CSES Tree Algorithms", url: CSES, todo: "Solve problems from the Tree Algorithms section." }
          ]
        },
        {
          id: "a3", title: "5. String algorithms",
          goal: "Search and compare text quickly.",
          tasks: [
            U("a3-hash", "Learn: hashing", "gold/hashing", "Turning a piece of text into a number so that two pieces can be compared in one step."),
            C("a3-kmp", "Read: CP-Algorithms, prefix function (KMP)", "string/prefix-function.html", "Finds where a pattern appears in a text without checking every position.", "Read the article and implement it."),
            C("a3-z", "Read: CP-Algorithms, Z-function", "string/z-function.html", "A close relative of the prefix function that answers similar questions.", "Read the article and implement it."),
            C("a3-sh", "Read: CP-Algorithms, string hashing", "string/string-hashing.html", "Explains hashing for strings in detail.", "Read the article and implement it."),
            X("a3-trie", "Read: Algorithms 4th Edition, tries", "https://algs4.cs.princeton.edu/52trie", "Algorithms, 4th Edition", "A trie stores words letter by letter along the branches of a tree, so you can find every word with a given beginning quickly. The code is Java, but the idea works in every language.", "Read the section and write a small trie yourself."),
            C("a3-rk", "Read: CP-Algorithms, Rabin-Karp", "string/rabin-karp.html", "Finds a pattern inside a text by comparing hashes instead of letters."),
            C("a3-aho", "Read: CP-Algorithms, Aho-Corasick", "string/aho_corasick.html", "Searches for many words in a text at the same time. It is built on a trie."),
            C("a3-sa", "Read: CP-Algorithms, suffix array", "string/suffix-array.html", "Sorts every ending of a string, which lets you answer many questions about text. A hard topic, so treat it as optional at first."),
            L("cpp", X("a3-cph26", "Read: Competitive Programmer's Handbook, chapter 26 (String algorithms)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 26 of the free Competitive Programmer's Handbook covers hashing and other tools for working with text. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 26 in the contents. Read it and try the examples.")),
            { id: "a3-cses", label: "Practice: CSES String Algorithms", url: CSES, todo: "Solve problems from the String Algorithms section." }
          ]
        },
        {
          id: "a9", title: "6. Combinatorics and more number theory",
          goal: "Count arrangements and work with remainders at a larger scale.",
          tasks: [
            U("a9-combo", "Learn: combinatorics", "gold/combo", "Counting the ways to choose or arrange things, a common need when problems ask for a count."),
            C("a9-binom", "Read: CP-Algorithms, binomial coefficients", "combinatorics/binomial-coefficients.html", "How to compute \"n choose k\" in different situations."),
            C("a9-incl", "Read: CP-Algorithms, inclusion-exclusion", "combinatorics/inclusion-exclusion.html", "A counting method that adds and subtracts overlaps."),
            C("a9-inv", "Read: CP-Algorithms, modular inverse", "algebra/module-inverse.html", "Dividing when you are working with remainders."),
            C("a9-ext", "Read: CP-Algorithms, extended Euclidean algorithm", "algebra/extended-euclid-algorithm.html", "Extends the GCD algorithm to find numbers that satisfy an equation."),
            C("a9-stars", "Read: CP-Algorithms, stars and bars", "combinatorics/stars_and_bars.html", "A counting trick for sharing identical items among people, or splitting a number into parts."),
            C("a9-catalan", "Read: CP-Algorithms, Catalan numbers", "combinatorics/catalan-numbers.html", "A famous sequence that counts things like correct bracket arrangements."),
            C("a9-crt", "Read: CP-Algorithms, Chinese remainder theorem", "algebra/chinese-remainder-theorem.html", "Recovers a number from its remainders when divided by several different numbers."),
            C("a9-phi", "Read: CP-Algorithms, Euler's totient function", "algebra/phi-function.html", "Counts the numbers up to n that share no factor with n. It appears in many modular arithmetic problems."),
            L("cpp", X("a9-cph22", "Read: Competitive Programmer's Handbook, chapter 22 (Combinatorics)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 22 of the free Competitive Programmer's Handbook covers counting arrangements and selections. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 22 in the contents. Read it and try the examples.")),
            L("cpp", X("a9-cph24", "Read: Competitive Programmer's Handbook, chapter 24 (Probability)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 24 of the free Competitive Programmer's Handbook covers working out how likely events are and expected values. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 24 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "a4", title: "7. Advanced graphs, flow and matching",
          goal: "Connected parts, critical points, and the biggest flow through a network.",
          tasks: [
            C("a4-scc", "Read: CP-Algorithms, strongly connected components", "graph/strongly-connected-components.html", "Finding groups of nodes in a directed graph that can all reach each other."),
            C("a4-bridge", "Read: CP-Algorithms, bridges", "graph/bridge-searching.html", "Finding edges whose removal splits the graph."),
            C("a4-cut", "Read: CP-Algorithms, cut vertices", "graph/cutpoints.html", "Finding points whose removal splits the graph."),
            X("a4-flow", "Watch: maximum flow (Ford-Fulkerson)", "https://www.youtube.com/watch?v=LdOnanfc5TM", "YouTube, WilliamFiset", "A video that introduces network flow: how much can you push from a source to a sink through pipes with limited capacity. It explains the Ford-Fulkerson method.", "Watch the video. Pause and try the examples yourself."),
            C("a4-dinic", "Read: CP-Algorithms, Dinic's algorithm", "graph/dinic.html", "A faster flow algorithm."),
            C("a4-match", "Read: CP-Algorithms, Kuhn's bipartite matching", "graph/kuhn_maximum_bipartite_matching.html", "Pairing up items from two groups as much as possible."),
            C("a4-euler", "Read: CP-Algorithms, Euler path", "graph/euler_path.html", "A route that uses every edge of a graph exactly once, and how to tell whether one exists."),
            C("a4-2sat", "Read: CP-Algorithms, 2-SAT", "graph/2SAT.html", "Solves problems made of many either-or rules by turning them into a graph. It builds on strongly connected components."),
            C("a4-mcf", "Read: CP-Algorithms, minimum cost flow", "graph/min_cost_flow.html", "Like maximum flow, but each pipe has a cost and you want the cheapest way to send the flow."),
            { id: "a4-cf", todo: "Solve Div. 1 and Div. 2 problems D to F.", label: "Practice: Codeforces Div. 1 and Div. 2 D to F", url: CF_PROBLEMS },
            L("cpp", X("a4-cph20", "Read: Competitive Programmer's Handbook, chapter 20 (Flows and cuts)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 20 of the free Competitive Programmer's Handbook covers maximum flow and minimum cuts in a network. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 20 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "a5", title: "8. Techniques and geometry",
          goal: "Clever tricks that make slow solutions fast, and problems about shapes.",
          tasks: [
            U("a5-mitm", "Learn: meet in the middle", "gold/meet-in-the-middle", "Split a problem into two halves, solve each separately, then combine."),
            U("a5-tern", "Learn: ternary search", "gold/ternary-search", "A search for the highest or lowest point of a curve."),
            U("a5-geo", "Learn: geometry primitives", "plat/geo-pri", "The basic building blocks for geometry problems: points, vectors, and the cross and dot products."),
            C("a5-basic", "Read: CP-Algorithms, basic geometry", "geometry/basic-geometry.html", "A second explanation of points, vectors and the operations on them, with code."),
            C("a5-area", "Read: CP-Algorithms, area of a simple polygon", "geometry/area-of-simple-polygon.html", "Computes the area of any polygon from its corner points."),
            C("a5-seg", "Read: CP-Algorithms, checking if two segments intersect", "geometry/check-segments-intersection.html", "Decides whether two line segments cross, including the tricky edge cases."),
            U("a5-hull", "Learn: convex hull", "plat/convex-hull", "Finds the smallest convex shape that contains a set of points, as if stretching a rubber band around them."),
            C("a5-hull-cp", "Read: CP-Algorithms, convex hull", "geometry/convex-hull.html", "A second explanation of the convex hull, with code."),
            { id: "a5-cses-adv", label: "Practice: CSES Advanced Techniques", url: CSES, todo: "Solve problems from the Advanced Techniques section." },
            { id: "a5-cses-geo", label: "Practice: CSES Geometry", url: CSES, todo: "Solve problems from the Geometry section." },
            L("cpp", X("a5-cph29", "Read: Competitive Programmer's Handbook, chapter 29 (Geometry)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 29 of the free Competitive Programmer's Handbook covers points, lines and polygons in code. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 29 in the contents. Read it and try the examples."))
          ]
        },
        {
          id: "a12", title: "9. Game theory",
          goal: "Work out who wins a two-player game when both play perfectly.",
          tasks: [
            C("a12-nim", "Read: CP-Algorithms, Sprague-Grundy theorem and Nim", "game_theory/sprague-grundy-nim.html", "The theory behind games where players take turns and the last mover wins. It lets you find the winner of many games with a simple calculation."),
            C("a12-graph", "Read: CP-Algorithms, games on arbitrary graphs", "game_theory/games_on_graphs.html", "Games where the positions and moves form a graph, and how to work out which positions are wins and which are losses."),
            { id: "a12-cf", label: "Practice: Codeforces, games tag", url: CF_PROBLEMS, source: "Codeforces problemset", summary: "Problems about two players taking turns. Start with the easier ones and look for a pattern in small cases.", todo: "Use the tag filter for games and solve problems rated 1400 to 1800." },
            L("cpp", X("a12-cph25", "Read: Competitive Programmer's Handbook, chapter 25 (Game theory)", "https://cses.fi/book/book.pdf", "CSES", "Chapter 25 of the free Competitive Programmer's Handbook covers deciding who wins a game when both players play perfectly. A second explanation to read alongside the lesson above. Its code is in C++.", "Open the book and find chapter 25 in the contents. Read it and try the examples."))
          ]
        },
         {
           id: "a6", title: "10. Team routine",
           tasks: [
             { id: "a6-virtual", label: "Run timed 5-hour virtual contests (Codeforces Gym or past regionals)", source: "Team practice", skills: "Working as a team against the clock",
               summary: "ICPC contests are five hours long and each team shares one computer. A virtual contest replays an old contest with the clock running, so you can practise the real conditions any time.",
               todo: "Pick an old contest, set a five-hour timer with your team, and do it as if it were real." },
             { id: "a6-roles", label: "Split roles: reader, coder, debugger", source: "Team practice", skills: "Teamwork and communication",
               summary: "With only one computer per team, time is precious. Teams often split the work: one person reads the problems and finds the easy ones, one types the code, and one finds bugs.",
               todo: "Agree who does which role, and try it in your next practice contest." },
             { id: "a6-notebook", label: "Build a shared team notebook of tested templates", source: "Team practice", skills: "Preparation and writing reusable code",
               summary: "A team notebook is a set of ready-made pieces of code (templates) for common algorithms, such as a graph search. ICPC teams bring a printed one into the contest so they do not have to retype them.",
               todo: "Collect your team's templates in one document. Test each one before you add it." },
             { id: "a6-review", label: "Review the costliest problems afterwards", source: "Team practice", skills: "Learning from your mistakes",
               summary: "After a practice contest, look at the problems that cost your team the most time or wrong submissions. Working out what went wrong is how a team gets faster.",
               todo: "List the three costliest problems, and write down what slowed you down on each." }
           ]
         },
         {
           id: "a7", title: "11. Getting to a real contest",
           tasks: [
             { id: "a7-regionals", todo: "Check which regionals Ghanaian teams enter this season.", label: "Check which regionals Ghanaian teams enter this season", url: "https://icpc.global/" },
             { id: "a7-confirm", todo: "Confirm eligibility and dates on the official site.", label: "Confirm eligibility and dates on the official site", url: "https://icpc.global/" }
           ]
         }
       ]
     }
  ],

  /* Resources page. Items: { label, url, note? }. Empty categories are hidden. */
  resourcesIntro: "Free books, videos, courses and practice sites. Every link has been opened and checked. Filter by type or language, or search.",
  resources: [
    {
      "type": "book",
      "title": "Competitive Programmer's Handbook",
      "by": "Antti Laaksonen",
      "url": "https://cses.fi/book/book.pdf",
      "desc": "A free book that teaches competitive programming from the ground up: efficiency, sorting, dynamic programming, graphs and more. The code examples are in C++.",
      "level": "All levels",
      "langs": [
        "cpp"
      ],
      "featured": true
    },
    {
      "type": "course",
      "title": "USACO Guide",
      "by": "USACO Guide team",
      "url": "https://usaco.guide/",
      "desc": "Free lessons organised by topic and level, each with practice problems. Most of this roadmap links into it.",
      "level": "All levels",
      "featured": true
    },
    {
      "type": "practice",
      "title": "CSES Problem Set",
      "by": "CSES",
      "url": "https://cses.fi/problemset/",
      "desc": "A free set of practice problems grouped by topic, from beginner to advanced. You submit your code and the site tests it on hidden cases.",
      "level": "All levels",
      "featured": true
    },
    {
      "type": "video",
      "title": "CS50x: Introduction to Computer Science",
      "by": "Harvard",
      "url": "https://cs50.harvard.edu/x/",
      "desc": "Harvard's free introduction to computer science. Watch the lectures and do the problem sets for free. The early weeks use C.",
      "level": "Beginner"
    },
    {
      "type": "video",
      "title": "CS50P: Programming with Python",
      "by": "Harvard",
      "url": "https://cs50.harvard.edu/python/",
      "desc": "Harvard's free beginner Python course, with lectures and problem sets.",
      "level": "Beginner",
      "langs": [
        "python"
      ]
    },
    {
      "type": "video",
      "title": "MIT 6.0001: Intro to CS and Programming in Python",
      "by": "MIT OpenCourseWare",
      "url": "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/video_galleries/lecture-videos/",
      "desc": "MIT's free introduction to programming in Python, with video lectures.",
      "level": "Beginner",
      "langs": [
        "python"
      ]
    },
    {
      "type": "video",
      "title": "MIT 6.006: Introduction to Algorithms",
      "by": "MIT OpenCourseWare",
      "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/video_galleries/lecture-videos/",
      "desc": "MIT's free algorithms course, with video lectures on how common algorithms and data structures work and why.",
      "level": "Intermediate"
    },
    {
      "type": "video",
      "title": "MIT 6.046J: Design and Analysis of Algorithms",
      "by": "MIT OpenCourseWare",
      "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/video_galleries/lecture-videos/",
      "desc": "A harder MIT course on designing and analysing algorithms, with video lectures. Take it after 6.006.",
      "level": "Advanced"
    },
    {
      "type": "book",
      "title": "Think Java",
      "by": "Allen Downey and Chris Mayfield",
      "url": "https://chrismayfield.github.io/ThinkJava2/",
      "desc": "A free book that teaches Java from the very start, with code you can run in the page.",
      "level": "Beginner",
      "langs": [
        "java"
      ]
    },
    {
      "type": "book",
      "title": "Javanotes",
      "by": "David Eck",
      "url": "https://math.hws.edu/javanotes/",
      "desc": "A free online Java textbook written for beginners.",
      "level": "Beginner",
      "langs": [
        "java"
      ]
    },
    {
      "type": "book",
      "title": "Algorithms, 4th Edition",
      "by": "Robert Sedgewick and Kevin Wayne",
      "url": "https://algs4.cs.princeton.edu/",
      "desc": "The free website of a well-known Princeton algorithms textbook. It covers sorting, searching, graphs and strings, with all the code in Java.",
      "level": "Intermediate",
      "langs": [
        "java"
      ]
    },
    {
      "type": "book",
      "title": "Think Python",
      "by": "Allen Downey",
      "url": "https://greenteapress.com/wp/think-python-2e/",
      "desc": "A free book that teaches Python from scratch and explains ideas slowly.",
      "level": "Beginner",
      "langs": [
        "python"
      ]
    },
    {
      "type": "book",
      "title": "A Byte of Python",
      "by": "Swaroop C H",
      "url": "https://python.swaroopch.com/",
      "desc": "A free online book that teaches Python to beginners, one idea at a time.",
      "level": "Beginner",
      "langs": [
        "python"
      ]
    },
    {
      "type": "book",
      "title": "Python for Everybody",
      "by": "Charles Severance",
      "url": "https://www.py4e.com/",
      "desc": "A free beginner Python course, with a book to read online and lecture videos.",
      "level": "Beginner",
      "langs": [
        "python"
      ]
    },
    {
      "type": "book",
      "title": "Think Data Structures",
      "by": "Allen Downey",
      "url": "https://greenteapress.com/wp/think-data-structures/",
      "desc": "A free book on how common data structures work inside, with Java code. A good read once you know the basics.",
      "level": "Intermediate",
      "langs": [
        "java"
      ]
    },
    {
      "type": "book",
      "title": "Open Data Structures",
      "by": "Pat Morin",
      "url": "https://opendatastructures.org/",
      "desc": "A free textbook that explains how common data structures work inside. There are C++, Java and pseudocode editions.",
      "level": "Intermediate",
      "langs": [
        "cpp",
        "java"
      ]
    },
    {
      "type": "book",
      "title": "Algorithms",
      "by": "Jeff Erickson",
      "url": "https://jeffe.cs.illinois.edu/teaching/algorithms/",
      "desc": "A free algorithms textbook and lecture notes. It is demanding and assumes you already know basic data structures.",
      "level": "Advanced"
    },
    {
      "type": "course",
      "title": "LearnCpp",
      "by": "LearnCpp.com",
      "url": "https://www.learncpp.com/",
      "desc": "A free site that teaches C++ step by step, from your first program to advanced topics. Each lesson is short and has examples.",
      "level": "Beginner",
      "langs": [
        "cpp"
      ]
    },
    {
      "type": "course",
      "title": "Helsinki Java MOOC",
      "by": "University of Helsinki",
      "url": "https://java-programming.mooc.fi/",
      "desc": "A free beginner Java course split into parts with exercises. The course is no longer updated, but the basics have not changed.",
      "level": "Beginner",
      "langs": [
        "java"
      ]
    },
    {
      "type": "course",
      "title": "Codeforces EDU",
      "by": "Codeforces",
      "url": "https://codeforces.com/edu/courses",
      "desc": "Courses with lessons and practice problems, hosted on Codeforces.",
      "level": "Intermediate"
    },
    {
      "type": "course",
      "title": "NeetCode roadmap",
      "by": "NeetCode",
      "url": "https://neetcode.io/roadmap",
      "desc": "A roadmap of interview topics, with problems on LeetCode. Use it for the interview track.",
      "level": "All levels"
    },
    {
      "type": "interactive",
      "title": "VisuAlgo",
      "by": "VisuAlgo",
      "url": "https://visualgo.net/",
      "desc": "Free animations that show step by step how data structures and algorithms work. Good for seeing an idea before you code it.",
      "level": "All levels"
    },
    {
      "type": "reference",
      "title": "CP-Algorithms",
      "by": "CP-Algorithms",
      "url": "https://cp-algorithms.com/",
      "desc": "Articles that explain algorithms and data structures, with code. Look a topic up here when you are stuck. It is not meant to be read front to back.",
      "level": "Intermediate to advanced"
    },
    {
      "type": "reference",
      "title": "cppreference",
      "by": "cppreference.com",
      "url": "https://en.cppreference.com/",
      "desc": "The standard reference for C++. Use it to look up exactly how a function or container works. It is not a course.",
      "level": "All levels",
      "langs": [
        "cpp"
      ]
    },
    {
      "type": "reference",
      "title": "Java Tutorials",
      "by": "Oracle",
      "url": "https://docs.oracle.com/javase/tutorial/",
      "desc": "Oracle's official Java lessons in short sections. They were written for an older Java version, but the basics and collections still apply.",
      "level": "Beginner",
      "langs": [
        "java"
      ]
    },
    {
      "type": "reference",
      "title": "Python documentation",
      "by": "Python Software Foundation",
      "url": "https://docs.python.org/3/",
      "desc": "The official Python documentation: a good tutorial, plus a page for every built-in tool.",
      "level": "All levels",
      "langs": [
        "python"
      ]
    },
    {
      "type": "practice",
      "title": "Codeforces problemset",
      "by": "Codeforces",
      "url": "https://codeforces.com/problemset",
      "desc": "A large archive of problems you can filter by rating and tag.",
      "level": "All levels"
    },
    {
      "type": "practice",
      "title": "AtCoder",
      "by": "AtCoder",
      "url": "https://atcoder.jp/",
      "desc": "A contest site with regular contests and an archive of problems.",
      "level": "All levels"
    },
    {
      "type": "practice",
      "title": "LeetCode",
      "by": "LeetCode",
      "url": "https://leetcode.com/",
      "desc": "A practice platform for interview-style problems.",
      "level": "All levels"
    },
    {
      "type": "contest",
      "title": "Codeforces contests",
      "by": "Codeforces",
      "url": "https://codeforces.com/contests",
      "desc": "Timed contests. Join one live, or replay an old one in your own time.",
      "level": "All levels"
    },
    {
      "type": "contest",
      "title": "ICPC",
      "by": "ICPC",
      "url": "https://icpc.global/",
      "desc": "The official ICPC site, with regionals, eligibility and dates.",
      "level": "Advanced"
    }
  ],
  groups: [
    { id: "community", name: "Ghana CP Community", url: "https://chat.whatsapp.com/C6Hkz05eXFe6LQe9hn5B40" },
    { id: "foundations", name: "Foundations & Beginners (Unrated / Codeforces 800–1100)", url: "https://chat.whatsapp.com/Iy20AhDG35Z2BFDfaTWoNx" },
    { id: "intermediate", name: "Intermediate & Interview Prep (Codeforces 1200–1500)", url: "https://chat.whatsapp.com/FkNFTt3KauwHLaYb3CaoJm" },
    { id: "advanced", name: "Advanced & ICPC Squad (Codeforces 1600+)", url: "https://chat.whatsapp.com/K4gFM9riU3mEe5Nt71dvum" },
    { id: "help-desk", name: "Debugging & Help Desk", url: "https://chat.whatsapp.com/BiVgpvKSIFZECwIaVCfAfE" },
    { id: "general", name: "General", url: "https://chat.whatsapp.com/JJ05gIUQ9xL9BuCkJHaEAY" }
  ],

  help: {
    guideTitle: "How to use the roadmap",
    guideIntro: "Four steps. Pick your language at the top first, so you get the lessons for it.",
    guide: [
      { title: "Tap a topic", text: "Scroll the roadmap and tap a topic bubble. Start at the top if you are new.", img: "images/guide-1-topic.png", w: 1000, h: 390, alt: "The roadmap with the Binary search and two pointers topic outlined in red." },
      { title: "Tap Start", text: "A panel opens with the topic's lessons in order. Tap Start, or tap any lesson in the list.", img: "images/guide-2-start.png", w: 554, h: 681, alt: "The topic panel with the Start button outlined in red." },
      { title: "Tap the big button", text: "Most lessons, videos and problems open right here, and the roadmap marks the lesson as Learning. A few sites only open in a new tab, and the button says so.", img: "images/guide-3-button.png", w: 554, h: 681, alt: "The lesson panel with the big Watch it here button outlined in red." },
      { title: "Come back and press Next", text: "When you finish, press Next to move on. If the lesson opened in a new tab, come back to this one first. Progress is saved for you. Already know a lesson? Press Skip.", img: "images/guide-4-next.png", w: 554, h: 681, alt: "The lesson panel with the Next button outlined in red." }
    ],
    lead: "Fill in the template, then run the checklist.",
    templateTitle: "Help-request template",
    templateIntro: "",
    template: [
      "1) Problem link and name:",
      "",
      "2) What I tried (one or two sentences):",
      "",
      "3) My code (link to a paste or Codeforces submission, not a screenshot):",
      "",
      "4) A small input where the output is wrong:",
      "Input:",
      "Expected output:",
      "Actual output:",
      "",
      "5) Verdict (for example WA on test 3, TLE, RE):",
      ""
    ].join("\n"),
    checklistTitle: "Debugging checklist",
    checklist: [
      "Reread the statement and the input/output format.",
      "Test the smallest cases (n = 1, all values equal, maximum values).",
      "Use 64-bit integers (long long) when values can pass about 2 billion.",
      "Check for off-by-one errors.",
      "For TLE, compare your complexity with the limits (about 10^8 simple operations per second).",
      "Write a brute force solution and stress-test against it."
    ],
    etiquetteTitle: "Etiquette",
    etiquette: [
      "Helpers hint first, and give code only if asked again.",
      "Never post full solutions to a running contest."
    ]
  }
};

/* Plain-language description of what each non-CSES task involves.
   Written for beginners; shown in the task dialog under "What this task is". */
var TASK_NOTES = {
  "f1-io": "Every contest problem reads its input and prints its answer. This is the first thing to learn: how to do that in your language. The lessons show you how.",
  "f3-cf800": "Codeforces gives each problem a rating. 800 is the easiest. You will filter the problem list to that rating and solve ten of them, which builds speed on simple problems.",
  "f3-round": "A round is a timed contest, usually two hours. Div. 3 and Div. 4 rounds are made for newer coders. Live means you take part at the scheduled time. Virtual means you replay an old round with the clock running, any time you like.",
  "f4-upsolve": "After a contest, go back to the problems you could not solve and solve them anyway. This is one of the best ways to learn, because you are working on problems just beyond your current level.",
  "i1-usaco": "Sorting puts data in order. Binary search finds a value in a sorted list very quickly. You will read the lessons on both, then use them in the practice problems.",
  "i1-cpalg": "A second explanation of sorting and binary search. Reading a topic from two different sources often makes it click.",
  "i2-usaco": "Prefix sums let you add up part of a list instantly. Two pointers is a way of scanning a list with two markers. You will read the lessons on both.",
  "i2-cf": "Practice on Codeforces problems that are a step harder than the beginner ones. Use the rating filter to find them.",
  "i3-usaco": "A greedy algorithm solves a problem by always taking the best-looking option right now. These lessons show when that works and when it does not.",
  "i3-cf": "Div. 2 contests have problems labelled A, B, C and so on, getting harder. A to C are the easier ones, so you will practise those.",
  "i4-usaco": "Dynamic programming solves a big problem by solving smaller versions of it first and remembering the answers. It is a key topic, and it takes time to get used to.",
  "i4-edu": "Codeforces EDU has video lessons and exercises. You will find the dynamic programming material there and work through it.",
  "i5-cpalg": "BFS and DFS are two ways of exploring a network of connected points, like a map of roads. Shortest paths find the quickest route between two points. You will read the articles on each.",
  "i6-cpalg": "Union-find (DSU) keeps track of which items belong to the same group. Number theory is the maths of whole numbers, like divisibility. You will read the basics of both.",
  "i6-cf": "Practice on Codeforces problems rated 1200 to 1600. This is the range you will work on before moving up to the Advanced tier.",
  "i7-arrays": "Interview problems about lists of values, solved by using a hash map to look things up quickly.",
  "i7-twoptr": "Interview problems solved by scanning a list with two markers moving through it.",
  "i7-stacks": "A stack is a pile where you only add or remove from the top. These interview problems show where that is useful.",
  "i7-bsearch": "Interview problems that use binary search to find an answer quickly in sorted data.",
  "i7-trees": "Interview problems about trees, which are structures that branch like a family tree.",
  "i7-graphs": "Interview problems about networks of connected points, such as maps and friend connections.",
  "i7-dp": "Interview problems solved by breaking them into smaller problems and remembering the answers.",
  "i7-leetcode": "The roadmap's problems are solved and submitted on LeetCode. You write your code there and the site checks it for you.",
  "a1-cpalg": "Segment trees and Fenwick trees answer questions about parts of a list quickly, even when the list keeps changing. You will read the articles and then code them yourself.",
  "a2-cpalg": "A tree is a structure that branches. LCA means finding the closest shared ancestor of two points. Tree DP means solving a problem on a tree by combining answers from its branches.",
  "a3-kmp": "KMP is a fast way to find one piece of text inside another. Read the article, then write the code yourself without looking.",
  "a3-z": "The Z-function is a tool that tells you how much each part of a string matches the start of it. Read the article, then write the code yourself.",
  "a3-hash": "String hashing turns text into a number so two strings can be compared quickly. Read the article, then write the code yourself.",
  "a4-cpalg": "Network flow is about how much can move through a network, like water through pipes. Matching is about pairing things up, like jobs and workers. You will read the articles on both.",
  "a4-cf": "Harder Codeforces problems, labelled D to F. They may take a long time, and that is normal at this level.",
  "a5-usaco": "The Gold and Platinum parts of the USACO Guide cover advanced topics. You will work through the modules in order.",
  "a7-regionals": "Teams enter ICPC through regional contests. You will look up which regionals Ghanaian teams take part in this season.",
  "a7-confirm": "ICPC has rules about who can enter and when. You will check these on the official site so there are no surprises."
};

/* Give the CSES section tasks a summary built from the section data above. */
(function () {
  window.CPC_DATA.tiers.forEach(function (tier) {
    tier.steps.forEach(function (step) {
      step.tasks.forEach(function (task) {
        if (TASK_NOTES[task.id]) task.summary = TASK_NOTES[task.id];
        var key = CSES_SECTION_FOR[task.id];
        if (!key) return;
        var sec = CSES_SECTIONS[key];
        task.source = "CSES Problem Set";
        task.summary = "A set of " + sec.count + " problems on " + sec.topic + ". Work through them from the top of the list.";
      });
    });
  });
})();
