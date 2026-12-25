import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "subjects-objects-rights": {
      attempt: "Priya in finance must be able to change invoices. An issued invoice should never be edited, only cancelled by a second entry. What access should she get?",
      attemptOptions: [
        { t: "Write access to the invoice table, with training on the rule", ok: false, why: "Training is a hope, not a control. With write access she can still edit an issued invoice by mistake." },
        { t: "Read access only, with a manager making every change", ok: false, why: "Creating invoices is her job. This stops the job and moves the same risk to someone else." },
        { t: "The right to run the invoicing program, but not to write to the table", ok: true, why: "The program holds write access and enforces the rule. She changes data only in the ways it allows." },
        { t: "Write access, plus a log of every edit she makes", ok: false, why: "A log tells you afterwards. The issued invoice has already been changed." },
      ],
      recall: [
        {
          id: "sec.access.matrix-parts",
          q: "A nightly job reads invoices and emails reminders. In the access matrix, what is the job?",
          a: "It is a subject. A subject is whoever is asking, and that can be a person or a program. The invoice is the object and reading is the right.",
          points: ["Subject: who is asking, person or program", "Object: what they want to touch", "Right: what they want to do to it"],
          options: [
            { t: "An object, because people set it up and schedule it", ok: false, why: "The object is what gets touched. Here that is the invoice. The job does the asking." },
            { t: "A subject, because it is the one asking for something", ok: true },
            { t: "A right, because sending reminders is an action", ok: false, why: "The right is what may be done to the object, such as read. The job is who does it." },
            { t: "Nothing, because the matrix covers only people", ok: false, why: "Programs ask for things too. Leave them out and nobody has decided what they may do." },
          ],
        },
        {
          id: "sec.access.deny-default",
          q: "Somebody forgets to write a rule for a new API route. Why is it better if an empty cell means \"no\"?",
          a: "Under deny by default, a forgotten rule makes someone complain, so you hear about it. Under the opposite default, a forgotten rule lets someone in and nobody tells you.",
          points: ["Empty means refuse", "A forgotten rule causes a complaint", "The opposite default fails silently"],
          options: [
            { t: "Because refusing is faster than searching for a rule", ok: false, why: "Speed isn't the reason. It is about which kind of mistake you find out about." },
            { t: "Because people then stop forgetting to write rules", ok: false, why: "They will still forget. The default decides what happens when they do." },
            { t: "Because attackers can't find a route that has no rule", ok: false, why: "They can find it. What matters is that it refuses them." },
            { t: "Because the mistake then shows up as a complaint you hear", ok: true },
          ],
        },
        {
          id: "sec.access.audit-log",
          q: "Your administrators can edit the audit log. What is wrong, and what fixes it?",
          a: "A log an administrator can edit proves nothing about what that administrator did. Send it to a separate machine they don't run.",
          points: ["An editable log proves nothing about its editor", "Send it to a machine they don't run"],
          options: [
            { t: "It proves nothing about them, so send it to a machine they don't run", ok: true },
            { t: "It may grow too large, so let them delete only the entries older than a year", ok: false, why: "Size isn't the problem. They could still remove the traces of what they did." },
            { t: "Nothing, because administrators need full access to do their job", ok: false, why: "Their job doesn't include rewriting the record of their own actions." },
            { t: "They may edit by mistake, so ask for a second click before saving", ok: false, why: "A second click doesn't stop someone who wants to hide something." },
          ],
        },
      ],
    },
    "lists-on-the-object-or-keys-in-the-hand": {
      attempt: "Your web app puts a user's roles in a signed token that lasts an hour. You remove Tom's admin role now. When does he lose it?",
      attemptOptions: [
        { t: "At once, because the database is the source of truth", ok: false, why: "The app trusts the token and doesn't ask the database. The token still says admin." },
        { t: "On his next request, when the signature is checked", ok: false, why: "The signature is still valid. It proves the token is genuine, not that the role is current." },
        { t: "When the token expires, up to an hour later", ok: true, why: "The token is a key in his hand. It goes on working until it runs out." },
        { t: "Never, until he chooses to sign out and in again", ok: false, why: "The token has an end time. It stops working then, whatever he does." },
      ],
      recall: [
        {
          id: "sec.access.acl-easy",
          q: "Every file keeps a list of who may use it. Which questions or tasks are easy? (select all that apply)",
          a: "With lists on the object, it is easy to see who can open one thing, and removing someone works at the next check. Finding everything one person can open means searching every list.",
          points: ["Who can open this: read one list", "Take back access: works at the next check", "What can one person open: search every list"],
          options: [
            { t: "Finding who can open the payroll file", ok: true },
            { t: "Finding everything Tom can open", ok: false, why: "His name could be on any list, so you have to search them all." },
            { t: "Taking Tom's access to one file away now", ok: true },
            { t: "Letting Tom lend his access without changing the list", ok: false, why: "With lists, lending means changing the list. Passing on a key belongs to the other design." },
          ],
        },
        {
          id: "sec.access.capability",
          q: "Which of these work as a capability, a key in the hand? (select all that apply)",
          a: "A capability proves by itself what the holder may do. A signed link, a file descriptor and a hotel key card all work this way. An owner, group and everyone rule on a file is an access control list.",
          points: ["The door checks the key, not the name", "Signed links and file descriptors are keys", "Rights stored with the file are a list"],
          options: [
            { t: "A signed download link that works for ten minutes", ok: true },
            { t: "A Linux file's rights for owner, group and everyone else", ok: false, why: "Those are stored with the object. That is an access control list." },
            { t: "A file descriptor that Linux hands to your program", ok: true },
            { t: "A hotel key card", ok: true },
            { t: "A guest list that the door staff look your name up in", ok: false, why: "Looking up a name on a list at the door is the other design." },
          ],
        },
        {
          id: "sec.access.fresh-check",
          q: "You use short-lived tokens. Which request should still get a fresh check against the database?",
          a: "Anything that moves money, deletes data or changes permissions deserves a fresh check. For ordinary reads, a short-lived token is a good default.",
          points: ["Tokens lag behind changes", "Ordinary reads can trust a short token", "Money, deletes and permission changes get a fresh check"],
          options: [
            { t: "Loading the list of help articles", ok: false, why: "This is an ordinary read. A short-lived token is enough." },
            { t: "Giving another user admin rights", ok: true },
            { t: "Opening your own profile page", ok: false, why: "Another ordinary read. A slightly old token does little harm here." },
            { t: "None, because a signed token can't be wrong", ok: false, why: "The signature can be right while the role inside is out of date." },
          ],
        },
      ],
    },
    "roles-and-groups-at-scale": {
      attempt: "Asha joins support. Tom does the same job, so someone copies Tom's permissions to her. What is most likely to go wrong?",
      attemptOptions: [
        { t: "She gets rights that Tom kept from an older job", ok: true, why: "Tom spent two years in finance and kept those rights. Now Asha can approve refunds, and nobody decided that." },
        { t: "The log can no longer tell her actions from Tom's", ok: false, why: "She has her own account. Only the list of rights was copied." },
        { t: "She gets too few rights to do her job", ok: false, why: "Rights copy perfectly well. The trouble is that too many come along." },
        { t: "Nothing, because two people in one job need the same rights", ok: false, why: "They need the same rights for the job. Tom also holds rights from a job he left." },
      ],
      recall: [
        {
          id: "sec.access.role-vs-group",
          q: "The on-call duty moves to a new engineer each week. Why model it as a role and not a group?",
          a: "A role is a set of rights someone takes up and puts down, and the log shows who held it at any moment. A group is a list of people, and people tend to be added and never removed.",
          points: ["Group: a list of people", "Role: a set of rights, often held for a time", "The log shows who held the role when"],
          options: [
            { t: "Because a group can't be given any rights at all", ok: false, why: "Groups can have rights. The trouble is that people join and never leave." },
            { t: "Because a role lets many more people hold the duty at once", ok: false, why: "A group can hold many people too. What you want is one holder, for a time, on record." },
            { t: "Because a role is taken up, put down and logged", ok: true },
            { t: "Because roles expire after a week", ok: false, why: "Roles don't expire on their own. Someone puts them down, and the log shows it." },
          ],
        },
        {
          id: "sec.access.role-plus-relationship",
          q: "Support staff should read only the record of the customer they are helping. What do you check?",
          a: "Check both the role and the relationship. The role says what kind of thing the person may do. The relationship says to which records.",
          points: ["Role: the kind of thing you may do", "Relationship: which records", "Check both, in one shared place"],
          options: [
            { t: "The support role, since that is what support is for", ok: false, why: "That opens every customer's record. The role alone is too coarse." },
            { t: "The support role, and a link between them and this record", ok: true },
            { t: "A separate role for each customer, given out as needed", ok: false, why: "This is how you get more roles than people." },
            { t: "Only that the ticket exists and is still open", ok: false, why: "That says nothing about who is asking." },
          ],
        },
        {
          id: "sec.access.role-smells",
          q: "You review an old permission system. Which signs point to trouble? (select all that apply)",
          a: "Rights pile up when people change teams, roles multiply when each exception gets its own, and roles can be too coarse. A shared check that every route calls is a good sign.",
          points: ["Old rights kept after a move", "Roles with one member", "Roles that are too coarse"],
          options: [
            { t: "Many roles have a single member", ok: true },
            { t: "People with the longest service have the widest access", ok: true },
            { t: "Every route calls the same shared check", ok: false, why: "That is what you want. One place is harder to forget." },
            { t: "A few dozen roles cover most of the staff", ok: false, why: "That matches how work is organised. Most people fall into a few dozen kinds of job." },
          ],
        },
      ],
    },
    "least-privilege-and-the-confused-deputy": {
      attempt: "A reporting service only reads orders, but it connects to the database as the owner. You switch it to a read-only account limited to two tables. What does that change?",
      attemptOptions: [
        { t: "It prevents bugs in the service's search box", ok: false, why: "The bug is in the code and is still there. The account decides how much harm it does." },
        { t: "Very little, because an attacker can still get in", ok: false, why: "It changes a lot. Leaking some orders is far better than losing every table." },
        { t: "It limits how much harm a bug in the service can do", ok: true, why: "The same mistake now leaks some orders and destroys nothing." },
        { t: "It hides the other tables, so attackers don't look for them", ok: false, why: "Hiding isn't the point. The account has no right to those tables even if someone knows their names." },
      ],
      recall: [
        {
          id: "sec.access.confused-deputy",
          q: "An export service may write anywhere on disk. A user asks it to save a report under the billing log's name, and it does. What went wrong?",
          a: "This is a confused deputy. The service acted for the user but used its own rights, and never asked whether that user could write there.",
          points: ["A program acts for someone", "It uses its own rights, not theirs", "It never asks whose request this is"],
          options: [
            { t: "The user broke into the service and took over its account", ok: false, why: "Nobody broke in. The service did exactly what it was asked." },
            { t: "The service used its own rights to carry out the user's request", ok: true },
            { t: "The billing log should have been encrypted, so nobody could change it", ok: false, why: "Encryption hides contents. The service could still overwrite the file." },
            { t: "The user held more rights on the disk than the job needed", ok: false, why: "The user couldn't touch that file at all. The service could." },
          ],
        },
        {
          id: "sec.access.deputy-fixes",
          q: "What is the best fix for a service that saves files on behalf of users?",
          a: "Best is to carry the caller's right along, such as a key that works only for their own folder. Next is to check as the caller. Last is to shrink what the service itself can reach.",
          points: ["Best: carry the caller's right", "Next: check as the caller", "Then: shrink the deputy"],
          options: [
            { t: "Refuse any file name that contains the word \"billing\"", ok: false, why: "That names one bad case. The service can still write over everything else." },
            { t: "Have the service ask itself whether it may write to that path", ok: false, why: "It may write anywhere, so the answer is always yes. Ask about the user." },
            { t: "Record each write, so that damage can be undone later", ok: false, why: "Useful afterwards, but the user still reaches files they shouldn't." },
            { t: "The user passes a key that works only for their folder", ok: true },
          ],
        },
        {
          id: "sec.access.narrow-rights-cost",
          q: "Narrowing rights keeps breaking releases, and people grant everything \"for now\". Which steps does the chapter suggest? (select all that apply)",
          a: "Start with what matters most, which is production databases, cloud keys and build systems. For rare jobs, grant access for an hour and let it lapse.",
          points: ["Start with the most valuable things", "Short grants for rare jobs", "Avoid wide grants that stay"],
          options: [
            { t: "Begin with production databases, cloud keys and build systems", ok: true },
            { t: "Narrow every right in the company in one release", ok: false, why: "Narrow rights break things. Doing it all at once invites a rush to grant everything back." },
            { t: "For rare jobs, grant access for an hour and let it lapse", ok: true },
            { t: "Keep the owner account in place until the bugs are fixed", ok: false, why: "You don't know about the next bug. The narrow account is what limits it." },
          ],
        },
      ],
    },
    "isolation-users-containers-virtual-machines-sand": {
      attempt: "Customers can upload small scripts that your servers run. Where should strangers' scripts run?",
      attemptOptions: [
        { t: "In a container, since it has its own files and network", ok: false, why: "It still shares the kernel. One kernel bug can open every container on the machine." },
        { t: "In a virtual machine, apart from your other work", ok: true, why: "It has its own operating system, so it shares much less with your other work." },
        { t: "In your app, after a scan for dangerous commands", ok: false, why: "A scan has to guess every trick. The script would run with everything your app can reach." },
        { t: "Under a separate user account on the web server", ok: false, why: "The whole operating system is still shared. That is the weakest wall here." },
      ],
      recall: [
        {
          id: "sec.access.shared-kernel",
          q: "Two containers run on one machine. What do they still share, and why does it matter?",
          a: "They share the kernel. A bug in the kernel can open every container on the machine. A wall is only as strong as what both sides share.",
          points: ["Containers share the kernel", "A kernel bug reaches every neighbour", "Judge a wall by what is still shared"],
          options: [
            { t: "Their files, so one can read whatever the other saves", ok: false, why: "Each container has its own view of files. The shared part sits lower down." },
            { t: "Only the network cable, so nothing on the machine is at risk", ok: false, why: "That describes separate machines. Containers share much more." },
            { t: "The kernel, so one bug there can open both", ok: true },
            { t: "Nothing, because each one has a whole operating system", ok: false, why: "That describes a virtual machine. Containers run on one operating system." },
          ],
        },
        {
          id: "sec.access.settings-first",
          q: "You run a service in a container. Which settings weaken the box? (select all that apply)",
          a: "Settings usually fail before the wall does. Don't run as root, don't mount the host's files, and limit where the code can connect. A box that holds your cloud key and an open network isn't a box.",
          points: ["Don't run as root", "Don't mount the host's files", "Limit outgoing connections and keys inside"],
          options: [
            { t: "It runs as root", ok: true },
            { t: "It can connect to one named service and nothing else", ok: false, why: "Limiting where the code can connect makes the box stronger." },
            { t: "The host's files are mounted inside", ok: true },
            { t: "It holds your cloud key and can reach any address", ok: true },
            { t: "It has a short list of what it may ask for", ok: false, why: "That is what a sandbox does. It narrows what the code can reach." },
          ],
        },
      ],
    },
    "information-that-must-only-flow-one-way": {
      attempt: "A developer who may read production copies the customer database to a test server that forty people can read. No permission check failed. What went wrong?",
      attemptOptions: [
        { t: "The developer should never have had access to production", ok: false, why: "They were allowed to read it. The harm came from where the data went next." },
        { t: "Nothing, because everyone who touched it was allowed to", ok: false, why: "Each step was allowed, yet customer data is now open to forty people." },
        { t: "The test server needed a stronger password on it", ok: false, why: "The forty people have real access. A stronger password still lets them in." },
        { t: "Guarded data was moved to a much less guarded place", ok: true, why: "The flow was wrong. Checks on each step don't see where the data ends up." },
      ],
      recall: [
        {
          id: "sec.access.blp-write-down",
          q: "A hostile program runs for someone cleared for Secret. Which Bell-LaPadula rule stops it copying a Secret paper into an ordinary file?",
          a: "Don't write below your level. The system enforces it, not the user, so it holds even when the program is hostile.",
          points: ["Don't read above your level", "Don't write below your level", "The system enforces it, not the user"],
          options: [
            { t: "Don't write below your level", ok: true },
            { t: "Don't read above your level", ok: false, why: "The person may read Secret, so this rule lets the program read it. The copy is the problem." },
            { t: "Don't take input from less trusted things", ok: false, why: "That is Biba, which protects correctness and not secrecy." },
            { t: "Don't share files unless their owner has agreed", ok: false, why: "That is owners deciding, called discretionary control. A hostile program could act as the owner." },
          ],
        },
        {
          id: "sec.access.biba",
          q: "Which rules protect correctness, so that nothing flows from low trust to high? (select all that apply)",
          a: "Biba says trusted things mustn't take input from less trusted ones. A stranger's pull request can't change the release build, and a public status page can't restart a server. Keeping production data out of test protects secrecy instead.",
          points: ["Correctness: nothing flows from low to high", "Secrecy: nothing flows from high to low", "Biba turns the Bell-LaPadula rules over"],
          options: [
            { t: "A stranger's pull request can't change the release build", ok: true },
            { t: "Production data stays out of the test server", ok: false, why: "That stops data going from high to low. It protects secrecy." },
            { t: "A public status page can't restart a server", ok: true },
            { t: "A Secret report can't be copied into an ordinary file", ok: false, why: "That is secrecy again. Nothing flows down." },
          ],
        },
        {
          id: "sec.access.flow-in-practice",
          q: "You can't afford a pure one-way system. A copy from production to test must stay. What do you do?",
          a: "Borrow the idea and not the machinery. Draw the levels and an arrow for every copy, then put one small, reviewed step on each arrow you must keep, such as a job that strips personal details.",
          points: ["Draw levels and arrows", "Look for arrows going the wrong way", "One small reviewed step on each arrow you keep"],
          options: [
            { t: "Give test the same access rules and staff as production", ok: false, why: "That raises test to the top level. Then the people who need test can't use it." },
            { t: "Ask developers to delete the copy when they are done", ok: false, why: "That rests on memory. The data is open to everyone on the test server until then." },
            { t: "Put one small, reviewed step on it that strips personal details", ok: true },
            { t: "Allow it, since each developer already has permission to read production", ok: false, why: "That is how the problem began. The readers of the copy are different people." },
          ],
        },
      ],
    },
    "separate-compartments": {
      attempt: "One patient file holds appointment times and a therapist's notes. The front desk must change appointments but never see the notes. What is the right fix?",
      attemptOptions: [
        { t: "Create a more careful role for the front desk staff", ok: false, why: "The role gives access to the file, and the notes are in the file. The record is drawn wrongly." },
        { t: "Split it into two records with separate access", ok: true, why: "The two facts have different audiences, so they belong in different records." },
        { t: "Log every time the front desk opens the file", ok: false, why: "They must open it to do their job. The log would only record that they could see the notes." },
        { t: "Let the therapist handle all changes to appointments", ok: false, why: "This moves the work to the wrong person. The front desk still has a real job to do." },
      ],
      recall: [
        {
          id: "sec.access.chinese-wall",
          q: "A designer may join either of two rival accounts, but after seeing one plan may not see the other. Why can't a plain role express this?",
          a: "This is a Chinese Wall rule, and access depends on history. You need to store who has seen what, and decide when that expires.",
          points: ["Access depends on what you did before", "A role doesn't know the past", "Store who has seen what, with an expiry"],
          options: [
            { t: "Because a role can never cover two customer accounts", ok: false, why: "A role can cover two accounts. It can't change based on what someone has seen." },
            { t: "Because the two customers sit at different levels of secrecy", ok: false, why: "They are equally important. This secret goes sideways, not up and down." },
            { t: "Because the designer would need two separate logins", ok: false, why: "Two logins don't help. The same person would still see both plans." },
            { t: "Because access depends on what they have already seen", ok: true },
          ],
        },
        {
          id: "sec.access.walls-vs-sharing",
          q: "Hospital staff need records quickly, and some of them may abuse that. Which measures make a workable middle? (select all that apply)",
          a: "Make the everyday case easy by showing people the records they're linked to. Allow an emergency override with a reason, and tell the record's owner. Watch for volume, and remember that administrators sit above every wall.",
          points: ["Easy access to linked records", "Emergency override with a reason and a notice", "Watch volume", "Remember administrators"],
          options: [
            { t: "People see the records they are linked to", ok: true },
            { t: "An override asks for a reason and tells the record's owner", ok: true },
            { t: "One person opening 500 records in a day raises a question", ok: true },
            { t: "Administrators are left out, since they are trusted", ok: false, why: "They sit above every wall. Edward Snowden was a system administrator." },
            { t: "All walls come down, so that no clue is ever missed", ok: false, why: "That was tried after 2001, and a system administrator could then collect files from many compartments." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
