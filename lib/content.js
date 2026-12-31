// CODEVERSE X — content data
// Plain data only: worlds, missions, blog posts, FAQs, achievements, and paths.
// Course slugs referenced here come from the fixed course catalogue.

export const worlds = [
  {
    slug: "frontend-galaxy",
    name: "Frontend Galaxy",
    color: "#38bdf8",
    tagline: "Build interfaces people can actually use",
    description:
      "Frontend Galaxy is where layout, typography, colour, and interaction come together into real web pages. You will learn to structure content semantically, style it responsively, and check your work at phone, tablet, and desktop widths before calling it done.",
    skills: ["Semantic HTML", "Responsive CSS", "Flexbox and Grid", "Accessibility basics", "Visual hierarchy"],
    courseSlugs: ["html-foundations", "css-mastery"],
  },
  {
    slug: "javascript-world",
    name: "JavaScript World",
    color: "#facc15",
    tagline: "Make pages think, react, and remember",
    description:
      "JavaScript World covers the language itself before any framework: values, functions, arrays, objects, and the DOM. The goal is not memorising syntax, but being able to read a problem, break it into steps, and write code you can explain line by line.",
    skills: ["Functions and scope", "Arrays and objects", "DOM manipulation", "Events", "Async basics with fetch"],
    courseSlugs: ["javascript-core"],
  },
  {
    slug: "react-dimension",
    name: "React Dimension",
    color: "#22d3ee",
    tagline: "Components, state, and full-stack React",
    description:
      "React Dimension moves from single components to complete applications with routing, data fetching, and server rendering. You will practise lifting state up, keeping components small, and knowing when a piece of UI belongs on the server instead of the browser.",
    skills: ["Components and props", "State and effects", "Forms and validation", "Routing", "Server components"],
    courseSlugs: ["react-dimension", "nextjs-fullstack"],
  },
  {
    slug: "python-planet",
    name: "Python Planet",
    color: "#4ade80",
    tagline: "Readable code for scripts, data, and automation",
    description:
      "Python Planet teaches a language prized for clarity, from variables and loops to functions, files, and small command-line tools. It is also the natural on-ramp to data work and AI development, so the habits you build here carry forward.",
    skills: ["Python syntax", "Lists and dictionaries", "Functions", "File handling", "Error handling"],
    courseSlugs: ["python-planet"],
  },
  {
    slug: "backend-universe",
    name: "Backend Universe",
    color: "#a78bfa",
    tagline: "APIs, servers, and the logic behind the screen",
    description:
      "Backend Universe is about everything the user never sees: routes, validation, authentication, and responses that fail gracefully instead of silently. You will build APIs with Node.js and Express and learn to test them like a client would.",
    skills: ["REST API design", "Express routing", "Request validation", "Authentication basics", "Error handling"],
    courseSlugs: ["nodejs-express", "nextjs-fullstack"],
  },
  {
    slug: "database-realm",
    name: "Database Realm",
    color: "#34d399",
    tagline: "Store data so you can find it again",
    description:
      "Database Realm covers modelling documents, querying them efficiently, and updating records without corrupting what is already there. You will work with MongoDB collections, indexes, and aggregation ideas that show up in real product backends.",
    skills: ["Document modelling", "CRUD operations", "Queries and filters", "Indexes", "Aggregation basics"],
    courseSlugs: ["mongodb-realm"],
  },
  {
    slug: "ai-laboratory",
    name: "AI Laboratory",
    color: "#f472b6",
    tagline: "Use AI models as a builder, not a bystander",
    description:
      "AI Laboratory shows how to call language models from your own code, shape prompts, and handle the messy reality of rate limits and imperfect output. You will also learn where AI helps most in a product and where plain, deterministic code is still the right answer.",
    skills: ["Prompt design", "Calling AI APIs", "Structured output", "Fallback handling", "Evaluating responses"],
    courseSlugs: ["ai-development", "python-planet"],
  },
  {
    slug: "developer-arena",
    name: "Developer Arena",
    color: "#fb923c",
    tagline: "Git, algorithms, and interview-ready problem solving",
    description:
      "Developer Arena is the training ground for the skills around the code: version control with Git and GitHub, plus data structures and algorithms explained through practice. It is where you learn to collaborate without overwriting a teammate's work and to reason about efficiency.",
    skills: ["Git branching", "Pull requests", "Big O basics", "Sorting and searching", "Problem decomposition"],
    courseSlugs: ["git-github", "dsa-algorithms"],
  },
];

export const missions = [
  {
    slug: "add-two-numbers",
    title: "Signal Sum",
    category: "JavaScript",
    difficulty: "Easy",
    xp: 50,
    brief:
      "Your first transmission from JavaScript World is a simple one: add two numbers together. Return the sum so the console can confirm the signal arrived intact.",
    requirements: [
      "Define solve(a, b) so it returns a + b",
      "Handle negative numbers correctly",
      "Return a number, not a string",
    ],
    starter: "function solve(a, b) {\n  // TODO: return the sum of a and b\n}",
    tests: [
      { name: "adds two positive numbers", call: "solve(2, 3)", expected: 5 },
      { name: "handles a negative number", call: "solve(-1, 1)", expected: 0 },
      { name: "handles zeros", call: "solve(0, 0)", expected: 0 },
      { name: "adds larger numbers", call: "solve(40, 2)", expected: 42 },
    ],
    hints: [
      "The + operator adds numbers when both sides are numbers.",
      "Make sure you use return, not console.log, so the test can read the value.",
    ],
  },
  {
    slug: "visible-nav-items",
    title: "Visible Navigation",
    category: "Frontend",
    difficulty: "Easy",
    xp: 80,
    brief:
      "A navigation bar receives a list of items, but some of them are hidden for the current visitor. Return only the names of the visible items, in their original order.",
    requirements: [
      "Accept an array of objects shaped like { name, visible }",
      "Keep only items where visible is true",
      "Return an array of name strings in original order",
      "Return an empty array when nothing is visible",
    ],
    starter: "function solve(items) {\n  // TODO: return the names of items where visible is true\n}",
    tests: [
      {
        name: "keeps visible items only",
        call: "solve([{ name: 'Home', visible: true }, { name: 'Admin', visible: false }, { name: 'About', visible: true }])",
        expected: ["Home", "About"],
      },
      {
        name: "returns empty array when none are visible",
        call: "solve([{ name: 'Admin', visible: false }])",
        expected: [],
      },
      { name: "handles an empty list", call: "solve([])", expected: [] },
    ],
    hints: [
      "Array.prototype.filter keeps items that pass a test.",
      "After filtering, use map to turn each item into its name.",
    ],
  },
  {
    slug: "toggle-task-state",
    title: "Toggle the Task",
    category: "React",
    difficulty: "Medium",
    xp: 120,
    brief:
      "In a React to-do list, clicking a task should flip its done state without mutating the original array. Return a new array where only the matching task is toggled.",
    requirements: [
      "Accept an array of tasks shaped like { id, title, done } and an id",
      "Return a new array; do not mutate the input tasks",
      "Flip done only for the task whose id matches",
      "Leave every other task unchanged",
    ],
    starter: "function solve(tasks, id) {\n  // TODO: return a new array with the matching task's done value flipped\n}",
    tests: [
      {
        name: "toggles the matching task on",
        call: "solve([{ id: 1, title: 'Learn HTML', done: false }, { id: 2, title: 'Learn CSS', done: true }], 1)",
        expected: [
          { id: 1, title: "Learn HTML", done: true },
          { id: 2, title: "Learn CSS", done: true },
        ],
      },
      {
        name: "toggles the matching task off",
        call: "solve([{ id: 1, title: 'Learn HTML', done: true }], 1)",
        expected: [{ id: 1, title: "Learn HTML", done: false }],
      },
      {
        name: "leaves the list unchanged when the id is missing",
        call: "solve([{ id: 1, title: 'Learn HTML', done: false }], 99)",
        expected: [{ id: 1, title: "Learn HTML", done: false }],
      },
    ],
    hints: [
      "map is the standard way to produce a new array from an old one in React state updates.",
      "For the matching task, spread it into a new object: { ...task, done: !task.done }.",
    ],
  },
  {
    slug: "count-active-users",
    title: "Active Crew Count",
    category: "Backend",
    difficulty: "Easy",
    xp: 80,
    brief:
      "The backend needs a quick headcount for an admin dashboard. Count how many users in the list have their active flag set to true.",
    requirements: [
      "Accept an array of users shaped like { name, active }",
      "Return the number of users where active is true",
      "Return 0 for an empty array",
    ],
    starter: "function solve(users) {\n  // TODO: return how many users have active === true\n}",
    tests: [
      {
        name: "counts active users",
        call: "solve([{ name: 'Ayesha', active: true }, { name: 'Bilal', active: false }, { name: 'Chen', active: true }])",
        expected: 2,
      },
      { name: "returns zero when none are active", call: "solve([{ name: 'Bilal', active: false }])", expected: 0 },
      { name: "handles an empty list", call: "solve([])", expected: 0 },
    ],
    hints: [
      "filter the array first, then read its length.",
      "Or use reduce to accumulate a count in one pass.",
    ],
  },
  {
    slug: "top-scorers-query",
    title: "Top Scorers Query",
    category: "Database",
    difficulty: "Medium",
    xp: 140,
    brief:
      "A leaderboard query should return the names of players who scored at least the given minimum, best score first. Think of it as a filter, a sort, and a projection in one small function.",
    requirements: [
      "Accept an array of records shaped like { name, score } and a minimum score",
      "Keep only records with score greater than or equal to the minimum",
      "Sort the kept records by score, highest first",
      "Return only the names, as an array of strings",
    ],
    starter: "function solve(records, minScore) {\n  // TODO: filter by minScore, sort by score descending, return names\n}",
    tests: [
      {
        name: "filters, sorts, and returns names",
        call: "solve([{ name: 'Ayesha', score: 80 }, { name: 'Bilal', score: 95 }, { name: 'Chen', score: 60 }], 70)",
        expected: ["Bilal", "Ayesha"],
      },
      {
        name: "includes scores equal to the minimum",
        call: "solve([{ name: 'Dana', score: 70 }, { name: 'Eli', score: 69 }], 70)",
        expected: ["Dana"],
      },
      { name: "returns empty array when nobody qualifies", call: "solve([{ name: 'Eli', score: 10 }], 50)", expected: [] },
    ],
    hints: [
      "Chain the steps: filter, then sort with (a, b) => b.score - a.score, then map to names.",
      "Copy the array before sorting if you want to avoid mutating the caller's data.",
    ],
  },
  {
    slug: "build-query-string",
    title: "Build the Query String",
    category: "API",
    difficulty: "Medium",
    xp: 140,
    brief:
      "Before calling an API, the client needs a query string built from a params object. Join each key and value with an equals sign and separate pairs with ampersands, skipping empty values.",
    requirements: [
      "Accept an object of string values, for example { q: 'react', page: '2' }",
      "Return pairs joined as key=value with & between them, in key order",
      "Skip entries whose value is an empty string",
      "Return an empty string for an empty object",
    ],
    starter: "function solve(params) {\n  // TODO: build a query string like 'q=react&page=2', skipping empty values\n}",
    tests: [
      { name: "joins multiple params", call: "solve({ q: 'react', page: '2' })", expected: "q=react&page=2" },
      { name: "skips empty values", call: "solve({ q: 'css', filter: '' })", expected: "q=css" },
      { name: "handles an empty object", call: "solve({})", expected: "" },
      { name: "handles a single param", call: "solve({ lang: 'ur' })", expected: "lang=ur" },
    ],
    hints: [
      "Object.entries(params) gives you [key, value] pairs to work with.",
      "Filter first, then map each pair to a string, then join with '&'.",
    ],
  },
  {
    slug: "cart-total",
    title: "Checkout Total",
    category: "Full-Stack",
    difficulty: "Medium",
    xp: 160,
    brief:
      "The storefront cart and the server must agree on the total before an order is placed. Compute the total price of the cart, multiplying each item's price by its quantity.",
    requirements: [
      "Accept an array of items shaped like { name, price, qty }",
      "Return the sum of price * qty for every item",
      "Return 0 for an empty cart",
    ],
    starter: "function solve(cart) {\n  // TODO: return the total of price * qty for all items\n}",
    tests: [
      {
        name: "totals a mixed cart",
        call: "solve([{ name: 'Keyboard', price: 50, qty: 2 }, { name: 'Mouse', price: 25, qty: 1 }])",
        expected: 125,
      },
      { name: "handles a single item", call: "solve([{ name: 'Cable', price: 10, qty: 3 }])", expected: 30 },
      { name: "returns zero for an empty cart", call: "solve([])", expected: 0 },
    ],
    hints: [
      "reduce is built for turning a list into a single number.",
      "Start the accumulator at 0 so an empty cart returns 0 instead of throwing.",
    ],
  },
  {
    slug: "find-the-maximum",
    title: "Hunt the Largest Signal",
    category: "Debugging",
    difficulty: "Easy",
    xp: 90,
    brief:
      "A monitoring helper is supposed to report the largest reading, but it keeps returning the wrong value for negative readings. Write a correct version that works for any list of numbers.",
    requirements: [
      "Accept an array of numbers and return the largest one",
      "Work correctly when every number is negative",
      "Return null for an empty array",
    ],
    starter: "function solve(numbers) {\n  // TODO: return the largest number, or null if the array is empty\n}",
    tests: [
      { name: "finds the maximum", call: "solve([3, 9, 4])", expected: 9 },
      { name: "works with all-negative numbers", call: "solve([-5, -2, -8])", expected: -2 },
      { name: "handles a single number", call: "solve([7])", expected: 7 },
      { name: "returns null for an empty array", call: "solve([])", expected: null },
    ],
    hints: [
      "Starting your maximum at 0 is the classic bug here; start from the first element instead.",
      "Math.max(...numbers) works, but check the empty case before using it.",
    ],
  },
  {
    slug: "group-by-category",
    title: "Sort the Cargo",
    category: "JavaScript",
    difficulty: "Hard",
    xp: 220,
    brief:
      "Incoming cargo items each carry a category, and the warehouse wants them grouped before storage. Return an object whose keys are categories and whose values are arrays of item names.",
    requirements: [
      "Accept an array of items shaped like { name, category }",
      "Return an object mapping each category to an array of names",
      "Keep names in their original order within each category",
      "Return an empty object for an empty array",
    ],
    starter: "function solve(items) {\n  // TODO: group item names by category into an object\n}",
    tests: [
      {
        name: "groups items by category",
        call: "solve([{ name: 'Apple', category: 'fruit' }, { name: 'Carrot', category: 'veg' }, { name: 'Banana', category: 'fruit' }])",
        expected: { fruit: ["Apple", "Banana"], veg: ["Carrot"] },
      },
      {
        name: "handles a single category",
        call: "solve([{ name: 'Apple', category: 'fruit' }])",
        expected: { fruit: ["Apple"] },
      },
      { name: "handles an empty list", call: "solve([])", expected: {} },
    ],
    hints: [
      "Start with an empty object and create the array for a category the first time you see it.",
      "The pattern result[item.category] = result[item.category] || [] sets up the bucket before pushing.",
    ],
  },
];

export const blogPosts = [
  {
    slug: "how-to-learn-html-without-memorising-tags",
    title: "How to Learn HTML Without Memorising Every Tag",
    category: "Frontend",
    minutes: 5,
    date: "2026-12-20",
    excerpt:
      "You do not need to memorise the whole HTML spec. Learn the handful of elements that carry meaning, and let structure do the heavy lifting.",
    body: [
      "Most beginners open an HTML cheat sheet, see well over a hundred elements, and assume the job is memorisation. It is not. In day-to-day work you will reach for a small core set again and again: headings, paragraphs, links, images, lists, buttons, forms, and the structural landmarks like header, nav, main, section, and footer. Learn those properly and you can build the skeleton of almost any page.",
      "The real skill is choosing the element that describes what the content is, not what it looks like. A heading is a heading because it introduces a section, not because it is big and bold; CSS handles the size. When you pick elements by meaning, screen readers can navigate your page, search engines understand it better, and your future self can read the markup months later without guessing.",
      "A practical way to practise is to take a page you use every day and sketch its outline on paper: where is the navigation, what is the main content, which parts are lists, where would a form go? Then rebuild just that skeleton with plain HTML and no styling at all. If the page still makes sense unstyled, your structure is sound, and styling it becomes a much easier second step.",
      "Forms deserve special attention because they are where users give you data. Every input needs a label connected with the for and id attributes, and choosing the right input type — email, tel, number, date — gives mobile users the correct keyboard for free. These small choices are the difference between a form that feels broken and one that feels effortless.",
      "Finally, validate as you go. Browsers are forgiving and will render broken markup without complaint, which hides mistakes until they cause layout bugs. Running your page through a validator, and checking it with the keyboard alone, catches unclosed tags, missing alt text, and unreachable buttons early, while they are still cheap to fix.",
    ],
  },
  {
    slug: "flexbox-vs-grid-when-to-use-which",
    title: "Flexbox vs Grid: When to Use Which",
    category: "Frontend",
    minutes: 6,
    date: "2026-12-18",
    excerpt:
      "Flexbox and Grid are not rivals. One arranges items along a line, the other controls rows and columns together — here is how to choose in seconds.",
    body: [
      "The confusion between Flexbox and Grid usually comes from the fact that both can centre a box and both can lay out a row of cards. The difference is the direction of control. Flexbox is one-dimensional: you lay items along a single axis, either a row or a column, and the items themselves influence how much space they take. Grid is two-dimensional: you define rows and columns up front, and items are placed into that structure.",
      "Reach for Flexbox when the content should decide the layout. Navigation bars, button groups, toolbars, and a row of tags are classic cases: the items have natural sizes, they should sit next to each other, and wrapping onto the next line when space runs out is exactly what you want. Properties like justify-content, align-items, and gap make this a few lines of CSS.",
      "Reach for Grid when the layout should decide where content goes. A page shell with a header, sidebar, and main area, a photo gallery, or a dashboard of cards that must line up in both directions are Grid jobs. Defining grid-template-columns with fr units lets the browser divide space proportionally, and auto-fit with minmax gives you a responsive card layout without a single media query.",
      "In real projects the two combine constantly. A common pattern is a Grid for the overall page or card collection, with Flexbox inside each card to arrange the title, text, and button. Thinking in layers — Grid for the macro layout, Flexbox for the micro arrangement inside components — removes most of the guesswork.",
      "If you are stuck choosing, ask one question: do I need to control rows and columns at the same time? If yes, Grid. If the items simply flow in one direction, Flexbox. That single test resolves the majority of layout decisions you will face, and both tools reward the same habit: use gap for spacing instead of margins on every child.",
    ],
  },
  {
    slug: "javascript-array-methods-you-will-use-daily",
    title: "The JavaScript Array Methods You Will Use Every Day",
    category: "JavaScript",
    minutes: 7,
    date: "2026-12-15",
    excerpt:
      "map, filter, reduce, find, and some cover most of the list processing in real apps. Here is what each one is for, with examples you can reuse.",
    body: [
      "Almost every application is, at heart, lists of things: users, products, messages, tasks. JavaScript gives you a set of array methods that describe what you want instead of how to loop, and learning five of them well will change how your code reads. The key idea behind all of them is that they take a function and apply it to each item, returning something new rather than mutating the original array.",
      "map transforms every item into something else, keeping the same length: turning a list of users into a list of names, or a list of prices into a list with tax added. filter keeps only the items that pass a test: active users, visible navigation items, products in stock. In practice the two chain together constantly — filter first, then map the survivors into the shape your UI needs.",
      "reduce is the general-purpose one: it folds a list down to a single value, such as a cart total, a count, or an object grouping items by category. It looks intimidating at first, but every reduce is the same shape — an accumulator, the current item, and a starting value. If you can describe the result as 'start with this, then combine each item in', reduce is your tool.",
      "find returns the first item that matches, which is perfect for looking up a record by id, while some and every answer yes-or-no questions about the whole list: is any item out of stock, are all fields valid? Reaching for these instead of a manual loop makes the intent obvious to the next reader, and they stop early as soon as the answer is known.",
      "One warning that saves hours of debugging: map and filter return new arrays, but the objects inside are still the same references. If you modify an object after mapping, you modify the original too. When you need a changed copy — the classic React state update — spread the object into a new one, as in { ...task, done: true }. Immutable updates like this are what make UI frameworks able to detect changes reliably.",
    ],
  },
  {
    slug: "react-state-without-the-headache",
    title: "React State Without the Headache",
    category: "React",
    minutes: 6,
    date: "2026-12-12",
    excerpt:
      "Most React confusion is really state confusion. Keep state minimal, derive everything else, and update it immutably — the rest follows.",
    body: [
      "When a React component misbehaves, the cause is usually state: too much of it, stored in the wrong place, or mutated directly. The first discipline is minimalism. State should hold only what cannot be computed from props or other state. If you store a list of tasks and also a count of completed tasks, the two will eventually disagree; instead, store the list and compute the count during render. Derived values are always in sync because they are calculated fresh every time.",
      "The second discipline is placement. State should live in the lowest component that needs it, and only move up when siblings need to share it — the pattern called lifting state up. Keeping state local means fewer components re-render, fewer props threaded through layers that do not care, and code that is easier to delete or move later. Global state tools have their place, but they are not the starting point.",
      "The third discipline is immutability. React decides whether to re-render by comparing references, so pushing into an existing array or editing an object in place can leave the screen showing stale data. Always produce new arrays and objects: map to change one item, filter to remove one, spread to copy an object with one field changed. These patterns feel verbose for a week and then become automatic.",
      "Effects are the other common source of pain. useEffect is for synchronising with things outside React — fetching data, subscriptions, timers — not for reacting to your own state changes. If you find yourself writing an effect that sets state based on other state, that value probably should have been derived during render or computed in the event handler instead. Fewer effects means fewer loops and fewer surprises.",
      "A useful test for any component is to ask three questions: what is the smallest state this needs, who owns it, and what can be derived? Answer those before writing code and most React problems never appear. The framework rewards components that are boring: props in, UI out, state kept small and honest.",
    ],
  },
  {
    slug: "designing-your-first-rest-api",
    title: "Designing Your First REST API",
    category: "Backend",
    minutes: 7,
    date: "2026-12-08",
    excerpt:
      "Resources, verbs, status codes, and honest error messages. A practical checklist for an API that other developers will enjoy using.",
    body: [
      "A REST API is a contract: given this URL and this method, you will get that response. The design work is mostly deciding the nouns. Resources are things — users, courses, orders — and URLs name them in the plural, like /api/courses. Actions come from the HTTP method: GET reads, POST creates, PATCH updates part of a resource, DELETE removes it. When the URL contains a verb, such as /api/getCourses, the design has usually drifted.",
      "Status codes are part of the contract too, and clients depend on them. Return 200 for a successful read, 201 when you created something, 400 when the client sent invalid data, 401 when they are not signed in, 404 when the resource does not exist, and 500 only for genuine server faults. Sending 200 with an error message inside forces every client to guess, and they will guess differently.",
      "Validation belongs on the server even if the frontend already checks. The frontend check is for user experience; the server check is for safety, because anyone can call your API directly. Validate types, required fields, and lengths, and return errors that name the field and the problem — 'email is required' helps a developer fix their request in seconds, while 'invalid input' sends them guessing.",
      "Keep response shapes consistent. If a list endpoint returns an array, a single-item endpoint should return the object, and errors should always use the same structure. Consistency sounds dull, but it is what lets frontend code be written once instead of special-casing every endpoint. Decide the shape early, write it down, and treat changes to it as breaking changes.",
      "Finally, test your API the way a client would: with real HTTP requests, including the unhappy paths. Send missing fields, wrong types, and ids that do not exist, and confirm the responses are sensible. An API that fails gracefully is not a luxury — it is the difference between a frontend that can show a helpful message and one that shows a blank screen.",
    ],
  },
  {
    slug: "git-habits-that-save-teams",
    title: "Git Habits That Save Teams (and Solo Developers)",
    category: "Developer Tools",
    minutes: 5,
    date: "2026-12-05",
    excerpt:
      "Small commits, clear messages, short-lived branches. The unglamorous Git habits that prevent the 2 a.m. merge-conflict panic.",
    body: [
      "Git problems are rarely caused by Git itself; they are caused by big, vague units of work. A commit that changes forty files with the message 'updates' cannot be reviewed, cannot be reverted safely, and cannot be understood later. Small commits that each do one thing — fix the login redirect, add the empty-state message — turn history into a story you can actually read when something breaks.",
      "Commit messages deserve the same care. A good message says what changed and, when it is not obvious, why: 'Redirect to dashboard after login so users land on their courses'. Future you, debugging at midnight, is the audience. The few seconds it takes to write a clear message are repaid the first time git log answers a question instead of raising one.",
      "Branches work best when they are short-lived. A branch that exists for weeks drifts away from the main line and guarantees a painful merge. Branch for a feature, keep it focused, merge it back within days, and delete it. Pulling the latest main into your branch regularly surfaces conflicts while they are small, instead of all at once on deadline day.",
      "Before committing, look at what you are about to commit. git status and git diff take seconds and catch the classic accidents: debug console logs, a .env file full of secrets, a generated file that should never be tracked. Secrets committed to a repository must be treated as exposed even if you delete them in the next commit, because history keeps them — rotate the key, do not just remove the file.",
      "None of these habits require advanced Git knowledge. Commit small, describe clearly, branch briefly, and review your own diff before anyone else does. Teams that do these four things spend their time building features instead of untangling history, and solo developers get the same benefit: a safety net they can trust enough to experiment boldly.",
    ],
  },
];

export const faqs = [
  {
    q: "Is CODEVERSE X free to use?",
    a: "Yes — the core learning experience is free. You can explore the worlds, follow the learning paths, read the blog, and attempt the coding missions without paying. If paid options are ever added, the free core will be clearly labelled so you always know what is included.",
  },
  {
    q: "Do I need experience before starting?",
    a: "No. The Frontend Galaxy and JavaScript World paths assume you are starting from zero and build up step by step. If you already have experience, you can jump straight to the world that matches your level, such as React Dimension or Backend Universe.",
  },
  {
    q: "How does the AI assistant work?",
    a: "The AI helper runs in a basic mode until an AI provider key is configured by the platform admin. In basic mode it can still point you to relevant lessons and explain platform features, but full conversational answers need the key to be set up — the interface tells you honestly which mode you are in.",
  },
  {
    q: "Do I get a certificate when I finish a course?",
    a: "Yes. When you complete all the lessons and required missions in a course, you earn a certificate for that course that you can download and share. Certificates are tied to actual completion, so finishing the work is what counts.",
  },
  {
    q: "Can I learn in Roman Urdu?",
    a: "Yes, Roman Urdu support is built in. You can ask questions in Roman Urdu — for example, 'yeh function samajh nahi aya' — and get explanations back in the same style, while the interface itself stays in simple English so the technical terms match what you will see in real code and documentation.",
  },
  {
    q: "What are missions and XP?",
    a: "Missions are short, focused coding challenges with automatic tests: you write a solve() function, run it, and see exactly which tests pass or fail. Completing missions earns XP and unlocks achievements, which is a simple way to track your progress across worlds.",
  },
  {
    q: "Which learning path should I choose?",
    a: "If you are new, start with the Frontend Foundations path, then move to Full-Stack Developer. Choose the Python and AI path if data or AI interests you most, and the Developer Arena path if you are preparing for interviews or want stronger Git and problem-solving skills.",
  },
  {
    q: "Can I use CODEVERSE X on my phone?",
    a: "Yes, the platform is responsive and works on phones, tablets, and desktop browsers. Reading lessons and reviewing code work well on a phone, though writing longer code is more comfortable with a keyboard.",
  },
];

export const achievements = [
  { id: "first-steps", name: "First Steps", desc: "Complete your first lesson in any world.", icon: "◆", xp: 25 },
  { id: "first-mission", name: "Mission Accepted", desc: "Pass every test in your first coding mission.", icon: "</>", xp: 50 },
  { id: "html-builder", name: "HTML Builder", desc: "Finish the HTML Foundations course.", icon: "<h1>", xp: 100 },
  { id: "css-stylist", name: "CSS Stylist", desc: "Finish the CSS Mastery course.", icon: "{ }", xp: 100 },
  { id: "js-explorer", name: "JavaScript Explorer", desc: "Finish the JavaScript Core course.", icon: "JS", xp: 150 },
  { id: "react-pilot", name: "React Pilot", desc: "Finish the React Dimension course.", icon: "◈", xp: 200 },
  { id: "backend-engineer", name: "Backend Engineer", desc: "Finish the Node.js and Express course.", icon: "≡", xp: 200 },
  { id: "data-keeper", name: "Data Keeper", desc: "Finish the MongoDB Realm course.", icon: "⬢", xp: 200 },
  { id: "streak-keeper", name: "Streak Keeper", desc: "Learn on seven different days.", icon: "★", xp: 150 },
  { id: "arena-champion", name: "Arena Champion", desc: "Complete a Hard mission in Developer Arena style challenges.", icon: "▲", xp: 300 },
];

export const paths = [
  {
    slug: "frontend-foundations",
    title: "Frontend Foundations",
    tagline: "From first tag to interactive pages",
    description:
      "The starting path for complete beginners. You will learn to structure pages with HTML, style them responsively with CSS, and add real interactivity with JavaScript, finishing with the version-control habits every developer needs.",
    courseSlugs: ["html-foundations", "css-mastery", "javascript-core", "git-github"],
    level: "Beginner",
  },
  {
    slug: "fullstack-developer",
    title: "Full-Stack Developer",
    tagline: "Build and ship complete web applications",
    description:
      "For learners who can already write JavaScript and want the whole picture: React interfaces, Next.js full-stack apps, Node.js APIs, and MongoDB data storage, connected into projects that resemble real products.",
    courseSlugs: ["javascript-core", "react-dimension", "nextjs-fullstack", "nodejs-express", "mongodb-realm"],
    level: "Intermediate",
  },
  {
    slug: "python-and-ai",
    title: "Python and AI",
    tagline: "Scripts, data thinking, and AI-powered features",
    description:
      "Start with Python's readable syntax and practical tooling, then move into building features on top of AI models. You will finish able to call AI APIs from your own code and handle their responses responsibly.",
    courseSlugs: ["python-planet", "ai-development"],
    level: "Beginner to Intermediate",
  },
  {
    slug: "developer-arena-path",
    title: "Developer Arena Path",
    tagline: "Git fluency and algorithmic problem solving",
    description:
      "The path for interview preparation and professional polish. Master Git and GitHub workflows first, then build data-structures and algorithms skills through structured practice rather than memorised answers.",
    courseSlugs: ["git-github", "dsa-algorithms", "javascript-core"],
    level: "Intermediate",
  },
];
