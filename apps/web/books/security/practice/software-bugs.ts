import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "data-that-turns-into-instructions": {
      attempt: "Your server passes a user's file name to a command line tool. A strange name could be read as part of the command. What is the best fix?",
      attemptOptions: [
        { t: "Remove quotes, semicolons and other dangerous characters", ok: false, why: "You would have to guess every trick in advance. Miss one and the bug is back." },
        { t: "Call the tool without a shell, using your own file name", ok: true, why: "The shell never reads the user's text, so nobody has to list the dangerous characters." },
        { t: "Limit the file name to a short length", ok: false, why: "Length isn't the problem. A short name can still be read as part of the command." },
        { t: "Accept file names only from users who are signed in", ok: false, why: "A signed-in user can type a strange name too, by mistake or on purpose." },
      ],
      recall: [
        {
          id: "sec.bugs.shared-shape",
          q: "SQL injection, cross-site scripting and a buffer overflow look very different. What do they have in common?",
          a: "In each one, data from a stranger is read as instructions. The database, the browser or the processor can't tell which part came from the stranger.",
          points: ["Data comes in from a stranger", "Something that understands instructions reads it", "It can't tell the two apart"],
          options: [
            { t: "Each needs an attacker who already has an account", ok: false, why: "None of them needs one. The Log4j flaw worked without an account." },
            { t: "Each happens because the input was not encrypted", ok: false, why: "Encryption hides data on the way. The program still reads the text as an order when it arrives." },
            { t: "Each time, a stranger's data is read as instructions", ok: true },
            { t: "Each is a mistake that only old languages allow", ok: false, why: "Buffer overflows are mostly a C and C++ matter. Injection can happen in any language." },
          ],
        },
        {
          id: "sec.bugs.three-habits",
          q: "Which habits stop data from turning into instructions? (select all that apply)",
          a: "Keep the command and the data in separate slots, turn text into a typed value at the door, and list what is allowed.",
          points: ["Separate slots for command and data", "Parse text into typed values early", "List what is allowed"],
          options: [
            { t: "Using an interface with separate slots for command and data", ok: true },
            { t: "Keeping a growing list of bad inputs to filter out", ok: false, why: "That means guessing every trick in advance. List what is allowed instead." },
            { t: "Turning a quantity into a number as soon as it arrives", ok: true },
            { t: "Accepting only the values you expect", ok: true },
          ],
        },
      ],
    },
    "overflowing-a-buffer": {
      attempt: "A C program sets aside 64 bytes for a name and copies in 100 without checking. What happens to the other 36?",
      attemptOptions: [
        { t: "The language cuts them off at the edge", ok: false, why: "In C and C++, nothing checks the edge for you." },
        { t: "The buffer grows to make room for all 100", ok: false, why: "A buffer is a fixed amount of memory. It doesn't grow." },
        { t: "The program always stops with an error before copying", ok: false, why: "Nothing looks at the length first, so the copy goes ahead." },
        { t: "They overwrite whatever comes next in memory", ok: true, why: "That may include the return address, which decides where the program goes next." },
      ],
      recall: [
        {
          id: "sec.bugs.return-address",
          q: "Why is overwriting the return address so much worse than overwriting ordinary data?",
          a: "The return address says where to carry on when a function ends. Whoever overwrites it chooses where the program goes next, so a mistake about length becomes control of the program.",
          points: ["It says where to carry on after the function", "Overwriting it changes where the program goes", "A length mistake becomes control"],
          options: [
            { t: "It decides where the program carries on next", ok: true },
            { t: "It holds the user's password in plain text", ok: false, why: "It holds a place in the program to go back to, not a secret." },
            { t: "It is the only part of memory that can't be repaired", ok: false, why: "Repair isn't the issue. The program follows the address as soon as the function ends." },
            { t: "It tells the network where to send the reply", ok: false, why: "It has nothing to do with the network. It points to a place inside the program." },
          ],
        },
        {
          id: "sec.bugs.relatives",
          q: "A program returns more memory than it should, and a neighbour's data leaks out. Why might nobody notice for a long time?",
          a: "This is reading too far. Nothing is damaged and nothing crashes, so there is no sign that anything went wrong.",
          points: ["Reading too far leaks neighbouring memory", "Nothing crashes", "It is a memory-safety bug"],
          options: [
            { t: "Because the leaked data is always encrypted first", ok: false, why: "Memory comes back as it is. Nothing encrypts it on the way out." },
            { t: "Because the program carries on without crashing", ok: true },
            { t: "Because it can only happen while the program is starting", ok: false, why: "It can happen on any request that reads past the edge." },
            { t: "Because the memory had already been given back", ok: false, why: "That describes use after free, a different bug in the same family." },
          ],
        },
        {
          id: "sec.bugs.inherit",
          q: "Your product is written in TypeScript. Which statements about memory-safety bugs are true? (select all that apply)",
          a: "TypeScript checks the edges for you. The image library, database and browser beneath you may be C or C++, so you inherit their bugs, and quick updates are your defence.",
          points: ["Your own language checks the edges", "Libraries below may be C or C++", "Update them quickly"],
          options: [
            { t: "The language checks the edges in your own code", ok: true },
            { t: "You can ignore them, because your code is safe", ok: false, why: "The parts beneath you may be C or C++, and you inherit their bugs." },
            { t: "Your image library may still have them", ok: true },
            { t: "Your main defence is to update those parts quickly", ok: true },
            { t: "You should rewrite the database in TypeScript", ok: false, why: "That isn't your job here. Keep it up to date." },
          ],
        },
      ],
    },
    "defences-that-raised-the-price-and-safer-languag": {
      attempt: "You have a large, old C++ codebase and a small team. What reduces memory-safety bugs most for the effort?",
      attemptOptions: [
        { t: "Rewrite all of it in a safe language before adding features", ok: false, why: "There is too much to rewrite. Android's team left most old code alone and still saw a large drop." },
        { t: "Turn on compiler protections and leave it at that", ok: false, why: "Keep them on, but they only make bugs harder to use. None of them removes the bug." },
        { t: "Write new code in a memory-safe language from now on", ok: true, why: "Android did this, and memory-safety bugs fell from 76% of its vulnerabilities in 2019 to 24% in 2024." },
        { t: "Ask reviewers to look harder for length mistakes", ok: false, why: "People miss these. A safe language makes them impossible in ordinary code." },
      ],
      recall: [
        {
          id: "sec.bugs.defence-match",
          q: "Which defence puts a random value before the return address and stops the program if it has changed?",
          a: "A canary. NX marks memory as data or code, so data can't be run. ASLR puts things at different addresses on each run.",
          points: ["Canary: a random value that is checked", "NX: data can't be run as code", "ASLR: addresses change on each run"],
          options: [
            { t: "NX, also called DEP", ok: false, why: "NX marks memory as data or code. It doesn't place a value and check it." },
            { t: "ASLR", ok: false, why: "ASLR moves things to different addresses on each run. Nothing is placed before the return address." },
            { t: "A canary", ok: true },
            { t: "A memory-safe language", ok: false, why: "That stops the overwrite from happening at all. It doesn't leave a marker to check." },
          ],
        },
        {
          id: "sec.bugs.price",
          q: "Canaries, NX and ASLR are all on. What have you gained?",
          a: "The bug is still there, but it is harder to use. The gaps differ, so an attacker often needs two or three bugs where one used to do. Often the good outcome is a crash.",
          points: ["None of them removes the bug", "Their gaps differ, so they add up", "Attackers need more bugs", "A crash is often the good outcome"],
          options: [
            { t: "The bugs are gone, so the code no longer needs updates", ok: false, why: "The bugs remain. Each defence has something that gets past it." },
            { t: "An attack now often needs two or three bugs, not one", ok: true },
            { t: "Little, because one leaked address defeats all three", ok: false, why: "A leaked address gets past ASLR. The canary and NX have different gaps." },
            { t: "The program recovers from an overflow and carries on", ok: false, why: "It usually stops. A crash is the good outcome here." },
          ],
        },
        {
          id: "sec.bugs.safe-language-limits",
          q: "A team moves its new code to a memory-safe language. What still needs attention? (select all that apply)",
          a: "Logic bugs and missing checks remain, and joining old and new code takes care. The old code that reads strangers' input still needs the compiler's protections and tests with random input.",
          points: ["Logic bugs remain", "Missing checks remain", "The join between old and new code", "Old code that reads strangers' input"],
          options: [
            { t: "Missing permission checks", ok: true },
            { t: "Buffer overflows in the ordinary new code", ok: false, why: "This is the kind of mistake the language makes impossible in ordinary code." },
            { t: "The places where old and new code join", ok: true },
            { t: "Old parsers that read strangers' files", ok: true },
          ],
        },
      ],
    },
    "two-things-at-once": {
      attempt: "A gift card holds 50 euros. The code reads the balance, checks it, then writes the new balance. Two \"Pay 50\" requests arrive together. What can happen?",
      attemptOptions: [
        { t: "The second is refused, because the balance is already 0", ok: false, why: "That is what you want. But both can read 50 before either one writes." },
        { t: "The database notices the clash and cancels both", ok: false, why: "It sees separate, valid statements. Nothing told it that they belong together." },
        { t: "Both are approved, so 50 euros buys 100 euros of goods", ok: true, why: "Each request saw 50 and was correct on its own. The bug is in the gap between check and use." },
        { t: "The balance drops to -50, so the shop can see the debt", ok: false, why: "Each request writes 50 minus 50. The balance ends at 0 and looks fine." },
      ],
      recall: [
        {
          id: "sec.bugs.one-statement",
          q: "What is the best fix for a gift card that can be spent twice?",
          a: "Use one conditional update that checks and acts together. The database makes the second request wait, checks again, and changes no rows.",
          points: ["Check and act in one statement", "The second request finds nothing left", "Zero rows changed means refuse"],
          options: [
            { t: "Read the balance twice, just before and after the check", ok: false, why: "There is still a gap between the last read and the write." },
            { t: "Turn off the Pay button after the first press", ok: false, why: "The owner used two tabs. A request can also be sent without the button." },
            { t: "Make the code faster, so the gap is too short to hit", ok: false, why: "A tiny gap is no comfort. An attacker can try a thousand times and needs to win once." },
            { t: "One update that subtracts only if enough is left", ok: true },
          ],
        },
        {
          id: "sec.bugs.check-then-use",
          q: "Which of these have a gap between a check and its use? (select all that apply)",
          a: "Check then use appears when a path is checked and then opened, when a coupon is checked and then marked as used, and when a long export finishes after the person lost access. A unique constraint has no gap, because the insert is the check.",
          points: ["Files: open first, then check what you opened", "One-time things: mark and check in one step", "Long jobs: check permission again at the end"],
          options: [
            { t: "Checking that a file path is safe, then opening it", ok: true },
            { t: "Inserting a row under a unique constraint", ok: false, why: "The database checks and inserts in one step, so a second insert fails." },
            { t: "Checking that a coupon is unused, then marking it used", ok: true },
            { t: "Checking access when an export starts, not when it ends", ok: true },
          ],
        },
      ],
    },
    "numbers-that-wrap-and-other-quiet-bugs": {
      attempt: "An order form rejects a quantity with `if (quantity > 100) throw`. Which bad values still get through?",
      attemptOptions: [
        { t: "None, because anything too large is refused", ok: false, why: "Too large is only one kind of bad value. The check names no other." },
        { t: "Negative numbers and NaN", ok: true, why: "-3 is not above 100, and `NaN > 100` is false. Both pass." },
        { t: "Only negative numbers", ok: false, why: "NaN passes as well, because `NaN > 100` is false." },
        { t: "Only 100 itself, because the check is off by one", ok: false, why: "100 is a valid quantity here. The trouble lies with values nobody thought of." },
      ],
      recall: [
        {
          id: "sec.bugs.integer-overflow",
          q: "A program adds up sizes to decide how much memory to set aside, and the sum wraps. Why is that a security bug?",
          a: "The sum wraps to something tiny, so too little memory is set aside. The copy that follows runs far past the end. It is a buffer overflow behind a tidy-looking length check.",
          points: ["The sum wraps to a tiny number", "Too little memory is set aside", "The copy runs past the end"],
          options: [
            { t: "The program sets aside far too much memory and slows down", ok: false, why: "The sum wraps to something tiny, so it sets aside too little." },
            { t: "The error message shows the size of the memory", ok: false, why: "There is no error message. Nothing crashes at the sum, and the program carries on." },
            { t: "Too little memory is set aside, and the copy runs past it", ok: true },
            { t: "The number is rounded, so two sizes can look equal", ok: false, why: "Rounding is what happens to very large numbers in JavaScript. This one wraps around." },
          ],
        },
        {
          id: "sec.bugs.fail-closed",
          q: "The permission service times out. The code catches the error and continues. What should happen instead?",
          a: "The answer should be no. When a check can't finish, refuse. Otherwise a slow network has just granted access.",
          points: ["A check that can't finish means no", "Carrying on grants access by accident"],
          options: [
            { t: "Refuse the request", ok: true },
            { t: "Allow it, and write the timeout to the log", ok: false, why: "The log doesn't undo it. A slow network has just granted access." },
            { t: "Allow it if the user was allowed last time", ok: false, why: "Their access may have been removed since. The check didn't finish, so you don't know." },
            { t: "Allow reads, and refuse only the writes", ok: false, why: "Reading someone else's data is harm too. No finished check means no." },
          ],
        },
        {
          id: "sec.bugs.describe-valid",
          q: "Which choices avoid quiet number bugs in JavaScript? (select all that apply)",
          a: "Describe what a valid value looks like and refuse the rest. Keep large ids as strings and money in whole cents. Above 9,007,199,254,740,991, two different whole numbers can become equal.",
          points: ["Accept a whole number in a named range", "Large ids as strings", "Money in whole cents"],
          options: [
            { t: "Accept only a whole number from 1 to 100", ok: true },
            { t: "Keep very large ids as numbers, so they sort well", ok: false, why: "Very large neighbours blur together, so two ids can become equal. Use strings." },
            { t: "Keep money in whole cents", ok: true },
            { t: "Refuse only the values that have caused trouble before", ok: false, why: "That names known bad cases. The next one gets through." },
          ],
        },
      ],
    },
    "secrets-that-leak-through-time-and-power": {
      attempt: "Your code compares a secret signature with ordinary text comparison, which stops at the first difference. What is the risk?",
      attemptOptions: [
        { t: "A wrong signature may sometimes be accepted as right", ok: false, why: "The answer is always correct. The way it was produced is what gives something away." },
        { t: "The secret is written to the server's logs", ok: false, why: "Comparing doesn't log anything. The leak is in how long it takes." },
        { t: "The time it takes hints at how much was right", ok: true, why: "A nearly right guess takes very slightly longer. Over many tries, that can be measured." },
        { t: "None, because the difference is too small to measure", ok: false, why: "In 2003, researchers recovered a web server's private key over a network by timing about a million replies." },
      ],
      recall: [
        {
          id: "sec.bugs.random-delay",
          q: "A colleague adds a random delay to hide how long a secret comparison takes. Does it work?",
          a: "No. Over many tries the randomness averages out and the difference shows again. Use the library function that compares in constant time.",
          points: ["Randomness averages out over many tries", "Use a constant-time comparison from a library"],
          options: [
            { t: "Yes, because each reply now takes a different time", ok: false, why: "One reply tells little, but an attacker takes many and averages them." },
            { t: "No, because the randomness averages out over many tries", ok: true },
            { t: "Yes, as long as the delay is longer than the comparison", ok: false, why: "A longer random delay still averages out. It only takes more tries." },
            { t: "No, because users would notice the extra delay", ok: false, why: "It might annoy users, but that isn't why it fails to protect the secret." },
          ],
        },
        {
          id: "sec.bugs.side-channel-habits",
          q: "You run an ordinary web product. Which habits deal with the side channels that matter to you? (select all that apply)",
          a: "Compare secrets in constant time, leave cryptography to good libraries, and give one answer for every failure. Power measurements need someone holding the device, so they matter for cards, locks and meters.",
          points: ["Constant-time comparison", "Tested libraries, not your own cryptography", "One answer for every failure"],
          options: [
            { t: "Comparing secrets with the library's constant-time function", ok: true },
            { t: "Saying \"no such user\", so that people can fix a typo", ok: false, why: "That tells a stranger which accounts exist. It is a side channel in plain words." },
            { t: "Leaving cryptography to well-tested libraries", ok: true },
            { t: "Giving the same answer for every failed login", ok: true },
            { t: "Measuring the power your servers draw", ok: false, why: "Power attacks need someone holding the device. They matter for cards, locks and meters." },
          ],
        },
        {
          id: "sec.bugs.shared-device-key",
          q: "You make smart locks that install signed updates. What does the smart lamp of 2016 teach you?",
          a: "Never put the same key in every unit. Researchers got the shared update key out of one lamp, and that one key opened them all.",
          points: ["People can hold the device and measure it", "A shared key opens every unit"],
          options: [
            { t: "Never let a device install an update by itself", ok: false, why: "Updates weren't the mistake. Every unit held the same key." },
            { t: "Hide the key deeper in the device, so nobody finds it", ok: false, why: "Someone holding the device can measure it for as long as they like." },
            { t: "Never put the same secret key in every unit", ok: true },
            { t: "Add a random delay before each update starts", ok: false, why: "Randomness averages out over many tries, and the key would still be shared." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
