import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "what-secure-means": {
      attempt: "A teammate wants to tell customers how safe your invoicing app is. Which claim could you check this afternoon?",
      attemptOptions: [
        { t: "Our invoices are protected to the highest industry standard at every step", ok: false, why: "It names no harm and no opponent, so there is nothing to try." },
        { t: "Our app is secure", ok: false, why: "Secure against whom, and against which harm? You can only nod at this one." },
        { t: "A signed-in customer can't read another customer's invoices", ok: true, why: "It names a property, secrecy, and an opponent, a signed-in customer. You can sign in and try it." },
        { t: "No attacker of any kind will ever be able to get into our invoices", ok: false, why: "No test covers every attacker. A claim you can check picks one opponent and says what they can do." },
      ],
      recall: [
        {
          id: "sec.start.name-property",
          q: "Someone changes the bank account number on an invoice before it is sent. Which property was lost?",
          a: "Integrity. Only the right people should be able to change the data, and only in allowed ways. Secrecy is about who can read it, and availability is about whether it works when needed.",
          points: ["Integrity is about who can change data", "Secrecy is about who can read it", "Availability is about it working when needed"],
          options: [
            { t: "Secrecy", ok: false, why: "Secrecy is about reading. The harm here is that the number was changed." },
            { t: "Integrity", ok: true },
            { t: "Availability", ok: false, why: "The invoice still opens and still goes out. It just says the wrong thing." },
            { t: "All three", ok: false, why: "Nothing says a stranger's data was read, or that the app was down. The change is the harm." },
          ],
        },
        {
          id: "sec.start.long-sentence",
          q: "Which parts must a security claim name before anyone can check it? (select all that apply)",
          a: "It needs the property that should hold, and the person it should hold against, with their abilities. A padlock is secure against a passer-by and useless against bolt cutters.",
          points: ["Which property holds", "Against which opponent", "With which abilities"],
          options: [
            { t: "The property that should hold", ok: true },
            { t: "The tools and products that enforce it", ok: false, why: "Tools can change while the claim stays the same. The claim is about a property and an opponent." },
            { t: "The person it should hold against", ok: true },
            { t: "What that person is able to do", ok: true },
            { t: "A promise that it covers every other opponent too", ok: false, why: "An honest claim has limits. Other opponents need sentences of their own." },
          ],
        },
        {
          id: "sec.start.pull-against",
          q: "You lock an account after a few wrong passwords. What new problem does that create?",
          a: "A stranger can now lock someone out on purpose by typing wrong passwords. The lock slows guessing but costs availability. The properties can pull against each other.",
          points: ["Slows a password guesser", "Lets a stranger lock you out", "Security properties can conflict"],
          options: [
            { t: "Guessing gets faster, because the attacker learns which accounts exist", ok: false, why: "The lock slows a guesser. The cost falls on availability." },
            { t: "None", ok: false, why: "Defending one property can harm another. Here availability pays." },
            { t: "The password is now stored in one more place, which can be stolen", ok: false, why: "That is the cost of extra copies of data. A lock doesn't copy the password." },
            { t: "A stranger can lock the real owner out on purpose", ok: true },
          ],
        },
      ],
    },
    "what-happens-when-you-log-in-to-a-website": {
      attempt: "A thief copies the cookie your browser got after you logged in to a shop. You have a very strong password. What can the thief do?",
      attemptOptions: [
        { t: "Nothing, because the shop will ask for the password on the next page", ok: false, why: "After login the shop checks the cookie, not the password. That is what the cookie is for." },
        { t: "Read the password out of the cookie, then log in as you", ok: false, why: "The cookie holds a random string. It says nothing about you or your password." },
        { t: "Act as you until the session ends", ok: true, why: "Whoever holds the cookie is treated as you. The thief never sees the login page, so the strong password doesn't help." },
        { t: "See your email address only", ok: false, why: "The cookie contains no details about you, but the server gives its holder everything you would get." },
      ],
      recall: [
        {
          id: "sec.start.why-cookie",
          q: "Why does a website need a cookie after you log in?",
          a: "HTTP has no memory, so each request arrives as if from a stranger. The browser sends the session id back with each request, and the server looks it up to know who you are.",
          points: ["HTTP has no memory between requests", "The browser sends the session id each time", "The server looks it up"],
          options: [
            { t: "Each request arrives as if from a stranger", ok: true },
            { t: "The browser needs somewhere to keep your password between pages", ok: false, why: "The cookie carries a random session id, not the password." },
            { t: "It scrambles the later requests so nobody can read them on the way", ok: false, why: "A cookie identifies the session. It doesn't scramble anything." },
            { t: "The server can't store data", ok: false, why: "The server does store the session, next to your account number. The cookie tells it which one to look up." },
          ],
        },
        {
          id: "sec.start.sender-chooses",
          q: "Your page has a menu with three delivery options. The server receives a fourth. What does that tell you?",
          a: "Everything in a request is chosen by the sender, and nobody has to use your page. A small program can send any text. The server has to check every value for itself, every time.",
          points: ["The sender chooses everything in a request", "Nobody has to use your page", "The server must check for itself"],
          options: [
            { t: "The browser is broken, since a menu can only send what it offers", ok: false, why: "A menu limits people who use your page. A program can send a request without it." },
            { t: "The sender must have stolen a session cookie to do this", ok: false, why: "No stolen cookie is needed. Any sender can put any text in a request." },
            { t: "The menu needs stricter checks in the page itself", ok: false, why: "Checks in the page can be skipped by not using the page. The check belongs on the server." },
            { t: "Senders don't have to use your page, so the server must check", ok: true },
          ],
        },
        {
          id: "sec.start.session-source",
          q: "A server is about to list someone's orders. Where should it get the user id from?",
          a: "From its own session record, found by the session id in the cookie. A user id written in the request was chosen by the sender and could be anyone's.",
          points: ["Look up the session by its id", "Take the user id from your own records", "Don't trust an id in the request"],
          options: [
            { t: "The web address, as long as the page wrote it there", ok: false, why: "The sender can edit the address. It is part of the request." },
            { t: "The session record it stored at login", ok: true },
            { t: "A hidden field in the form, because users can't see it", ok: false, why: "Hidden or not, it arrives in the request, so the sender chose it." },
            { t: "The email in the request", ok: false, why: "Anyone can write any email in a request. After login, the session record says who this is." },
          ],
        },
      ],
    },
    "scrambling-and-fingerprints": {
      attempt: "You have to store customers' passwords so they can log in later. What should you keep?",
      attemptOptions: [
        { t: "The passwords, encrypted with a long random key kept on another machine", ok: false, why: "One key would then open every password at once. And you never need to read a password again." },
        { t: "A slow hash of each password", ok: true, why: "You only need to check for a match. A slow hash also makes it costly to try many guesses." },
        { t: "A fast hash, so login stays quick", ok: false, why: "Fast for you is fast for an attacker who hashes likely passwords and compares." },
        { t: "The passwords as typed, in a table only one admin can open", ok: false, why: "Anyone who gets the table has every password. You only need something to check a match against." },
      ],
      recall: [
        {
          id: "sec.start.encrypt-or-hash",
          q: "Which of these jobs call for encryption and not a hash? (select all that apply)",
          a: "Use encryption when you must read the data again, such as a backup or a partner's API key you send on. Use a hash when you only need to check for a match, such as whether a file is the same.",
          points: ["Encryption can be undone with the key", "A hash can't be undone", "Hash when you only check for a match"],
          options: [
            { t: "Keeping a backup you may need to restore", ok: true },
            { t: "Checking whether two large files are the same", ok: false, why: "That is a match check. Comparing hashes is enough, and there is no key to guard." },
            { t: "Storing a partner's API key that you must send with each call", ok: true },
            { t: "Checking a typed password at login", ok: false, why: "You never need to read the password back. A slow hash does the job." },
          ],
        },
        {
          id: "sec.start.hash-no-proof",
          q: "A download page shows a file and its plain hash. Why doesn't a match prove who made the file?",
          a: "Anyone can compute a plain hash. A person who swaps the file can swap its fingerprint too. Proof of the sender needs a secret mixed in, which is a different tool.",
          points: ["Anyone can compute a plain hash", "File and hash can be swapped together", "Proof needs a secret"],
          options: [
            { t: "Two different files often have the same hash", ok: false, why: "A good hash makes it impractical to find two inputs with the same fingerprint." },
            { t: "A hash changes a little each time it is computed on the same file", ok: false, why: "The same input always gives the same output." },
            { t: "Whoever swaps the file can swap the hash too", ok: true },
            { t: "The hash first has to be unscrambled with the maker's key", ok: false, why: "A hash has no key and no way back." },
          ],
        },
      ],
    },
    "programs-users-and-permissions": {
      attempt: "The same bug lets an attacker run commands inside two web servers. One runs as root, the other as a user that owns only the site's folder. What differs?",
      attemptOptions: [
        { t: "How hard the bug is to use, since root blocks unknown commands", ok: false, why: "Root blocks nothing. The usual permission checks don't stop it." },
        { t: "Nothing", ok: false, why: "The bug is the same, but the commands run with different rights." },
        { t: "How soon the attacker is noticed, since only root keeps a log", ok: false, why: "Nothing like that follows from root. In fact an attacker with root can hide their traces." },
        { t: "How much damage the attacker can do", ok: true, why: "Their commands get exactly what that user has. As root, that is every file. As the small user, it is what the site can reach." },
      ],
      recall: [
        {
          id: "sec.start.least-privilege",
          q: "What does least privilege do for you when a program has a bug an attacker can use?",
          a: "It limits the damage. Each program has only the access its job needs, so the attacker gets no more than that. It doesn't prevent the break-in.",
          points: ["Only the access the job needs", "Limits the damage", "Doesn't prevent the break-in"],
          options: [
            { t: "It stops the attacker from getting in through that bug at all", ok: false, why: "The bug is still there. Least privilege decides how bad the break-in is." },
            { t: "It limits what the attacker can reach", ok: true },
            { t: "It removes the bug", ok: false, why: "Permissions don't change the program's code. They limit what it may do." },
            { t: "It warns you as soon as the program does something unusual", ok: false, why: "Least privilege is about access, not alerts." },
          ],
        },
        {
          id: "sec.start.who-checks",
          q: "A web server process, running as the user `web`, asks to open a file. What decides whether it may? (select all that apply)",
          a: "The operating system compares the user the process runs as with the file's permissions, which say who may read, write or run it.",
          points: ["The process has to ask the operating system", "Its user id matters", "The file's permissions matter"],
          options: [
            { t: "The user id the process runs as", ok: true },
            { t: "The permissions set on the file", ok: true },
            { t: "How long the process has been running", ok: false, why: "Time plays no part. The system compares the user id with the file's permissions." },
            { t: "Whether a customer is logged in to the website", ok: false, why: "The operating system sees the user `web`, whoever is visiting the site." },
          ],
        },
        {
          id: "sec.start.reporting-job",
          q: "A nightly job reads the sales database and builds a report. What should its database account be allowed to do?",
          a: "Read the data the report needs and nothing more. The idea of least privilege reaches past files: a reporting job has no need to delete.",
          points: ["Read what it needs", "No right to change or delete", "Least privilege applies to databases too"],
          options: [
            { t: "Everything, because it runs at night when nobody else is connected", ok: false, why: "The hour doesn't limit the damage if someone takes over the job." },
            { t: "Read and delete, so it can clear out old rows as it goes", ok: false, why: "Its job is to report. A right to delete only adds to the harm it could do." },
            { t: "Read the data the report uses", ok: true },
            { t: "The same as the web app", ok: false, why: "The two do different jobs, so they need different access." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
