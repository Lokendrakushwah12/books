import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "mistakes-have-patterns": {
      attempt: "An engineer types a familiar delete command in the wrong window and empties a production table. What would best stop it happening again?",
      attemptOptions: [
        { t: "Training on how to tell the two windows apart", ok: false, why: "She knew the difference. Her hands did something else, and you can't teach someone not to slip." },
        { t: "An \"Are you sure?\" box with an OK button before each delete command", ok: false, why: "Pressing OK is part of the habit, so it gets pressed without thought." },
        { t: "Typing the database's name first", ok: true, why: "It makes the dangerous action feel different from the everyday one, and that breaks the habit." },
        { t: "A written warning to the engineer, so that she takes more care next time", ok: false, why: "It wasn't a lack of care. When a mistake is predictable, fix the design." },
      ],
      recall: [
        {
          id: "sec.people.kinds",
          q: "A developer puts a password in a file as base64 and believes it is encrypted. What kind of mistake is this?",
          a: "A wrong model: the picture of how it works is wrong. A slip is knowing what to do and doing something else. A wrong rule is following a rule that doesn't fit.",
          points: ["Slip: hands do something else", "Wrong rule: the rule doesn't fit here", "Wrong model: the picture is wrong"],
          options: [
            { t: "A slip", ok: false, why: "In a slip you know what to do and your hands do something else. Here the belief is wrong." },
            { t: "A wrong rule", ok: false, why: "That is a rule used where it doesn't fit. Here the idea of what base64 does is wrong." },
            { t: "A wrong model", ok: true },
            { t: "Carelessness", ok: false, why: "The developer acted with care on a false belief. Calling it careless hides the pattern." },
          ],
        },
        {
          id: "sec.people.fix-per-kind",
          q: "Which fixes suit the kind of mistake they are aimed at? (select all that apply)",
          a: "For slips, make the dangerous action feel different. For wrong rules, don't make people judge. For wrong models, change the thing so the simple picture is true.",
          points: ["Slips: make danger feel different", "Wrong rules: take the judging away", "Wrong models: make the simple picture true"],
          options: [
            { t: "People assume new files are private, so make them private", ok: true },
            { t: "People pick the wrong window, so train them to be careful", ok: false, why: "That is a slip. Training hardly helps with slips at all." },
            { t: "People misjudge links, so let a password manager check the address", ok: true },
            { t: "People delete by habit, so make them type the name first", ok: true },
            { t: "People press OK by habit, so ask them to press OK a second time", ok: false, why: "Another OK button joins the habit. It doesn't break it." },
          ],
        },
        {
          id: "sec.people.read-the-end",
          q: "Staff trust a link to `payroll.example.com.staff-login.example.net`. Why does a password manager not fall for it?",
          a: "People read the front and see payroll. The browser cares about the end, which belongs to someone else. A password manager compares the whole address and won't fill in on the wrong site.",
          points: ["People read the front", "The end decides who owns it", "A password manager compares the whole address"],
          options: [
            { t: "It compares the whole address", ok: true },
            { t: "It keeps a list of known fake sites and blocks each one", ok: false, why: "It needs no such list. The address simply isn't the one it saved." },
            { t: "It reads the front of the address more carefully than people do", ok: false, why: "The front looks right. The end shows that it belongs to someone else." },
            { t: "It asks the user first", ok: false, why: "That would hand the judging back to the person. The point is to take it away." },
          ],
        },
      ],
    },
    "how-persuasion-works-on-everyone": {
      attempt: "In 2007, auditors phoned 102 US tax agency staff and asked them to change their password to one the caller chose. How many did?",
      attemptOptions: [
        { t: "2, since staff who handle tax records are trained to refuse", ok: false, why: "Similar tests had been run there in 2001 and 2004, and it still worked on most people." },
        { t: "About 10", ok: false, why: "It was far more. The levers work on ordinary, sensible people." },
        { t: "About 25, mostly new staff who didn't know the rules", ok: false, why: "It was well over half, far too many to put down to new staff." },
        { t: "62", ok: true, why: "More than half. So don't plan around staff being too clever to fall for it." },
      ],
      recall: [
        {
          id: "sec.people.closed-exit",
          q: "An urgent payment request from \"your boss\" ends: \"I can't take calls.\" What does that line do?",
          a: "It closes the exit. It removes the one check that would work, which is to contact the boss another way.",
          points: ["It's called a closed exit", "It removes the check that would work"],
          options: [
            { t: "It shows that the message is real, since bosses do travel a lot", ok: false, why: "Bosses do travel, which is why it sounds normal. It proves nothing." },
            { t: "It removes the one check that would work", ok: true },
            { t: "It makes Sam feel liked, so that refusing would seem rude", ok: false, why: "That is the lever of liking, as in \"you saved us last quarter\"." },
            { t: "Nothing much", ok: false, why: "It may be the most useful line in the message to a fraudster." },
          ],
        },
        {
          id: "sec.people.levers-work",
          q: "Why do authority, hurry and kindness work even on sensible staff?",
          a: "Because they're usually right. Bosses do ask for things and some deadlines are real. Someone who doubted every request would get nothing done.",
          points: ["The levers are usually right", "Doubting everything stops the work"],
          options: [
            { t: "Most staff haven't had enough training to spot them", ok: false, why: "Training isn't the gap. These habits serve people well on most days." },
            { t: "Fraudsters have new tricks that nobody has seen before", ok: false, why: "Salespeople and fraudsters have used these for generations." },
            { t: "Following them is usually the right thing to do", ok: true },
            { t: "Staff don't care", ok: false, why: "Often the opposite. They are trying to help." },
          ],
        },
        {
          id: "sec.people.process-says-no",
          q: "Which measures move the refusal from the person to the process? (select all that apply)",
          a: "Two people for payments to a new account, a rule that nobody ever asks for a password or code, and checking odd requests by calling a number from the staff directory. Leaders must live by them too.",
          points: ["Two people for new accounts", "Nobody asks for passwords or codes", "Call a directory number", "Leaders follow the rule too"],
          options: [
            { t: "Payments to a new account need two people, whoever asks", ok: true },
            { t: "Staff are told to use their judgement with senior people", ok: false, why: "That leaves the refusal with the person, and saying no to a boss is hard." },
            { t: "Nobody at the company ever asks for a login code", ok: true },
            { t: "The chief executive can skip the call-back when time is short", ok: false, why: "Then a fraudster only has to pose as the chief executive in a hurry." },
            { t: "Unusual requests are checked by calling a directory number", ok: true },
          ],
        },
      ],
    },
    "phishing-and-why-training-isn-t-enough": {
      attempt: "You have 2,000 staff, and training is so good that only 1 in 100 falls for a careful fake email. How safe are you?",
      attemptOptions: [
        { t: "Safe, since 99 out of 100 people will spot the message", ok: false, why: "The attacker doesn't need most people. One is enough." },
        { t: "Not safe, because about 20 people would still fall for it", ok: true, why: "1 in 100 of 2,000 is 20, and the attacker needs one." },
        { t: "Safe once a few more rounds of training bring it down to 1 in 200", ok: false, why: "That is still 10 people. The sums don't work however good the training gets." },
        { t: "Safe enough", ok: false, why: "Work out 1 in 100 of 2,000, then ask how many the attacker needs." },
      ],
      recall: [
        {
          id: "sec.people.biggest-gain",
          q: "Which single change does the most against phishing for passwords?",
          a: "Passkeys or security keys, because they won't work on a fake site at all. Six-digit codes can be passed on by a fake page while they're still valid.",
          points: ["Passkeys and security keys fail on fake sites", "Six-digit codes can be passed on", "A stolen password becomes useless"],
          options: [
            { t: "Six-digit login codes, since they expire within a short time", ok: false, why: "Newer fake pages pass the code on while it's still valid." },
            { t: "Teaching staff to look for the padlock", ok: false, why: "That advice ended when fake sites got padlocks." },
            { t: "Longer passwords that are changed on a regular schedule", ok: false, why: "The fake page keeps whatever is typed, long or new." },
            { t: "Login with passkeys or security keys", ok: true },
          ],
        },
        {
          id: "sec.people.report-button",
          q: "Someone clicked a fake link and tells you. Why thank them, and never punish them?",
          a: "The first report lets you pull the message from everyone else's inbox. Punishment teaches people to hide mistakes, and then you find out late.",
          points: ["The first report protects everyone else", "Punishment teaches people to hide", "Training's job is what to report, and how fast"],
          options: [
            { t: "An early report lets you remove the message for everyone else", ok: true },
            { t: "A thank you makes them far less likely to click on the next one", ok: false, why: "It may not. The gain is the report, not a perfect clicker." },
            { t: "Punishing is against the law", ok: false, why: "The reason is practical. Punished people hide their mistakes." },
            { t: "The person who clicked can trace the attacker better than you can", ok: false, why: "They can't. What they can do is tell you quickly." },
          ],
        },
        {
          id: "sec.people.beyond-training",
          q: "Besides safer login, what helps against phishing? (select all that apply)",
          a: "Limit what one click can do, make reporting easy, and stop sending mail that looks like phishing. Rules for spotting fakes wear out, because the attacker reads the same advice.",
          points: ["Limit what one click can do", "Make reporting easy", "Don't send mail that looks like phishing", "Spotting rules wear out"],
          options: [
            { t: "A second person for payments", ok: true },
            { t: "A longer list of signs for staff to look for in each email", ok: false, why: "Each new rule is harder to follow, and the attacker reads the same advice." },
            { t: "Never emailing your own staff \"click here to log in\"", ok: true },
            { t: "One button for reporting a message", ok: true },
          ],
        },
      ],
    },
    "warnings-nobody-reads": {
      attempt: "Your software is certain that a downloaded file is malicious. What should it do?",
      attemptOptions: [
        { t: "Show a warning in red and let the user decide what to do", ok: false, why: "The user knows less than the software does. Even good warnings are ignored by many people." },
        { t: "Ask \"Are you sure?\" twice, so that nobody clicks through by habit", ok: false, why: "A second question gets the same habitual click. And the user has nothing to add." },
        { t: "Block it", ok: true, why: "The software can decide, so it should. Give people a quick way to appeal when it gets one wrong." },
        { t: "Open it, then log the event for the security team to review", ok: false, why: "The harm is done by then. The software already knew the answer." },
      ],
      recall: [
        {
          id: "sec.people.taught-to-ignore",
          q: "For months, 300 staff click through a certificate warning on your wiki each morning. Why is this dangerous?",
          a: "You have taught them that the warning means nothing. On the day it's real, they'll click through that as well. People learn a warning's meaning from what happens after it.",
          points: ["People learn from what follows a warning", "Nothing happens, so they ignore it", "They will ignore the real one too"],
          options: [
            { t: "Every click makes the certificate weaker", ok: false, why: "Clicking changes nothing about the certificate. It changes what people expect." },
            { t: "They will click through the real one too", ok: true },
            { t: "Attackers can count the clicks and learn how many staff you have", ok: false, why: "That isn't the trouble. The trouble is what the staff have learned." },
            { t: "The browser will stop showing the warning after a few months", ok: false, why: "It keeps showing. People stop paying attention to it." },
          ],
        },
        {
          id: "sec.people.when-to-ask",
          q: "When is it right to show a person a security question?",
          a: "Only when they know something the software doesn't, such as whether they meant to share a folder outside the company. If the software can decide, let it. If you can make it undoable, do that.",
          points: ["Can the software decide?", "Can it be undone instead?", "Ask only if the person knows something you don't"],
          options: [
            { t: "Whenever the action could be harmful, to be on the safe side", ok: false, why: "Warnings on everything teach people to ignore them all." },
            { t: "When a certificate chain can't be checked, since the user knows the site", ok: false, why: "People can't know whether a certificate chain is valid." },
            { t: "Never", ok: false, why: "Sometimes only the person knows, such as whether they meant to share something." },
            { t: "When they know something the software doesn't", ok: true },
          ],
        },
        {
          id: "sec.people.exact-warning",
          q: "What makes a warning worth showing? (select all that apply)",
          a: "It says what will happen and to what, and makes the safe choice the easy one to see. Simpler text and a prominent safe option raised heeding from about a third to about half, so half still went ahead.",
          points: ["Says what will happen, to what", "Safe choice easy to see", "About half obeyed, so still not enough for certain danger"],
          options: [
            { t: "It says exactly what will happen, and to what", ok: true },
            { t: "It says there may be a security risk", ok: false, why: "That is vague. People can't tell what would happen, or to what." },
            { t: "The safe choice is the easy one to see", ok: true },
            { t: "The buttons say OK and Cancel, because people know those words", ok: false, why: "Better buttons name the choice, such as \"Keep it private\"." },
          ],
        },
      ],
    },
    "safe-defaults-beat-good-advice": {
      attempt: "You add \"Require a second step at login\" as a setting, with a help page, an email and a banner. A year later, how many customers use it?",
      attemptOptions: [
        { t: "Most of them, because the email and banner explained why it matters", ok: false, why: "Most people keep what they're given. Advice moves far fewer than you would hope." },
        { t: "Nearly all the large ones", ok: false, why: "Nothing suggests size decides it. Most customers haven't touched the setting." },
        { t: "About half, split between the careful and the careless ones", ok: false, why: "It isn't about being careful. People assume someone sensible chose the default." },
        { t: "A minority, since most never touch it", ok: true, why: "Most people never touch a setting. Switch it on by default and most leave it on for the same reason." },
      ],
      recall: [
        {
          id: "sec.people.keep-default",
          q: "Why does the person who picks a default have so much power?",
          a: "Most people keep what they're given. They assume someone sensible chose it and have other work to do, so the default makes the decision for nearly everyone.",
          points: ["Most people keep the default", "They assume it was chosen sensibly", "So it decides for nearly everyone"],
          options: [
            { t: "Defaults can't be changed later without breaking the product", ok: false, why: "They can be changed. Existing customers just need notice first." },
            { t: "Most people keep what they're given", ok: true },
            { t: "People read the default as an order from the company", ok: false, why: "They assume someone sensible chose it. They don't see it as an order." },
            { t: "Settings are hidden", ok: false, why: "Even with a help page, an email and a banner, most people don't change them." },
          ],
        },
        {
          id: "sec.people.safe-defaults",
          q: "Which are safe defaults? (select all that apply)",
          a: "File storage starts private, an API key does one job and expires in 90 days, new team members can read and ask for more, and updates install themselves.",
          points: ["Private storage", "Narrow keys that expire", "Read first, ask for more", "Updates without a decision"],
          options: [
            { t: "An API key that does one job and expires in 90 days", ok: true },
            { t: "A shared link that opens for anyone who has it", ok: false, why: "That is the easy default. The safe one is people in this company." },
            { t: "New team members who can read, and ask for more", ok: true },
            { t: "Updates that install by themselves", ok: true },
            { t: "A reminder to update, with a button to put it off until later", ok: false, why: "In one study about a third still ignored reminders. Updates that need no decision do better." },
          ],
        },
        {
          id: "sec.people.rule-budget",
          q: "Your staff already follow nine small security rules. You want to add an important tenth. What should you do first?",
          a: "Look for one to remove. People will put up with a limited amount of security effort that doesn't help them do their job. Spend it on small nuisances and none is left for what matters.",
          points: ["People have a budget for rules", "Small nuisances use it up", "Remove one before adding one"],
          options: [
            { t: "Look for a rule to remove", ok: true },
            { t: "Explain the reason for all ten in a longer training course", ok: false, why: "That uses up more of the same limited patience." },
            { t: "Add it with a penalty, so that people take it seriously", ok: false, why: "A penalty doesn't make more room. People will find ways round." },
            { t: "Just add it", ok: false, why: "The budget may be spent already, and then the important rule gets ignored." },
          ],
        },
      ],
    },
    "calls-texts-and-fake-voices": {
      attempt: "\"It's Dan from sales, I've lost my phone, please reset my login.\" It sounds like Dan and he knows his manager's name. What should the help desk do?",
      attemptOptions: [
        { t: "Ask more questions about his team until they are sure that it's him", ok: false, why: "You can't judge whether the call is real. Facts like the manager's name are on the website." },
        { t: "Reset it, because they know his voice", ok: false, why: "A short clip is enough to clone a voice. A voice is no longer evidence." },
        { t: "Have his manager confirm in person", ok: true, why: "That is a route they already had. It doesn't depend on anything the caller says." },
        { t: "Call him back on the number that shows on the screen", ok: false, why: "The number on the screen can be faked. Use a number you already had." },
      ],
      recall: [
        {
          id: "sec.people.own-route",
          q: "Which count as checking by another route? (select all that apply)",
          a: "A route you already had: the number in the staff directory, a video call you start, their manager, or the contact in the existing contract. A number from the caller or from the email doesn't count.",
          points: ["Use a route you already had", "Directory number, manager, contract contact", "Not a number the caller or email gives"],
          options: [
            { t: "The number in the staff directory", ok: true },
            { t: "A mobile number the caller gives you, if a colleague answers", ok: false, why: "The caller chose that number, so the caller may have chosen who answers." },
            { t: "A video call that you start", ok: true },
            { t: "The contact named in the existing contract", ok: true },
            { t: "The phone number in the email that came with the call", ok: false, why: "The same person may have sent both. It isn't a route you already had." },
          ],
        },
        {
          id: "sec.people.no-evidence",
          q: "A caller has the right voice, the right number on the screen and the right manager's name. What does this prove?",
          a: "Nothing. A voice can be cloned from a short clip, the number can be faked, and the manager's name is on the company website. End the call and use your own route.",
          points: ["Voices can be cloned", "Numbers can be faked", "Names are public", "End the call and check"],
          options: [
            { t: "That it's him, since no attacker would get all three right", ok: false, why: "Each one is easy to fake or look up, so having all three adds little." },
            { t: "That he works at the company, though maybe not in that role", ok: false, why: "An outsider can get all three without working there." },
            { t: "That the call came from his phone", ok: false, why: "The number on the screen can be faked." },
            { t: "Nothing, as each can be faked or looked up", ok: true },
          ],
        },
        {
          id: "sec.people.customer-checks-you",
          q: "Your support team phones customers and asks for a date of birth \"for security\". What is a better way?",
          a: "Let the customer check you: show a message inside the app during the call, or invite them to ring the published number. Asking for details teaches them to answer the next caller too.",
          points: ["Asking trains customers to be fooled", "Show a message in the app", "Or let them ring the published number"],
          options: [
            { t: "Ask for the last digits of their card as well as the birth date", ok: false, why: "That teaches them to give even more to the next caller." },
            { t: "Show a message in the app during the call", ok: true },
            { t: "Give your staff number", ok: false, why: "The customer has no way to check it. Any caller can make one up." },
            { t: "Tell them a number to call back on, and wait for the call", ok: false, why: "A fraudster would do the same. They should ring the published number." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
