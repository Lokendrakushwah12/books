import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "assume-you-ll-be-breached": {
      attempt: "A haulage firm finds its files locked at 05:05 on a Friday, with a demand for money. When did the attackers most likely get in?",
      attemptOptions: [
        { t: "A few minutes earlier, since the files lock at once", ok: false, why: "Locking is the last step. The copying and deleting come first." },
        { t: "The evening before, after staff had gone home", ok: false, why: "Here they had been inside for days. They needed time to gain rights and copy files." },
        { t: "Many days earlier", ok: true, why: "At this firm it was day 1, and the locking came on day 12. Those days were chances to stop it." },
        { t: "It can't be known, because locked files hide the traces", ok: false, why: "It can often be worked out from sign-in records and copies of the disks." },
      ],
      recall: [
        {
          id: "sec.inc.twice",
          q: "Why do ransomware attackers usually copy your files before locking them?",
          a: "So that they can threaten you twice: pay to get your files back, and pay to keep the copy private. Backups answer only the first threat.",
          points: ["Lock the files", "And threaten to publish the copy", "Backups don't undo a theft"],
          options: [
            { t: "So that they can threaten you twice", ok: true },
            { t: "To prove that they can unlock the files again", ok: false, why: "They don't need a copy of everything for that. The copy is a second threat." },
            { t: "To keep a spare in case the locking damages the files", ok: false, why: "They don't care about your files. The copy is there to press you." },
            { t: "To slow down your network while they work", ok: false, why: "Drawing attention is the last thing they want at that stage." },
          ],
        },
        {
          id: "sec.inc.two-pages",
          q: "What belongs in a two-page incident plan? (select all that apply)",
          a: "Who decides and who stands in, phone numbers on paper, which systems come back first, and who may switch things off without asking.",
          points: ["Who decides, and a stand-in", "Phone numbers on paper", "Which systems come first", "Who may switch things off"],
          options: [
            { t: "Who may switch things off without asking", ok: true },
            { t: "A link to the contact list on the company drive", ok: false, why: "That drive may be locked. The numbers must be on paper." },
            { t: "Which systems must come back first", ok: true },
            { t: "Who decides when the usual person is asleep", ok: true },
            { t: "A step-by-step answer to every kind of attack", ok: false, why: "Nobody reads that at 05:05, and it doesn't fit on two pages." },
          ],
        },
        {
          id: "sec.inc.rehearse",
          q: "You have a written plan and no budget. What is the cheapest way to find its gaps?",
          a: "Put people in a room for an hour, read them the start of an incident, and ask what they'd do. The gaps show up quickly.",
          points: ["An hour in a room", "Read out the start of an incident", "Ask what each would do"],
          options: [
            { t: "Ask each manager to read it and sign", ok: false, why: "People sign without noticing that a phone number or a stand-in is missing." },
            { t: "Wait for a small incident and see how it goes", ok: false, why: "You learn the gaps while they cost you. An hour in a room is cheaper." },
            { t: "Buy a tool that detects more attacks", ok: false, why: "That may help you notice. It says nothing about who does what next." },
            { t: "Talk through a made-up incident for an hour", ok: true },
          ],
        },
      ],
    },
    "notice": {
      attempt: "Antivirus was switched off on a server, and the software emailed a warning. The attack still went on for two more days. What was missing?",
      attemptOptions: [
        { t: "Someone whose job it was to read it", ok: true, why: "It went to a shared inbox with 2,300 unread messages. A signal without a person changes nothing." },
        { t: "A better antivirus product", ok: false, why: "The product did its part and sent the warning." },
        { t: "A longer record of what happened on the server", ok: false, why: "The record and the signal were there. No one saw them." },
        { t: "More warnings, sent to more people", ok: false, why: "The inbox was already full. Few and loud beats many and ignored." },
      ],
      recall: [
        {
          id: "sec.inc.logs-away",
          q: "Why send logs to another system straight away, under a different login?",
          a: "An attacker with administrator rights can delete whatever that server holds, logs included.",
          points: ["An administrator can delete local logs", "Another system", "A different login"],
          options: [
            { t: "An attacker with admin rights can delete the local copy", ok: true },
            { t: "The server runs faster when it writes less to its own disk", ok: false, why: "Speed isn't the point. The point is who can erase them." },
            { t: "Logs on another system can't contain personal data", ok: false, why: "They can, wherever they sit. You still have to protect them." },
            { t: "Alerts can only be sent from a separate system", ok: false, why: "The antivirus sent its warning from the server itself." },
          ],
        },
        {
          id: "sec.inc.rare-signals",
          q: "A small firm can send only a few alerts to a phone. Which are rarely innocent? (select all that apply)",
          a: "A sign-in to an account that should be dead, a new administrator, far more data leaving than usual, protection switched off, and backups deleted.",
          points: ["Dead account used", "New administrator", "Unusual data leaving", "Protection off or backups deleted"],
          options: [
            { t: "Backups were deleted", ok: true },
            { t: "Someone mistyped a password once", ok: false, why: "That happens all day. It would bury the alerts that matter." },
            { t: "A new administrator was created", ok: true },
            { t: "A sign-in to an account that should be dead", ok: true },
            { t: "A member of staff opened an attachment", ok: false, why: "That is ordinary work. Start with events that are rarely innocent." },
          ],
        },
        {
          id: "sec.inc.tripwire",
          q: "You put a file called `payroll-passwords` on a server. It holds nothing real. Why is it useful?",
          a: "It is a tripwire. No honest person has a reason to touch it, so a touch is worth a phone call.",
          points: ["No honest reason to touch it", "So few false alarms", "A touch is worth a phone call"],
          options: [
            { t: "It slows attackers down while they try the false passwords", ok: false, why: "It may waste some time, but its use is the alert." },
            { t: "It shows which staff are too curious", ok: false, why: "It is there to catch intruders. It isn't a test for staff." },
            { t: "Any touch is a strong sign of trouble", ok: true },
            { t: "It hides where the real passwords are kept", ok: false, why: "The real ones are no better protected. You just hear about the visitor." },
          ],
        },
      ],
    },
    "contain-then-clean": {
      attempt: "It is 05:20 and your servers are locked by attackers. Trucks need to leave at 06:00. What comes first?",
      attemptOptions: [
        { t: "Restore the files from backup", ok: false, why: "While the attackers can still get in, whatever you restore they can lock again." },
        { t: "Power off every server", ok: false, why: "Useful evidence lives in memory and is lost at power-off. Pull the network cables and leave them on." },
        { t: "Find out how they got in", ok: false, why: "That comes next. Until they are cut off, the damage can go on while you look." },
        { t: "Cut the network and remote access", ok: true, why: "Contain first, then understand, then clean. The trucks can leave with paper for now." },
      ],
      recall: [
        {
          id: "sec.inc.contain-steps",
          q: "Which belong in the first half hour, while you contain the attack? (select all that apply)",
          a: "Pull the network cables but leave the machines on, turn off remote access, disable every administrator account and make one new one on a clean laptop, and move the conversation to personal phones.",
          points: ["Off the network, power on", "No remote access", "One new admin account, clean laptop", "Talk on personal phones"],
          options: [
            { t: "Turn off remote access for everybody", ok: true },
            { t: "Plan the response by company email, so that there is a record", ok: false, why: "If the attackers are in the email, they can read the plan. Use personal phones." },
            { t: "Disable every administrator account and make one new one", ok: true },
            { t: "Restart the servers to clear the attackers out", ok: false, why: "It loses the evidence in memory, and they can come straight back in." },
          ],
        },
        {
          id: "sec.inc.rebuild",
          q: "An attacker had administrator rights on a server. A scan now finds nothing. What do you do before you reconnect it? (select all that apply)",
          a: "Wipe it and rebuild from a known good installer, because a scan can't show that such a machine is clean. Replace every password, key and token it could have seen, and close the way in before you reconnect anything.",
          points: ["A scan isn't enough", "Wipe and rebuild", "Replace the secrets it saw", "Close the way in"],
          options: [
            { t: "Wipe it and rebuild from a known good installer", ok: true },
            { t: "Run a second scanner, and trust it if both agree", ok: false, why: "Whoever had that level of control may have hidden things from both." },
            { t: "Replace every password, key and token it could have seen", ok: true },
            { t: "Close the way they got in", ok: true },
            { t: "Change its administrator password and leave the rest as it is", ok: false, why: "A hidden task could let them back in without the password." },
          ],
        },
        {
          id: "sec.inc.three-answers",
          q: "Before cleaning, the response team copies the disks. Which three answers are they looking for?",
          a: "How did they get in, how far did they go, and what did they leave behind? Without these you can't close the way in or know what to rebuild.",
          points: ["How they got in", "How far they went", "What they left behind"],
          options: [
            { t: "Who they are, where they live and how much they want", ok: false, why: "That may interest the police. It doesn't tell you what to close or rebuild." },
            { t: "How they got in, how far they went, what they left behind", ok: true },
            { t: "Which employee slipped, when it happened and who knew about it", ok: false, why: "Blame doesn't clean anything. The review comes later, and it doesn't look for a culprit." },
            { t: "Which files are lost, what they cost and who will pay", ok: false, why: "That matters to the insurer, but it won't stop the attackers coming back." },
          ],
        },
      ],
    },
    "backups-that-survive-an-attacker": {
      attempt: "A firm backs up every night to a server in the same office, managed with the same administrator login as everything else. How much does this help against ransomware?",
      attemptOptions: [
        { t: "A lot, since at most one day of work can be lost", ok: false, why: "Only if the backup is still there. The attackers look for it before they lock anything." },
        { t: "Not much, as the attackers can delete it", ok: true, why: "Ransomware looks for backups it can reach and destroys them. The login they stole reaches this one." },
        { t: "A lot, if the backups are encrypted", ok: false, why: "Encryption hides what is in them. It doesn't stop someone from deleting them." },
        { t: "Not much, because nightly is too rare", ok: false, why: "Hourly copies on the same server would be deleted just as easily." },
      ],
      recall: [
        {
          id: "sec.inc.backup-props",
          q: "What must a backup have to survive an attacker? (select all that apply)",
          a: "It is out of reach of everyday administrator logins, unchangeable for longer than an attacker is likely to hide, and tested by restoring it.",
          points: ["Out of reach", "Unchangeable for a set time", "Tested"],
          options: [
            { t: "No everyday administrator login can touch it", ok: true },
            { t: "It can't be changed or deleted for a set time", ok: true },
            { t: "It sits close to the servers, for a quick restore", ok: false, why: "Close often means reachable. A fast restore is no use if the copy is gone." },
            { t: "Someone has practised restoring it", ok: true },
            { t: "Only the newest copy is kept, to limit what can be stolen", ok: false, why: "The attackers may already be in the newest one. You need older copies too." },
          ],
        },
        {
          id: "sec.inc.split-restore",
          q: "Your day 7 copy is recent, but the attackers were already inside. An older one is clean but a week staler. How do you lose the least without bringing the attackers back?",
          a: "Split the problem. Rebuild the systems from fresh installers, and take only the data from day 7, checked before use.",
          points: ["Systems from fresh installers", "Only data from the newer copy", "Check the data before use"],
          options: [
            { t: "Restore everything from day 7 and scan it well", ok: false, why: "That may bring the attackers back with it. A scan can't promise that they are gone." },
            { t: "Restore everything from the older copy", ok: false, why: "That is safe, but it loses a week that you didn't need to lose." },
            { t: "Restore systems from day 7, and data from the older copy", ok: false, why: "That is the wrong way round. The systems are where the attackers hide." },
            { t: "Rebuild the systems fresh, and take only checked data from day 7", ok: true },
          ],
        },
        {
          id: "sec.inc.paying",
          q: "Your backups work, but the attackers also hold a copy of your files and want money. Which are true of paying? (select all that apply)",
          a: "A promise from criminals. It can't un-steal the copy, and it may be illegal in some cases, so ask a lawyer first.",
          points: ["Only a promise", "The copy stays stolen", "It may be illegal: ask a lawyer"],
          options: [
            { t: "It buys only a promise from criminals", ok: true },
            { t: "It gets the copy back, so nobody has to be told", ok: false, why: "You can't un-steal a copy. The data was still taken." },
            { t: "It may be illegal in some cases", ok: true },
            { t: "It is what most victims do", ok: false, why: "In a 2026 report, 69% of ransomware victims didn't pay." },
          ],
        },
      ],
    },
    "tell-people": {
      attempt: "It is the first morning of an attack. Customers ask whether their data was taken, and you don't know yet. What do you say?",
      attemptOptions: [
        { t: "\"No data was taken\", to keep people calm", ok: false, why: "You can't make that claim on day one, and taking it back later costs you more trust." },
        { t: "Nothing until the facts are in", ok: false, why: "Silence gets filled with rumours. Somebody has to speak first." },
        { t: "\"We're still checking whether data was taken\"", ok: true, why: "It is honest, and you won't have to take it back. Say when you'll speak next." },
        { t: "\"Some data was probably taken\", to be on the safe side", ok: false, why: "That is a guess too. Leave guesses out, in either direction." },
      ],
      recall: [
        {
          id: "sec.inc.first-message",
          q: "Which parts belong in a good first message to customers? (select all that apply)",
          a: "What happened, what it means for you, what we're doing, and when you'll hear from us next. Leave out guesses.",
          points: ["What happened", "What it means for you", "What we're doing", "When you'll hear next"],
          options: [
            { t: "What it means for you", ok: true },
            { t: "Who we think is behind it", ok: false, why: "That is a guess, and it doesn't help the reader do anything." },
            { t: "When you'll hear from us next", ok: true },
            { t: "What we're doing", ok: true },
            { t: "A promise that it can't happen again", ok: false, why: "You can't know that. Say what you know and what you don't." },
          ],
        },
        {
          id: "sec.inc.regulator-early",
          q: "You became aware of a serious leak on Friday morning. By Sunday you know some facts, but not all. Under GDPR, what do you do about the regulator?",
          a: "Send what you know now and add the rest later. The notice is due within 72 hours of becoming aware, where feasible.",
          points: ["72 hours from becoming aware", "Send what you know", "Add the rest later"],
          options: [
            { t: "Wait until the report is complete, so that nothing in it has to be corrected", ok: false, why: "The clock runs from when you became aware, not from when you know everything." },
            { t: "Send what you know, and add the rest later", ok: true },
            { t: "Tell the people affected, and let them inform the regulator", ok: false, why: "Telling the regulator is your duty, whoever else you tell." },
            { t: "Wait to see if anyone complains", ok: false, why: "The duty comes from the risk to people, not from complaints." },
          ],
        },
        {
          id: "sec.inc.second-wave",
          q: "News of your incident is out. What second attack should you warn customers about?",
          a: "Criminals send \"new bank details\" in your name. Tell customers that you won't change payment details by email.",
          points: ["Criminals read the news", "False bank details in your name", "Say you won't change them by email"],
          options: [
            { t: "False messages in your name with new bank details", ok: true },
            { t: "The same attackers locking the customers' own files next", ok: false, why: "Possible, but the common follow-up is a false message in your name." },
            { t: "A flood of traffic that takes your website down", ok: false, why: "That would hurt you. The warning is about what customers will receive." },
            { t: "Calls from rivals", ok: false, why: "Rivals may call, but that isn't an attack on your customers' money." },
          ],
        },
      ],
    },
    "learn-without-blame": {
      attempt: "A contractor's old account was used to break in. The IT manager never removed it. What should the review write down as the cause?",
      attemptOptions: [
        { t: "The IT manager forgot, and should be more careful", ok: false, why: "Nothing is different tomorrow. Put someone else in that chair and it happens again." },
        { t: "The contractor's password was too weak", ok: false, why: "It was stolen elsewhere. A strong one would have been stolen just the same." },
        { t: "Nobody told IT when a contractor left", ok: true, why: "It explains why the mistake was so easy to make, and it can be fixed." },
        { t: "Nobody was at fault, so there is nothing to change", ok: false, why: "Blameless doesn't mean without findings. You look for what set people up to fail." },
      ],
      recall: [
        {
          id: "sec.inc.why-blameless",
          q: "Apart from kindness, what does a blameless review gain you?",
          a: "People keep telling you things. If the last honest person was punished, you won't hear about the next near miss.",
          points: ["People keep reporting", "Punish one, and you don't hear the next"],
          options: [
            { t: "The review is over sooner, since nobody argues", ok: false, why: "The quick version is the one that blames someone. This one takes longer." },
            { t: "You hear about the next near miss", ok: true },
            { t: "It protects the firm if someone takes it to court", ok: false, why: "That isn't its aim. The aim is to learn what set people up to fail." },
            { t: "Staff don't have to change the way they work", ok: false, why: "The way of working is just what changes, with a name and a date on each fix." },
          ],
        },
        {
          id: "sec.inc.good-fix",
          q: "Which are good fixes to come out of a review? (select all that apply)",
          a: "Fixes that don't rely on people remembering, each with a name and a date. For example, HR's leaver form switches off accounts the same day, or remote access needs a second factor.",
          points: ["Don't rely on memory", "A name and a date on each", "A short list that gets finished"],
          options: [
            { t: "HR's leaver form switches off accounts the same day", ok: true },
            { t: "Everyone will pay more attention to old accounts", ok: false, why: "That relies on people remembering. Nothing is different tomorrow." },
            { t: "All remote access needs a second factor", ok: true },
            { t: "A list of twenty improvements, to be shared out later", ok: false, why: "Four fixes that get finished beat twenty that don't. Each needs a name and a date now." },
          ],
        },
        {
          id: "sec.inc.review-steps",
          q: "You go through the incident diary in order. What do you ask at each step?",
          a: "What did we know, what would have helped, and what went well?",
          points: ["What did we know?", "What would have helped?", "What went well?"],
          options: [
            { t: "Who was on duty, who was told and who should have acted", ok: false, why: "All three look for a person. Look for what set that person up to fail." },
            { t: "What did it cost, who pays and are we insured", ok: false, why: "Those matter, but they don't show how to do better." },
            { t: "What did we do wrong, and how do we stop doing it", ok: false, why: "It leaves out what people knew at the time, and what went well." },
            { t: "What did we know, what would have helped, what went well", ok: true },
          ],
        },
      ],
    },
    "patch-for-the-life-of-the-product": {
      attempt: "Your dispatch server has a hole that has been public for years. The maker stopped updating it, and you can't replace it this month. What do you do now?",
      attemptOptions: [
        { t: "Accept it, since no patch exists", ok: false, why: "You can still make the hole hard to reach while you plan the replacement." },
        { t: "Let only a few machines reach it, and set a date to replace it", ok: true, why: "The separate network segment buys time. The date stops the stopgap from becoming permanent." },
        { t: "Let only a few machines reach it, and leave it at that", ok: false, why: "Half right. Without a date, a stopgap becomes permanent." },
        { t: "Switch it off today, whatever the business says", ok: false, why: "The firm can't dispatch without it. Cutting down who can reach it lowers the risk meanwhile." },
      ],
      recall: [
        {
          id: "sec.inc.patch-order",
          q: "Ten patches are waiting. In what order do you apply them?",
          a: "By risk, not by order of arrival. First what faces the internet and is already being attacked.",
          points: ["By risk", "Facing the internet and under attack first", "Not in order of arrival"],
          options: [
            { t: "By risk, with exposed systems under attack first", ok: true },
            { t: "Oldest first, so that none of them waits too long", ok: false, why: "The newest one may be the one under attack today." },
            { t: "Easiest first, to shorten the list quickly", ok: false, why: "The list gets shorter while the dangerous one waits." },
            { t: "All ten together, at the end of the month", ok: false, why: "For US federal agencies the worst cases get three days. A month is too long for those." },
          ],
        },
        {
          id: "sec.inc.maker-decides",
          q: "You make software. Which decisions should you take before you sell it? (select all that apply)",
          a: "How people report a hole and who answers, how a fix reaches every copy, how long you'll keep fixing it, stated in public, and what happens at the end.",
          points: ["How to report a hole", "How a fix reaches every copy", "How long you'll fix it, in public", "What happens at the end"],
          options: [
            { t: "How long you'll keep fixing it", ok: true },
            { t: "How a fix reaches copies on customers' machines", ok: true },
            { t: "How to keep the end of support quiet, so that sales don't drop", ok: false, why: "State it in public. Customers need a warning, a way to export data and a safe way to switch off." },
            { t: "How to support every old version for ever", ok: false, why: "Every old version adds to the bill. Keep few versions alive." },
          ],
        },
        {
          id: "sec.inc.emergency-path",
          q: "A serious hole needs a fix out today. Which release path do you use?",
          a: "The same one you use every week, only faster. A special path that nobody has practised can do more harm than the bug.",
          points: ["The usual path, only faster", "An unpractised path is risky"],
          options: [
            { t: "A special emergency path that skips the usual steps", ok: false, why: "Nobody has practised it, so it can do more harm than the bug." },
            { t: "Changes made by hand on each server, as that is quickest", ok: false, why: "That is an unpractised path too, and it is easy to miss a server." },
            { t: "The usual weekly one, only faster", ok: true },
            { t: "The usual one, at its usual time next week", ok: false, why: "The path is right, but this can't wait a week." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
