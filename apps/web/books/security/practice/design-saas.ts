import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements": {
      attempt: "An HR product holds salaries for 3,000 companies in one shared app. Which failure should the design work hardest to prevent?",
      attemptOptions: [
        { t: "One company seeing another company's data", ok: true, why: "A wrong role hurts one company. Crossing this wall hurts trust with all 3,000 at once." },
        { t: "An outsider guessing an employee's password", ok: false, why: "That opens one person's view. Most of the threats here come from people who are already signed in." },
        { t: "A manager seeing a colleague's pay inside their own company", ok: false, why: "It matters, but the harm stays inside one company." },
        { t: "The app being offline during payroll", ok: false, why: "The chapter ranks mixing two customers' data as the worst outcome." },
      ],
      recall: [
        {
          id: "sec.dsaas.no-attacker",
          q: "Company A sees company B's salaries, yet nobody attacked anything. How can that happen?",
          a: "Our own bug: one query without a customer filter returns rows that belong to someone else.",
          points: ["A query without a customer filter", "No attacker needed"],
          options: [
            { t: "An employee at A used the same password as someone at B", ok: false, why: "Using that password would be an attack on B's account, not an accident." },
            { t: "A and B happened to choose the same company name at sign-up", ok: false, why: "Names don't decide what a query returns. The customer id does." },
            { t: "A query was written without a customer filter", ok: true },
            { t: "B's contract had ended", ok: false, why: "Ending a contract starts deletion. It doesn't show the data to others." },
          ],
        },
        {
          id: "sec.dsaas.login-not-enough",
          q: "A user changes an id in the address bar to see what comes back. Why doesn't login stop them?",
          a: "They have a real account. The question isn't only who they are but whether this record is theirs.",
          points: ["The attacker is signed in", "Ask \"is this record yours?\""],
          options: [
            { t: "Their session has not reached its time limit yet", ok: false, why: "A fresh session would be just as able to do it." },
            { t: "They have a real account, so login lets them in", ok: true },
            { t: "Addresses are checked before the login page loads", ok: false, why: "The order isn't the problem. The user is properly signed in." },
            { t: "Login only covers company owners and HR staff, not ordinary employees", ok: false, why: "Everyone with an account signs in." },
          ],
        },
        {
          id: "sec.dsaas.policy",
          q: "Which statements are part of this product's policy? (select all that apply)",
          a: "No customer sees another's data or learns that it exists. People inside a customer see only what their job needs. Staff look only for a stated reason and the customer can find out. Data goes when a customer leaves.",
          points: ["No crossing between customers", "Job-based access inside", "Staff access has a reason and is visible", "Data leaves with the customer"],
          options: [
            { t: "A customer can't even learn that another customer exists", ok: true },
            { t: "Our staff may look at customer data whenever it helps", ok: false, why: "Only for a stated reason, and the customer can find out." },
            { t: "When a customer leaves, their data goes", ok: true },
            { t: "People inside a customer see only what their job needs", ok: true },
            { t: "The person who pays the bill may see everything in their company", ok: false, why: "Access follows the job. Paying is not a reason to see salaries." },
          ],
        },
      ],
    },
    "where-the-wall-goes": {
      attempt: "You have 3,000 small customers and 25 engineers. How should you store the customers' data?",
      attemptOptions: [
        { t: "A database for each customer", ok: false, why: "That is 3,000 databases to patch, back up and watch. A neglected one is its own hole." },
        { t: "A separate set of tables for each customer in one database", ok: false, why: "Every change then has to be repeated 3,000 times." },
        { t: "Shared tables with no customer id, found through joins", ok: false, why: "Then nothing on the row says whose it is, so a missed join leaks it." },
        { t: "Shared tables, with a customer id on every row", ok: true, why: "A small team can look after one database well, and spend the saved effort on a second layer." },
      ],
      recall: [
        {
          id: "sec.dsaas.directory-unknown",
          q: "The customer directory has no answer for a customer. What should the app do?",
          a: "Stop with an error. Falling back to the shared database is how data ends up on the wrong side.",
          points: ["Stop with an error", "Never fall back to a default"],
          options: [
            { t: "Use the shared database, since nearly every customer is there", ok: false, why: "\"Try the default\" is how data ends up on the wrong side of the wall." },
            { t: "Look in each separate database until the customer turns up", ok: false, why: "Guessing across walls is the same mistake, repeated five times." },
            { t: "Stop with an error", ok: true },
            { t: "Create an empty database", ok: false, why: "That hides the fault and may split the customer's data in two." },
          ],
        },
        {
          id: "sec.dsaas.same-code",
          q: "Five customers have a separate database. How do you keep that from becoming a special case nobody tests? (select all that apply)",
          a: "Run the same code for both, keep the customer id on rows in the separate databases too, and let one directory answer where a customer's data lives.",
          points: ["Same code", "Customer id everywhere", "One directory"],
          options: [
            { t: "Run the same code for both kinds of customer", ok: true },
            { t: "Leave the customer id out of the separate databases, as it isn't needed", ok: false, why: "Rows there carry the id too, and pass the same checks." },
            { t: "Let one directory say where each customer's data lives", ok: true },
            { t: "Keep a second copy of the app for the five customers", ok: false, why: "Two copies drift apart, and the rarer one goes untested." },
          ],
        },
        {
          id: "sec.dsaas.db-each",
          q: "When would a database for each customer be the better choice?",
          a: "With about 30 large customers instead of 3,000 small ones, or with strict rules about which country data stays in.",
          points: ["Few, large customers", "Strict rules on location"],
          options: [
            { t: "When there are 30 large customers", ok: true },
            { t: "When engineers keep forgetting the customer filter in their queries", ok: false, why: "Row rules in the shared database are the answer to that." },
            { t: "When customers must be able to start in seconds", ok: false, why: "That is a gain of the shared database." },
            { t: "When the team is small", ok: false, why: "A small team is the reason to avoid thousands of databases." },
          ],
        },
      ],
    },
    "every-query-knows-its-customer": {
      attempt: "With 25 engineers, someone will forget the customer filter one day. What protects the other companies then?",
      attemptOptions: [
        { t: "Code review by a second engineer", ok: false, why: "Review helps, but it still depends on a person noticing something that is missing." },
        { t: "Long random record ids", ok: false, why: "They help a little, but they are only an extra layer." },
        { t: "The normal test suite, which would show rows from the wrong company", ok: false, why: "The test database had only one customer, so the tests passed." },
        { t: "Rules in the database that hide other customers' rows", ok: true, why: "The database applies them to every query, including one that was written badly." },
      ],
      recall: [
        {
          id: "sec.dsaas.context-source",
          q: "Where should the app get the customer id that it sets for a request?",
          a: "From the session. The URL and the body are chosen by the user.",
          points: ["From the session", "Never from the URL or body"],
          options: [
            { t: "From the address, checked against a list of real customers", ok: false, why: "A real customer id that isn't yours would pass that check." },
            { t: "From the session", ok: true },
            { t: "From the request body, because the form knows which company it shows", ok: false, why: "The user controls the body and can put any id in it." },
            { t: "From the record being opened", ok: false, why: "Then every record would match itself, and nothing is checked." },
          ],
        },
        {
          id: "sec.dsaas.row-rule-traps",
          q: "Which mistakes would quietly undo the row rules? (select all that apply)",
          a: "Letting the customer value outlive its transaction, and letting the app's account own the tables or switch the rules off.",
          points: ["Value must end with the transaction", "The app's account must not own the tables", "It must not be able to switch rules off"],
          options: [
            { t: "The customer value stays set after the transaction ends", ok: true },
            { t: "The app connects as the owner of the tables", ok: true },
            { t: "The shared data layer also adds the customer filter", ok: false, why: "That is the other half of the design. The two layers work together." },
            { t: "The app's account can switch the rules off", ok: true },
            { t: "An unknown customer causes an error", ok: false, why: "That is right. The lookup should fail and not guess." },
          ],
        },
        {
          id: "sec.dsaas.beyond-db",
          q: "Row rules are on. A cached report for company A is shown to company B. What was missed?",
          a: "The cache key had no customer id. Caches, files, search indexes and background jobs need the id too, because row rules cover only the database.",
          points: ["Row rules cover only the database", "Customer id in cache keys, paths and jobs"],
          options: [
            { t: "The cache key didn't include the customer", ok: true },
            { t: "The cache was not encrypted", ok: false, why: "The app would decrypt it for B just the same." },
            { t: "The row rules should have been applied twice, once for each company", ok: false, why: "The report came from the cache, so the database was never asked." },
            { t: "The report needed a longer random id", ok: false, why: "Random ids are only an extra layer. The key must say whose report it is." },
          ],
        },
      ],
    },
    "roles-inside-a-customer": {
      attempt: "A company's owner pays the bill and runs the account. What should they see of other employees by default?",
      attemptOptions: [
        { t: "Everything, because it is their company's data", ok: false, why: "People see only what their job needs, and running the account doesn't need salaries." },
        { t: "Salaries but not sick notes, since salaries are a business cost", ok: false, why: "The owner role reads neither. HR does that work." },
        { t: "Names, but no salaries or sick notes", ok: true, why: "Paying the bill isn't a reason to see them. The owner also gets billing and roles." },
        { t: "Nothing at all, not even names", ok: false, why: "Every role sees names. The owner needs them to hand out roles." },
      ],
      recall: [
        {
          id: "sec.dsaas.three-questions",
          q: "What does every permission check in this product ask? (select all that apply)",
          a: "What role, which record and which field.",
          points: ["Role", "Record", "Field"],
          options: [
            { t: "What role the person has", ok: true },
            { t: "Whether the button was visible to them", ok: false, why: "A hidden button isn't a check. Check on the server." },
            { t: "Which record they want", ok: true },
            { t: "Which field they want", ok: true },
            { t: "How long they have worked there", ok: false, why: "Length of service gives no reason to see a record." },
          ],
        },
        {
          id: "sec.dsaas.fixed-roles",
          q: "Why four fixed roles and not roles that each customer builds?",
          a: "The average customer has 40 people and nobody whose job is permissions, so they need defaults that are safe on day one.",
          points: ["Average customer is 40 people", "Safe defaults on day one", "Custom roles are hard to reason about"],
          options: [
            { t: "Fixed roles are the only kind that a server can check", ok: false, why: "A server can check either kind. The trouble is knowing who sees what." },
            { t: "Most customers have nobody to manage permissions", ok: true },
            { t: "Big customers prefer them, and big customers bring in the most money", ok: false, why: "Big customers are the ones who will ask for custom roles." },
            { t: "Four roles need no testing", ok: false, why: "They still need one shared check, and tests." },
          ],
        },
        {
          id: "sec.dsaas.new-field",
          q: "An engineer adds a \"disability status\" field and writes no rule for it. Who can see it?",
          a: "Nobody. No matching rule means no, so a new field stays invisible until somebody grants it.",
          points: ["No matching rule means no", "New fields start invisible"],
          options: [
            { t: "HR and the owner, as the two highest roles", ok: false, why: "No role gets a field by rank. Somebody has to grant it." },
            { t: "Everyone, until someone restricts it", ok: false, why: "That is the unsafe default this rule exists to avoid." },
            { t: "Only the engineer who added it, until the change has been reviewed", ok: false, why: "Engineers get no standing access to live data." },
            { t: "Nobody, until a rule grants it", ok: true },
          ],
        },
      ],
    },
    "support-staff-and-other-insiders": {
      attempt: "Support handles 200 tickets a day and often needs to see what a customer sees. Which access fits?",
      attemptOptions: [
        { t: "Any account, any time, with every visit logged", ok: false, why: "The harm is done before anyone reads the log, and one phished agent opens every company." },
        { t: "Any account, once the customer has approved that visit", ok: false, why: "At 200 tickets a day, many would sit waiting for a click." },
        { t: "One customer, for one ticket, for one hour", ok: true, why: "It keeps the work moving and limits what a phished or curious agent can reach." },
        { t: "No access at all, only questions by email", ok: false, why: "Agents need to see the problem. A blank page is hard to fix by description." },
      ],
      recall: [
        {
          id: "sec.dsaas.sensitive-fields",
          q: "A support agent is fixing a blank payslip page. How does the console treat the salary on it?",
          a: "It shows as dots. The customer must approve before it is revealed, and most problems can be fixed without it.",
          points: ["Hidden by default", "Customer approves a reveal", "Usually not needed for the fix"],
          options: [
            { t: "Hidden, unless the customer approves", ok: true },
            { t: "Visible, because the ticket is about that very page", ok: false, why: "A blank page can usually be fixed without seeing the number." },
            { t: "Visible to senior agents, who have earned more trust", ok: false, why: "Senior agents can be phished too. The customer decides, not rank." },
            { t: "Removed for good", ok: false, why: "It is only hidden. A few cases really need it." },
          ],
        },
        {
          id: "sec.dsaas.engineer-access",
          q: "How do engineers reach live data in an emergency? (select all that apply)",
          a: "They request it with a reason, a colleague approves, it ends after an hour and the whole team is alerted. Nobody has standing access.",
          points: ["Reason and approval", "Ends after an hour", "Alert to the team", "Practised"],
          options: [
            { t: "They give a reason and a colleague approves", ok: true },
            { t: "The access ends after an hour", ok: true },
            { t: "The most senior engineer keeps a spare password for bad nights", ok: false, why: "A quiet spare password is what practising the proper way prevents." },
            { t: "The whole team gets an alert", ok: true },
            { t: "The access stays open until the next review", ok: false, why: "That is standing access under another name." },
          ],
        },
        {
          id: "sec.dsaas.visit-list",
          q: "What does showing customers the list of staff visits achieve?",
          a: "Staff behave better when the person affected can see, and the record clears honest agents.",
          points: ["The affected person can see", "Honest agents are cleared"],
          options: [
            { t: "It stops a phished agent from opening an account", ok: false, why: "The security key and the ticket limit do that. A list shows visits afterwards." },
            { t: "It removes the need for time limits", ok: false, why: "Seeing a visit later doesn't limit it. Both are used." },
            { t: "It lets customers approve every visit before it takes place", ok: false, why: "It's a record of visits. Approval is kept for sensitive fields." },
            { t: "It discourages misuse and clears honest agents", ok: true },
          ],
        },
      ],
    },
    "exports-logs-and-deletion": {
      attempt: "A contract promises deletion within 30 days, but you can't easily remove one customer from a backup. What do you do?",
      attemptOptions: [
        { t: "Edit each old backup to take the customer out", ok: false, why: "It is slow and risks breaking the backups." },
        { t: "Delete live data in 2 days and keep backups for 28", ok: true, why: "2 plus 28 is 30, so the last copy expires in time." },
        { t: "Stop making backups of customers who may leave", ok: false, why: "You can't know who will leave, and everyone needs backups until then." },
        { t: "Delete live data on day 30 and let the backups expire later", ok: false, why: "Backups would still hold the data after the promised date." },
      ],
      recall: [
        {
          id: "sec.dsaas.restore",
          q: "You restore a backup from last week. A customer deleted three days ago is back. What was missing?",
          a: "A list of deleted customers, applied again after any restore.",
          points: ["Keep a list of deleted customers", "Apply it after every restore"],
          options: [
            { t: "A list of deletions to repeat after a restore", ok: true },
            { t: "A shorter time limit on the customer's own login sessions", ok: false, why: "Sessions have nothing to do with rows coming back." },
            { t: "A second backup", ok: false, why: "It would hold the same customer." },
            { t: "A rule against restoring in the first 30 days", ok: false, why: "You need restores most when something has just gone wrong." },
          ],
        },
        {
          id: "sec.dsaas.export",
          q: "HR wants to download all 8,000 employees. Which controls go on the export job? (select all that apply)",
          a: "HR role only, a fresh sign-in check, a link that expires after an hour and a notice to the other HR users.",
          points: ["HR only", "Fresh sign-in check", "Link expires in an hour", "Notice to other HR users"],
          options: [
            { t: "A fresh sign-in check before it starts", ok: true },
            { t: "A download link that expires after an hour", ok: true },
            { t: "A ban, since a thief would do the same thing first", ok: false, why: "The need is real. The answer is a controlled job, not no export." },
            { t: "A notice to the other HR users", ok: true },
            { t: "A copy of the file kept in the audit log", ok: false, why: "The log would then be a second copy of the secrets." },
          ],
        },
        {
          id: "sec.dsaas.audit-log",
          q: "What should an entry in the audit log say about a salary change?",
          a: "Who changed which record, for which customer and when, using record ids. Never the salary itself.",
          points: ["Who, what, which customer, when", "Ids, never the values"],
          options: [
            { t: "The old and the new salary, so that it can be undone", ok: false, why: "Then the log is a second copy of the secrets." },
            { t: "Only that some salary was changed at that time", ok: false, why: "You couldn't then name the records within a day." },
            { t: "Who changed which record, for whom and when", ok: true },
            { t: "Nothing, unless the change was made by our own support staff", ok: false, why: "Customers' own reads and changes are recorded too." },
          ],
        },
      ],
    },
    "what-i-d-build-first": {
      attempt: "Which of these is most painful to add once the product is live?",
      attemptOptions: [
        { t: "Custom roles built by each customer", ok: false, why: "These are left for later on purpose and built from the same small permissions." },
        { t: "A customer id on every table", ok: true, why: "Adding it later means touching every query you have, so it goes in from the first table." },
        { t: "A separate database for one customer", ok: false, why: "With the directory there from day one, this can wait for the first contract." },
        { t: "An export job", ok: false, why: "It is a new feature beside the others, and it comes sixth." },
      ],
      recall: [
        {
          id: "sec.dsaas.cheapest-check",
          q: "Which check does the chapter call the cheapest, and the one that catches the worst bug?",
          a: "The two-customer test: sign in as A, ask for B's records, and fail the build on anything except \"not found\". It runs on every change.",
          points: ["Two test customers", "Anything but \"not found\" fails the build", "Runs on every change"],
          options: [
            { t: "An outside test of the whole product once a year", ok: false, why: "It sees one moment. The two-customer test runs on each change." },
            { t: "Reading the audit log each morning", ok: false, why: "That finds a leak after it has happened." },
            { t: "A review of all the roles", ok: false, why: "Roles matter inside a company. The worst bug crosses between companies." },
            { t: "Asking for B's records as A, on every change", ok: true },
          ],
        },
        {
          id: "sec.dsaas.early-support",
          q: "You have two support staff and no console yet. How should they help a customer with a broken page?",
          a: "By a screen share where the customer drives. It is safer than an admin tool that opens any account.",
          points: ["Screen share, customer drives", "Safer than an open admin tool"],
          options: [
            { t: "With an admin tool that opens any account, used carefully", ok: false, why: "One phished agent would then open every customer." },
            { t: "By asking the customer for their password for a few minutes", ok: false, why: "That hands over the whole account and teaches a bad habit." },
            { t: "By a screen share that the customer controls", ok: true },
            { t: "By querying the live database", ok: false, why: "A database client walks round every check in the app." },
          ],
        },
        {
          id: "sec.dsaas.second-stop",
          q: "A query forgets the customer. Which two stops does the design rely on? (select all that apply)",
          a: "Row rules first, then the two-customer test.",
          points: ["Row rules", "Two-customer test"],
          options: [
            { t: "Row rules in the database", ok: true },
            { t: "The security key used by staff", ok: false, why: "That is for a phished support agent." },
            { t: "The two-customer test", ok: true },
            { t: "The hidden fields in the support console", ok: false, why: "Those limit what support staff see. The query runs in the app." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design customer isolation for an HR product with 3,000 companies, 120,000 users, 25 engineers and 12 support staff who handle 200 tickets a day.",
    steps: [
      {
        q: "How far apart do you keep the customers' data?",
        options: [
          { t: "Shared tables, plus separate databases for the 5 who require it", ok: true, why: "Both kinds run the same code, and the team can still watch everything." },
          { t: "One database for each of the 3,000 customers", ok: false, why: "25 engineers can't look after 3,000 databases well." },
          { t: "Shared tables for all, with no exceptions", ok: false, why: "Five customers have contracts that demand separate storage." },
          { t: "A separate copy of the app and the database for every customer above 1,000 people", ok: false, why: "Size isn't the reason to separate here, and extra copies drift apart." },
        ],
      },
      {
        q: "How do you make sure that every query stays inside one customer? (select all that apply)",
        options: [
          { t: "Set the customer once per request, from the session", ok: true, why: "The session is the one source that the user can't edit." },
          { t: "Let row rules in the database hide every other row", ok: true, why: "They cover the query that somebody wrote by hand and got wrong." },
          { t: "Ask every engineer to remember the filter", ok: false, why: "Somebody will forget." },
          { t: "Read the customer id from the address", ok: false, why: "The user can change the address." },
        ],
      },
      {
        q: "Who can see an employee's sick notes?",
        options: [
          { t: "The employee, their manager, HR and the owner", ok: false, why: "Managers see leave, not sick notes, and the owner gets nothing extra." },
          { t: "HR only", ok: false, why: "Employees see everything on their own record." },
          { t: "Whoever the owner chooses, for each employee in turn", ok: false, why: "Custom choices are left for later. Few people can then say who sees what." },
          { t: "The employee and HR", ok: true, why: "Those are the two roles with full access to that record." },
        ],
      },
      {
        q: "How do support agents see a customer's account?",
        options: [
          { t: "Freely, with a log that the security team reads weekly", ok: false, why: "The harm is done before anyone reads the log." },
          { t: "For one open ticket, for an hour, with pay hidden", ok: true, why: "At about 17 tickets each per day, this limits reach without stalling the work." },
          { t: "Only after the customer approves each and every visit", ok: false, why: "Too slow at 200 tickets a day. Approval is kept for sensitive fields." },
          { t: "By signing in as the customer's owner", ok: false, why: "Then the log can't tell staff from customer, and the tool could change data." },
        ],
      },
      {
        q: "What do you build first?",
        options: [
          { t: "The customer context and row rules, from the first table", ok: true, why: "The wall comes first, and adding it later means touching every query." },
          { t: "The support console, because staff need it on day one", ok: false, why: "A screen share works until the third support hire." },
          { t: "Export and deletion jobs, because customers ask before signing", ok: false, why: "They do ask, but these come sixth." },
          { t: "Custom roles", ok: false, why: "They are left for later." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
