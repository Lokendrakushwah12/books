import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "know-who-before-you-choose-how": {
      attempt: "A recipe site and a helpline for people leaving violent homes each have one week for security. Should they do the same work?",
      attemptOptions: [
        { t: "Yes, since both face the same automated login attacks from the internet", ok: false, why: "Both do face those. The helpline also has a specific person looking for a specific caller." },
        { t: "Yes, because good security advice is the same for everyone", ok: false, why: "A week spent on one opponent is a week not spent on another. The choice depends on who you expect." },
        { t: "No, they expect different people", ok: true, why: "The helpline faces someone who wants one caller and may know her birthday and old password. That calls for different work." },
        { t: "No, because a recipe site has nothing worth protecting", ok: false, why: "Programs try stolen passwords on every login page they find, recipes or not." },
      ],
      recall: [
        {
          id: "sec.opp.threat-model",
          q: "Which questions fill in a threat model? (select all that apply)",
          a: "What they want, what they can do, what they will spend, and whether they need you in particular.",
          points: ["What do they want?", "What can they do?", "What will they spend?", "Do they need you in particular?"],
          options: [
            { t: "What do they want?", ok: true },
            { t: "Which security product stops them?", ok: false, why: "That is the how. Decide who you face before you decide how." },
            { t: "What will they spend?", ok: true },
            { t: "Do they need you in particular?", ok: true },
            { t: "How can we stop every one of them?", ok: false, why: "Nobody can stop everybody. The model is there to help you choose." },
          ],
        },
        {
          id: "sec.opp.any-or-you",
          q: "One attacker wants any victim. Another wants you in particular. What extra do you need against the second?",
          a: "You need to notice them and recover, because they come back and sooner or later get somewhere. Against the first kind, doing the basics well goes a long way.",
          points: ["Any victim: the basics go a long way", "You in particular: they come back", "Notice them and recover"],
          options: [
            { t: "Nothing, since good basics will make either of them move on", ok: false, why: "Only the first kind moves on. Someone who wants you comes back." },
            { t: "Ways to notice them and recover", ok: true },
            { t: "A wall strong enough that they can never get anywhere at all", ok: false, why: "Sooner or later they'll get somewhere. Plan for that." },
            { t: "A lower price on your data", ok: false, why: "Cost stops criminals who seek profit. Someone who wants you may not care about it." },
          ],
        },
        {
          id: "sec.opp.review-model",
          q: "A small shop starts to handle medical data. What should happen to its threat model?",
          a: "It should be looked at again now. The shop has new enemies the same day. Opponents change, so review the model when the product changes.",
          points: ["New data brings new opponents", "Review when the product changes"],
          options: [
            { t: "Nothing until the first attack shows who the new opponents are", ok: false, why: "By then the harm is done. The new data tells you who to expect." },
            { t: "It can wait for the yearly review, since the shop is still small", ok: false, why: "The new enemies arrive the same day as the data. Size doesn't delay them." },
            { t: "It should be dropped", ok: false, why: "Without one, each defence is a guess." },
            { t: "It should be reviewed now, because the data brings new enemies", ok: true },
          ],
        },
      ],
    },
    "states": {
      attempt: "You run a small product that no state has an obvious interest in. How should you plan for state attackers?",
      attemptOptions: [
        { t: "Do the basics and be ready to rebuild from backups", ok: true, why: "You could still be hit by accident, as Maersk was. Limiting damage and recovering is within reach, and helps against everyone else." },
        { t: "Ignore them, since a small firm can't be harmed by an attack on others", ok: false, why: "Maersk wasn't the target of NotPetya. It was connected to it, and lost about $300 million." },
        { t: "Design the product to hold off a determined state from the start", ok: false, why: "That would use up the whole budget and probably still fail." },
        { t: "Hire a specialist", ok: false, why: "That suits those who will be targeted by name, such as services for journalists or defence." },
      ],
      recall: [
        {
          id: "sec.opp.state-strengths",
          q: "What do states have that criminals mostly lack? (select all that apply)",
          a: "Patience, because they need no profit. Reach, such as tapping cables or ordering local companies to help. And scale by indirect routes, such as one supplier that a thousand firms use.",
          points: ["Patience without profit", "Reach over cables, companies and equipment", "Scale through suppliers"],
          options: [
            { t: "Time to stay hidden for months without a profit", ok: true },
            { t: "Emails that trick employees", ok: false, why: "A convincing email is a favourite opening for states and criminals alike." },
            { t: "Power to order local companies to help", ok: true },
            { t: "The habit of attacking a supplier to reach all its customers", ok: true },
            { t: "Methods so advanced that good basics make no difference", ok: false, why: "What they do most is ordinary, so good basics still help." },
          ],
        },
        {
          id: "sec.opp.supplier-route",
          q: "Your firm makes office software used by many others, and has no secrets a state would want. Why should you still plan for states?",
          a: "You're a route to your customers. NotPetya arrived in a routine update to accounting software. So protect your builds and updates.",
          points: ["You're a route to your customers", "NotPetya came through an update", "Protect builds and updates"],
          options: [
            { t: "States attack every software firm in turn, whatever it makes", ok: false, why: "They look for scale. One supplier that many firms use saves them the rest." },
            { t: "Your customers would be blamed for it", ok: false, why: "The worry is that an attacker reaches your customers through you." },
            { t: "You are a way in to all your customers", ok: true },
            { t: "Your own backups could be read by a state that taps the cables", ok: false, why: "You have no secrets it wants. Your value to it is the update you send to others." },
          ],
        },
        {
          id: "sec.opp.it-was-a-state",
          q: "After a breach, a manager says: \"It was a state, so nothing could be done.\" What should you check first?",
          a: "Whether the way in was an old bug or a default password. Blaming a state is comfortable, because it sounds as if nothing could have helped.",
          points: ["The claim is a comfortable one", "Check for an old bug or default password"],
          options: [
            { t: "Which state it was, so you know what to expect next time", ok: false, why: "That doesn't show whether the breach could have been prevented." },
            { t: "Whether the way in was something basic", ok: true },
            { t: "Whether other firms were hit too, which would prove the manager right", ok: false, why: "Others being hit doesn't show that nothing could have been done." },
            { t: "Nothing", ok: false, why: "States often use ordinary ways in, and the basics stop many of those." },
          ],
        },
      ],
    },
    "criminals-as-an-industry": {
      attempt: "\"We're a small, dull company. Criminals won't bother with us.\" What is wrong with that?",
      attemptOptions: [
        { t: "Nothing, since criminals research their victims and choose the rich ones", ok: false, why: "Most victims are picked by a scanning program, not by research." },
        { t: "Small companies hold more valuable data than large ones", ok: false, why: "The value of your data isn't the point. The cost of attacking you is." },
        { t: "Criminals attack dull companies first to practise for the bigger ones", ok: false, why: "It's a business. Attacks happen where income beats cost." },
        { t: "You only need to be cheap to attack", ok: true, why: "A scanning program finds whoever is easy. You don't have to be interesting." },
      ],
      recall: [
        {
          id: "sec.opp.specialists",
          q: "Police arrest a developer who sold malware to many gangs. Why does online crime carry on much as before?",
          a: "It's an industry of specialists, and each part can be bought from someone. Arresting one of them doesn't stop the rest.",
          points: ["Crime is split between specialists", "Each part can be bought", "One arrest doesn't stop the rest"],
          options: [
            { t: "Each gang writes all its own tools anyway", ok: false, why: "Since the markets grew up, people buy the parts they can't make." },
            { t: "The other specialists carry on and the parts are still for sale", ok: true },
            { t: "Malware plays little part in online crime these days", ok: false, why: "It does play a part. It's one of several services on sale." },
            { t: "States step in to replace the developer", ok: false, why: "No state is needed. The market has other sellers." },
          ],
        },
        {
          id: "sec.opp.ransom-backup",
          q: "You have good backups. Which ransomware problems can you still have? (select all that apply)",
          a: "Gangs also threaten to publish the data they copied, so a backup solves half the problem. The programs look for backups they can reach and destroy them, so keep a copy offline and practise restoring it.",
          points: ["Copied data can be published", "Reachable backups get destroyed", "Keep one offline", "Practise restoring"],
          options: [
            { t: "The gang threatens to publish the data it copied", ok: true },
            { t: "The program finds your backups and destroys them", ok: true },
            { t: "Files can't be restored without paying, even from an offline copy", ok: false, why: "An offline copy is what lets you restore without the gang." },
            { t: "Restoring fails because nobody has practised it", ok: true },
          ],
        },
        {
          id: "sec.opp.costly-step",
          q: "A gang has tricked its way to a fake change of a supplier's bank details. Which step can still make the attack fail?",
          a: "A phone call to check the change before paying. It stops the cashout even if everything before it worked. Ask which step you can make expensive.",
          points: ["Attack the cashout step", "Check bank changes by phone", "One costly step can spoil the whole attack"],
          options: [
            { t: "Quick patching of the finance team's machines", ok: false, why: "That spoils an earlier step, which has already been passed." },
            { t: "None, because the earlier steps have already worked", ok: false, why: "The gang still has to turn its access into money. That step can be stopped." },
            { t: "A phone call to check the new details before you pay", ok: true },
            { t: "A second factor on the supplier's website login", ok: false, why: "That makes a bought password worth less. It doesn't check this payment." },
          ],
        },
      ],
    },
    "insiders": {
      attempt: "One payroll clerk can add an employee, set a salary and approve the monthly run. What is the best way to prevent a fake employee?",
      attemptOptions: [
        { t: "A deeper background check when hiring for the payroll role", ok: false, why: "People and their circumstances change later. A check on day one can't see year six." },
        { t: "Someone else approves the run", ok: true, why: "One person can then no longer do it alone and unseen. It also protects an honest clerk." },
        { t: "A second factor on the clerk's login, so nobody else can use it", ok: false, why: "The clerk uses her own login for her own job. The login isn't the problem." },
        { t: "A firewall round the payroll system that blocks unknown machines", ok: false, why: "She works at her own desk. No firewall sees anything wrong." },
      ],
      recall: [
        {
          id: "sec.opp.insider-kinds",
          q: "Which of these people count as insiders? (select all that apply)",
          a: "An insider already has legitimate access: staff, contractors, a supplier's engineer. They may be dishonest, curious, careless, or tricked by someone outside.",
          points: ["Already has legitimate access", "Dishonest or curious", "Careless", "Tricked or pressured"],
          options: [
            { t: "A nurse who looks up a neighbour's record out of curiosity", ok: true },
            { t: "A clerk who sends a spreadsheet to the wrong address", ok: true },
            { t: "A stranger who guesses a customer's password", ok: false, why: "An insider has legitimate access. This person took access they were never given." },
            { t: "A supplier's engineer with an account on your system", ok: true },
          ],
        },
        {
          id: "sec.opp.protects-priya",
          q: "How does splitting a job between two people help an honest worker?",
          a: "If money goes missing and only she could have moved it, she can't show that it wasn't her. With a second person involved, honest staff can show they acted properly.",
          points: ["Honest staff can show they acted properly", "Sole control means sole suspicion", "Mistakes get a second look"],
          options: [
            { t: "She has less work, because each task takes half as long", ok: false, why: "Splitting a job costs a second person and some delay. It isn't a time saver." },
            { t: "She no longer needs a login", ok: false, why: "She still uses her own login for her part of the job." },
            { t: "The second person takes the blame if something goes missing", ok: false, why: "The aim isn't to move the blame. It is that no one person can do it alone." },
            { t: "If money goes missing, she isn't the only suspect", ok: true },
          ],
        },
        {
          id: "sec.opp.two-person-cost",
          q: "A manager wants a second person to approve every action in the company, however small. What is the risk?",
          a: "Approval becomes a rubber stamp. Two-person rules are slower too, so keep them for risky actions.",
          points: ["Overuse makes it a rubber stamp", "It slows work", "Keep it for risky actions"],
          options: [
            { t: "People approve without looking", ok: true },
            { t: "None, since more checking always means fewer frauds", ok: false, why: "Checks used for everything stop being real checks." },
            { t: "Logs can no longer show who did what", ok: false, why: "Logs still work. The trouble is that approval loses its meaning." },
            { t: "Insiders will leave their jobs rather than ask for each approval", ok: false, why: "Treating everyone as a suspect can drive people out, but the known failure of this rule is the rubber stamp." },
          ],
        },
      ],
    },
    "bullies-stalkers-and-people-you-know": {
      attempt: "Your app resets passwords with security questions, such as a mother's maiden name. Which attacker does this help most?",
      attemptOptions: [
        { t: "A state that can tap the network and read the answers on the way", ok: false, why: "It could, but there is someone who needs no tapping at all, because they know the answers." },
        { t: "A scanning program that tries stolen passwords on every site", ok: false, why: "It works with passwords in bulk. The answers favour someone who knows the person." },
        { t: "A former partner", ok: true, why: "They were there when it happened. Much advice assumes a stranger far away, and here the opponent has been inside the house." },
        { t: "A careless member of staff at your support desk", ok: false, why: "Staff may see data, but the person who knows the answers by heart is someone close to the user." },
      ],
      recall: [
        {
          id: "sec.opp.abuse-question",
          q: "An abuser follows a partner using location sharing that was switched on a year ago. What went wrong in the product?",
          a: "No bug was needed. The feature works as designed, but nobody asked how one user could abuse it against another. Reminding the person regularly that sharing is on would help.",
          points: ["The feature works as designed", "Ask how one user could abuse it against another", "Remind people that sharing is on"],
          options: [
            { t: "A bug let the partner see a location that should have been hidden", ok: false, why: "There is no bug. Sharing was on, and it did what it was built to do." },
            { t: "Nothing reminded the person that sharing was on", ok: true },
            { t: "The location was sent without encryption, so the partner could read it", ok: false, why: "The partner is the approved receiver. Encryption would deliver it to them just the same." },
            { t: "The password was weak", ok: false, why: "No password had to be guessed. The feature was simply left on." },
          ],
        },
        {
          id: "sec.opp.safer-designs",
          q: "Which design choices protect a user from someone close to them? (select all that apply)",
          a: "Let people choose where alerts go, block silently, and let any adult leave a shared account with their data. Don't rely on security questions, because a partner knows the answers.",
          points: ["Choose where alerts go", "Block silently", "Let adults leave with their data", "Don't rely on security questions"],
          options: [
            { t: "Blocking someone without telling them", ok: true },
            { t: "Letting the user choose where login alerts go", ok: true },
            { t: "Asking extra security questions at login", ok: false, why: "A partner can often answer every one of them." },
            { t: "Letting any adult leave a family account and take their data", ok: true },
            { t: "Giving the account owner a full view, so somebody can step in", ok: false, why: "The owner may be the abuser. That view is how the feature gets misused." },
          ],
        },
        {
          id: "sec.opp.careful-fixes",
          q: "You find that a user's ex still has access to her account. Why not cut it off at once without asking her?",
          a: "Cutting off an abuser can make them more dangerous, so the person at risk should decide when. Let them keep evidence too, since they may need it in court.",
          points: ["Cutting access can raise the danger", "The person at risk decides when", "Keep the evidence"],
          options: [
            { t: "The ex may be paying the bill, so the account is legally his", ok: false, why: "Who pays isn't the reason. Her safety is." },
            { t: "He would only make a new account", ok: false, why: "He might, but the greater worry is how he reacts to being cut off." },
            { t: "Nothing should change until a court has looked at the evidence", ok: false, why: "Evidence should be kept, but the timing is her choice, not the court's." },
            { t: "Being cut off could make him more dangerous to her", ok: true },
          ],
        },
      ],
    },
    "from-opponent-to-defence": {
      attempt: "Your threat model lists six kinds of opponent. Your small team has a month. How many should you plan for?",
      attemptOptions: [
        { t: "All six, because an attacker only needs the one you left out", ok: false, why: "If you pick all six, you haven't chosen, and each gets too little work." },
        { t: "Two or three", ok: true, why: "That is few enough to act on. Write down who you leave out, and get the person who owns the risk to agree." },
        { t: "Only the most dangerous one, which will usually be a state", ok: false, why: "For a small team, holding off a state is rarely the fair choice. Limiting the damage and recovering is within reach." },
        { t: "None yet", ok: false, why: "A defence with no opponent in mind is a guess. Choosing comes first." },
      ],
      recall: [
        {
          id: "sec.opp.one-sentence",
          q: "Which sentence is the most useful entry in a small shop's threat model?",
          a: "One that names the person and the harm, such as someone with leaked passwords who logs in as customers and spends their saved credit.",
          points: ["Name the person", "Name the harm", "One sentence for each chosen row"],
          options: [
            { t: "Hackers may attack our website at any time, so we must stay alert", ok: false, why: "It names no particular person and no harm, so it points to no work." },
            { t: "We need a second factor", ok: false, why: "That is a defence. The sentence should say who it is for and what they would do." },
            { t: "Someone with leaked passwords spends our customers' saved credit", ok: true },
            { t: "Customer data must be kept secret from anyone who shouldn't have access", ok: false, why: "It names no opponent. Who would take it, and what would they do with it?" },
          ],
        },
        {
          id: "sec.opp.not-defending",
          q: "Your team decides it can't hold off a state. What should you do with that decision?",
          a: "Write it down and get the person who owns the risk to agree. It's a fair decision when it's made openly.",
          points: ["Write down who you're not defending against", "The risk owner agrees", "Openness makes it fair"],
          options: [
            { t: "Write it down and get the risk's owner to agree", ok: true },
            { t: "Keep it quiet, since a written gap would help attackers and worry customers", ok: false, why: "Then the person who owns the risk never gets to decide on it." },
            { t: "Reverse it", ok: false, why: "You can't defend against everyone. Leaving someone out openly is part of choosing." },
            { t: "Leave it unwritten until a state shows signs of interest in you", ok: false, why: "Nobody would know a choice had been made, or who agreed to it." },
          ],
        },
        {
          id: "sec.opp.researcher",
          q: "A stranger emails you about a flaw in your product. What should you do?",
          a: "Reply quickly and fix it. Researchers want recognition, a reward or a safer product. Threatening them doesn't remove the flaw, and the next one reaches you from someone worse.",
          points: ["A researcher isn't an enemy", "Give a contact address and a quick reply", "Threats don't remove the flaw"],
          options: [
            { t: "Send a lawyer's letter, so that others don't go looking for flaws", ok: false, why: "The flaw is still there, and you'll hear about the next one from someone worse." },
            { t: "Ignore it unless they can prove they work for a known company", ok: false, why: "The flaw is just as real whoever reports it." },
            { t: "Block them", ok: false, why: "You would lose someone who is telling you about a problem for free." },
            { t: "Thank them quickly and look into the flaw", ok: true },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
