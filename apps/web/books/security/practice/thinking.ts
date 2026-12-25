import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "four-parts-of-every-secure-system": {
      attempt: "A new badge reader guards the server room. A month later the door is propped open, because deliveries come twice a day and one person has a badge. What should you fix first?",
      attemptOptions: [
        { t: "The lock, with a stronger model that people can't prop open so easily", ok: false, why: "The reader and lock work. People would find another way round, because they still need the door open." },
        { t: "How deliveries are handled", ok: true, why: "The people at the door need it open to do their job. Change that need and the lock can do its work." },
        { t: "The policy, by letting anyone into the room", ok: false, why: "The goal was sound. What fought against it was the way deliveries work." },
        { t: "The view of the door, with a camera to show who props it open", ok: false, why: "A camera is easy to show off, but the reason for propping the door would still be there." },
      ],
      recall: [
        {
          id: "sec.think.four-parts",
          q: "\"All admin actions need a second person.\" A test tries to skip the approval screen. Which part is the test?",
          a: "Assurance: how we know it works. The sentence is the policy, the approval screen is the mechanism, and what approvers are judged on is the incentive.",
          points: ["Policy: what we want", "Mechanism: what enforces it", "Assurance: how we know it works", "Incentive: who wants it to work or fail"],
          options: [
            { t: "Policy", ok: false, why: "The policy is the goal: admin actions need a second person." },
            { t: "Mechanism", ok: false, why: "The approval screen is the mechanism. The test checks that it holds." },
            { t: "Assurance", ok: true },
            { t: "Incentive", ok: false, why: "Incentive is about who wants it to work, and who wants to get past it." },
          ],
        },
        {
          id: "sec.think.approver-speed",
          q: "Approvers are judged on how fast they clear requests. The approval screen works and has been tested. What is likely to happen?",
          a: "They approve without reading. The incentive beats the policy, the mechanism and the assurance, so the second person adds little.",
          points: ["Approvals become automatic", "Incentive beats the other three parts", "A better screen won't fix it"],
          options: [
            { t: "They approve without reading", ok: true },
            { t: "The rule holds, because the screen can't be skipped", ok: false, why: "The screen forces a click. It can't force anyone to read." },
            { t: "They refuse more requests, since refusing is the safer choice", ok: false, why: "They are judged on speed, not on safety. Speed rewards saying yes." },
            { t: "The tests start to fail", ok: false, why: "The tests check that the screen can't be skipped. It still can't. The weakness is in the people's incentive." },
          ],
        },
        {
          id: "sec.think.look-good",
          q: "A defence has just failed. What should you do before buying a better mechanism?",
          a: "Ask which of the four parts was missing. It's often policy, assurance or incentive, and then a stronger mechanism changes nothing.",
          points: ["Ask which part was missing", "Often it isn't the mechanism", "Visible measures win money over working ones"],
          options: [
            { t: "Find the person who broke the rule and retrain them", ok: false, why: "That skips the question of why breaking it made sense to them." },
            { t: "Compare products to see which is the strongest on the market", ok: false, why: "That assumes the mechanism was the weak part. It often isn't." },
            { t: "Add a camera", ok: false, why: "That is a measure that looks good. First find out what was missing." },
            { t: "Ask which of the four parts was missing", ok: true },
          ],
        },
      ],
    },
    "three-systems-three-different-threats": {
      attempt: "A bank locks its clerks' screens after two idle minutes, and it works well. A hospital wants to copy the rule to every screen. What do you say?",
      attemptOptions: [
        { t: "Yes, because medical records are at least as private as bank records", ok: false, why: "Privacy matters, but in some rooms not seeing the screen is the greater harm." },
        { t: "Yes, but use one minute", ok: false, why: "That makes the problem worse in a room where a doctor's hands are busy." },
        { t: "Not in operating theatres", ok: true, why: "There, availability can matter more than secrecy. A locked screen in the middle of an operation is dangerous." },
        { t: "No, because hospital staff can be trusted not to look at records", ok: false, why: "Curious colleagues are a likely snoop. The reason to say no is the need to see the screen." },
      ],
      recall: [
        {
          id: "sec.think.what-comes-first",
          q: "Which of these match a system with what it must protect first? (select all that apply)",
          a: "A bank puts the integrity of its books first. A hospital puts availability first, then privacy. A home puts privacy and physical safety first.",
          points: ["Bank: integrity of the books", "Hospital: availability, then privacy", "Home: privacy and physical safety"],
          options: [
            { t: "Bank: the integrity of its books", ok: true },
            { t: "Hospital: secrecy, ahead of everything else", ok: false, why: "Secrecy matters, but a doctor who can't see an X-ray may not be able to operate." },
            { t: "Home: privacy and physical safety", ok: true },
            { t: "Bank: availability, ahead of the books", ok: false, why: "Money must never appear or vanish. The books come first." },
            { t: "Hospital: availability", ok: true },
          ],
        },
        {
          id: "sec.think.bank-staff",
          q: "Why do banks make staff take holidays?",
          a: "A hidden fraud often needs its owner there to keep it hidden. The main threat to the books has long been the bank's own staff, and many old defences are not technical.",
          points: ["Hidden fraud needs its owner present", "Staff are the main threat to the books", "Many bank defences aren't technical"],
          options: [
            { t: "Rested staff make fewer errors when they type in payments", ok: false, why: "That may be true, but the rule is aimed at fraud by staff." },
            { t: "A hidden fraud often needs its owner there", ok: true },
            { t: "Their logins can be changed safely while they are away", ok: false, why: "The point is what comes to light when the person isn't there to cover it." },
            { t: "Outside criminals target staff at work", ok: false, why: "This defence looks inward. Outsiders found it easier to trick customers." },
          ],
        },
        {
          id: "sec.think.wannacry",
          q: "In 2017 several British hospitals shut their networks to stop WannaCry. Why did emergency departments then have to close?",
          a: "X-rays travelled over that network, so doctors couldn't see them. There were plans for losing electricity, but none for losing the network.",
          points: ["X-rays needed the network", "There was a plan for lost electricity", "There was no plan for a lost network"],
          options: [
            { t: "The malware had cut the electricity to the buildings", ok: false, why: "They had plans for losing electricity. It was the network they lost." },
            { t: "Patient records had been published", ok: false, why: "The harm here was to availability, not secrecy." },
            { t: "Police needed the machines as evidence, so nobody could use them", ok: false, why: "The hospitals shut the network themselves, and care depended on it." },
            { t: "X-rays travelled over the network, and there was no plan without it", ok: true },
          ],
        },
      ],
    },
    "words-that-cause-arguments": {
      attempt: "A plugin has full access to your customer table. Nobody on the team has read its code. Is it a trusted part of your system?",
      attemptOptions: [
        { t: "No, not until somebody on the team has read and approved its code", ok: false, why: "Reading the code might show that it deserves reliance. You rely on it already, either way." },
        { t: "Yes, because it can break your security if it fails", ok: true, why: "Trusted describes your design, not the plugin's quality. This is why you want the trusted list to be short." },
        { t: "Yes, because you would only install a plugin that has earned it", ok: false, why: "Trusted is no compliment. A part can be trusted and not deserve it." },
        { t: "No, because it is third-party code", ok: false, why: "Who wrote it doesn't matter. It can hurt you, so it is on the trusted list." },
      ],
      recall: [
        {
          id: "sec.think.trusted-trustworthy",
          q: "What is the difference between trusted and trustworthy?",
          a: "A trusted part can break your security if it fails. A trustworthy part deserves that reliance because it doesn't fail. The first describes your design, the second describes the part.",
          points: ["Trusted: can hurt you if it fails", "Trustworthy: deserves the reliance", "Keep the trusted list short"],
          options: [
            { t: "Trusted means tested by you, trustworthy means tested by someone else", ok: false, why: "Neither word depends on testing. A part nobody has tested can still be trusted." },
            { t: "They mean the same", ok: false, why: "Mixing them up is how long arguments start. One is about reliance, the other about deserving it." },
            { t: "Trusted parts can hurt you, trustworthy ones deserve reliance", ok: true },
            { t: "Trusted is for people such as administrators, trustworthy is for software", ok: false, why: "Both words apply to people, services and code." },
          ],
        },
        {
          id: "sec.think.intact-authentic",
          q: "An attacker records a signed \"release version 41\" order and sends it again a month later. Your tool accepts it. What was missing?",
          a: "A check that the message belongs to now. It was intact, since not a byte had changed. An authentic message also comes from who it claims to and is current.",
          points: ["Not a byte changed, so it's intact", "Authentic also means it belongs to now", "Messages can be made to expire"],
          options: [
            { t: "A check that the order belongs to now", ok: true },
            { t: "A check that nobody had altered the order", ok: false, why: "Nobody had. It passed that check and was still an attack." },
            { t: "Encryption, so the attacker couldn't read which version it named", ok: false, why: "The attacker only had to send it again. Hiding the text doesn't make an old order expire." },
            { t: "A signature", ok: false, why: "It was signed. The signature was real, but old." },
          ],
        },
        {
          id: "sec.think.secrecy-privacy",
          q: "A user's chats with a debt advice service are all encrypted. Which statements are true? (select all that apply)",
          a: "The words are secret, but who talks to whom, when and how often is still visible. That metadata tells a story, so the user has secrecy and can still lose privacy.",
          points: ["Encryption hides the content", "Metadata: who, when, how often", "You can have secrecy and lose privacy"],
          options: [
            { t: "The content is kept secret", ok: true },
            { t: "Privacy is complete, since nobody else can read a word", ok: false, why: "The bare fact that they talk each week still tells a story." },
            { t: "The fact that they talk every week can still show", ok: true },
            { t: "Who, when and how often counts as metadata", ok: true },
            { t: "Stronger encryption of the text would hide the metadata as well", ok: false, why: "Encryption alone doesn't hide who talks to whom, or how often." },
          ],
        },
      ],
    },
    "say-what-you-re-protecting": {
      attempt: "Your team is writing its first security policy for an online tutoring service. Which line belongs in it?",
      attemptOptions: [
        { t: "All data is protected by our firewall and by encryption on every server", ok: false, why: "Those are mechanisms. Nobody can say if they are enough until the goal is written down." },
        { t: "We take the security of pupils and parents very seriously", ok: false, why: "That describes a mood. It can't be broken, so it can't be checked." },
        { t: "Pupil data is safe", ok: false, why: "Safe from whom, and when? A policy line says who may do what, and any limit." },
        { t: "A tutor sees only the pupils they teach, until the term ends", ok: true, why: "It says who may do what, and the limit. It could become a test, and it leaves the mechanism open." },
      ],
      recall: [
        {
          id: "sec.think.policy-lines",
          q: "What makes a good line in a short security policy? (select all that apply)",
          a: "It says who may do what and the limit, it could become a test, and it leaves the mechanism open so you can change the tools without changing the promise.",
          points: ["Says who may do what, and the limit", "Could become a test", "Leaves the mechanism open"],
          options: [
            { t: "It says who may do what, and when", ok: true },
            { t: "It names the product that enforces it", ok: false, why: "Naming a product is a warning sign. The goal should survive a change of tools." },
            { t: "It could be turned into a test", ok: true },
            { t: "It is worded so that nobody could ever be said to break it", ok: false, why: "A line that can't be broken describes a mood, not a goal." },
            { t: "It still holds if you change the database", ok: true },
          ],
        },
        {
          id: "sec.think.policy-first",
          q: "Can a tutor who covers for a sick colleague see that colleague's pupils? Why settle this on paper early?",
          a: "Otherwise the code decides, and you find out later what it happened to choose. Writing the policy brings the arguments forward.",
          points: ["Writing it down brings arguments forward", "Otherwise the code decides by accident", "Someone must own the exceptions"],
          options: [
            { t: "Auditors reject any policy that has exceptions in it", ok: false, why: "Exceptions are normal. What a policy needs is an owner who decides on them." },
            { t: "Otherwise the code decides it by accident", ok: true },
            { t: "The rule can't be changed once the product is live", ok: false, why: "It can be changed. It's just better to argue first than to discover what the code does." },
            { t: "It saves writing a test", ok: false, why: "The opposite. A clear sentence is what lets you write the test." },
          ],
        },
        {
          id: "sec.think.no-owner",
          q: "A draft policy is clear and testable, but nobody is named to decide on exceptions. What goes wrong?",
          a: "Everyone will decide for themselves. A policy with no owner is one of three warning signs, next to naming a product and being impossible to break.",
          points: ["Without an owner, everyone grants exceptions", "Other signs: names a product, can't be broken"],
          options: [
            { t: "No exceptions get made, so the rules are stricter than planned", ok: false, why: "Rare cases still come up. With no owner, whoever is nearby decides." },
            { t: "The lines can no longer be tested", ok: false, why: "They can still be tested. The gap is in who may bend them." },
            { t: "Everyone makes their own exceptions", ok: true },
            { t: "The mechanism has to be chosen before the policy is finished", ok: false, why: "The mechanism can stay open. What's missing is a person who decides." },
          ],
        },
      ],
    },
    "attackers-go-round-not-through": {
      attempt: "Your customer database is strongly encrypted. A nightly job writes a plain copy to shared storage for the analysts. Where should the next week of security work go?",
      attemptOptions: [
        { t: "To the nightly copy", ok: true, why: "An attacker takes the cheapest way in. Nobody will attack the encryption while a plain copy sits beside it." },
        { t: "To stronger encryption on the database, since that holds the original", ok: false, why: "That adds a lock to the best door. The copy next to it is still open." },
        { t: "To a certificate for the encryption library", ok: false, why: "A part can be certified as secure while the whole system is broken." },
        { t: "To the analysts, with training on how sensitive the data is", ok: false, why: "The plain copy would still sit in shared storage for anyone who gets in." },
      ],
      recall: [
        {
          id: "sec.think.easiest-path",
          q: "One door has five locks and the window beside it is open. What does that say about where to spend effort?",
          a: "Move effort from the door to the window. Your security is roughly that of the easiest path, not the strongest wall. You won't close every path, and you shouldn't try.",
          points: ["The easiest path sets your security", "Move effort to the weak spot", "You can't close every path"],
          options: [
            { t: "Keep adding to the door, since that is where attackers expect to get in", ok: false, why: "Attackers have no need to beat your best defence. They need one way in." },
            { t: "Close every possible path before doing anything else", ok: false, why: "You won't manage that and shouldn't try. Look for the lopsided spots." },
            { t: "Average the two", ok: false, why: "Security doesn't average out. An attacker picks the easiest path." },
            { t: "Move it to the window, which costs little", ok: true },
          ],
        },
        {
          id: "sec.think.boundary",
          q: "Where should you draw the boundary of \"the system\" when you look for weak spots?",
          a: "The way the attacker does: software, servers, staff, support desk, suppliers, and customers with their habits. A part can be secure in the narrow sense and broken in the wide one.",
          points: ["Draw it as the attacker does", "Include staff, suppliers and customers", "A secure part can sit in a broken whole"],
          options: [
            { t: "Round the parts your own team has written", ok: false, why: "That leaves out servers, suppliers and people, which an attacker will happily use." },
            { t: "Round the software and servers, since people can't be tested", ok: false, why: "People inside the boundary are often the easiest path." },
            { t: "Round everything the attacker could use, people included", ok: true },
            { t: "Round the parts an auditor has already certified as secure", ok: false, why: "Certified in one sense can still mean broken in the widest one." },
          ],
        },
        {
          id: "sec.think.walk-round",
          q: "You want to protect payroll data. Which questions help you find the ways round your defences? (select all that apply)",
          a: "Ask where else it exists, who can get it by asking, what happens when the normal way fails, and which supplier has it too.",
          points: ["Where else does it exist?", "Who can get it by asking?", "What happens when the normal way fails?", "Which supplier has it?"],
          options: [
            { t: "Which backups, exports and test databases hold a copy?", ok: true },
            { t: "Who would hand it over if asked nicely?", ok: true },
            { t: "How many years would it take to break the encryption?", ok: false, why: "That measures the strongest wall. You are looking for the way round it." },
            { t: "What happens when the normal way in fails, as with a password reset?", ok: true },
            { t: "Which outside companies hold it as well?", ok: true },
          ],
        },
      ],
    },
    "how-to-read-an-attack-story": {
      attempt: "Attackers entered Equifax through one web portal. What did most to turn that into a disaster?",
      attemptOptions: [
        { t: "The skill it took to break through the portal's defences", ok: false, why: "One account is a known bug with a fix available. The other is a default password. Neither needed much skill." },
        { t: "A file of passwords, and nobody noticing", ok: true, why: "The portal gave access to one portal. The password file opened 51 databases, and they were inside for 76 days." },
        { t: "The value of the data to criminals", ok: false, why: "The stolen data never turned up in ordinary crime. What spread the damage was inside the company." },
        { t: "The records being kept in a single database that the portal could reach", ok: false, why: "There were 51 internal databases. A file of readable passwords opened them." },
      ],
      recall: [
        {
          id: "sec.think.five-questions",
          q: "Which questions get the most out of an attack story? (select all that apply)",
          a: "What should have been true, how they got in, what let them go further, why nobody noticed, and what would have been cheap.",
          points: ["What should have been true, and how did they get in?", "What let them go further?", "Why did nobody notice?", "What would have been cheap?"],
          options: [
            { t: "What should have been true?", ok: true },
            { t: "Which employee was to blame?", ok: false, why: "Don't stop at the person. Ask why one lapse could go unseen for so long." },
            { t: "What let them go further?", ok: true },
            { t: "Why did nobody notice?", ok: true },
            { t: "Do we use exactly the same software?", ok: false, why: "Look for the same shape, not the same product. You may not use Struts, but you may have a password file." },
          ],
        },
        {
          id: "sec.think.entry-disagrees",
          q: "Two explanations of how attackers entered Equifax disagree. Why does the lesson survive?",
          a: "Most of the damage came after entry: a password file that opened 51 databases, and 76 days without being noticed. That holds for either way in.",
          points: ["Most damage came after entry", "A password file opened 51 databases", "76 days unnoticed"],
          options: [
            { t: "Both explanations blame the same person for the same mistake", ok: false, why: "One is an unpatched bug and the other a default password. The lesson isn't about a person." },
            { t: "The court settled it", ok: false, why: "The two explanations still disagree. The lesson doesn't need them settled." },
            { t: "Either way in would have been stopped by encrypting the web portal", ok: false, why: "Nothing in the story says so. The point is what happened after they were in." },
            { t: "What came after entry did most of the damage", ok: true },
          ],
        },
        {
          id: "sec.think.past-the-person",
          q: "A report concludes: \"An engineer forgot to install a patch.\" What should you ask next?",
          a: "Why one person's lapse could go unseen for months. Then bring it home: where does the same shape exist in your own system?",
          points: ["The person is where questions start", "Why did the lapse go unseen?", "Where is the same shape in your system?"],
          options: [
            { t: "Why could one lapse go unseen for so long?", ok: true },
            { t: "Has the engineer been replaced by someone more careful?", ok: false, why: "The next person can forget too. Look at what let the lapse go unseen." },
            { t: "Which group was behind the attack, and what did they want?", ok: false, why: "That may be interesting, but it doesn't explain why the gap stayed open." },
            { t: "Nothing, the cause is known", ok: false, why: "\"Someone forgot\" is where the questions start, not where they end." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
