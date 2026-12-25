import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "start-with-threats": {
      attempt: "A ticket says: let a customer share an invoice with their accountant through a link. It looks like two days of work. When should you ask how it could be abused?",
      attemptOptions: [
        { t: "After launch, once you can see how people really use the link", ok: false, why: "By then links are out in the world, and changing how they work breaks them." },
        { t: "During code review, when there is something to look at", ok: false, why: "A reviewer can catch slips, but choices such as expiry are cheaper to make before the code exists." },
        { t: "Before anyone writes code, for half an hour", ok: true, why: "Four questions and a drawing are enough. The answers shape the feature while it is still cheap to change." },
        { t: "Never, as the work is too small for it", ok: false, why: "Size isn't the test. This one touches permissions and private data." },
      ],
      recall: [
        {
          id: "sec.build.stride-kind",
          q: "Someone opens an invoice through a share link that only allows viewing, but finds that they can edit it too. Which STRIDE kind is this?",
          a: "Elevation of privilege: gaining rights you weren't given. The link gave viewing, and the person got editing.",
          points: ["Elevation of privilege", "The link gave viewing only", "The person gained editing"],
          options: [
            { t: "Spoofing", ok: false, why: "That is pretending to be someone. This person never claimed to be anyone else." },
            { t: "Elevation of privilege", ok: true },
            { t: "Information disclosure", ok: false, why: "That is data leaking. They were allowed to see this invoice." },
            { t: "Repudiation", ok: false, why: "That is denying something happened, with no record to settle it." },
          ],
        },
        {
          id: "sec.build.four-answers",
          q: "You found a threat. Which are proper answers to it? (select all that apply)",
          a: "Fix it, remove the feature that causes it, pass it to someone better placed, or accept it and write down who accepted it.",
          points: ["Fix it", "Remove the feature", "Pass it on", "Accept it, with a name"],
          options: [
            { t: "Remove the feature that causes it", ok: true },
            { t: "Accept it, and write down who accepted it", ok: true },
            { t: "Leave it off the list if it seems unlikely", ok: false, why: "Every threat gets an answer. If you accept it, a name goes beside it." },
            { t: "Pass it to someone better placed to handle it", ok: true },
            { t: "Note it as \"known\" and move on", ok: false, why: "That is accepting it without anyone's name. Nobody has decided anything." },
          ],
        },
        {
          id: "sec.build.where-to-look",
          q: "You have drawn the browser, web server, database and email service, with arrows between them. Where do you spend most of your time?",
          a: "Where data crosses from someone you trust less to something you trust more, such as from the browser to the web server.",
          points: ["Look at the crossings", "From less trusted to more trusted"],
          options: [
            { t: "On the database, since the valuable data sits there", ok: false, why: "The data is there, but trouble gets in where less trusted input crosses over." },
            { t: "On the box with the most code in it", ok: false, why: "Size doesn't tell you where someone untrusted can reach in." },
            { t: "Equally on every box, so that nothing is missed", ok: false, why: "You have about half an hour. Spend it where trust changes." },
            { t: "Where data crosses from less trusted to more trusted", ok: true },
          ],
        },
      ],
    },
    "attack-trees": {
      attempt: "One way to reach your customers' invoices is this: steal a developer's laptop AND use the database password saved on it. How many of the two parts must you stop?",
      attemptOptions: [
        { t: "Both, since each one is a weakness", ok: false, why: "Each is worth fixing, but the attacker needs both. Stopping one ends this path." },
        { t: "Either one", ok: true, why: "An \"and\" is good news. With no database password on laptops, a stolen one doesn't open the data." },
        { t: "The laptop theft, because it comes first", ok: false, why: "You can't stop every theft. Removing the saved password ends the path and is easier." },
        { t: "Neither, if the laptop has a login password", ok: false, why: "That is one more thing to break. The saved database password is still there to be used." },
      ],
      recall: [
        {
          id: "sec.build.cheapest-leaf",
          q: "Your tree has these leaves: change an id in the address, take over a user's email, trick support, steal a laptop. Which do you fix first, and why?",
          a: "The changed id. It needs no skill and no victim, so it is the cheapest leaf for the attacker.",
          points: ["Look for the attacker's cheapest leaf", "The changed id needs no skill and no victim"],
          options: [
            { t: "The changed id, because it is cheapest for the attacker", ok: true },
            { t: "The stolen laptop, because it would do the most damage", ok: false, why: "It takes a theft and also a saved password. Attackers have cheaper ways in." },
            { t: "Tricking support, because people are always the weakest part", ok: false, why: "It needs a victim and a good story. Changing an id needs neither." },
            { t: "The email takeover, because it is the hardest one to notice", ok: false, why: "Start from what costs the attacker least, not from what is hardest to see." },
          ],
        },
        {
          id: "sec.build.shared-step",
          q: "Two branches, taking over a user's email and tricking support, both end in a password reset sent to the attacker. Which fix stops both?",
          a: "Have a reset still ask for the second factor. Look for what several branches share, because one fix there closes them all.",
          points: ["Find what branches share", "Both go through the reset", "Ask for the second factor there"],
          options: [
            { t: "Train support to spot a false story", ok: false, why: "That helps one branch. The email takeover never goes near support." },
            { t: "Ask users to choose longer passwords", ok: false, why: "Both branches replace the password, so its length doesn't matter." },
            { t: "Have a reset still ask for the second factor", ok: true },
            { t: "Tell users to protect their email with a strong password", ok: false, why: "That helps one branch, and you don't control it." },
          ],
        },
        {
          id: "sec.build.tree-limits",
          q: "Which are true of attack trees? (select all that apply)",
          a: "A tree holds only what its authors thought of, so ask someone from support to add to it. It goes stale when the design changes, and it is a guide to attacking you, so keep it private. Draw one only for the few worst outcomes.",
          points: ["Only what the authors thought of", "Stale when the design changes", "Keep it private", "For the few worst outcomes"],
          options: [
            { t: "They should be drawn for every feature", ok: false, why: "They cost an afternoon. Use them for outcomes that could sink the company, and four questions for the rest." },
            { t: "They go stale when the design changes", ok: true },
            { t: "They hold only what their authors thought of", ok: true },
            { t: "They are best kept in a public folder for all to read", ok: false, why: "A finished tree is a guide to attacking you." },
          ],
        },
      ],
    },
    "layers-and-what-they-share": {
      attempt: "Your live data and its nightly backup sit in the same cloud account. Your firewall, VPN and servers all use one administrator's password. How many layers do you really have?",
      attemptOptions: [
        { t: "Five, since each is a separate system", ok: false, why: "They look separate on a diagram. One stolen login passes several of them at once." },
        { t: "Fewer than it looks", ok: true, why: "Count what must go wrong separately. One password opens three of them, and one account can delete both copies." },
        { t: "None, because one weak point makes the others useless", ok: false, why: "They still stop anyone without that password. The shared cause just makes them count as fewer." },
        { t: "Five, as long as the password is long and changed often", ok: false, why: "A good password helps, but one theft still beats all three that use it." },
      ],
      recall: [
        {
          id: "sec.build.multiply",
          q: "Each of three layers misses 1 attack in 10. When is it right to say that only 1 in 1,000 gets through?",
          a: "Only if the layers fail for different reasons. If one cause takes out all three, you have one layer that you paid for three times.",
          points: ["1/10 × 1/10 × 1/10", "Only if they fail for different reasons", "A shared cause beats all three"],
          options: [
            { t: "Always, since 10 × 10 × 10 is 1,000", ok: false, why: "The sum assumes that the layers don't fail together. Often they do." },
            { t: "When each layer comes from a different vendor", ok: false, why: "Different vendors help, but one administrator's password can still open all three." },
            { t: "When they fail for different reasons", ok: true },
            { t: "When all three are tested every week", ok: false, why: "Testing shows that each works. It doesn't stop one event from beating all of them." },
          ],
        },
        {
          id: "sec.build.inner-alert",
          q: "Your database refuses a query that the permission check in the code should have stopped. The customer saw nothing wrong. What do you do?",
          a: "Treat it as an alert. If an inner layer had to stop something, the check in front of it has failed, and otherwise nobody would notice.",
          points: ["An inner layer stopped something", "So the outer check failed", "Alert on it and fix the check"],
          options: [
            { t: "Nothing, as the layers did their job", ok: false, why: "One did. The one in front is broken, and you now have a layer less than you think." },
            { t: "Remove the check in the code, since the database covers it", ok: false, why: "Then one layer is left, and any slip there lets the attack through." },
            { t: "Raise an alert and fix the check in the code", ok: true },
            { t: "Add a third layer in front", ok: false, why: "It would hide the broken check even better. Fix what failed first." },
          ],
        },
        {
          id: "sec.build.same-cause",
          q: "Which pairs share a cause that beats both? (select all that apply)",
          a: "Live data and a backup in one cloud account, checks in web and mobile that call the same function, and a password plus a code sent to the inbox that can reset it. A backup in another account doesn't share the login.",
          points: ["One account can delete both copies", "One function, one bug", "One inbox gives code and reset"],
          options: [
            { t: "Web and mobile checks that call the same function", ok: true },
            { t: "A password, and a code sent to the inbox that can reset it", ok: true },
            { t: "Live data, and a backup in a separate account with its own login", ok: false, why: "One stolen login doesn't reach both. This is the fix." },
            { t: "Live data and a backup in one cloud account", ok: true },
            { t: "A permission check in code, and the database checking the customer id", ok: false, why: "A bug in the code's check doesn't switch off the database's own check." },
          ],
        },
      ],
    },
    "reviews-tests-fuzzing": {
      attempt: "Customers can open strangers' invoices by changing an id. Nobody has reported it. Which kind of test would have caught this?",
      attemptOptions: [
        { t: "A test that a customer can open their own invoice", ok: false, why: "That passes with the hole in place. It checks that the feature works, not what must never happen." },
        { t: "Fuzzing the page with masses of odd input", ok: false, why: "Fuzzing finds crashes. Here the page gives a tidy answer to the wrong person." },
        { t: "A test that a customer is refused a stranger's invoice", ok: true, why: "A security test asks whether the thing that must never happen can be made to happen." },
        { t: "A load test", ok: false, why: "That shows how the page copes with many users, not who may see what." },
      ],
      recall: [
        {
          id: "sec.build.fuzz-fit",
          q: "Where is fuzzing worth setting up? (select all that apply)",
          a: "Wherever your code reads input in a complicated format, such as file uploads, imports or a home-made query language. It is worth little on a small form, and it can't see a permission mistake.",
          points: ["Complicated input formats", "Uploads, imports, query languages", "Not small forms or permissions"],
          options: [
            { t: "A parser for files that customers upload", ok: true },
            { t: "A form with three fields", ok: false, why: "There is little to explore. A few written tests do the job." },
            { t: "A home-made query language", ok: true },
            { t: "The rule on who may see an invoice", ok: false, why: "Fuzzing can't tell a permission mistake from correct behaviour." },
          ],
        },
        {
          id: "sec.build.relatives",
          q: "You find a missing permission check on one page and fix it. What should come next? (select all that apply)",
          a: "Look for its relatives. Search the code for the same pattern, fix them all, and add a tool rule or a safer helper so that the mistake is hard to make again.",
          points: ["Whoever wrote it probably repeated it", "Search for the pattern", "Make the mistake hard to repeat"],
          options: [
            { t: "Run a fuzzer over the page", ok: false, why: "It finds crashes. A missing permission check looks like normal behaviour to it." },
            { t: "Search the code for the same mistake and fix every case", ok: true },
            { t: "Ask its author to be more careful", ok: false, why: "That leaves the other copies in place and the mistake just as easy to make." },
            { t: "Add a tool rule or a safer helper function", ok: true },
          ],
        },
        {
          id: "sec.build.who-reviews",
          q: "Who makes the best reviewer for a risky release?",
          a: "Someone who wants to find a problem. A friend who wants the release out, or a firm whose next contract depends on a clean report, is a poor tester.",
          points: ["Someone who wants to find a problem", "Not someone who gains from a clean result"],
          options: [
            { t: "Someone who wants to find a problem", ok: true },
            { t: "The teammate who is keenest to see it go out on time", ok: false, why: "They would like to find nothing, and that shapes what they see." },
            { t: "The author", ok: false, why: "You need another pair of eyes, and one that is looking for trouble." },
            { t: "An outside firm that hopes you will hire it again", ok: false, why: "If the next contract depends on a clean report, it has a reason to go easy." },
          ],
        },
      ],
    },
    "dependencies-secrets-and-builds": {
      attempt: "A developer commits a production key by mistake, notices within the hour and deletes the line in a new commit. Is it fixed?",
      attemptOptions: [
        { t: "Yes, because the current code no longer has it", ok: false, why: "The key is still in the history, and in every copy of the repository." },
        { t: "No, the key itself must be replaced", ok: true, why: "It may be in laptops, copies and backups by now. Replace it first and tidy up later." },
        { t: "Yes, if the repository is private", ok: false, why: "It is still in every laptop, copy and backup of that repository." },
        { t: "No, the history must be cleaned before anything else", ok: false, why: "Cleaning can wait. Until the key is replaced, any copy of it still works." },
      ],
      recall: [
        {
          id: "sec.build.lockfile",
          q: "What does a lock file give you?",
          a: "It records the exact version and fingerprint of each package, so every build gets the same thing. It doesn't say whether that version is safe.",
          points: ["Exact versions", "Fingerprints", "Every build gets the same thing"],
          options: [
            { t: "Proof that no package contains harmful code", ok: false, why: "It fixes which version you get. A bad version can be locked too." },
            { t: "Automatic updates whenever a fix comes out", ok: false, why: "It does the reverse: versions stay put until you change them." },
            { t: "The same packages in every build", ok: true },
            { t: "A signed note saying which build made the file", ok: false, why: "That is provenance. It describes your output, not your packages." },
          ],
        },
        {
          id: "sec.build.secrets",
          q: "Which habits limit the harm of a leaked secret? (select all that apply)",
          a: "Give each service its own secret from a secret store, prefer ones that expire within the hour, scan commits for keys, and practise replacing one.",
          points: ["One per service, in a secret store", "Short-lived", "A scanner on commits", "Practise replacing"],
          options: [
            { t: "Give each service its own secret", ok: true },
            { t: "Prefer secrets that expire within the hour", ok: true },
            { t: "Share one secret, so that there is less to replace", ok: false, why: "Then one leak opens every service, and you can't replace it for just one." },
            { t: "Keep secrets in the repository, where changes are reviewed", ok: false, why: "Then each one is in every laptop, copy and backup of it." },
            { t: "Refuse a commit that contains a key", ok: true },
          ],
        },
        {
          id: "sec.build.provenance",
          q: "A small team builds its releases on one developer's laptop. What is a good target?",
          a: "Build on a shared, hosted service from reviewed code, and have it record signed provenance: which source and which build made this file. That is SLSA level 2.",
          points: ["Whatever infects the laptop ships too", "Hosted build from reviewed code", "Signed provenance, SLSA level 2"],
          options: [
            { t: "A hosted build that signs a note of its source", ok: true },
            { t: "The same laptop, with a virus scan before each release", ok: false, why: "A scan can miss things, and whatever infected that machine ships too." },
            { t: "A hardened build platform at the top SLSA level, from the first day", ok: false, why: "A small team can aim for level 2: signed provenance from a hosted builder." },
            { t: "Two laptops, used in turn", ok: false, why: "Now two personal machines can infect a release. The build should run on a shared service." },
          ],
        },
      ],
    },
    "prove-it-to-someone-else": {
      attempt: "A hospital wants to buy your product and asks how you control who sees invoices. Which answer would persuade a careful reader?",
      attemptOptions: [
        { t: "\"We hold a respected security certificate, renewed every year\"", ok: false, why: "It shows that you have rules and records. It says little about this question or today's version." },
        { t: "\"We take security very seriously\"", ok: false, why: "Everybody writes that. It gives the reader nothing to check." },
        { t: "\"We have never had a breach\"", ok: false, why: "You may not have noticed one, and it doesn't explain how access is controlled." },
        { t: "\"One function checks every request. Here are its tests\"", ok: true, why: "It is specific, and someone who wasn't in the room can check it." },
      ],
      recall: [
        {
          id: "sec.build.evidence-kind",
          q: "A supplier shows you a report from a test of its product last spring. What does it prove?",
          a: "The product resisted those people, on that date. Ask who paid and what was off limits. Many versions may have been released since.",
          points: ["Those people, that date", "Ask who paid and what was off limits", "It ages with each release"],
          options: [
            { t: "It resisted those testers on that date", ok: true },
            { t: "The supplier fixes holes quickly", ok: false, why: "That is its track record. Ask how fast the last five were fixed." },
            { t: "The version on sale today has no serious holes", ok: false, why: "The report describes the version that was tested. Many have been released since." },
            { t: "The supplier's staff follow written security rules", ok: false, why: "That is what an audit of the process looks at, not a test of the product." },
          ],
        },
        {
          id: "sec.build.fresh-evidence",
          q: "Which evidence renews itself, so that it still describes the product you ship today? (select all that apply)",
          a: "Tests that run on every change, patch times and restore drills. A report or certificate describes one moment and ages from there.",
          points: ["Tests on every change", "Patch times", "Restore drills"],
          options: [
            { t: "Tests that run on every change", ok: true },
            { t: "An outside report from two years ago", ok: false, why: "It describes the version that was tested. You have released many since." },
            { t: "How long your recent patches took", ok: true },
            { t: "Regular restore drills", ok: true },
            { t: "A certificate on the wall", ok: false, why: "It says little about the version you ship today." },
          ],
        },
        {
          id: "sec.build.who-pays",
          q: "Sellers choose and pay their own testers, and testers compete for sellers. What tends to happen?",
          a: "The easy tester gets the work, and the certificate becomes more of a shield for lawyers than a sign of quality. So read what was checked, not the logo.",
          points: ["The easy tester gets the work", "The certificate means less", "Read what was checked"],
          options: [
            { t: "The strictest tester wins, as its name is worth most", ok: false, why: "The seller wants a pass. A strict tester makes that harder." },
            { t: "Tests get cheaper but stay just as good", ok: false, why: "Competition is for sellers who want a clean result, so quality suffers too." },
            { t: "The easiest tester gets the work", ok: true },
            { t: "Buyers stop asking for certificates", ok: false, why: "Some buyers can't sign without one, so certificates stay a cost of selling." },
          ],
        },
      ],
    },
    "ten-checks-before-launch": {
      attempt: "You launch on Monday. The check \"someone has rebuilt the system from backup\" gets the answer \"we think it would work\". What do you do?",
      attemptOptions: [
        { t: "Count it as a yes, since backups run every night", ok: false, why: "A backup that nobody has restored is a hope. \"We think so\" counts as no." },
        { t: "Launch, and note it down as a risk that someone accepts", ok: false, why: "That is right for many of the checks. This one decides whether you come back." },
        { t: "Launch, and test it within a month", ok: false, why: "If something goes wrong in week one, you find out then whether the backup works." },
        { t: "Delay until someone has done it", ok: true, why: "It is one of three checks worth a delay. It decides whether you come back after a disaster." },
      ],
      recall: [
        {
          id: "sec.build.delay-three",
          q: "Three of the ten checks are worth delaying a launch for if the answer is no. Which ones? (select all that apply)",
          a: "Permission on every object, a second factor on staff logins, and a tested restore. The first two are easy ways in, and the third decides whether you come back.",
          points: ["Permission on every object", "Second factor for staff, no shared accounts", "A tested restore"],
          options: [
            { t: "Customer A can't open customer B's things by changing an id", ok: true },
            { t: "Every known serious hole in a dependency has been fixed", ok: false, why: "Those can be fixed or written down with a reason. It isn't one of the three." },
            { t: "Admin and cloud accounts have a second factor", ok: true },
            { t: "Someone has rebuilt the system from backup and timed it", ok: true },
            { t: "You can say in two sentences what you're protecting", ok: false, why: "It is the first check, but a no here can be written down and fixed." },
          ],
        },
        {
          id: "sec.build.a-no",
          q: "The check on least privilege gets a no: the app's database account can still drop tables. You launch anyway. What must be written down?",
          a: "What could happen, who accepts it, and the date it will be fixed. A no isn't always a reason to stop.",
          points: ["What could happen", "Who accepts it", "The date it will be fixed"],
          options: [
            { t: "What could happen, who accepts it and the fix date", ok: true },
            { t: "Who caused it, and why it was missed", ok: false, why: "That looks back. You need someone who accepts the risk, and an end to it." },
            { t: "That the team discussed it and agreed to go ahead with the launch", ok: false, why: "\"The team\" isn't a name, and there is no date for the fix." },
            { t: "Nothing, as long as a ticket exists", ok: false, why: "A ticket without a name and a date can sit there for years." },
          ],
        },
        {
          id: "sec.build.alert-check",
          q: "What must be true before the check on logs and alerts passes? (select all that apply)",
          a: "When logins, permission changes and exports are recorded somewhere the app can't erase, and a test alert has reached a real person's phone. Someone has watched it work.",
          points: ["Recorded where the app can't erase", "A test alert reached a person", "Watched, not assumed"],
          options: [
            { t: "A test alert has reached a real person's phone", ok: true },
            { t: "The alert rules have been written, and that is enough", ok: false, why: "Rules on paper don't show that a message arrives. Someone must have watched it work." },
            { t: "Logins, permission changes and exports are recorded", ok: true },
            { t: "The app keeps its logs on its own disk, where it can tidy them", ok: false, why: "They must be somewhere the app can't erase." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
