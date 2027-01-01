export const coursesA = [
  {
    slug: "html-foundations",
    title: "HTML Foundations",
    world: "Frontend Galaxy",
    category: "Frontend",
    level: "Beginner",
    hours: 6,
    color: "#f97316",
    icon: "</>",
    tagline: "Build the structure of every web page, tag by tag.",
    description: "Learn how browsers read HTML to build pages. You will write semantic markup for text, links, images, lists, layouts, and forms — the foundation every website stands on.",
    prerequisites: ["A computer with a web browser", "Basic typing and file-saving skills"],
    outcomes: [
      "Write a valid HTML document from scratch",
      "Structure text, links, images, and lists correctly",
      "Use semantic elements like header, main, and footer",
      "Build accessible forms with labels and inputs",
      "Read and fix common HTML mistakes"
    ],
    chapters: [
      {
        title: "Getting Started",
        lessons: [
          {
            slug: "what-is-html",
            title: "What Is HTML?",
            minutes: 18,
            xp: 25,
            intro: "HTML (HyperText Markup Language) is the language browsers use to understand the structure and meaning of a web page. It does not style or program the page — it describes what each piece of content is, such as a heading, a paragraph, or a link.",
            points: [
              "HTML is made of elements. Most elements have an opening tag, content, and a closing tag, for example a paragraph wrapped in p tags.",
              "Tags are written in angle brackets. The closing tag includes a forward slash before the tag name.",
              "Some elements are void elements and have no closing tag or content, such as img for images and br for a line break.",
              "Attributes add extra information inside the opening tag, such as href on a link or src on an image.",
              "Browsers are forgiving and will try to render broken HTML, so correct structure matters for accessibility and search engines, not just appearance."
            ],
            code: `<h1>Welcome to CODEVERSE X</h1>
<p>HTML describes the <strong>structure</strong> of a page.</p>
<a href="https://example.com">Visit a website</a>`,
            codeLang: "html",
            exercise: "Create a file called index.html. Add one h1 heading with your name, two paragraphs about yourself, and one link to a website you like. Open the file in your browser.",
            urdu: "HTML web page ki bunyad hai jo browser ko batata hai ke heading, paragraph aur link kahan hai. Tags angle brackets mein likhe jate hain aur zyada tar ka opening aur closing tag hota hai.",
            quiz: {
              q: "What does HTML mainly describe?",
              options: ["The colors of a page", "The structure and meaning of content", "Database queries", "Server speed"],
              answer: 1,
              explain: "HTML marks up content so the browser knows what each piece is. CSS handles appearance and JavaScript handles behavior."
            }
          },
          {
            slug: "document-structure",
            title: "The HTML Document Structure",
            minutes: 22,
            xp: 30,
            intro: "Every HTML page follows the same skeleton: a doctype declaration, an html root element, a head for metadata, and a body for visible content. Getting this skeleton right helps browsers render in standards mode and helps search engines understand your page.",
            points: [
              "The doctype, written as <!DOCTYPE html>, must be the very first line. It tells the browser to use modern standards mode.",
              "The head contains metadata that is not shown on the page, such as the title shown in the browser tab and the character encoding.",
              "The meta charset tag should declare UTF-8 so text in Urdu, English, and other languages displays correctly.",
              "The viewport meta tag makes pages scale correctly on mobile phones instead of appearing zoomed out.",
              "Everything visible — headings, text, images — belongs inside the body element."
            ],
            code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, world</h1>
    <p>This content is visible.</p>
  </body>
</html>`,
            codeLang: "html",
            exercise: "Write the full document skeleton from memory in a new file. Change the title to your name and add a heading and paragraph in the body, then check the browser tab shows your title.",
            urdu: "Har HTML page ka aik fixed dhacha hota hai: doctype, head aur body. Head mein title aur settings hoti hain, jabke body mein woh sab hota hai jo screen par nazar aata hai.",
            quiz: {
              q: "Where does visible page content belong?",
              options: ["Inside the head element", "Inside the body element", "Inside the title element", "Before the doctype"],
              answer: 1,
              explain: "The body holds everything rendered on the page. The head holds metadata like the title and charset."
            }
          }
        ]
      },
      {
        title: "Content Elements",
        lessons: [
          {
            slug: "text-and-links",
            title: "Text, Headings, and Links",
            minutes: 25,
            xp: 30,
            intro: "Headings, paragraphs, and links carry most of the meaning on the web. Using them in the right order creates a clear outline that readers, screen readers, and search engines can all follow.",
            points: [
              "There are six heading levels, h1 to h6. Use one h1 for the main title and nest lower levels in order without skipping.",
              "Choose headings by importance, not by size — CSS controls how big they look.",
              "The a element creates a link. Its href attribute holds the destination URL, which can be a full address or a relative path to another page.",
              "Use strong for important text and em for emphasized text; both carry meaning, unlike b and i which are only visual.",
              "Link text should describe the destination, such as Read the CSS guide, rather than vague words like click here."
            ],
            code: `<h1>Learning Web Development</h1>
<h2>Step 1: HTML</h2>
<p>Start with <strong>structure</strong> before styling.</p>
<p>Read the <a href="/courses/css-mastery">CSS Mastery course</a> next.</p>`,
            codeLang: "html",
            exercise: "Build a small article page: one h1, two h2 sections with a paragraph each, one strong phrase, and two links — one to an external site and one relative link to another file you create.",
            urdu: "Headings page ka outline banati hain, is liye h1 sirf aik dafa aur baqi tartib se istemal karein. Link ke liye a tag aur us ke href mein address likha jata hai.",
            quiz: {
              q: "Which heading practice is correct?",
              options: ["Use h1 for every big-looking line", "Skip from h1 straight to h4 for style", "Use one h1 and nest h2, h3 in order", "Never use headings, use bold text"],
              answer: 2,
              explain: "Headings form a document outline. One h1 with correctly nested lower levels helps accessibility and SEO."
            }
          },
          {
            slug: "images-and-lists",
            title: "Images and Lists",
            minutes: 24,
            xp: 30,
            intro: "Images and lists make content scannable and visual. The img element embeds an image, while ul, ol, and li organize items into bulleted or numbered lists.",
            points: [
              "The img element needs a src attribute for the image path and an alt attribute describing the image for screen readers and broken-image cases.",
              "Alt text should describe the meaning of the image, not repeat words like image of. Decorative images should have an empty alt.",
              "Use ul for unordered lists where order does not matter, and ol for ordered steps where sequence matters. Each item is an li.",
              "Lists can nest inside list items to create sub-lists, which is how navigation menus are often built.",
              "Adding width and height attributes helps the browser reserve space so the page does not jump while images load."
            ],
            code: `<img src="karachi.jpg" alt="Karachi skyline at sunset" width="800" height="450" />

<h2>Shopping list</h2>
<ul>
  <li>Rice</li>
  <li>Tea</li>
  <li>Milk</li>
</ul>

<h2>Steps</h2>
<ol>
  <li>Boil water</li>
  <li>Add tea leaves</li>
  <li>Pour and serve</li>
</ol>`,
            codeLang: "html",
            exercise: "Create a page about your favorite city with one image (with meaningful alt text), a bulleted list of three places to visit, and a numbered list of steps to plan the trip.",
            urdu: "Tasveer ke liye img tag mein src aur alt dono zaroori hain, alt un logon ke liye hai jo tasveer dekh nahi sakte. Bulleted list ke liye ul aur number wali list ke liye ol istemal hota hai.",
            quiz: {
              q: "Why is the alt attribute important?",
              options: ["It makes images load faster", "It describes the image for screen readers and when the image fails", "It changes the image size", "It adds a border"],
              answer: 1,
              explain: "Alt text is read by assistive technology and shown if the image cannot load, so it should describe the image meaning."
            }
          }
        ]
      },
      {
        title: "Forms and Semantics",
        lessons: [
          {
            slug: "semantic-layout",
            title: "Semantic Layout Elements",
            minutes: 26,
            xp: 35,
            intro: "Semantic elements like header, nav, main, section, article, and footer describe the role of each region of a page. They replace generic divs where a clearer meaning exists, improving accessibility and maintainability.",
            points: [
              "Use header for introductory content or navigation at the top of a page or section, and footer for closing information.",
              "The nav element wraps major navigation links. Not every group of links needs to be a nav.",
              "There should be one visible main element per page holding the primary content, which lets screen reader users jump straight to it.",
              "An article is self-contained content that could stand alone, like a blog post. A section groups related content, usually with a heading.",
              "A div has no meaning and is still fine for pure styling wrappers, but prefer a semantic element when one fits."
            ],
            code: `<header>
  <nav>
    <a href="/">Home</a>
    <a href="/courses">Courses</a>
  </nav>
</header>
<main>
  <article>
    <h1>Why Semantics Matter</h1>
    <p>Clear structure helps everyone.</p>
  </article>
</main>
<footer>
  <p>Built with CODEVERSE X</p>
</footer>`,
            codeLang: "html",
            exercise: "Take a page you built earlier and rebuild its layout with header, nav, main, section, and footer instead of plain divs. Keep the same visible content.",
            urdu: "Semantic tags jaise header, main aur footer page ke har hisse ka maqsad wazeh karte hain. Is se screen reader istemal karne walon ko page samajhna asan ho jata hai.",
            quiz: {
              q: "How many visible main elements should a page have?",
              options: ["As many as needed", "Exactly one", "One per section", "None, use div instead"],
              answer: 1,
              explain: "A page has one primary content area, so it should have one visible main element."
            }
          },
          {
            slug: "forms-and-inputs",
            title: "Forms and Inputs",
            minutes: 30,
            xp: 40,
            intro: "Forms collect user input for logins, signups, searches, and checkouts. Good forms pair every input with a label, choose the right input type, and use built-in validation attributes.",
            points: [
              "The form element wraps controls. Its action is where data is sent and its method is usually GET for searches or POST for submissions that change data.",
              "Every input should have a label connected with matching for and id attributes, so clicking the label focuses the field and screen readers announce it.",
              "Input types such as email, password, number, and date give free validation and the right mobile keyboard.",
              "The required attribute prevents empty submission, and placeholder text is a hint, not a replacement for a label.",
              "A button with type submit sends the form. Buttons inside forms default to submit, so set type button for other actions."
            ],
            code: `<form action="/signup" method="post">
  <label for="name">Full name</label>
  <input id="name" name="name" type="text" required />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />

  <label for="password">Password</label>
  <input id="password" name="password" type="password" minlength="6" required />

  <button type="submit">Create account</button>
</form>`,
            codeLang: "html",
            exercise: "Build a signup form with name, email, and password fields, each with a connected label. Try submitting with an invalid email and observe the browser validation message.",
            urdu: "Form user se maloomat lene ke liye hota hai, aur har input ke saath label lagana zaroori hai. Email aur password type istemal karne se browser khud ghalti pakad leta hai.",
            quiz: {
              q: "How do you connect a label to an input?",
              options: ["Put them on the same line", "Match the label for attribute with the input id", "Give both the same class", "Wrap the label in a div"],
              answer: 1,
              explain: "The label for attribute must match the input id. This enables click-to-focus and correct screen reader announcements."
            }
          }
        ]
      }
    ]
  },
  {
    slug: "css-mastery",
    title: "CSS Mastery",
    world: "Frontend Galaxy",
    category: "Frontend",
    level: "Beginner",
    hours: 8,
    color: "#38bdf8",
    icon: "{ }",
    tagline: "Turn plain markup into polished, responsive interfaces.",
    description: "Master selectors, the box model, Flexbox, Grid, responsive design, and motion. You will learn why styles apply the way they do instead of guessing.",
    prerequisites: ["HTML Foundations or equivalent HTML knowledge"],
    outcomes: [
      "Target elements confidently with selectors",
      "Predict spacing with the box model",
      "Build layouts with Flexbox and Grid",
      "Make pages responsive with media queries",
      "Add smooth transitions and hover effects"
    ],
    chapters: [
      {
        title: "Selectors and the Box Model",
        lessons: [
          {
            slug: "selectors-and-specificity",
            title: "Selectors and Specificity",
            minutes: 28,
            xp: 35,
            intro: "CSS rules pair a selector, which chooses elements, with declarations that set properties. When several rules target the same element, specificity and source order decide which one wins.",
            points: [
              "Type selectors target tags like p, class selectors start with a dot, and id selectors start with a hash.",
              "Classes are reusable across many elements and are the main tool for styling. Ids should be unique per page.",
              "Specificity ranks selectors: inline styles beat ids, ids beat classes, and classes beat type selectors.",
              "When specificity is equal, the rule that appears later in the stylesheet wins.",
              "Avoid !important as a habit; it breaks the cascade and makes later overrides painful. Fix the selector instead."
            ],
            code: `/* Type selector */
p { color: #334155; }

/* Class selector (reusable) */
.card { background: #ffffff; border-radius: 12px; }

/* Descendant selector */
.card p { line-height: 1.6; }

/* Pseudo-class */
a:hover { color: #0284c7; }`,
            codeLang: "css",
            exercise: "Style a card component using only class selectors: background, padding, border radius, and a hover effect on its link. Then add a conflicting type-selector rule and observe which wins.",
            urdu: "CSS mein selector batata hai ke style kis element par lagega, aur class sab se zyada istemal hoti hai. Jab do rules takrate hain to zyada specific rule jeet-ta hai.",
            quiz: {
              q: "Which selector has the highest specificity?",
              options: ["p", ".card", "#header", "div p"],
              answer: 2,
              explain: "An id selector outranks class and type selectors. Inline styles outrank ids."
            }
          },
          {
            slug: "box-model",
            title: "The Box Model",
            minutes: 26,
            xp: 35,
            intro: "Every element is a rectangular box made of content, padding, border, and margin. Understanding these four layers explains almost every spacing surprise in CSS.",
            points: [
              "Padding is space inside the border, around the content. Margin is space outside the border, between elements.",
              "By default, width sets only the content width, so padding and border add extra size on top.",
              "Setting box-sizing: border-box makes width include padding and border, which makes layouts far more predictable.",
              "Vertical margins between siblings can collapse into the larger of the two instead of adding together.",
              "Background color covers the content and padding area, but not the margin."
            ],
            code: `* {
  box-sizing: border-box;
}

.card {
  width: 320px;          /* includes padding + border */
  padding: 20px;
  border: 1px solid #e2e8f0;
  margin: 16px auto;     /* auto centers horizontally */
  background: #ffffff;
}`,
            codeLang: "css",
            exercise: "Create three boxes with different padding, border, and margin values. Turn border-box on and off in your stylesheet and measure how the total width changes in DevTools.",
            urdu: "Har element aik box hai jisme content, padding, border aur margin hota hai. Border-box lagane se width ka hisaab asan aur qabil-e-bharosa ho jata hai.",
            quiz: {
              q: "With box-sizing: border-box, what does width: 320px include?",
              options: ["Only the content", "Content, padding, and border", "Content and margin", "Only padding"],
              answer: 1,
              explain: "Border-box makes the declared width include content, padding, and border. Margin stays outside."
            }
          }
        ]
      },
      {
        title: "Layout Systems",
        lessons: [
          {
            slug: "flexbox-layout",
            title: "Flexbox Layout",
            minutes: 32,
            xp: 40,
            intro: "Flexbox lays out items along one direction — a row or a column — and distributes space between them. It is ideal for navbars, button rows, and centering content.",
            points: [
              "Setting display: flex on a container makes its direct children flex items arranged in a row by default.",
              "justify-content controls alignment along the main axis; align-items controls the cross axis.",
              "gap adds consistent spacing between items without margin hacks.",
              "flex-wrap: wrap lets items move to the next line when they run out of room.",
              "On items, flex: 1 makes an item grow to share leftover space equally with siblings that also have flex: 1."
            ],
            code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 20px;
}

.nav-links {
  display: flex;
  gap: 20px;
  list-style: none;
}`,
            codeLang: "css",
            exercise: "Build a navbar with a logo on the left and three links on the right using Flexbox. Then center a card both horizontally and vertically in the viewport with justify-content and align-items.",
            urdu: "Flexbox aik direction mein items ko tartib deta hai, jaise navbar mein logo aur links. Justify-content aur align-items se alignment control hoti hai.",
            quiz: {
              q: "In a row flex container, what does justify-content control?",
              options: ["Vertical alignment", "Horizontal distribution along the main axis", "Font size", "Item order in the HTML"],
              answer: 1,
              explain: "For flex-direction: row the main axis is horizontal, and justify-content distributes items along it."
            }
          },
          {
            slug: "grid-layout",
            title: "CSS Grid Layout",
            minutes: 32,
            xp: 40,
            intro: "CSS Grid lays out items in rows and columns at the same time, making it perfect for card galleries, dashboards, and page layouts. You define tracks, and items flow into the cells.",
            points: [
              "display: grid turns a container into a grid. grid-template-columns defines the columns.",
              "The fr unit shares leftover space proportionally, so 1fr 2fr makes the second column twice as wide as the first.",
              "repeat(auto-fit, minmax(240px, 1fr)) creates a responsive gallery that adds or removes columns automatically.",
              "gap sets row and column spacing in one declaration.",
              "Grid is two-dimensional while Flexbox is one-dimensional; real layouts often combine both."
            ],
            code: `.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.featured {
  grid-column: span 2;
}`,
            codeLang: "css",
            exercise: "Build a gallery of six cards using the auto-fit minmax pattern. Resize the browser window and watch columns reflow without any media queries.",
            urdu: "Grid rows aur columns dono ko aik saath control karta hai, is liye card gallery ke liye behtareen hai. Fr unit bachi hui jagah ko hison mein baant deta hai.",
            quiz: {
              q: "What does 1fr mean in a grid template?",
              options: ["One fixed pixel fraction", "One share of the leftover space", "One frame per second", "The first row"],
              answer: 1,
              explain: "The fr unit distributes free space proportionally among tracks."
            }
          }
        ]
      },
      {
        title: "Responsive and Polish",
        lessons: [
          {
            slug: "responsive-design",
            title: "Responsive Design and Media Queries",
            minutes: 30,
            xp: 40,
            intro: "Responsive design makes one page work well on phones, tablets, and desktops. A mobile-first approach writes base styles for small screens, then adds complexity at wider breakpoints with media queries.",
            points: [
              "The viewport meta tag in HTML is required for media queries to behave correctly on mobile devices.",
              "A media query applies styles only when a condition matches, most commonly a minimum or maximum width.",
              "Mobile-first means base styles target small screens and min-width queries layer on larger layouts.",
              "Use relative units like rem, %, and fr so layouts scale, and reserve px for borders and small details.",
              "Test at several widths, not just one phone and one desktop size, because breakpoints should follow the content."
            ],
            code: `/* Mobile first: single column */
.layout {
  display: grid;
  gap: 20px;
  padding: 16px;
}

/* Wider screens: sidebar + content */
@media (min-width: 768px) {
  .layout {
    grid-template-columns: 260px 1fr;
    padding: 32px;
  }
}`,
            codeLang: "css",
            exercise: "Take a two-column desktop layout and convert it to mobile-first: single column by default, two columns from 768px up. Test by resizing the browser slowly.",
            urdu: "Responsive design aik hi page ko mobile aur desktop dono par sahi dikhata hai. Media query screen ki width dekh kar alag styles lagati hai.",
            quiz: {
              q: "In mobile-first design, media queries usually use which condition?",
              options: ["max-width to shrink desktop styles", "min-width to add larger-screen styles", "print only", "hover only"],
              answer: 1,
              explain: "Mobile-first base styles serve small screens; min-width queries progressively enhance wider layouts."
            }
          },
          {
            slug: "transitions-and-variables",
            title: "Transitions and CSS Variables",
            minutes: 28,
            xp: 35,
            intro: "CSS variables store reusable values like brand colors, and transitions animate property changes smoothly. Together they make interfaces feel polished and easy to re-theme.",
            points: [
              "Custom properties are declared with a double dash, such as --brand, usually on :root so they are available everywhere.",
              "Use var(--brand) to read a variable. Changing the variable in one place updates every rule that uses it.",
              "A transition animates a property change over time, for example background-color over 200 milliseconds on hover.",
              "Animate transform and opacity for smooth performance; animating width or top forces layout work.",
              "Respect prefers-reduced-motion by disabling non-essential animation for users who request it."
            ],
            code: `:root {
  --brand: #0284c7;
  --radius: 12px;
}

.button {
  background: var(--brand);
  border-radius: var(--radius);
  color: #ffffff;
  padding: 10px 18px;
  transition: transform 200ms ease, background-color 200ms ease;
}

.button:hover {
  background: #0369a1;
  transform: translateY(-2px);
}`,
            codeLang: "css",
            exercise: "Define three variables for your brand color, text color, and radius. Restyle a button and card using only those variables, then change the brand color once and watch both update.",
            urdu: "CSS variables rang jaise values ko aik jagah mehfooz karte hain taake poori site asani se badli ja sake. Transition hover par tabdeeli ko narm aur smooth banata hai.",
            quiz: {
              q: "Which properties are cheapest to animate smoothly?",
              options: ["width and height", "top and left", "transform and opacity", "margin and padding"],
              answer: 2,
              explain: "Transform and opacity can be composited by the GPU without recalculating layout."
            }
          }
        ]
      }
    ]
  },
  {
    slug: "javascript-core",
    title: "JavaScript Core",
    world: "JavaScript World",
    category: "Programming",
    level: "Beginner",
    hours: 12,
    color: "#facc15",
    icon: "JS",
    tagline: "Make pages think, react, and fetch real data.",
    description: "Learn the language of the web from variables to async data fetching. You will write functions, work with arrays and objects, manipulate the DOM, and call real APIs.",
    prerequisites: ["HTML Foundations", "CSS Mastery recommended"],
    outcomes: [
      "Use variables, types, and operators correctly",
      "Write reusable functions with parameters and returns",
      "Transform data with array methods like map and filter",
      "Respond to clicks and update the DOM",
      "Fetch JSON from an API with async and await"
    ],
    chapters: [
      {
        title: "Language Basics",
        lessons: [
          {
            slug: "variables-and-types",
            title: "Variables and Data Types",
            minutes: 28,
            xp: 35,
            intro: "Variables store values so your program can remember and reuse them. JavaScript values have types — strings, numbers, booleans, null, undefined, arrays, and objects — and the type decides what operations make sense.",
            points: [
              "Use const for values that will not be reassigned and let for values that change. Avoid var in modern code.",
              "Strings hold text in quotes, numbers hold numeric values, and booleans are true or false.",
              "The typeof operator reports a value type, which is handy when debugging unexpected behavior.",
              "Template literals use backticks and allow expressions inside dollar-brace placeholders, making string building readable.",
              "null means intentionally empty, while undefined means a value has not been assigned yet."
            ],
            code: `const name = "Muhammad";
let score = 40;
score = score + 10;

const isPassing = score >= 50;
console.log(name + " scored " + score);
console.log(typeof score); // "number"
console.log(isPassing);    // true`,
            codeLang: "javascript",
            exercise: "Create variables for a product name, price, and quantity. Compute the total, log a sentence describing the order, and log the type of each variable.",
            urdu: "Variable value ko mehfooz karta hai taake baad mein istemal ho sake. Const woh value hai jo badalti nahi, aur let woh jo badal sakti hai.",
            quiz: {
              q: "Which declaration should you prefer for a value that never changes?",
              options: ["var", "let", "const", "function"],
              answer: 2,
              explain: "const prevents reassignment and signals intent. Use let only when the value must change."
            }
          },
          {
            slug: "operators-and-conditions",
            title: "Operators and Conditions",
            minutes: 30,
            xp: 35,
            intro: "Operators compute and compare values, and conditionals let your program choose different paths. Together they turn static scripts into decision-making logic.",
            points: [
              "Arithmetic operators include +, -, *, /, and % for remainder. The + operator also joins strings.",
              "Always compare with strict equality === and !==, which check type as well as value, unlike loose ==.",
              "Logical operators combine conditions: && means and, || means or, and ! means not.",
              "An if / else if / else chain runs the first branch whose condition is true and skips the rest.",
              "Truthy and falsy values matter in conditions: 0, empty string, null, undefined, and NaN are falsy; most other values are truthy."
            ],
            code: `const age = 19;
const hasTicket = true;

if (age >= 18 && hasTicket) {
  console.log("Welcome in");
} else if (age >= 18) {
  console.log("Please buy a ticket");
} else {
  console.log("You must be 18 or older");
}

console.log(5 === "5"); // false, different types`,
            codeLang: "javascript",
            exercise: "Write a grade checker: given a score from 0 to 100, log A for 90+, B for 80+, C for 70+, and Fail below 70. Test it with at least four different scores.",
            urdu: "Condition program ko faisla karne deti hai ke konsa code chalega. Hamesha === istemal karein kyunke yeh type bhi check karta hai.",
            quiz: {
              q: "What does 5 === \"5\" evaluate to?",
              options: ["true", "false", "undefined", "An error"],
              answer: 1,
              explain: "Strict equality checks type too. A number and a string are different types, so the result is false."
            }
          }
        ]
      },
      {
        title: "Functions and Data",
        lessons: [
          {
            slug: "functions",
            title: "Functions",
            minutes: 32,
            xp: 40,
            intro: "Functions package reusable logic with inputs called parameters and an output returned to the caller. Well-named small functions make programs easier to test, read, and change.",
            points: [
              "A function declaration names the function, lists parameters in parentheses, and holds statements in a block.",
              "The return statement sends a value back and stops the function. Without return, a function returns undefined.",
              "Arrow functions are a shorter syntax, commonly used for callbacks passed to other functions.",
              "Parameters can have default values, used when the caller omits that argument.",
              "A function should ideally do one job. If you struggle to name it, it probably does too much."
            ],
            code: `function calculateTotal(price, quantity, taxRate = 0.05) {
  const subtotal = price * quantity;
  return subtotal + subtotal * taxRate;
}

const total = calculateTotal(500, 3);
console.log(total); // 1575

const double = (n) => n * 2;
console.log(double(21)); // 42`,
            codeLang: "javascript",
            exercise: "Write a function greet(name, city) that returns a greeting sentence, and a function isEven(n) that returns true or false. Call each with three different inputs and log the results.",
            urdu: "Function dobara istemal hone wala code aik jagah band kar deta hai. Parameter input hai aur return us ka jawab wapas bhejta hai.",
            quiz: {
              q: "What does a function return if it has no return statement?",
              options: ["null", "0", "undefined", "An empty string"],
              answer: 2,
              explain: "Functions without an explicit return return undefined."
            }
          },
          {
            slug: "arrays-and-objects",
            title: "Arrays and Objects",
            minutes: 36,
            xp: 45,
            intro: "Arrays hold ordered lists and objects hold named properties; nearly all real data is a combination of the two. Modern array methods like map, filter, and find let you transform data without manual loops.",
            points: [
              "Array indexes start at 0, and length tells you how many items the array holds.",
              "map returns a new array by transforming each item, filter keeps items that pass a test, and find returns the first match.",
              "These methods do not mutate the original array, which makes code easier to reason about.",
              "Objects group related data as key-value pairs, accessed with dot notation like user.name.",
              "Destructuring extracts values concisely, for example const { name, price } = product."
            ],
            code: `const courses = [
  { title: "HTML", hours: 6 },
  { title: "CSS", hours: 8 },
  { title: "JavaScript", hours: 12 }
];

const titles = courses.map((c) => c.title);
const longCourses = courses.filter((c) => c.hours >= 8);
const js = courses.find((c) => c.title === "JavaScript");

console.log(titles);      // ["HTML", "CSS", "JavaScript"]
console.log(longCourses.length); // 2
console.log(js.hours);    // 12`,
            codeLang: "javascript",
            exercise: "Create an array of four product objects with name and price. Use map to list names, filter to get products under 1000, and find one product by name.",
            urdu: "Array tartib wali list hai aur object naam wali maloomat rakhta hai. Map, filter aur find se data ko asani se badla aur chhana ja sakta hai.",
            quiz: {
              q: "Which method returns a new array with only items that pass a test?",
              options: ["map", "filter", "find", "push"],
              answer: 1,
              explain: "filter keeps items where the callback returns true. map transforms every item, and find returns one item."
            }
          }
        ]
      },
      {
        title: "DOM and Async",
        lessons: [
          {
            slug: "dom-manipulation",
            title: "DOM Manipulation and Events",
            minutes: 34,
            xp: 45,
            intro: "The DOM is the browser live object model of your page. JavaScript can select elements, change their text and classes, and react to events like clicks and typing.",
            points: [
              "document.querySelector selects the first element matching a CSS selector; querySelectorAll returns all matches.",
              "textContent safely sets text. Prefer it over innerHTML for user-provided content to avoid injecting markup.",
              "addEventListener registers a handler function that runs when an event such as click or input occurs.",
              "classList.add, remove, and toggle manage CSS classes without overwriting other classes.",
              "The event object passed to a handler describes what happened, including the target element and, for forms, preventDefault to stop page reload."
            ],
            code: `const button = document.querySelector("#counter-btn");
const label = document.querySelector("#count");
let count = 0;

button.addEventListener("click", () => {
  count = count + 1;
  label.textContent = "Clicked " + count + " times";
  button.classList.toggle("active", count % 2 === 0);
});`,
            codeLang: "javascript",
            exercise: "Build a small page with a button and a paragraph. Each click should increase a counter, update the paragraph text, and toggle a highlight class on the paragraph.",
            urdu: "DOM browser mein page ki zinda shakal hai jise JavaScript badal sakta hai. Click jaise events par addEventListener se jawab diya jata hai.",
            quiz: {
              q: "Why prefer textContent over innerHTML for user input?",
              options: ["It is faster to type", "It treats input as text, preventing markup injection", "It adds styling automatically", "innerHTML does not exist"],
              answer: 1,
              explain: "textContent inserts plain text, so user input cannot inject HTML or scripts into the page."
            }
          },
          {
            slug: "fetch-and-promises",
            title: "Fetch, Promises, and Async/Await",
            minutes: 38,
            xp: 50,
            intro: "Real apps load data from servers without refreshing the page. The fetch API returns a promise, and async/await lets you write that asynchronous code in a clear, sequential style with proper error handling.",
            points: [
              "A promise represents a value that will arrive later: it can be pending, fulfilled, or rejected.",
              "fetch returns a promise for the response. You then call response.json() to parse the body, which is also asynchronous.",
              "Mark a function async to use await inside it. Await pauses that function until the promise settles, without blocking the page.",
              "Wrap awaited calls in try/catch so network failures show a friendly message instead of breaking silently.",
              "Check response.ok before trusting the data, because fetch does not reject on HTTP errors like 404."
            ],
            code: `async function loadCourses() {
  try {
    const response = await fetch("https://api.example.com/courses");
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    const courses = await response.json();
    console.log("Loaded", courses.length, "courses");
    return courses;
  } catch (error) {
    console.error("Could not load courses:", error.message);
    return [];
  }
}

loadCourses();`,
            codeLang: "javascript",
            exercise: "Use fetch with async/await to load JSON from a public test API such as jsonplaceholder.typicode.com/users. Log each user name, and add try/catch plus a response.ok check.",
            urdu: "Fetch server se data lata hai baghair page refresh kiye. Async aur await is intezar wale code ko asan tartib mein likhne dete hain, aur try/catch ghalti pakadta hai.",
            quiz: {
              q: "Does fetch reject its promise on an HTTP 404 response?",
              options: ["Yes, always", "No, you must check response.ok", "Only on weekends", "Only for JSON"],
              answer: 1,
              explain: "Fetch rejects only on network failure. HTTP error statuses resolve normally, so check response.ok."
            }
          }
        ]
      }
    ]
  },
  {
    slug: "react-dimension",
    title: "React Dimension",
    world: "React Dimension",
    category: "Frontend",
    level: "Intermediate",
    hours: 10,
    color: "#22d3ee",
    icon: "Re",
    tagline: "Build interfaces from components that manage their own state.",
    description: "Learn React the modern way with function components and hooks. You will compose UIs from components, pass props, manage state, render lists, run effects, and build controlled forms.",
    prerequisites: ["JavaScript Core, especially functions, arrays, and destructuring", "Basic HTML and CSS"],
    outcomes: [
      "Write components with JSX",
      "Pass and validate data through props",
      "Manage interactive state with useState",
      "Render lists with stable keys",
      "Fetch data and build forms with hooks"
    ],
    chapters: [
      {
        title: "Components and Props",
        lessons: [
          {
            slug: "components-and-jsx",
            title: "Components and JSX",
            minutes: 32,
            xp: 40,
            intro: "React builds interfaces from components: JavaScript functions that return JSX describing what should appear on screen. JSX looks like HTML but is JavaScript, so it follows JavaScript rules.",
            points: [
              "Component names start with a capital letter so React can tell them apart from HTML tags.",
              "JSX attributes use camelCase: className instead of class, and onClick instead of onclick.",
              "Curly braces embed JavaScript expressions inside JSX, such as a variable or a calculation.",
              "A component must return a single root element; use a fragment to group siblings without extra markup.",
              "Components should be pure: given the same inputs, they return the same JSX without side effects during rendering."
            ],
            code: `function WelcomeCard() {
  const name = "Muhammad";
  const lessonsDone = 4;

  return (
    <section className="card">
      <h2>Welcome back, {name}</h2>
      <p>You finished {lessonsDone} lessons.</p>
      <p>Next up: {lessonsDone + 1}</p>
    </section>
  );
}

export default WelcomeCard;`,
            codeLang: "jsx",
            exercise: "Create a ProfileCard component that shows a name, role, and city stored in variables, using curly braces to embed them. Render it twice on a page.",
            urdu: "React mein interface chhote components se banta hai jo JSX wapas karte hain. JSX HTML jaisa lagta hai magar asal mein JavaScript hai, is liye class ki jagah className likhte hain.",
            quiz: {
              q: "Why must component names start with a capital letter?",
              options: ["For style only", "So React distinguishes them from HTML tags", "To make them load faster", "It is not required"],
              answer: 1,
              explain: "Lowercase tags are treated as built-in HTML elements; capitalized names are treated as components."
            }
          },
          {
            slug: "props",
            title: "Props: Passing Data to Components",
            minutes: 30,
            xp: 40,
            intro: "Props are how a parent component passes data down to a child, making components reusable with different content. Props are read-only: a child displays them but never modifies them.",
            points: [
              "Pass props like HTML attributes, and receive them as the first argument of the component function.",
              "Destructuring props in the parameter list keeps the component body clean and documents what it needs.",
              "Props can be strings, numbers, booleans, arrays, objects, or even functions for callbacks.",
              "Default values in destructuring handle optional props gracefully.",
              "Data flows one way, from parent to child. To change shared data, lift state up to the common parent."
            ],
            code: `function CourseCard({ title, hours, level = "Beginner" }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{hours} hours · {level}</p>
    </article>
  );
}

function CourseList() {
  return (
    <div>
      <CourseCard title="HTML Foundations" hours={6} />
      <CourseCard title="React Dimension" hours={10} level="Intermediate" />
    </div>
  );
}`,
            codeLang: "jsx",
            exercise: "Build a ProductCard component that receives name, price, and inStock props. Render three products, showing an Out of stock label when inStock is false.",
            urdu: "Props parent component se child ko data bhejte hain taake aik hi component mukhtalif content ke saath dobara istemal ho. Props sirf parhe jate hain, badle nahi jate.",
            quiz: {
              q: "Can a child component modify its own props?",
              options: ["Yes, anytime", "No, props are read-only", "Only string props", "Only with useState"],
              answer: 1,
              explain: "Props belong to the parent. A child that needs changeable data uses state or asks the parent via a callback."
            }
          }
        ]
      },
      {
        title: "State and Rendering",
        lessons: [
          {
            slug: "use-state",
            title: "State with useState",
            minutes: 36,
            xp: 45,
            intro: "State is data a component remembers between renders, such as a counter value or whether a menu is open. The useState hook gives you a value and a setter; calling the setter re-renders the component with the new value.",
            points: [
              "useState returns a pair: the current value and a setter function, usually destructured as const [count, setCount] = useState(0).",
              "Never mutate state directly. Always call the setter with a new value so React knows to re-render.",
              "When the new value depends on the old one, pass a function: setCount(prev => prev + 1).",
              "Hooks must be called at the top level of the component, never inside conditions or loops.",
              "Each component instance keeps its own independent state, even when rendered many times."
            ],
            code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,
            codeLang: "jsx",
            exercise: "Build a like button that toggles between Like and Liked, tracking both the liked boolean and a like count in state. Make sure rapid clicks stay correct using the updater function form.",
            urdu: "State woh data hai jo component yaad rakhta hai, jaise counter ki value. Setter bulane se React component ko nayi value ke saath dobara render karta hai.",
            quiz: {
              q: "What is the correct way to increase count based on its previous value?",
              options: ["count = count + 1", "setCount(count++)", "setCount(prev => prev + 1)", "useState(count + 1)"],
              answer: 2,
              explain: "The updater function receives the latest state, avoiding stale values when updates batch together."
            }
          },
          {
            slug: "lists-and-keys",
            title: "Rendering Lists and Keys",
            minutes: 30,
            xp: 40,
            intro: "Most interfaces render lists of data — courses, products, messages. In React you map an array to elements, and each element needs a stable key so React can track items between renders.",
            points: [
              "Use array.map inside JSX to turn each data item into an element.",
              "The key prop must be unique among siblings and stable across renders; a database id is ideal.",
              "Avoid using the array index as key when items can be reordered, added, or removed, because state can attach to the wrong item.",
              "Keys are only for React internal tracking; they are not passed to the component as a prop.",
              "Conditional rendering with && or a ternary shows empty-state messages when a list has no items."
            ],
            code: `function CourseGrid({ courses }) {
  if (courses.length === 0) {
    return <p>No courses yet.</p>;
  }

  return (
    <div className="grid">
      {courses.map((course) => (
        <article key={course.id} className="card">
          <h3>{course.title}</h3>
          <p>{course.hours} hours</p>
        </article>
      ))}
    </div>
  );
}`,
            codeLang: "jsx",
            exercise: "Render a list of five tasks from an array of objects with id, title, and done fields. Show a checkmark for done tasks and an empty-state message if the array is empty.",
            urdu: "List render karne ke liye array par map chalate hain aur har item ko aik stable key dete hain. Key se React pehchanta hai ke konsa item badla, hata ya naya aaya.",
            quiz: {
              q: "What makes a good key for list items?",
              options: ["A random number each render", "The array index always", "A stable unique id from the data", "The item title length"],
              answer: 2,
              explain: "Stable unique ids let React match items correctly across renders, preserving state and DOM efficiently."
            }
          }
        ]
      },
      {
        title: "Effects and Forms",
        lessons: [
          {
            slug: "use-effect",
            title: "Side Effects with useEffect",
            minutes: 38,
            xp: 50,
            intro: "Rendering should be pure, so work like fetching data, subscriptions, and timers belongs in useEffect. The dependency array controls when the effect re-runs, and a cleanup function undoes it when needed.",
            points: [
              "useEffect runs after render. An empty dependency array runs it once after the first render, ideal for initial data fetching.",
              "List every reactive value the effect reads in the dependency array, or the effect will use stale values.",
              "Return a cleanup function to cancel subscriptions, clear timers, or ignore outdated fetch results.",
              "Track loading and error states alongside data so the UI can show honest feedback.",
              "If data can be computed during render from props or state, do not put it in an effect."
            ],
            code: `import { useEffect, useState } from "react";

function CourseLoader() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("https://api.example.com/courses");
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        if (!cancelled) setCourses(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p>Error: {error}</p>;
  return <p>{courses.length} courses loaded.</p>;
}`,
            codeLang: "jsx",
            exercise: "Fetch users from jsonplaceholder.typicode.com/users inside useEffect. Show Loading while waiting, an error message on failure, and the list of names on success.",
            urdu: "Data fetch karna jaise side effects useEffect mein hote hain, render ke dauran nahi. Dependency array batata hai ke effect kab dobara chalega, aur cleanup purana kaam band karta hai.",
            quiz: {
              q: "What does an empty dependency array mean?",
              options: ["The effect never runs", "The effect runs once after the first render", "The effect runs on every render", "The effect runs before rendering"],
              answer: 1,
              explain: "With no dependencies, nothing can trigger a re-run, so the effect runs once after mount."
            }
          },
          {
            slug: "controlled-forms",
            title: "Controlled Forms",
            minutes: 34,
            xp: 45,
            intro: "In a controlled form, React state is the single source of truth for each input value. This makes validation, formatting, and submission straightforward because you always know the current values.",
            points: [
              "Bind an input with value from state and onChange updating that state on every keystroke.",
              "Handle submission on the form onSubmit and call event.preventDefault() to stop the page reload.",
              "Validate in the submit handler and store error messages in state to display near fields.",
              "One state object can hold a whole form, updated with a computed key from the input name attribute.",
              "Disable the submit button while a request is in flight to prevent duplicate submissions."
            ],
            code: `import { useState } from "react";

function SignupForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    console.log("Signing up:", email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Sign up</button>
    </form>
  );
}`,
            codeLang: "jsx",
            exercise: "Build a login form with email and password controlled inputs. Validate that the password is at least 6 characters and show the error under the field without reloading the page.",
            urdu: "Controlled form mein har input ki value React state mein rehti hai, is liye validation asan hoti hai. Submit par preventDefault page ko reload hone se rokta hai.",
            quiz: {
              q: "What makes an input controlled in React?",
              options: ["It has a placeholder", "Its value comes from state and onChange updates state", "It uses type text", "It is inside a form"],
              answer: 1,
              explain: "State drives the displayed value and onChange keeps state in sync with typing."
            }
          }
        ]
      }
    ]
  },
  {
    slug: "nextjs-fullstack",
    title: "Next.js Fullstack",
    world: "React Dimension",
    category: "Frontend",
    level: "Intermediate",
    hours: 10,
    color: "#a78bfa",
    icon: "Nx",
    tagline: "Ship full-stack React apps with routing, data, and APIs built in.",
    description: "Go beyond single-page apps with the Next.js App Router. You will build file-based routes, server and client components, data fetching, API route handlers, and production metadata.",
    prerequisites: ["React Dimension or equivalent React knowledge", "JavaScript fetch and async/await"],
    outcomes: [
      "Create routes with the App Router file system",
      "Choose correctly between server and client components",
      "Fetch and cache data on the server",
      "Build API endpoints with route handlers",
      "Add metadata and prepare an app for deployment"
    ],
    chapters: [
      {
        title: "The App Router",
        lessons: [
          {
            slug: "app-router-and-pages",
            title: "App Router and Pages",
            minutes: 32,
            xp: 40,
            intro: "Next.js uses file-system routing: folders inside the app directory become URL segments, and a page.js file makes a segment publicly reachable. This removes manual route configuration and keeps URLs predictable.",
            points: [
              "app/page.js renders at the root URL, and app/courses/page.js renders at /courses.",
              "A folder wrapped in square brackets, like app/courses/[slug]/page.js, creates a dynamic route whose value arrives in params.",
              "Special files add behavior: layout.js wraps pages, loading.js shows while data loads, and not-found.js handles missing content.",
              "Pages are React components, and in the App Router they are server components by default.",
              "File names matter: only page.js creates a route, so helper components can live in the same folder safely."
            ],
            code: `// app/courses/[slug]/page.js
export default async function CoursePage({ params }) {
  const { slug } = await params;

  return (
    <main>
      <h1>Course: {slug}</h1>
      <p>This page was created by a folder, not a route config.</p>
    </main>
  );
}`,
            codeLang: "jsx",
            exercise: "In a Next.js project, create app/about/page.js and app/courses/[slug]/page.js. Visit /about and /courses/html-foundations and confirm the slug appears on the page.",
            urdu: "Next.js mein folder hi URL ban jata hai aur page.js file usay public page banati hai. Square brackets wala folder dynamic route hota hai, jaise har course ka alag page.",
            quiz: {
              q: "Which file creates the route /courses?",
              options: ["app/courses.js", "app/courses/page.js", "pages/courses.html", "app/routes/courses.json"],
              answer: 1,
              explain: "In the App Router, a page.js file inside a folder makes that folder path a reachable route."
            }
          },
          {
            slug: "layouts-and-navigation",
            title: "Layouts and Navigation",
            minutes: 30,
            xp: 40,
            intro: "Layouts wrap pages with shared UI like headers and sidebars, and they persist across navigation instead of re-rendering. The Link component enables fast client-side transitions with prefetching.",
            points: [
              "The root layout in app/layout.js is required and must render the html and body tags.",
              "Nested layouts wrap only their segment, so a dashboard layout does not affect marketing pages.",
              "Use the Link component from next/link for internal navigation; it prefetches linked pages in production for instant transitions.",
              "Use a plain anchor tag for external sites or file downloads.",
              "Layouts receive the page as the children prop and render it where the content belongs."
            ],
            code: `// app/layout.js
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>CODEVERSE X</footer>
      </body>
    </html>
  );
}`,
            codeLang: "jsx",
            exercise: "Add a header with three Link items to your root layout. Navigate between pages and notice the header does not reload, then compare with a plain anchor tag.",
            urdu: "Layout header aur footer jaisi shared cheezein har page par rakhta hai aur navigation par dobara render nahi hota. Internal links ke liye Link component istemal karein, yeh page pehle se tayyar rakhta hai.",
            quiz: {
              q: "Why use next/link instead of a plain anchor for internal pages?",
              options: ["It changes link color", "It enables client-side navigation and prefetching", "Anchors do not work in Next.js", "It adds SEO keywords"],
              answer: 1,
              explain: "Link performs client-side transitions and prefetches routes, so navigation feels instant."
            }
          }
        ]
      },
      {
        title: "Data and Rendering",
        lessons: [
          {
            slug: "server-vs-client-components",
            title: "Server vs Client Components",
            minutes: 36,
            xp: 45,
            intro: "Server components render on the server and ship no JavaScript to the browser, making them fast and able to access databases directly. Client components, marked with use client, handle interactivity like clicks and state.",
            points: [
              "Components are server components by default. Add the use client directive at the top of a file only when you need interactivity or browser APIs.",
              "Server components can be async and await data directly; client components cannot.",
              "Hooks like useState and useEffect, and event handlers like onClick, only work in client components.",
              "Keep client components small and at the leaves of the tree so most of the page stays server-rendered.",
              "Props passed from server to client components must be serializable — plain data, not functions or class instances."
            ],
            code: `// Server component (default): no directive needed
import LikeButton from "./LikeButton";

export default async function CoursePage() {
  const course = await getCourseFromDatabase("html-foundations");

  return (
    <main>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <LikeButton courseId={course.id} />
    </main>
  );
}

// LikeButton.js starts with: "use client";
// It uses useState and onClick for interactivity.`,
            codeLang: "jsx",
            exercise: "Take a page with a heading and a counter button. Split it so the heading stays in a server component and only the button is a client component, passing the initial count as a prop.",
            urdu: "Server component server par render hota hai aur browser ko JavaScript nahi bhejta, is liye tez hota hai. Click aur state ke liye use client wala chhota component banayein.",
            quiz: {
              q: "Where can you use useState?",
              options: ["In any component", "Only in client components", "Only in server components", "Only in layout.js"],
              answer: 1,
              explain: "State and event handlers require the browser, so they belong in components marked use client."
            }
          },
          {
            slug: "data-fetching",
            title: "Data Fetching and Caching",
            minutes: 36,
            xp: 45,
            intro: "In the App Router you fetch data directly inside async server components with the standard fetch API. Next.js extends fetch with caching and revalidation options so pages stay fast but fresh.",
            points: [
              "Await fetch inside a server component instead of useEffect; the HTML arrives with data already included.",
              "By default, fetch GET responses can be cached. Pass cache options or revalidate to control freshness.",
              "The revalidate option, in seconds, regenerates a cached page in the background after that interval — incremental static regeneration.",
              "Fetch independent data in parallel with Promise.all instead of awaiting one request after another.",
              "Handle failures explicitly: check response.ok and render a helpful error or call notFound() for missing records."
            ],
            code: `export default async function CoursesPage() {
  const response = await fetch("https://api.example.com/courses", {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    throw new Error("Failed to load courses");
  }

  const courses = await response.json();

  return (
    <main>
      <h1>Courses</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>{course.title}</li>
        ))}
      </ul>
    </main>
  );
}`,
            codeLang: "jsx",
            exercise: "Create a server component page that fetches users from jsonplaceholder.typicode.com/users with a revalidate of 60 seconds and renders their names in a list.",
            urdu: "Server component mein data seedha await fetch se laya jata hai, useEffect ki zaroorat nahi. Revalidate batata hai ke cached page kitni dair baad fresh hoga.",
            quiz: {
              q: "What does next: { revalidate: 60 } do?",
              options: ["Deletes the page after 60 seconds", "Allows the cached page to refresh in the background after 60 seconds", "Limits the page to 60 visitors", "Retries failed fetches 60 times"],
              answer: 1,
              explain: "Revalidation serves the cached page fast and regenerates it in the background once it is older than 60 seconds."
            }
          }
        ]
      },
      {
        title: "Fullstack Features",
        lessons: [
          {
            slug: "route-handlers",
            title: "API Route Handlers",
            minutes: 36,
            xp: 50,
            intro: "Route handlers turn a Next.js app into its own backend: a route.js file exports functions named after HTTP methods and returns Response objects. They are perfect for form submissions, webhooks, and JSON APIs.",
            points: [
              "Create app/api/courses/route.js and export async GET, POST, PUT, or DELETE functions.",
              "Read JSON request bodies with await request.json() and query strings from the request URL.",
              "Return Response.json(data) for JSON, and set status codes like 201 for created or 400 for bad input.",
              "Validate input on the server even if the client already validated; never trust the browser.",
              "Keep secrets in environment variables on the server. Route handlers run only on the server, so keys never reach the browser."
            ],
            code: `// app/api/courses/route.js
const courses = [
  { id: 1, title: "HTML Foundations" },
  { id: 2, title: "React Dimension" }
];

export async function GET() {
  return Response.json(courses);
}

export async function POST(request) {
  const body = await request.json();

  if (!body.title) {
    return Response.json(
      { error: "title is required" },
      { status: 400 }
    );
  }

  const created = { id: courses.length + 1, title: body.title };
  courses.push(created);
  return Response.json(created, { status: 201 });
}`,
            codeLang: "javascript",
            exercise: "Build an /api/tasks route handler with GET returning a task list and POST adding a task after validating the title. Test both with fetch from a client component or a REST tool.",
            urdu: "Route handler Next.js app ko apna backend bana deta hai, jahan GET aur POST functions API ka kaam karte hain. Server par input validate karna aur secrets env variables mein rakhna zaroori hai.",
            quiz: {
              q: "Which status code should a successful resource creation return?",
              options: ["200", "201", "301", "404"],
              answer: 1,
              explain: "201 Created signals a new resource was made. 200 is general success, 404 means not found."
            }
          },
          {
            slug: "metadata-and-deployment",
            title: "Metadata, SEO, and Deployment",
            minutes: 30,
            xp: 40,
            intro: "Next.js generates page metadata from exported objects, giving search engines and social platforms correct titles and descriptions. A production build then optimizes your app for deployment on any Node host or platform like Vercel.",
            points: [
              "Export a metadata object from a page or layout to set title and description; nested pages can override parts of it.",
              "Use generateMetadata when metadata depends on fetched data, such as a course title from a database.",
              "Open Graph fields control how links preview when shared on social platforms and chat apps.",
              "Run the production build before deploying; it catches type and lint errors and pre-renders static pages.",
              "Environment variables prefixed with NEXT_PUBLIC_ are exposed to the browser — never put secrets in them."
            ],
            code: `// app/courses/page.js
export const metadata = {
  title: "Courses | CODEVERSE X",
  description: "Learn HTML, CSS, JavaScript, React, and Next.js step by step.",
  openGraph: {
    title: "Courses | CODEVERSE X",
    description: "Step-by-step programming courses with quizzes and exercises."
  }
};

export default function CoursesPage() {
  return (
    <main>
      <h1>All Courses</h1>
    </main>
  );
}`,
            codeLang: "jsx",
            exercise: "Add metadata with a title, description, and Open Graph fields to two pages in your project. Run a production build and inspect the page source to confirm the meta tags appear.",
            urdu: "Metadata search engine aur social media ko page ka sahi title aur description batata hai. Deploy se pehle production build chala kar ghaltiyan pakad lein, aur secrets kabhi NEXT_PUBLIC variable mein na rakhein.",
            quiz: {
              q: "Which environment variables are exposed to the browser in Next.js?",
              options: ["All of them", "Only those prefixed with NEXT_PUBLIC_", "None of them", "Only DATABASE_URL"],
              answer: 1,
              explain: "Only NEXT_PUBLIC_ variables are bundled for the browser, so secrets must never use that prefix."
            }
          }
        ]
      }
    ]
  }
];
