import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "one-origin-many-tabs": {
      attempt: "Your bank is open in one tab and a dubious page in another. What can the dubious page do to the bank's site?",
      attemptOptions: [
        { t: "Read your balance, because both tabs share one browser", ok: false, why: "The same-origin policy stops script from one origin reading another's data." },
        { t: "Nothing at all, because tabs are fully sealed off", ok: false, why: "The wall mostly stops reading. The page can still send things to the bank." },
        { t: "Send it a form, but not read the reply", ok: true, why: "The wall mostly stops reading, not sending. That gap is what forged requests use." },
        { t: "Read it only if both pages use HTTPS", ok: false, why: "Both can use HTTPS and still be different origins, because the host differs." },
      ],
      recall: [
        {
          id: "sec.web.same-origin",
          q: "Your page is at `https://shop.example.com`. Which addresses are a different origin? (select all that apply)",
          a: "An origin is the scheme, the host and the port together. Change any one and it is a different origin. The path doesn't count.",
          points: ["Scheme, host and port", "Any one of them changes the origin", "The path doesn't matter"],
          options: [
            { t: "`http://shop.example.com`", ok: true },
            { t: "`https://shop.example.com/cart`", ok: false, why: "Only the path differs, and the path isn't part of the origin." },
            { t: "`https://api.example.com`", ok: true },
            { t: "`https://shop.example.com:8443`", ok: true },
          ],
        },
        {
          id: "sec.web.cors",
          q: "Your API copies back whatever origin a request claims into its CORS headers. What is the effect?",
          a: "Every site is let in. CORS loosens the same-origin wall and never adds protection, so list the exact origins you own. This matters most on replies that depend on the user's cookie.",
          points: ["CORS loosens the wall", "Copying the origin back lets every site in", "List the exact origins you own"],
          options: [
            { t: "Only your own pages can read the replies", ok: false, why: "That needs a list of your own origins. Copying the claim back approves anyone." },
            { t: "Any site can read the replies meant for your own pages", ok: true },
            { t: "Requests from other sites are blocked before they arrive", ok: false, why: "CORS doesn't block requests. It says who may read the replies." },
            { t: "Nothing changes, because CORS adds a second layer of defence", ok: false, why: "It never adds protection. It only opens doors in the wall." },
          ],
        },
        {
          id: "sec.web.inside-origin",
          q: "An advertiser's script runs in your page. What can it reach?",
          a: "Everything your page can. The browser protects origins from each other, but nothing protects your page from code you let into it.",
          points: ["Script runs with the full power of the page", "The policy doesn't look inside an origin"],
          options: [
            { t: "Only the part of the page where the advert appears", ok: false, why: "The policy doesn't look inside an origin. Any script in the page can touch all of it." },
            { t: "Only data that comes from the advertiser's own origin", ok: false, why: "It runs in your page, so it acts with your page's origin." },
            { t: "Nothing, until the visitor clicks on the advert", ok: false, why: "It runs as soon as the page loads it. No click is needed." },
            { t: "Everything in the page that your own scripts can reach", ok: true },
          ],
        },
      ],
    },
    "injection": {
      attempt: "A customer named O'Brien searches your shop and the page crashes. What does the crash tell you?",
      attemptOptions: [
        { t: "Part of the input was read as part of the command", ok: true, why: "The apostrophe ended the text early, and the database tried to read the rest as part of the command." },
        { t: "The database can't store names that hold an apostrophe", ok: false, why: "It stores them without trouble. The query was built by gluing text together." },
        { t: "The form should refuse apostrophes in names", ok: false, why: "O'Brien is a real name. Refusing it hides the bug and turns away a customer." },
        { t: "The search is too slow and ran out of time", ok: false, why: "Speed isn't involved. The query itself was broken by one character." },
      ],
      recall: [
        {
          id: "sec.web.parameterised",
          q: "Why does a parameterised query stop injection, whatever the input holds?",
          a: "The command is settled first and the value travels separately. The value is never parsed as a command.",
          points: ["The command is settled first", "The value travels separately", "The value is never parsed as a command"],
          options: [
            { t: "It removes quotes and other risky characters from the input", ok: false, why: "Nothing is removed. O'Brien arrives exactly as typed." },
            { t: "The value travels separately and is never read as a command", ok: true },
            { t: "It checks the input against a list of known attacks", ok: false, why: "There is no such list. The value can hold anything and stays a value." },
            { t: "It runs with an account that can only read", ok: false, why: "That is a useful limit on damage, but it is a separate step." },
          ],
        },
        {
          id: "sec.web.sort-column",
          q: "Users choose which column to sort by. A column name can't be a query parameter. What do you do?",
          a: "Look the user's choice up in a fixed list of column names you allow, with a safe default. Parameters only work for values.",
          points: ["Parameters work only for values", "Look the name up in a fixed list", "Fall back to a default"],
          options: [
            { t: "Escape the name by hand, then glue it in", ok: false, why: "You have to be right about every character, every time. It is strongly discouraged." },
            { t: "Glue it in, since a column name can't do harm", ok: false, why: "It is the user's text. Glued in, any of it can become part of the command." },
            { t: "Look it up in a fixed list of allowed names", ok: true },
            { t: "Let the ORM's raw query accept the name directly", ok: false, why: "The raw escape hatch is as unsafe as gluing if you glue." },
          ],
        },
        {
          id: "sec.web.limit-damage",
          q: "Which steps reduce injection or the harm it does? (select all that apply)",
          a: "Call programs with a list of arguments, check raw queries in your ORM, and give the app a database account with only the rights it needs.",
          points: ["A list of arguments, not one string", "Check raw queries in the ORM", "A database account with few rights"],
          options: [
            { t: "Calling programs with a list of arguments, not one string", ok: true },
            { t: "Giving a reporting page an account that can't delete tables", ok: true },
            { t: "Trusting every query, because an ORM writes them", ok: false, why: "Most ORMs have a raw-query escape hatch. It is unsafe if you glue text into it." },
            { t: "Checking each raw query in the code", ok: true },
          ],
        },
      ],
    },
    "script-in-someone-else-s-page": {
      attempt: "A shop prints customer reviews into the page exactly as written. One review contains a script tag. Whose browser runs it?",
      attemptOptions: [
        { t: "Only the browser of the customer who wrote it", ok: false, why: "The review is saved and shown to everyone, so everyone's browser gets it." },
        { t: "None, because browsers ignore scripts inside reviews", ok: false, why: "The browser can't tell a review from the rest of the page. It sees a script and runs it." },
        { t: "The shop's server, before the page is sent", ok: false, why: "The server only passes the text along. The browser is what runs it." },
        { t: "The browser of every visitor who opens the page", ok: true, why: "It runs inside the shop's origin, so it can see and do what the visitor can." },
      ],
      recall: [
        {
          id: "sec.web.output-encoding",
          q: "What does output encoding do to a `<` in a customer's review?",
          a: "It turns it into a harmless version, so the browser shows it and doesn't obey it. The right encoding depends on where the text lands.",
          points: ["Special characters become harmless versions", "Shown, not obeyed", "The right encoding depends on the spot"],
          options: [
            { t: "Deletes it, along with everything up to the next `>`", ok: false, why: "Nothing is deleted. The reader still sees what the customer typed." },
            { t: "Turns it into a version that is shown, not obeyed", ok: true },
            { t: "Encrypts it, so that only the shop can read it", ok: false, why: "Encoding isn't encryption. Everybody can still read the text." },
            { t: "Rejects the review and asks the customer to try again", ok: false, why: "That is input checking. Encoding happens when the text is printed." },
          ],
        },
        {
          id: "sec.web.framework-holes",
          q: "Your framework encodes ordinary text. Where do you still need care? (select all that apply)",
          a: "The holes are where you step around the framework: raw HTML, link addresses from users, and user data inside a script block. Use a sanitiser for HTML, and allow only `https:` and `http:` in links.",
          points: ["Raw HTML: avoid it or sanitise it", "Links: allow only https and http", "Script blocks: pass data as data"],
          options: [
            { t: "Raw HTML that a user wrote", ok: true },
            { t: "A user's name shown as plain text between tags", ok: false, why: "This is the ordinary case the framework handles for you." },
            { t: "A link address supplied by a user", ok: true },
            { t: "User data placed inside a script block", ok: true },
          ],
        },
        {
          id: "sec.web.csp",
          q: "A strict Content Security Policy marks each allowed script with a nonce. An attacker's script gets into the page. What happens?",
          a: "The injected script has no valid nonce, so the browser doesn't run it. The nonce must differ in every response. CSP is a backup for encoding, not a replacement.",
          points: ["No valid nonce, so it doesn't run", "The nonce differs in every response", "A backup for encoding, not a replacement"],
          options: [
            { t: "It runs, but it can't read any cookies", ok: false, why: "Keeping scripts away from a cookie is what `HttpOnly` does. CSP decides whether a script runs." },
            { t: "It is removed from the page by the server", ok: false, why: "The server doesn't know it is there. The browser makes this decision." },
            { t: "It doesn't run, because it has no valid nonce", ok: true },
            { t: "It runs once, and then the browser reports it", ok: false, why: "That is closer to report-only mode. An enforced policy stops it from running." },
          ],
        },
      ],
    },
    "requests-you-didn-t-mean-to-send": {
      attempt: "You're signed in to an admin tool. Another site's page submits a form to it: add a new administrator. The tool only checks your session cookie. What happens?",
      attemptOptions: [
        { t: "It is blocked, because the form came from another origin", ok: false, why: "The same-origin policy mostly stops reading. A form can still be sent." },
        { t: "It works, because your browser attaches your cookie", ok: true, why: "The server sees a valid session and obeys. The attacker borrowed your browser." },
        { t: "It fails, because the attacker never sees your cookie", ok: false, why: "They don't need to see it. Your browser sends it for them." },
        { t: "It works only if the attacker can read the reply", ok: false, why: "The reply doesn't matter. The administrator has already been added." },
      ],
      recall: [
        {
          id: "sec.web.csrf-token",
          q: "Why does a random token in your own forms stop a forged request from another site?",
          a: "The token is tied to the session and placed in your own pages. Another origin can send a form to you but can't read your page, so it can't fill in the token.",
          points: ["Random and tied to the session", "Placed in your own pages", "Other origins can't read your pages"],
          options: [
            { t: "It encrypts the form, so another site can't change it", ok: false, why: "Nothing is encrypted. The other site simply doesn't know the value." },
            { t: "It tells the browser to leave the cookie out", ok: false, why: "That is what `SameSite` does. The token is checked by your server." },
            { t: "It makes the user sign in again before each change", ok: false, why: "The user notices nothing. The token travels in the page." },
            { t: "The other site can't read your page to learn it", ok: true },
          ],
        },
        {
          id: "sec.web.samesite-lax",
          q: "Your session cookie is `SameSite=Lax`. Why must a plain GET never change anything?",
          a: "Lax still sends the cookie when someone follows a normal link to you. A link on another site could then trigger the change as the signed-in user.",
          points: ["Lax sends the cookie on a followed link", "A followed link is a GET", "Strict sends it only from your own site"],
          options: [
            { t: "Because a followed link still carries the cookie", ok: true },
            { t: "Because Lax sends the cookie on every kind of request", ok: false, why: "That is `None`. Lax sends it from your own site and on followed links." },
            { t: "Because a GET request can never carry a cookie", ok: false, why: "It can. That is exactly the trouble with a followed link." },
            { t: "Because browsers refuse GET requests from other sites", ok: false, why: "Then links between sites would never work. The request arrives, with the cookie." },
          ],
        },
        {
          id: "sec.web.csrf-limits",
          q: "Which statements about these defences are true? (select all that apply)",
          a: "Set SameSite yourself, because only some browsers assume Lax. Keep the token as well, because subdomains usually count as one site. XSS defeats every CSRF defence, since a script in your page can read the token.",
          points: ["Set SameSite yourself", "Subdomains usually count as the same site", "XSS defeats every CSRF defence"],
          options: [
            { t: "A hacked subdomain usually still counts as your site", ok: true },
            { t: "Every browser assumes Lax if you leave it out", ok: false, why: "Only some do. Set it yourself." },
            { t: "A script inside your page can read the token", ok: true },
            { t: "With SameSite set, the token can be dropped", ok: false, why: "\"Site\" is wider than \"origin\". A forgotten, hacked subdomain can still reach you." },
          ],
        },
      ],
    },
    "asking-the-server-to-fetch": {
      attempt: "Your product fetches any link a user pastes and shows its title. A user pastes the address of your internal admin page. What is the danger?",
      attemptOptions: [
        { t: "The user's browser may open the page by itself", ok: false, why: "The browser can't reach the page. Your server is the one that fetches." },
        { t: "None, because the user has no access to that page", ok: false, why: "Your server does have access, and it hands back the result." },
        { t: "Your server can reach it, and shows them the result", ok: true, why: "The request comes from a trusted place. The user borrowed your server's position." },
        { t: "The preview will be ugly, since admin pages have no title", ok: false, why: "The look isn't the problem. An internal page has been read for a stranger." },
      ],
      recall: [
        {
          id: "sec.web.ssrf-allowlist",
          q: "Your server fetches logos from a few partners. What is the safest design?",
          a: "Don't accept a whole URL. Take a partner name, look the address up in a list you control, and refuse redirects, because a redirect could lead anywhere.",
          points: ["Don't accept a whole URL", "Look the destination up in your own list", "Refuse redirects"],
          options: [
            { t: "Take any URL, and block addresses known to be internal", ok: false, why: "The same machine can be written in many ways, and a harmless name can point inside a second later." },
            { t: "Take any URL, as long as it starts with `https:`", ok: false, why: "That says nothing about where it leads. Internal tools can use HTTPS too." },
            { t: "Take a URL only from users who are signed in", ok: false, why: "A signed-in user can still send your server to an internal address." },
            { t: "Take a partner name, and look its address up in your list", ok: true },
          ],
        },
        {
          id: "sec.web.ssrf-any-address",
          q: "Link previews must work for any address. Which steps make that safer? (select all that apply)",
          a: "Run the fetching in its own small service that can reach the internet and nothing internal. Look up the name once, refuse private addresses, and connect to the exact address you checked. Give the service no credentials worth stealing.",
          points: ["A separate service with no internal access", "Look up once, connect to the address you checked", "No credentials worth stealing"],
          options: [
            { t: "Fetch from a small service that can't reach anything internal", ok: true },
            { t: "Look up the name once, and connect to the address you checked", ok: true },
            { t: "Check the name, then look it up again when connecting", ok: false, why: "The name can point somewhere else by then. Connect to the exact address you checked." },
            { t: "Give the service no credentials worth stealing", ok: true },
            { t: "Follow redirects, since the first address was checked", ok: false, why: "A redirect could lead anywhere, including inside." },
          ],
        },
      ],
    },
    "the-most-common-flaw-missing-permission-checks": {
      attempt: "A signed-in customer changes `/invoices/1041` to 1042 and sees someone else's invoice. What was missing?",
      attemptOptions: [
        { t: "A login check on the invoice page", ok: false, why: "The customer was signed in, and the code checked that. It needed one more question." },
        { t: "Long random ids in place of 1042", ok: false, why: "They make guessing harder. Anyone who gets hold of an id could still open the invoice." },
        { t: "A check that the invoice is theirs", ok: true, why: "The code asked who they were and never asked whether this invoice was theirs." },
        { t: "Encryption of the invoice in the database", ok: false, why: "The app would decrypt it and show it to the wrong person just the same." },
      ],
      recall: [
        {
          id: "sec.web.owner-in-query",
          q: "You fix the invoice route by adding the customer id to the query. Where must that id come from?",
          a: "From the session, never from the request. Anything in the request can be changed by the person who sends it.",
          points: ["Take the owner from the session", "Never from the request", "Someone else's invoice is simply not found"],
          options: [
            { t: "The session", ok: true },
            { t: "A hidden field in the page", ok: false, why: "The person sending the request can change a hidden field." },
            { t: "The address, next to the invoice number", ok: false, why: "They just changed the address once. They can change this part too." },
            { t: "The invoice", ok: false, why: "That always matches itself, so the check would pass for everyone." },
          ],
        },
        {
          id: "sec.web.forgotten-checks",
          q: "Reading an invoice is now checked. Where is the same check often forgotten? (select all that apply)",
          a: "In update and delete routes, ids in the request body, exports, downloads and background jobs, and fields a user may see but not change. Hiding a button isn't a check.",
          points: ["Update and delete routes", "Ids in the request body", "Exports, downloads and background jobs", "Fields a user may see but not change"],
          options: [
            { t: "The update and delete routes", ok: true },
            { t: "Exports and file downloads", ok: true },
            { t: "The code that hides the Delete button", ok: false, why: "Hiding a button isn't a check, wherever you do it. The request can be sent without the button." },
            { t: "An id inside the request body", ok: true },
          ],
        },
        {
          id: "sec.web.random-ids",
          q: "A teammate swaps invoice numbers for long random ids and wants to skip the permission check. What do you say?",
          a: "Keep the check. Random ids make guessing hard, but they leak through links, logs and screenshots, and the person holding one may have lost their access.",
          points: ["Random ids are a reasonable extra layer", "Ids leak", "Holding an id isn't permission"],
          options: [
            { t: "Fine, because nobody can guess an id that long", ok: false, why: "They don't need to guess. Ids leak through links, logs and screenshots." },
            { t: "Keep the check, because ids leak in links and logs", ok: true },
            { t: "Fine, as long as the ids change every month", ok: false, why: "A leaked id would still work until then, for anyone who holds it." },
            { t: "Go back to numbers, since random ids add nothing", ok: false, why: "They do help, because guessing gets hard. They just aren't permission." },
          ],
        },
      ],
    },
    "code-you-didn-t-write": {
      attempt: "A new version of a package you use came out an hour ago. It adds a feature and fixes no security hole. When should you take it?",
      attemptOptions: [
        { t: "At once, because the newest version is always the safest", ok: false, why: "Update at once and you are first to meet a poisoned release." },
        { t: "Never, because any update may bring in an attack", ok: false, why: "Then known holes stay open. Old code isn't safe code." },
        { t: "After a few days, once others have tried it", ok: true, why: "If a publisher's account was stolen, others may notice first. Security fixes go in the fast lane." },
        { t: "As soon as your own tests pass on it", ok: false, why: "Your tests check your features. They won't notice a hidden token thief." },
      ],
      recall: [
        {
          id: "sec.web.lockfile",
          q: "You commit the lockfile and make builds install exactly what it says. Which problem does that help with?",
          a: "Surprise versions. The build gets the versions you chose and nothing newer slips in. It doesn't tell you whether those versions are good.",
          points: ["Builds install exactly what is listed", "No surprise versions", "It doesn't judge the code itself"],
          options: [
            { t: "Honest mistakes in the versions you already use", ok: false, why: "The lockfile keeps you on those versions, mistakes included. You still need to update." },
            { t: "A build that picks up a version you didn't choose", ok: true },
            { t: "Packages that hold more code than you need", ok: false, why: "Removing what you don't need helps there. A lockfile keeps everything it lists." },
            { t: "A publisher whose account has been stolen by a worm", ok: false, why: "It can't tell who published a version. Waiting a few days helps with stolen accounts." },
          ],
        },
        {
          id: "sec.web.do-we-use-it",
          q: "A serious flaw is announced in a logging library. Many teams can't say whether they use it. Why, and what helps?",
          a: "It arrived inside something else, as Log4j did in 2021. Keep a searchable list of what you ship.",
          points: ["Dependencies bring their own dependencies", "Keep a searchable list of what you ship"],
          options: [
            { t: "The library hides its name, so scan the traffic for it", ok: false, why: "Nothing was hidden. It came along with another package and nobody wrote it down." },
            { t: "Its publisher told nobody, so subscribe to its news", ok: false, why: "The flaw was announced. The missing part was knowing what you ship." },
            { t: "Old versions leave no trace, so always run the newest", ok: false, why: "New versions don't answer the question. You need to know what is inside." },
            { t: "It came inside something else, so keep a list", ok: true },
          ],
        },
        {
          id: "sec.web.supply-chain-habits",
          q: "Which habits lower the risk from code you didn't write? (select all that apply)",
          a: "Turn off install scripts where you can, host outside scripts yourself, and remove what you don't need. Security fixes go fast and everything else waits a few days.",
          points: ["Turn off install scripts", "Host outside scripts yourself", "Remove what you don't need", "Two lanes for updates"],
          options: [
            { t: "Turning off install scripts where you can", ok: true },
            { t: "Removing packages you don't need", ok: true },
            { t: "Holding back security fixes for a few days as well", ok: false, why: "Those go in the fast lane. Waiting leaves a known hole open." },
            { t: "Hosting outside scripts yourself where you can", ok: true },
            { t: "Relying on the public repository to show any backdoor", ok: false, why: "In the xz case, part of the backdoor was only in the release files." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
