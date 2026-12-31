export const coursesB = [
  {
    slug: 'nodejs-express',
    title: 'Node.js & Express',
    world: 'Backend Universe',
    category: 'Backend',
    level: 'Intermediate',
    hours: 8,
    color: '#22c55e',
    icon: 'N>',
    tagline: 'Build fast APIs with JavaScript on the server.',
    description: 'Learn how Node.js runs JavaScript outside the browser, then build a structured REST API with Express, middleware, validation and proper error handling.',
    prerequisites: ['JavaScript basics: variables, functions and arrays', 'How HTTP requests and responses work', 'Basic terminal usage'],
    outcomes: ['Explain the Node.js event loop and non-blocking I/O', 'Create an Express server with clean routes', 'Read params, query strings and JSON bodies safely', 'Write middleware for logging, auth checks and errors', 'Structure a small CRUD API that is easy to extend'],
    chapters: [
      {
        title: 'Node Foundations',
        lessons: [
          {
            slug: 'what-is-node-event-loop',
            title: 'What Node.js Is and How the Event Loop Works',
            minutes: 18,
            xp: 30,
            intro: 'Node.js is a runtime that runs JavaScript outside the browser using the V8 engine. It uses a single main thread with an event loop, so slow work like reading files or calling a database does not block other requests while it waits.',
            points: [
              'Node is great for I/O-heavy apps such as APIs because waiting on network or disk does not freeze the whole process.',
              'Your JavaScript runs on one thread, so a long CPU-heavy loop will block every other request until it finishes.',
              'Asynchronous APIs hand work to the system and run your callback or promise continuation when the result is ready.',
              'Use async and await to write asynchronous code that reads top to bottom, and wrap it in try/catch for errors.'
            ],
            code: `import { readFile } from 'node:fs/promises';

async function main() {
  console.log('start');
  const text = await readFile('notes.txt', 'utf8');
  console.log(text);
  console.log('done');
}

main().catch((err) => console.error(err.message));`,
            codeLang: 'javascript',
            exercise: 'Create notes.txt, then write a script that reads it with fs/promises and prints the number of lines. Add a try/catch that prints a friendly message if the file is missing.',
            urdu: 'Node browser ke bahar JavaScript chalata hai. Event loop ki wajah se slow kaam ke intezaar mein baqi requests rukti nahi hain.',
            quiz: {
              q: 'Why can Node handle many API requests on one main thread?',
              options: ['It creates a new thread for every request automatically', 'Non-blocking I/O lets it wait without freezing the thread', 'JavaScript in Node runs without any CPU', 'It caches every response by default'],
              answer: 1,
              explain: 'Node delegates I/O and continues with other work; callbacks run when results return. CPU-heavy loops still block the thread.'
            }
          },
          {
            slug: 'modules-npm-package-json',
            title: 'Modules, npm and package.json',
            minutes: 16,
            xp: 25,
            intro: 'Modern Node projects use ES modules with import and export, and npm to install packages. The package.json file records your scripts, dependencies and project settings so anyone can reproduce the setup.',
            points: [
              'Add "type": "module" to package.json to use import syntax in .js files, or use the .mjs extension.',
              'dependencies are needed in production, while devDependencies are tools used only during development.',
              'Scripts in package.json give short commands such as npm run dev instead of long terminal commands.',
              'Commit package-lock.json so installs use the exact same dependency versions on every machine.'
            ],
            code: `{
  "name": "my-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/index.js",
    "dev": "node --watch src/index.js"
  },
  "dependencies": {
    "express": "^4.19.2"
  }
}`,
            codeLang: 'json',
            exercise: 'Initialise a new project with npm init -y, set type to module, install express, and add start and dev scripts. Run npm run dev and confirm it starts.',
            urdu: 'package.json project ki settings, scripts aur dependencies rakhta hai. npm se packages install hotay hain aur lock file versions fix rakhti hai.',
            quiz: {
              q: 'What does "type": "module" in package.json enable?',
              options: ['TypeScript compilation', 'import and export syntax in .js files', 'Automatic deployment', 'A database connection'],
              answer: 1,
              explain: 'It tells Node to treat .js files as ES modules, so import/export works without the .mjs extension.'
            }
          }
        ]
      },
      {
        title: 'Express APIs',
        lessons: [
          {
            slug: 'express-server-routing',
            title: 'Your First Express Server and Routes',
            minutes: 20,
            xp: 35,
            intro: 'Express is a small framework on top of Node that makes routing and responses simple. You define routes for a method and path, and Express calls the matching handler with request and response objects.',
            points: [
              'app.get, app.post, app.put and app.delete match the HTTP method plus the path.',
              'Route params such as /users/:id capture values from the URL into req.params.',
              'Always send exactly one response per request with res.json, res.send or res.status(...).json(...).',
              'Listen on a port from an environment variable so hosting platforms can choose the port.'
            ],
            code: `import express from 'express';

const app = express();

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/users/:id', (req, res) => {
  res.json({ id: req.params.id });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Listening on ' + port));`,
            codeLang: 'javascript',
            exercise: 'Build a server with GET / , GET /about and GET /products/:id routes that return JSON. Test each route in the browser or with curl.',
            urdu: 'Express mein har route method aur path se banta hai. URL ke hisay req.params mein miltay hain aur jawab res.json se bhejtay hain.',
            quiz: {
              q: 'For GET /users/42 with route /users/:id, what is req.params.id?',
              options: ['42 as a number', '"42" as a string', 'undefined', 'The full URL'],
              answer: 1,
              explain: 'URL values are always strings. Convert with Number(req.params.id) if you need a number and validate the result.'
            }
          },
          {
            slug: 'request-response-json',
            title: 'Reading Query Strings and JSON Bodies',
            minutes: 20,
            xp: 35,
            intro: 'Real APIs receive data through query strings for filtering and JSON bodies for creating records. Express needs the express.json() middleware before req.body contains parsed JSON, and every input should be validated before use.',
            points: [
              'req.query holds values after the question mark, for example /search?q=node&page=2.',
              'app.use(express.json()) must run before routes that read req.body.',
              'Validate required fields and types yourself; never trust client input just because it parsed as JSON.',
              'Return clear status codes: 201 for created, 400 for bad input, 404 for not found.'
            ],
            code: `import express from 'express';

const app = express();
app.use(express.json());

const notes = [];

app.get('/notes', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  res.json(notes.filter((n) => n.title.toLowerCase().includes(q)));
});

app.post('/notes', (req, res) => {
  const { title, body } = req.body || {};
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required' });
  }
  const note = { id: notes.length + 1, title, body: body || '' };
  notes.push(note);
  res.status(201).json(note);
});

app.listen(3000);`,
            codeLang: 'javascript',
            exercise: 'Extend the notes API with GET /notes/:id that returns 404 when missing, and test POST with missing title to confirm the 400 response.',
            urdu: 'Query string filtering ke liye hoti hai aur JSON body naya data bhejnay ke liye. Input hamesha validate karo aur sahi status code do.',
            quiz: {
              q: 'Why is req.body undefined in a POST route?',
              options: ['Express never supports POST', 'express.json() middleware was not added before the route', 'The port is wrong', 'JSON needs a database first'],
              answer: 1,
              explain: 'Without the JSON body parser middleware, Express does not parse the request body into req.body.'
            }
          }
        ]
      },
      {
        title: 'Middleware and Structure',
        lessons: [
          {
            slug: 'middleware-error-handling',
            title: 'Middleware and Central Error Handling',
            minutes: 22,
            xp: 40,
            intro: 'Middleware functions run between the request arriving and the route handler responding. They are perfect for logging, authentication checks and parsing, while a central error handler keeps error responses consistent.',
            points: [
              'A middleware receives req, res and next; call next() to continue or send a response to stop the chain.',
              'Order matters: middleware runs in the order it is registered with app.use.',
              'An error handler has four arguments (err, req, res, next) and is registered last.',
              'In async handlers, forward failures with next(err) or use a wrapper so errors reach the handler.'
            ],
            code: `import express from 'express';

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

function requireKey(req, res, next) {
  if (req.headers['x-api-key'] !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.get('/admin', requireKey, (req, res) => res.json({ secret: true }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

app.listen(3000);`,
            codeLang: 'javascript',
            exercise: 'Add a timing middleware that logs how many milliseconds each request took, and a 404 handler for unknown routes that returns JSON.',
            urdu: 'Middleware request aur route ke darmiyan chalta hai, jaisay logging ya auth check. Aakhir mein ek central error handler saaray errors sambhalta hai.',
            quiz: {
              q: 'How does Express recognise an error-handling middleware?',
              options: ['Its name is errorHandler', 'It has four parameters', 'It is registered first', 'It returns a promise'],
              answer: 1,
              explain: 'Express checks the function arity: four arguments means it is an error handler and only runs when an error is passed.'
            }
          },
          {
            slug: 'rest-api-crud-structure',
            title: 'Structuring a REST CRUD API',
            minutes: 24,
            xp: 45,
            intro: 'A maintainable API separates routes, controllers and data access instead of putting everything in one file. REST conventions map resources to URLs and HTTP methods so clients can predict how the API behaves.',
            points: [
              'Use nouns for resources: GET /tasks lists, POST /tasks creates, PATCH /tasks/:id updates, DELETE removes.',
              'Keep route files thin; put business logic in service functions that can be tested without HTTP.',
              'Read secrets and config from environment variables, never hard-code them in source files.',
              'Return consistent JSON shapes for success and error so frontend code stays simple.'
            ],
            code: `// routes/tasks.js
import { Router } from 'express';

const router = Router();
let tasks = [];
let nextId = 1;

router.get('/', (req, res) => res.json(tasks));

router.post('/', (req, res) => {
  const title = (req.body?.title || '').trim();
  if (!title) return res.status(400).json({ error: 'title is required' });
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

router.patch('/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (typeof req.body?.done === 'boolean') task.done = req.body.done;
  res.json(task);
});

router.delete('/:id', (req, res) => {
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  res.status(204).send();
});

export default router;
// In index.js: app.use('/tasks', router);`,
            codeLang: 'javascript',
            exercise: 'Split your notes API into routes/notes.js and index.js, then test create, list, update and delete with curl or a REST client.',
            urdu: 'REST API mein resources nouns hotay hain aur methods kaam batatay hain. Code ko routes aur logic mein baantnay se project saaf rehta hai.',
            quiz: {
              q: 'Which pair correctly creates a new task in REST style?',
              options: ['GET /createTask', 'POST /tasks', 'POST /tasks/delete', 'GET /tasks/new/save'],
              answer: 1,
              explain: 'POST to the collection URL creates a resource; the method carries the action, the URL names the resource.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'mongodb-realm',
    title: 'MongoDB',
    world: 'Database Realm',
    category: 'Backend',
    level: 'Intermediate',
    hours: 7,
    color: '#16a34a',
    icon: 'DB',
    tagline: 'Store flexible documents and query them with power.',
    description: 'Understand documents and collections, write precise queries and updates, speed things up with indexes, and model data in Node apps with Mongoose schemas and validation.',
    prerequisites: ['JavaScript objects and arrays', 'Basic Node.js or another backend language', 'What an API endpoint does'],
    outcomes: ['Model data as documents and collections', 'Insert, find, filter, sort and paginate records', 'Update and delete documents with operators', 'Explain when an index helps and when it hurts', 'Use aggregation pipelines and Mongoose schemas'],
    chapters: [
      {
        title: 'Documents and Collections',
        lessons: [
          {
            slug: 'documents-collections-bson',
            title: 'Documents, Collections and BSON',
            minutes: 16,
            xp: 25,
            intro: 'MongoDB stores records as documents that look like JSON objects, grouped into collections. Under the hood it uses BSON, a binary format that adds types such as ObjectId, dates and numbers with precise sizes.',
            points: [
              'A collection is like a table, but documents in it can have different fields when your data genuinely varies.',
              'Every document has an _id; if you do not provide one, MongoDB generates an ObjectId.',
              'Embed related data that is read together, and reference data that is shared or grows without limit.',
              'Flexible schema does not mean no schema: decide your document shape and validate it in your app.'
            ],
            code: `{
  "_id": "665f1c2a9d3b4e5f6a7b8c9d",
  "title": "Learn MongoDB",
  "done": false,
  "tags": ["database", "backend"],
  "author": { "name": "Ayesha", "city": "Karachi" },
  "createdAt": "2026-01-15T10:30:00Z"
}`,
            codeLang: 'json',
            exercise: 'Design documents for a blog: one posts collection with embedded tags, and decide whether comments should be embedded or referenced. Write your reasoning in two lines.',
            urdu: 'MongoDB mein record ek document hota hai jo JSON jaisa lagta hai. Jo data saath parhna ho woh embed karo, shared data reference karo.',
            quiz: {
              q: 'What happens if you insert a document without an _id?',
              options: ['The insert fails', 'MongoDB generates an ObjectId for _id', '_id becomes null', 'The document is stored without identity'],
              answer: 1,
              explain: 'MongoDB automatically adds a unique ObjectId as _id when none is supplied.'
            }
          },
          {
            slug: 'insert-and-find',
            title: 'Inserting and Finding Documents',
            minutes: 18,
            xp: 30,
            intro: 'The core workflow is insertOne or insertMany to add documents, and find to read them back with a filter. Cursors let you sort, skip and limit results so list pages stay fast and predictable.',
            points: [
              'find returns a cursor; convert it with toArray() in Node or iterate it for large results.',
              'sort({ createdAt: -1 }) gives newest first; 1 means ascending and -1 descending.',
              'Use limit and skip for simple pagination, and remember skip gets slower on very large offsets.',
              'Projection selects only needed fields, for example { title: 1, done: 1 } to reduce data transfer.'
            ],
            code: `import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const tasks = client.db('app').collection('tasks');

await tasks.insertOne({ title: 'Practice queries', done: false, createdAt: new Date() });

const page = await tasks
  .find({ done: false })
  .sort({ createdAt: -1 })
  .skip(0)
  .limit(10)
  .toArray();

console.log(page);
await client.close();`,
            codeLang: 'javascript',
            exercise: 'Insert five tasks with different done values, then query only unfinished tasks sorted newest first with a limit of 3.',
            urdu: 'insertOne se document add hota hai aur find se filter laga kar parhtay hain. Sort, limit aur skip se list pages control hotay hain.',
            quiz: {
              q: 'What does .sort({ createdAt: -1 }) do?',
              options: ['Oldest first', 'Newest first', 'Random order', 'Sorts by title'],
              answer: 1,
              explain: '-1 means descending order, so the largest createdAt values come first.'
            }
          }
        ]
      },
      {
        title: 'Queries, Updates and Indexes',
        lessons: [
          {
            slug: 'filters-operators-updates',
            title: 'Filters, Operators and Updates',
            minutes: 22,
            xp: 40,
            intro: 'Query operators such as $gt, $in and $or let you express precise conditions, while update operators like $set and $inc change only the fields you name. This avoids overwriting whole documents by accident.',
            points: [
              'Comparison operators include $gt, $gte, $lt, $lte, $ne and $in for matching any value in a list.',
              '$set changes named fields, $inc adds to a number, $push appends to an array and $unset removes a field.',
              'updateOne changes the first match; updateMany changes every match, so check your filter carefully.',
              'Use upsert when you want insert-if-missing behaviour in a single atomic operation.'
            ],
            code: `// Find products in a price range and in stock
const products = await db.collection('products').find({
  price: { $gte: 500, $lte: 2000 },
  category: { $in: ['books', 'courses'] },
  stock: { $gt: 0 }
}).toArray();

// Mark one task done and count views atomically
await db.collection('tasks').updateOne(
  { _id: taskId },
  { $set: { done: true, completedAt: new Date() }, $inc: { views: 1 } }
);`,
            codeLang: 'javascript',
            exercise: 'Write queries to find users aged 18 or older in Karachi, then updateMany to add a verified field set to false where it does not exist.',
            urdu: 'Operators se exact shartein lagti hain, jaisay price range ya category list. $set sirf naam walay fields badalta hai, pura document nahi.',
            quiz: {
              q: 'Which operator increases a numeric field by a given amount?',
              options: ['$push', '$inc', '$set', '$match'],
              answer: 1,
              explain: '$inc atomically adds to a number, which is safe even when many requests update at once.'
            }
          },
          {
            slug: 'indexes-explain',
            title: 'Indexes and Reading Query Plans',
            minutes: 20,
            xp: 40,
            intro: 'Without an index, MongoDB may scan every document to answer a query, which gets slow as data grows. An index is a sorted structure that lets it jump straight to matching documents, at the cost of extra storage and slower writes.',
            points: [
              'Create indexes on fields you filter and sort by often, for example email for logins.',
              'A unique index also enforces that no two documents share the same value.',
              'Compound indexes help queries that filter on several fields together; field order matters.',
              'Use explain() to check whether a query used an index or scanned the whole collection.'
            ],
            code: `const users = db.collection('users');

// Unique index: prevents duplicate emails
await users.createIndex({ email: 1 }, { unique: true });

// Compound index for a common list query
await db.collection('tasks').createIndex({ ownerId: 1, createdAt: -1 });

// Check the plan
const plan = await users.find({ email: 'a@example.com' }).explain('executionStats');
console.log(plan.executionStats.totalDocsExamined);`,
            codeLang: 'javascript',
            exercise: 'Create a unique index on email, try inserting the same email twice, and read the error. Then run explain on the lookup query.',
            urdu: 'Index query ko tez karta hai kyun ke pura collection scan nahi karna parta. Lekin har index write ko thora slow aur storage zyada karta hai.',
            quiz: {
              q: 'What is the main cost of adding many indexes?',
              options: ['Reads become impossible', 'Writes get slower and storage grows', 'Documents lose their _id', 'Queries need SQL'],
              answer: 1,
              explain: 'Every insert or update must also maintain each index, so index only what your queries actually need.'
            }
          }
        ]
      },
      {
        title: 'Aggregation and Mongoose',
        lessons: [
          {
            slug: 'aggregation-pipeline',
            title: 'Aggregation Pipelines',
            minutes: 24,
            xp: 45,
            intro: 'Aggregation processes documents through a pipeline of stages such as $match, $group and $sort. It answers reporting questions like totals per category directly in the database instead of pulling all data into your app.',
            points: [
              '$match filters early, which keeps later stages fast, especially when an index supports it.',
              '$group combines documents by a key and computes values with $sum, $avg and $count.',
              '$project reshapes output fields, and $lookup joins documents from another collection.',
              'Stage order matters: filtering before grouping is usually far cheaper than grouping everything first.'
            ],
            code: `const report = await db.collection('orders').aggregate([
  { $match: { status: 'paid' } },
  {
    $group: {
      _id: '$category',
      orders: { $sum: 1 },
      revenue: { $sum: '$total' },
      average: { $avg: '$total' }
    }
  },
  { $sort: { revenue: -1 } }
]).toArray();

console.log(report);`,
            codeLang: 'javascript',
            exercise: 'Build a pipeline that counts tasks per owner and shows only owners with more than 3 tasks using a second $match after $group.',
            urdu: 'Aggregation pipeline stages mein data process karta hai, jaisay pehle filter phir group. Is se reports database ke andar hi ban jati hain.',
            quiz: {
              q: 'Why put $match early in a pipeline?',
              options: ['It renames fields', 'Fewer documents flow into expensive later stages', 'It creates an index', 'It sorts the output'],
              answer: 1,
              explain: 'Filtering first reduces work for grouping and sorting, and can use an index.'
            }
          },
          {
            slug: 'mongoose-schemas-validation',
            title: 'Mongoose Schemas and Validation',
            minutes: 22,
            xp: 40,
            intro: 'Mongoose is a Node library that adds schemas, validation and models on top of MongoDB. It gives your flexible documents a defined shape so bad data is rejected before it reaches the database.',
            points: [
              'A schema defines field types, required rules, defaults, enums and custom validators.',
              'A model is the class you use to create, find and update documents of that shape.',
              'Validation errors should be caught and returned as a clear 400 response, not a server crash.',
              'Keep the connection string in an environment variable and connect once at app startup.'
            ],
            code: `import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  done: { type: Boolean, default: false },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' }
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

const task = await Task.create({ title: 'Ship the API', priority: 'high' });
const open = await Task.find({ done: false }).sort({ createdAt: -1 });`,
            codeLang: 'javascript',
            exercise: 'Create a User schema with required name, unique lowercase email and an age minimum of 13. Try saving invalid data and print the validation message.',
            urdu: 'Mongoose schema document ki shape aur validation define karta hai. Ghalat data database tak pohnchnay se pehle ruk jata hai.',
            quiz: {
              q: 'What does enum in a Mongoose schema do?',
              options: ['Creates an index', 'Limits a field to a fixed list of values', 'Encrypts the field', 'Makes the field optional'],
              answer: 1,
              explain: 'enum validation rejects any value outside the allowed list, such as low, medium or high.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'python-planet',
    title: 'Python',
    world: 'Python Planet',
    category: 'Programming',
    level: 'Beginner',
    hours: 10,
    color: '#3776ab',
    icon: 'Py',
    tagline: 'A friendly language for scripts, data and backends.',
    description: 'Start from variables and loops, then master lists, dictionaries, functions, classes, files and error handling with small programs you actually run.',
    prerequisites: ['No prior programming required', 'A computer with Python 3 installed', 'Willingness to type code, not just read it'],
    outcomes: ['Write and run Python programs with input and output', 'Use conditionals and loops to control flow', 'Store data in lists, dictionaries and sets', 'Break code into reusable functions and modules', 'Use classes, files and try/except confidently'],
    chapters: [
      {
        title: 'Python Basics',
        lessons: [
          {
            slug: 'variables-types-input-output',
            title: 'Variables, Types, Input and Output',
            minutes: 16,
            xp: 25,
            intro: 'Python variables are names that point to values, and the type comes from the value itself. You read text with input, convert it when you need numbers, and print results with f-strings.',
            points: [
              'Common types are int, float, str and bool; check any value with type().',
              'input() always returns a string, so wrap it with int() or float() before maths.',
              'f-strings embed values inside text, for example f"Total: {price * qty}".',
              'Use snake_case names that describe the value, such as total_price instead of x.'
            ],
            code: `name = input("Your name: ")
age = int(input("Your age: "))
next_year = age + 1

print(f"Hello {name}, next year you will be {next_year}.")
print(type(age))`,
            codeLang: 'python',
            exercise: 'Ask for an item price and quantity, then print the total with an f-string. Handle a quantity of zero with a clear message.',
            urdu: 'Python mein variable value ka naam hota hai aur type value se banta hai. input hamesha string deta hai, number ke liye int() lagao.',
            quiz: {
              q: 'What type does input() return?',
              options: ['int', 'float', 'str', 'bool'],
              answer: 2,
              explain: 'input() always returns a string; convert it explicitly when you need a number.'
            }
          },
          {
            slug: 'conditionals-and-loops',
            title: 'Conditionals and Loops',
            minutes: 20,
            xp: 30,
            intro: 'Programs make decisions with if, elif and else, and repeat work with for and while loops. Indentation is part of Python syntax, so consistent spaces show which lines belong to each block.',
            points: [
              'Comparisons use ==, !=, <, >, <= and >=; combine conditions with and, or and not.',
              'A for loop iterates over a sequence or range; range(5) gives 0, 1, 2, 3, 4.',
              'Use while when you do not know in advance how many repeats are needed, and always update the condition.',
              'break exits a loop early and continue skips to the next iteration.'
            ],
            code: `marks = [72, 45, 91, 58, 84]
passed = 0

for mark in marks:
    if mark >= 50:
        passed += 1
        print(mark, "pass")
    else:
        print(mark, "fail")

print(f"Passed: {passed} of {len(marks)}")`,
            codeLang: 'python',
            exercise: 'Write a number guessing game: pick a secret number, loop asking for guesses, and print too high or too low until correct.',
            urdu: 'if elif else se faislay hotay hain aur for ya while se kaam repeat hota hai. Python mein indentation hi block batati hai.',
            quiz: {
              q: 'What does range(1, 4) produce?',
              options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3', '4, 3, 2, 1'],
              answer: 1,
              explain: 'The start is included and the stop value is excluded, so range(1, 4) gives 1, 2, 3.'
            }
          }
        ]
      },
      {
        title: 'Data and Functions',
        lessons: [
          {
            slug: 'lists-dicts-sets',
            title: 'Lists, Dictionaries and Sets',
            minutes: 22,
            xp: 35,
            intro: 'Lists keep ordered items, dictionaries map keys to values, and sets store unique items. Choosing the right structure makes code shorter and lookups much faster.',
            points: [
              'List indexes start at 0, negative indexes count from the end, and slices copy a range.',
              'Dictionary lookup by key is fast; use .get(key, default) to avoid KeyError on missing keys.',
              'Sets remove duplicates automatically and test membership quickly with in.',
              'List comprehensions build a new list in one readable line, such as [n * 2 for n in nums].'
            ],
            code: `student = {"name": "Bilal", "marks": [80, 92, 76]}
student["city"] = "Lahore"

average = sum(student["marks"]) / len(student["marks"])
print(student["name"], round(average, 1))
print(student.get("phone", "not provided"))

tags = {"python", "backend", "python"}
print(tags)  # duplicates removed

doubled = [n * 2 for n in [1, 2, 3]]
print(doubled)`,
            codeLang: 'python',
            exercise: 'Count word frequency in a sentence using a dictionary, then print the three most common words.',
            urdu: 'List order rakhti hai, dictionary key se value deti hai, aur set duplicates khatam karta hai. Sahi structure code ko asaan banata hai.',
            quiz: {
              q: 'Which structure is best for removing duplicates from a list?',
              options: ['tuple', 'set', 'string', 'dictionary keys only'],
              answer: 1,
              explain: 'A set stores unique values, so set(my_list) drops duplicates immediately.'
            }
          },
          {
            slug: 'functions-and-modules',
            title: 'Functions and Modules',
            minutes: 20,
            xp: 35,
            intro: 'Functions package logic behind a name with inputs and a return value, so you write it once and reuse it. Modules group related functions in files, and Python ships with a large standard library.',
            points: [
              'Parameters are inputs, return sends a value back, and print only displays text.',
              'Default parameter values make arguments optional, for example def greet(name="friend").',
              'Keep functions small and focused on one job; that makes testing and reuse easier.',
              'Import standard modules such as math, random and datetime instead of reinventing them.'
            ],
            code: `import math

def circle_area(radius):
    return math.pi * radius ** 2

def grade(mark):
    if mark >= 80:
        return "A"
    if mark >= 50:
        return "Pass"
    return "Fail"

print(round(circle_area(5), 2))
print(grade(72))`,
            codeLang: 'python',
            exercise: 'Write a function is_prime(n) and use it to print all prime numbers between 2 and 50.',
            urdu: 'Function logic ko naam de kar dobara istemal ke qabil banata hai. return value wapas deta hai, print sirf dikhata hai.',
            quiz: {
              q: 'What does a function return if it has no return statement?',
              options: ['0', 'An empty string', 'None', 'It raises an error'],
              answer: 2,
              explain: 'Python functions return None implicitly when no return value is given.'
            }
          }
        ]
      },
      {
        title: 'OOP, Files and Errors',
        lessons: [
          {
            slug: 'classes-and-objects',
            title: 'Classes and Objects',
            minutes: 24,
            xp: 40,
            intro: 'A class is a blueprint that bundles data and behaviour, and an object is one instance built from it. The __init__ method sets up each new object, and self refers to that specific instance.',
            points: [
              'Attributes store per-object data, such as account.balance, set inside __init__.',
              'Methods are functions inside a class and always take self as the first parameter.',
              'Encapsulation means outside code uses methods like deposit() instead of changing data directly.',
              'Inheritance lets a subclass reuse and extend a parent class when there is a true is-a relationship.'
            ],
            code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount
        return self.balance

    def __str__(self):
        return f"{self.owner}: Rs {self.balance}"

account = BankAccount("Sara", 1000)
account.deposit(500)
print(account)`,
            codeLang: 'python',
            exercise: 'Add a withdraw method that refuses amounts larger than the balance, and test both a valid and an invalid withdrawal.',
            urdu: 'Class ek blueprint hai aur object us ki ek copy. __init__ har naye object ka data set karta hai aur self usi object ko kehta hai.',
            quiz: {
              q: 'What is self in a Python method?',
              options: ['The class itself', 'The specific object the method was called on', 'A global variable', 'The file name'],
              answer: 1,
              explain: 'self refers to the instance, so self.balance is that object own balance.'
            }
          },
          {
            slug: 'files-and-exceptions',
            title: 'Files and Exception Handling',
            minutes: 20,
            xp: 35,
            intro: 'Real programs read and write files, and they must survive bad input or missing files without crashing. The with statement closes files automatically, and try/except lets you handle expected errors gracefully.',
            points: [
              'Open files with with open(path) as f so the file closes even if an error occurs.',
              'Modes: r reads, w overwrites, a appends; always specify encoding="utf-8" for text.',
              'Catch specific exceptions such as FileNotFoundError and ValueError, not a bare except.',
              'Use json.dump and json.load to save structured data such as lists and dictionaries.'
            ],
            code: `import json

try:
    with open("scores.json", encoding="utf-8") as f:
        scores = json.load(f)
except FileNotFoundError:
    scores = []

scores.append({"name": "Ali", "score": 88})

with open("scores.json", "w", encoding="utf-8") as f:
    json.dump(scores, f, indent=2)

print(f"Saved {len(scores)} scores")`,
            codeLang: 'python',
            exercise: 'Write a notes app that appends a line to notes.txt, then reads and prints all lines numbered. Handle the file not existing yet.',
            urdu: 'with statement file ko khud band kar deta hai. try/except se missing file ya ghalat input par program crash nahi hota.',
            quiz: {
              q: 'Why use with when opening a file?',
              options: ['It makes reading faster', 'The file is closed automatically, even on error', 'It converts text to JSON', 'It prevents all exceptions'],
              answer: 1,
              explain: 'The context manager guarantees the file is closed when the block ends, however it ends.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'git-github',
    title: 'Git & GitHub',
    world: 'Developer Arena',
    category: 'Tools',
    level: 'Beginner',
    hours: 5,
    color: '#f05032',
    icon: 'Git',
    tagline: 'Track every change and collaborate without fear.',
    description: 'Learn the local Git workflow, branching and merging, resolving conflicts, and the GitHub pull request flow used by real teams every day.',
    prerequisites: ['Basic terminal commands: cd, ls, mkdir', 'A code editor', 'A free GitHub account for later lessons'],
    outcomes: ['Initialise a repo and make clean commits', 'Read status, diff and history with confidence', 'Create branches and merge them safely', 'Resolve merge conflicts calmly', 'Push to GitHub and open a pull request'],
    chapters: [
      {
        title: 'Local Git',
        lessons: [
          {
            slug: 'init-add-commit',
            title: 'Init, Add and Commit',
            minutes: 16,
            xp: 25,
            intro: 'Git records snapshots of your project called commits, each with a message explaining why the change was made. You choose what goes into the next snapshot by staging files with git add.',
            points: [
              'git init creates the hidden .git folder that stores the whole history.',
              'Staging lets you commit part of your work now and leave other changes for later.',
              'Write commit messages in imperative mood, such as "Add login form validation".',
              'Small, focused commits are easier to review, revert and understand months later.'
            ],
            code: `mkdir my-project
cd my-project
git init

echo "# My Project" > README.md
git add README.md
git commit -m "Add project README"

git status`,
            codeLang: 'bash',
            exercise: 'Create a repo, add two files in separate commits with clear messages, and run git log --oneline to see the history.',
            urdu: 'Git project ki snapshots yani commits banata hai. git add se files stage hoti hain aur commit message batata hai ke change kyun kiya.',
            quiz: {
              q: 'What does git add do?',
              options: ['Uploads code to GitHub', 'Stages changes for the next commit', 'Creates a branch', 'Deletes untracked files'],
              answer: 1,
              explain: 'Staging selects exactly which changes go into the next commit snapshot.'
            }
          },
          {
            slug: 'status-diff-log-gitignore',
            title: 'Status, Diff, Log and .gitignore',
            minutes: 18,
            xp: 30,
            intro: 'Before committing, git status shows what changed and git diff shows the exact lines. A .gitignore file keeps secrets, dependencies and build output out of history forever.',
            points: [
              'git diff shows unstaged changes; git diff --staged shows what is about to be committed.',
              'git log --oneline --graph gives a compact view of history and branches.',
              'Ignore node_modules, .env files and build folders; never commit real secrets.',
              'If a secret was committed, rotate it immediately because history keeps old versions.'
            ],
            code: `git status
git diff
git diff --staged
git log --oneline --graph --all

# .gitignore contents
node_modules/
.env
dist/
*.log`,
            codeLang: 'bash',
            exercise: 'Modify a committed file, inspect it with git diff, then create a .gitignore for .env and confirm git status no longer lists it.',
            urdu: 'status batata hai kya badla aur diff exact lines dikhata hai. .gitignore secrets aur node_modules ko history se bahar rakhta hai.',
            quiz: {
              q: 'Which file should almost never be committed?',
              options: ['README.md', '.env with real secrets', 'package.json', 'src/index.js'],
              answer: 1,
              explain: 'Secrets in git history stay recoverable even after deletion, so keep .env ignored and rotate any leaked value.'
            }
          }
        ]
      },
      {
        title: 'Branching',
        lessons: [
          {
            slug: 'branches-and-merging',
            title: 'Branches and Merging',
            minutes: 20,
            xp: 35,
            intro: 'A branch is a lightweight pointer to a commit, letting you build a feature without touching the stable main line. When the work is ready, merging combines the branch back into main.',
            points: [
              'git switch -c feature-name creates and moves to a new branch in one step.',
              'Commits on a branch do not affect main until you merge, so experiments stay safe.',
              'A fast-forward merge just moves the pointer; a merge commit joins diverged histories.',
              'Delete merged branches to keep the branch list clean and meaningful.'
            ],
            code: `git switch -c feature/login-form
# edit files, then:
git add .
git commit -m "Add login form"

git switch main
git merge feature/login-form
git branch -d feature/login-form
git log --oneline --graph --all`,
            codeLang: 'bash',
            exercise: 'Create a branch, change a heading, commit, merge it into main, and verify the change is present on main.',
            urdu: 'Branch main ko chhuye baghair naya kaam karnay deti hai. Kaam tayyar ho to merge karke wapas main mein mila detay hain.',
            quiz: {
              q: 'What is a Git branch, technically?',
              options: ['A copy of the whole project folder', 'A movable pointer to a commit', 'A backup on GitHub', 'A separate repository'],
              answer: 1,
              explain: 'Branches are cheap because they are just pointers; commits form the shared history graph.'
            }
          },
          {
            slug: 'resolving-merge-conflicts',
            title: 'Resolving Merge Conflicts',
            minutes: 20,
            xp: 40,
            intro: 'A conflict happens when two branches change the same lines and Git cannot decide which version wins. Git marks the competing sections in the file, and you edit them into the correct final version.',
            points: [
              'Conflict markers show your version, a separator, and the incoming version.',
              'Edit the file to the intended final text and delete all conflict markers.',
              'Run the app or tests after resolving, because a clean merge can still be logically wrong.',
              'Finish with git add on resolved files and git commit; use git merge --abort to back out safely.'
            ],
            code: `git switch main
git merge feature/pricing
# CONFLICT in pricing.js

# Open pricing.js, fix the marked section, then:
git add pricing.js
git commit -m "Merge feature/pricing, keep new discount rule"

# Or cancel the merge entirely:
# git merge --abort`,
            codeLang: 'bash',
            exercise: 'Deliberately change the same line on two branches, merge them, resolve the conflict, and run the file to confirm it works.',
            urdu: 'Jab do branches ek hi line badal dein to conflict ata hai. File edit karke sahi version rakho, markers hatao, phir add aur commit karo.',
            quiz: {
              q: 'After fixing a conflicted file, what completes the merge?',
              options: ['git push --force', 'git add the file and git commit', 'Deleting the branch immediately', 'git init again'],
              answer: 1,
              explain: 'Staging the resolved file tells Git the conflict is handled; the commit finishes the merge.'
            }
          }
        ]
      },
      {
        title: 'GitHub Collaboration',
        lessons: [
          {
            slug: 'remotes-push-pull',
            title: 'Remotes, Push and Pull',
            minutes: 18,
            xp: 30,
            intro: 'A remote is a copy of your repository hosted elsewhere, usually GitHub under the name origin. Push uploads your commits, pull downloads and merges new ones, and fetch only downloads without merging.',
            points: [
              'git remote add origin URL connects your local repo to GitHub once.',
              'The first push uses git push -u origin main so later pushes need no arguments.',
              'Pull before starting work each day to reduce surprise conflicts later.',
              'Never force push shared branches; it rewrites history other people depend on.'
            ],
            code: `git remote add origin https://github.com/your-name/my-project.git
git branch -M main
git push -u origin main

# Later, on any day:
git pull
git push`,
            codeLang: 'bash',
            exercise: 'Create an empty GitHub repo, connect it as origin, push your project, then clone it into a second folder to prove it worked.',
            urdu: 'Remote GitHub par rakhi repo ki copy hai. push commits upload karta hai aur pull naye commits download karke merge karta hai.',
            quiz: {
              q: 'How is git fetch different from git pull?',
              options: ['Fetch deletes local commits', 'Fetch downloads without merging into your branch', 'Fetch only works on main', 'There is no difference'],
              answer: 1,
              explain: 'Fetch updates remote-tracking branches so you can inspect changes before merging them with pull or merge.'
            }
          },
          {
            slug: 'pull-request-workflow',
            title: 'The Pull Request Workflow',
            minutes: 20,
            xp: 35,
            intro: 'Teams rarely push straight to main; instead you push a feature branch and open a pull request for review. Reviewers read the diff, comment, request changes, and merge when the work is approved and checks pass.',
            points: [
              'Keep pull requests small and focused so reviewers can actually read them.',
              'Write a description covering what changed, why, and how you tested it.',
              'Address review comments with new commits on the same branch; the PR updates automatically.',
              'Sync your branch with main before merging if main has moved ahead.'
            ],
            code: `git switch -c fix/navbar-overlap
# make the fix, then:
git add .
git commit -m "Fix navbar overlap on mobile"
git push -u origin fix/navbar-overlap

# Now open a pull request on GitHub:
# base: main  <-  compare: fix/navbar-overlap
# After approval and merge:
git switch main
git pull
git branch -d fix/navbar-overlap`,
            codeLang: 'bash',
            exercise: 'Push a small feature branch to your GitHub repo, open a pull request with a clear description, and merge it yourself after reviewing the diff.',
            urdu: 'Pull request mein branch ka kaam review hota hai phir main mein merge hota hai. Chhoti PR aur saaf description review asaan banati hai.',
            quiz: {
              q: 'How do you update an open pull request after review feedback?',
              options: ['Close it and open a new repo', 'Push new commits to the same branch', 'Force push main', 'Email the changed files'],
              answer: 1,
              explain: 'A PR tracks its branch, so new commits pushed to that branch appear in the PR automatically.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'dsa-algorithms',
    title: 'Data Structures & Algorithms',
    world: 'Developer Arena',
    category: 'Programming',
    level: 'Intermediate',
    hours: 12,
    color: '#8b5cf6',
    icon: 'O(n)',
    tagline: 'Solve problems efficiently and ace interviews.',
    description: 'Build the core toolkit: Big O analysis, arrays and two pointers, stacks, queues, hash maps, binary search, sorting and tree traversal, all with runnable JavaScript.',
    prerequisites: ['Comfortable with loops, arrays and functions', 'Basic recursion idea', 'Any one programming language; examples use JavaScript'],
    outcomes: ['Estimate time and space complexity with Big O', 'Solve array problems with two pointers and sliding window', 'Use stacks, queues, hash maps and sets correctly', 'Implement binary search and explain sorting trade-offs', 'Traverse trees with BFS and DFS'],
    chapters: [
      {
        title: 'Complexity and Arrays',
        lessons: [
          {
            slug: 'big-o-notation',
            title: 'Big O Notation Without the Fear',
            minutes: 20,
            xp: 35,
            intro: 'Big O describes how an algorithm cost grows as input size grows, ignoring constants and small inputs. It lets you predict whether code that works for 100 items will still work for a million.',
            points: [
              'O(1) is constant, O(log n) halves the problem, O(n) scans once, O(n log n) is typical good sorting, O(n^2) is nested loops.',
              'Drop constants and lower terms: 3n + 10 is O(n) because growth rate is what matters.',
              'Space complexity counts extra memory beyond the input itself.',
              'Always state which n you mean, such as number of elements or number of characters.'
            ],
            code: `function sumAll(nums) {
  let total = 0;
  for (const n of nums) total += n; // O(n) time, O(1) extra space
  return total;
}

function hasPair(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return true;
    }
  }
  return false; // O(n^2) time
}

console.log(sumAll([1, 2, 3, 4]));`,
            codeLang: 'javascript',
            exercise: 'Write three functions that find the maximum, check duplicates with nested loops, and check duplicates with a Set. State the Big O of each.',
            urdu: 'Big O batata hai ke input barhnay par kaam kitni tezi se barhta hai. Constants chhor kar sirf growth rate dekhtay hain.',
            quiz: {
              q: 'An algorithm does 5n + 100 operations. Its Big O is:',
              options: ['O(100)', 'O(5n)', 'O(n)', 'O(n^2)'],
              answer: 2,
              explain: 'Constants and lower terms are dropped; linear growth is O(n).'
            }
          },
          {
            slug: 'arrays-two-pointers-sliding-window',
            title: 'Arrays: Two Pointers and Sliding Window',
            minutes: 24,
            xp: 45,
            intro: 'Many array problems drop from O(n^2) to O(n) by moving two pointers through the data once. Two pointers suit sorted arrays and palindromes, while a sliding window tracks a moving subarray.',
            points: [
              'On a sorted array, move the left or right pointer based on whether the sum is too small or too big.',
              'A sliding window adds the entering element and removes the leaving one instead of re-summing.',
              'In-place techniques use O(1) extra space but modify the input, which may or may not be allowed.',
              'Check edge cases first: empty array, single element, and all equal values.'
            ],
            code: `function twoSumSorted(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return null;
}

function maxWindowSum(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i];
  let best = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}

console.log(twoSumSorted([2, 7, 11, 15], 18));
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3));`,
            codeLang: 'javascript',
            exercise: 'Write isPalindrome using two pointers, ignoring case and spaces, and test it on at least four strings.',
            urdu: 'Two pointers sorted array ko ek hi dafa scan karke jawab detay hain. Sliding window subarray ka sum dobara ginay baghair update karta hai.',
            quiz: {
              q: 'Why does two-sum with two pointers need a sorted array?',
              options: ['Sorting makes numbers smaller', 'Pointer moves rely on knowing which direction increases the sum', 'Unsorted arrays cannot be indexed', 'It only works with strings'],
              answer: 1,
              explain: 'Order tells you whether moving left or right will raise or lower the sum, so no pair is missed.'
            }
          }
        ]
      },
      {
        title: 'Stacks, Queues and Hashing',
        lessons: [
          {
            slug: 'stacks-and-queues',
            title: 'Stacks and Queues',
            minutes: 20,
            xp: 35,
            intro: 'A stack is last-in-first-out, like a pile of plates, and powers undo, browser back and bracket matching. A queue is first-in-first-out, like a line at a counter, and powers task scheduling and breadth-first search.',
            points: [
              'In JavaScript an array works as a stack with push and pop, both O(1).',
              'Using shift() for a queue is O(n) because elements move; use a head index instead for large queues.',
              'Bracket matching pushes opening brackets and pops when a matching closer appears.',
              'Choose stack for depth-first behaviour and queue for level-order behaviour.'
            ],
            code: `function isBalanced(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of text) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}

console.log(isBalanced('({[]})')); // true
console.log(isBalanced('({[})'));  // false`,
            codeLang: 'javascript',
            exercise: 'Implement a queue class with enqueue, dequeue and peek using an array plus a head index, then process five print jobs in order.',
            urdu: 'Stack mein aakhri cheez pehle nikalti hai aur queue mein pehli cheez pehle. Brackets check karnay ke liye stack best hai.',
            quiz: {
              q: 'Which structure models an undo feature?',
              options: ['Queue', 'Stack', 'Set', 'Hash map'],
              answer: 1,
              explain: 'Undo reverses the most recent action first, which is exactly last-in-first-out stack behaviour.'
            }
          },
          {
            slug: 'hash-maps-and-sets',
            title: 'Hash Maps and Sets',
            minutes: 22,
            xp: 40,
            intro: 'Hash maps store key-value pairs with average O(1) lookup, turning many nested-loop searches into a single pass. Sets store unique values and answer membership questions just as quickly.',
            points: [
              'Two-sum becomes O(n): for each number, check if target minus number was already seen.',
              'Counting frequencies with a map is the standard first step for anagram and mode problems.',
              'Average O(1) assumes a good hash function; worst cases exist but are rare in practice.',
              'Maps preserve insertion order in JavaScript and accept any value as a key, unlike plain objects.'
            ],
            code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}

function firstUniqueChar(text) {
  const counts = new Map();
  for (const ch of text) counts.set(ch, (counts.get(ch) || 0) + 1);
  for (const ch of text) if (counts.get(ch) === 1) return ch;
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9));
console.log(firstUniqueChar('aabbcdd'));`,
            codeLang: 'javascript',
            exercise: 'Group anagrams from a word list by using the sorted letters of each word as a map key.',
            urdu: 'Hash map key se value foran deta hai, is liye nested loop ki jagah ek scan kaafi hota hai. Set unique values aur membership ke liye hai.',
            quiz: {
              q: 'Average lookup time in a hash map is:',
              options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
              answer: 2,
              explain: 'Hashing jumps directly to the bucket for a key, giving constant average lookup.'
            }
          }
        ]
      },
      {
        title: 'Searching, Sorting and Trees',
        lessons: [
          {
            slug: 'binary-search-and-sorting',
            title: 'Binary Search and Sorting Trade-offs',
            minutes: 24,
            xp: 45,
            intro: 'Binary search halves a sorted array each step, finding values in O(log n) comparisons. Sorting first costs O(n log n), which pays off when you search many times or need ordered output.',
            points: [
              'Binary search only works on sorted data; track low, high and mid carefully to avoid infinite loops.',
              'Use mid = Math.floor((low + high) / 2) and move low or high past mid each iteration.',
              'Built-in sort in JavaScript needs a comparator for numbers: sort((a, b) => a - b).',
              'Merge sort is stable and O(n log n) but uses extra space; quicksort is fast in practice with O(log n) stack space on average.'
            ],
            code: `function binarySearch(nums, target) {
  let low = 0;
  let high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

const scores = [42, 7, 19, 73, 5].sort((a, b) => a - b);
console.log(scores);
console.log(binarySearch(scores, 19));`,
            codeLang: 'javascript',
            exercise: 'Implement binary search that returns the insertion point when the target is missing, and test with values below, inside and above the range.',
            urdu: 'Binary search sorted array ko har step par aadha kar deta hai. Number sort ke liye comparator dena zaroori hai warna text wala order ayega.',
            quiz: {
              q: 'Binary search on 1,000,000 sorted items needs at most about how many comparisons?',
              options: ['1,000,000', '1000', '20', '2'],
              answer: 2,
              explain: 'Halving a million items reaches one item in about log2(1,000,000), roughly 20 steps.'
            }
          },
          {
            slug: 'trees-bfs-dfs',
            title: 'Trees, BFS and DFS',
            minutes: 26,
            xp: 50,
            intro: 'Trees model hierarchies such as folders, menus and the DOM, with a root, children and leaves. Breadth-first search explores level by level with a queue, while depth-first search dives down one path first using a stack or recursion.',
            points: [
              'In a binary search tree, left values are smaller and right values are larger, giving O(log n) search when balanced.',
              'BFS finds the shortest path in unweighted graphs and trees because it expands by distance.',
              'DFS uses less memory on wide trees and suits path-finding and cycle detection.',
              'In-order traversal of a BST visits values in sorted order.'
            ],
            code: `const tree = {
  value: 8,
  left: { value: 3, left: { value: 1, left: null, right: null }, right: { value: 6, left: null, right: null } },
  right: { value: 10, left: null, right: { value: 14, left: null, right: null } }
};

function inOrder(node, out = []) {
  if (!node) return out;
  inOrder(node.left, out);
  out.push(node.value);
  inOrder(node.right, out);
  return out;
}

function bfs(root) {
  const queue = [root];
  const out = [];
  while (queue.length) {
    const node = queue.shift();
    out.push(node.value);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return out;
}

console.log(inOrder(tree)); // sorted
console.log(bfs(tree));     // level by level`,
            codeLang: 'javascript',
            exercise: 'Write a function that returns the maximum depth of a binary tree, and test it on an empty tree and your sample tree.',
            urdu: 'Tree hierarchy ko dikhata hai jaisay folders. BFS level by level chalta hai aur DFS ek raastay mein gehra utarta hai.',
            quiz: {
              q: 'Which traversal of a binary search tree yields sorted values?',
              options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
              answer: 1,
              explain: 'In-order visits left subtree, then node, then right subtree, which follows BST ordering.'
            }
          }
        ]
      }
    ]
  },
  {
    slug: 'ai-development',
    title: 'AI Development',
    world: 'AI Laboratory',
    category: 'AI',
    level: 'Advanced',
    hours: 9,
    color: '#06b6d4',
    icon: 'AI',
    tagline: 'Build real apps on top of language models.',
    description: 'Understand tokens and embeddings, write reliable prompts with structured output, call LLM APIs safely from your backend, and build retrieval and agent features with honest evaluation.',
    prerequisites: ['JavaScript or Python fluency', 'Calling REST APIs with fetch', 'Basic backend knowledge: environment variables and servers'],
    outcomes: ['Explain tokens, context windows and temperature', 'Use embeddings for semantic search', 'Design prompts that return structured, validated output', 'Call an LLM API from a backend without leaking keys', 'Build a small RAG pipeline and evaluate it honestly'],
    chapters: [
      {
        title: 'LLM Foundations',
        lessons: [
          {
            slug: 'how-llms-work-tokens',
            title: 'How LLMs Work: Tokens and Context',
            minutes: 20,
            xp: 35,
            intro: 'A large language model predicts the next token, a chunk of text smaller than a word, based on everything before it. It does not look up facts in a database, which is why fluent answers can still be wrong.',
            points: [
              'Tokens are roughly three quarters of an English word on average, and pricing and limits are counted in tokens.',
              'The context window is the maximum tokens the model can consider at once, including your prompt and its reply.',
              'Temperature controls randomness: low values suit extraction and code, higher values suit brainstorming.',
              'Hallucination means confident but false output, so verify facts and ground answers in your own data.'
            ],
            code: `// Rough token estimate for planning only.
// Real tokenizers vary by model; use the provider tokenizer for exact counts.
function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

const prompt = 'Explain photosynthesis in two sentences for a class 8 student.';
console.log('Approx tokens:', estimateTokens(prompt));

// Settings intuition:
// temperature 0.1 -> focused, repeatable answers
// temperature 0.9 -> varied, creative answers`,
            codeLang: 'javascript',
            exercise: 'Take three prompts of different lengths, estimate their tokens, and rewrite the longest one to say the same thing in half the words.',
            urdu: 'LLM agla token predict karta hai, database se fact nahi nikalta. Is liye jawab fluent ho kar bhi ghalat ho sakta hai, verify zaroor karo.',
            quiz: {
              q: 'What does a lower temperature generally produce?',
              options: ['Longer answers', 'More focused and repeatable answers', 'Faster internet', 'Guaranteed true answers'],
              answer: 1,
              explain: 'Lower temperature reduces randomness in token choice; it does not guarantee correctness.'
            }
          },
          {
            slug: 'embeddings-vector-search',
            title: 'Embeddings and Semantic Search',
            minutes: 24,
            xp: 45,
            intro: 'An embedding converts text into a list of numbers that captures meaning, so similar ideas end up close together in that numeric space. Semantic search compares these vectors to find relevant content even when exact words differ.',
            points: [
              'Cosine similarity measures the angle between vectors; values near 1 mean very similar meaning.',
              'Chunk long documents into passages before embedding, so retrieval returns focused context.',
              'Embeddings from different models are not comparable; re-embed everything if you switch models.',
              'Vector databases index embeddings for fast nearest-neighbour search at scale.'
            ],
            code: `function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Toy vectors for illustration; real embeddings come from an embedding model.
const cat = [0.9, 0.1, 0.2];
const kitten = [0.85, 0.15, 0.25];
const invoice = [0.1, 0.9, 0.3];

console.log(cosineSimilarity(cat, kitten).toFixed(3));
console.log(cosineSimilarity(cat, invoice).toFixed(3));`,
            codeLang: 'javascript',
            exercise: 'Extend the example with a fourth toy vector and rank all vectors by similarity to the cat vector.',
            urdu: 'Embedding text ko numbers mein badalta hai jahan miltay jultay matlab qareeb hotay hain. Isi se semantic search exact alfaaz ke baghair bhi result deta hai.',
            quiz: {
              q: 'A cosine similarity near 1 between two text embeddings means:',
              options: ['The texts are identical files', 'Their meanings are very similar', 'One text is longer', 'The search failed'],
              answer: 1,
              explain: 'Vectors pointing in nearly the same direction represent similar meaning.'
            }
          }
        ]
      },
      {
        title: 'Prompting and APIs',
        lessons: [
          {
            slug: 'prompt-engineering-structured-output',
            title: 'Prompt Engineering and Structured Output',
            minutes: 22,
            xp: 40,
            intro: 'Good prompts state the role, task, constraints and output format explicitly, and give an example when the format is unusual. For apps, ask for JSON with a defined shape and validate it in code before trusting it.',
            points: [
              'Be specific about audience, length, tone and what to avoid; vague prompts give vague answers.',
              'Few-shot examples show the exact pattern you want far better than describing it abstractly.',
              'Request structured output such as JSON, then parse and validate fields, types and ranges.',
              'Treat model output as untrusted input, just like user input, especially before rendering or executing it.'
            ],
            code: `const prompt = [
  'You extract order details from customer messages.',
  'Reply with ONLY valid JSON in this shape:',
  '{"item": string, "quantity": number, "city": string or null}',
  'Example input: "2 pizzas for Lahore please"',
  'Example output: {"item":"pizza","quantity":2,"city":"Lahore"}',
  'Input: "I need three notebooks delivered to Karachi"'
].join('\\n');

function parseOrder(text) {
  const data = JSON.parse(text);
  if (typeof data.item !== 'string') throw new Error('item missing');
  if (!Number.isInteger(data.quantity) || data.quantity < 1) {
    throw new Error('quantity invalid');
  }
  return data;
}

console.log(prompt);`,
            codeLang: 'javascript',
            exercise: 'Write a prompt that converts a Roman Urdu complaint into JSON with category, urgency and summary, then validate a sample reply in code.',
            urdu: 'Acha prompt role, kaam, pabandiyan aur output format saaf batata hai. JSON output ko code mein parse aur validate karke hi istemal karo.',
            quiz: {
              q: 'Why validate JSON returned by a model?',
              options: ['JSON from models is always invalid', 'Models can return wrong types or missing fields despite instructions', 'Validation makes it faster', 'Browsers require it'],
              answer: 1,
              explain: 'Instruction following is probabilistic, so schema validation protects your app from malformed output.'
            }
          },
          {
            slug: 'calling-llm-api-safely',
            title: 'Calling an LLM API Safely',
            minutes: 24,
            xp: 45,
            intro: 'Your frontend should call your own backend, and the backend calls the model provider with a secret API key. This keeps keys private, lets you add rate limits, and gives you one place to handle errors and costs.',
            points: [
              'Never ship provider API keys in browser code; anyone can extract and abuse them.',
              'Store keys in environment variables and rotate them if they ever leak.',
              'Set timeouts, handle rate-limit responses with backoff, and show users a clear fallback message.',
              'Log token usage per request so cost surprises are visible early.'
            ],
            code: `// Backend route (Express). The key never reaches the browser.
app.post('/api/chat', async (req, res) => {
  const message = (req.body?.message || '').trim();
  if (!message) return res.status(400).json({ error: 'message is required' });

  try {
    const response = await fetch('https://provider.example.com/v1/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + process.env.AI_API_KEY
      },
      body: JSON.stringify({
        model: 'your-chosen-model',
        messages: [{ role: 'user', content: message }],
        temperature: 0.3
      })
    });
    if (!response.ok) throw new Error('Provider error ' + response.status);
    const data = await response.json();
    res.json({ reply: data.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'AI service unavailable, please retry' });
  }
});`,
            codeLang: 'javascript',
            exercise: 'Add a simple per-IP rate limit and a maximum message length to the chat route, returning 429 and 400 with clear messages.',
            urdu: 'API key hamesha backend par rakho, browser mein kabhi nahi. Timeout, rate limit aur saaf error message har AI feature ka hissa honay chahiyein.',
            quiz: {
              q: 'Where should a provider API key live?',
              options: ['In frontend JavaScript', 'In a public GitHub repo', 'In backend environment variables', 'In the page URL'],
              answer: 2,
              explain: 'Only the server should hold the key; the browser talks to your backend instead.'
            }
          }
        ]
      },
      {
        title: 'RAG, Agents and Evaluation',
        lessons: [
          {
            slug: 'rag-pipeline',
            title: 'Building a RAG Pipeline',
            minutes: 26,
            xp: 50,
            intro: 'Retrieval-augmented generation answers questions from your own documents by retrieving relevant passages first and giving them to the model as context. This grounds answers in sources you control and lets you update knowledge without retraining.',
            points: [
              'Pipeline: chunk documents, embed chunks, store vectors, embed the question, retrieve top matches, then prompt with those passages.',
              'Instruct the model to answer only from the provided context and to say when the answer is not there.',
              'Show citations to source passages so users can verify the answer themselves.',
              'Retrieval quality decides answer quality; test with real questions and inspect what was retrieved.'
            ],
            code: `async function answerFromDocs(question) {
  const queryVector = await embed(question); // your embedding call
  const chunks = await vectorStore.search(queryVector, { topK: 4 });

  const context = chunks.map((c, i) => '[' + (i + 1) + '] ' + c.text).join('\\n\\n');
  const prompt = [
    'Answer using ONLY the context below.',
    'If the context does not contain the answer, say: I do not know.',
    'Cite sources like [1] after each claim.',
    '',
    'Context:',
    context,
    '',
    'Question: ' + question
  ].join('\\n');

  return callModel(prompt); // your backend model call
}`,
            codeLang: 'javascript',
            exercise: 'Chunk a page of your own notes into passages, embed them with any provider you have, and test five questions including one the notes cannot answer.',
            urdu: 'RAG pehle tumharay documents se mutaliqa hisay nikalta hai phir model unhi se jawab deta hai. Is se jawab sources ke saath grounded rehta hai.',
            quiz: {
              q: 'What is the main purpose of retrieval in RAG?',
              options: ['To train the model again', 'To give the model relevant source text as context', 'To make prompts shorter always', 'To replace the database'],
              answer: 1,
              explain: 'Retrieved passages ground the answer in your data and reduce unsupported claims.'
            }
          },
          {
            slug: 'agents-tools-evaluation-safety',
            title: 'Agents, Tools, Evaluation and Safety',
            minutes: 26,
            xp: 50,
            intro: 'An agent lets the model choose tools, such as search or a calculator, in a loop until the task is done. Power needs guardrails: limited permissions, human approval for risky actions, and evaluation sets that measure quality before and after changes.',
            points: [
              'Define tools with clear names, typed inputs and narrow permissions; validate every tool argument in code.',
              'Require human confirmation before irreversible actions such as sending email, deleting data or spending money.',
              'Build a small evaluation set of representative tasks with expected outcomes and run it on every prompt or model change.',
              'Watch for prompt injection: text from web pages or documents may try to override your instructions, so treat it as data, not commands.'
            ],
            code: `const tools = {
  calculator: {
    description: 'Evaluate a simple arithmetic expression',
    run: ({ expression }) => {
      if (!/^[0-9+\\-*/(). ]+$/.test(expression)) {
        throw new Error('Only arithmetic is allowed');
      }
      return Function('return (' + expression + ')')();
    }
  }
};

// Agent loop sketch:
// 1. Send task + tool descriptions to the model.
// 2. If the model requests a tool, validate args and run it.
// 3. Send the tool result back and repeat, with a max step limit.
// 4. Stop and return the final answer, or ask a human if unsure.`,
            codeLang: 'javascript',
            exercise: 'Design three tools for a study assistant with typed inputs, mark which need human approval, and write five evaluation tasks with expected results.',
            urdu: 'Agent model ko tools istemal karnay deta hai, lekin permissions mehdood rakho aur khatarnak kaam par insaan ki manzoori lo. Har tabdeeli ko evaluation set par test karo.',
            quiz: {
              q: 'What is prompt injection?',
              options: ['A faster prompt format', 'Untrusted text trying to override your instructions to the model', 'Adding examples to a prompt', 'Compressing a prompt'],
              answer: 1,
              explain: 'Content from users, pages or documents must be treated as data; it should not be able to hijack the agent instructions or tools.'
            }
          }
        ]
      }
    ]
  }
];
