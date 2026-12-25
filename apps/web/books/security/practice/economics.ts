import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "security-fails-when-the-wrong-person-pays": {
      attempt: "Every unit of a cheap home camera has the same password. Criminals take over 100,000 of them and flood a hospital's website. Why did nobody fix the cameras?",
      attemptOptions: [
        { t: "The maker didn't know that shared passwords are risky", ok: false, why: "Even a maker who knows has little reason to act. It has already been paid." },
        { t: "The owners noticed, but had no way to change the password", ok: false, why: "The camera still works, so its owner notices nothing." },
        { t: "The hospital hadn't reported it to the maker", ok: false, why: "A report wouldn't change who pays. The maker loses nothing when the hospital is hit." },
        { t: "The people who could fix it don't pay for the harm", ok: true, why: "The hospital pays, and it bought no cameras. A cost that lands outside the deal is an externality." },
      ],
      recall: [
        {
          id: "sec.econ.externality",
          q: "Which of these are externalities? (select all that apply)",
          a: "A cost that lands on someone outside the deal, such as a hospital flooded by cameras that other people bought and sold. Pollution is the usual example.",
          points: ["A cost", "Lands on someone outside the deal"],
          options: [
            { t: "A shop pays more for a camera with a better lock", ok: false, why: "The shop is part of the deal and chose to pay." },
            { t: "A hospital is flooded by cameras it never bought", ok: true },
            { t: "A maker loses sales after its own site is broken into", ok: false, why: "The maker pays for its own failure. Nobody outside carries it." },
            { t: "A factory's smoke harms people who buy nothing from it", ok: true },
          ],
        },
        {
          id: "sec.econ.move-cost",
          q: "Product teams keep skipping access reviews to ship on time. Support and legal pay months later. Which changes attack the cause? (select all that apply)",
          a: "Move the cost to the people who can act. Put security bugs in the backlog of the team that wrote the code, let the owning team be called at night, and name one owner with the power to change things.",
          points: ["Bugs go to the team that wrote them", "The owning team is called at night", "One owner with power to act"],
          options: [
            { t: "Put security bugs in the backlog of the team that wrote the code", ok: true },
            { t: "Give support a bigger budget for the clean-up", ok: false, why: "That makes it easier for the wrong people to keep paying." },
            { t: "Have the team that owns a service be the one called at night", ok: true },
            { t: "Name an owner to blame, and leave decisions to the product team", ok: false, why: "An owner who can only be blamed is a scapegoat. They need the power to change things." },
          ],
        },
        {
          id: "sec.econ.no-cost-of-no",
          q: "A security team blocks a tool that sales needed today, and sales starts using it in secret. What does this show?",
          a: "The cost of saying no fell on sales, not on the security team. A team that never feels that cost will say no too often.",
          points: ["The cost of no fell on sales", "A team that doesn't feel it says no too often", "People go round the block"],
          options: [
            { t: "Sales needs more training on the security rules", ok: false, why: "They know the rule. It costs them a sale today, and it costs the security team nothing." },
            { t: "The security team didn't feel the cost of its \"no\"", ok: true },
            { t: "The block was too weak and should be enforced harder", ok: false, why: "A harder block raises the cost for sales and leaves the reason in place." },
            { t: "Tools should be chosen by the people who sell", ok: false, why: "Then the cost of a bad choice would fall on someone else again." },
          ],
        },
      ],
    },
    "why-insecure-products-win": {
      attempt: "Ten companies sell online backup. Five do it properly at $8 a customer. Five cut corners at $3 and use the same words on their website. Buyers can't tell them apart. What happens over time?",
      attemptOptions: [
        { t: "The careful five leave the market", ok: true, why: "Buyers pay an average price, say $5.50. The careful ones lose money at that price." },
        { t: "The careful five win, because quality shows in the end", ok: false, why: "Buyers can't see it. They may never learn who was careful until it is too late." },
        { t: "The careless five leave, as nobody trusts a low price", ok: false, why: "At about $5.50 a customer they make a good profit. They have every reason to stay." },
        { t: "Prices rise to $8 for everyone", ok: false, why: "A buyer who can't tell them apart won't pay the full price of the careful ones." },
      ],
      recall: [
        {
          id: "sec.econ.ship-first",
          q: "Which facts about software make \"ship now, secure it later\" a sensible bet for the maker? (select all that apply)",
          a: "An extra copy costs almost nothing, many products are worth more when more people use them, and leaving is painful. So the early leader may keep the market.",
          points: ["Copies cost almost nothing", "Network effects", "Lock-in"],
          options: [
            { t: "An extra copy costs almost nothing to make", ok: true },
            { t: "The product is worth more when more people use it", ok: true },
            { t: "Security work gets cheaper the longer you wait", ok: false, why: "Some of it gets much harder, such as separating customers' data." },
            { t: "Customers find it painful to leave", ok: true },
            { t: "Buyers can see which product is safer and forgive a slow start", ok: false, why: "Buyers can't see security. That is the second half of the problem." },
          ],
        },
        {
          id: "sec.econ.cheap-proof",
          q: "You are choosing a supplier. Which question gets you proof that is cheap to check and hard to fake?",
          a: "Ask for something that exists only if the work was done, such as when they last restored a backup. Badges and promises tell you less.",
          points: ["Cheap to check", "Expensive to fake", "Exists only if the work was done"],
          options: [
            { t: "\"Do you follow the best practices of your industry?\"", ok: false, why: "Everybody says yes. It costs nothing to claim." },
            { t: "\"Which security certificates do you hold?\"", ok: false, why: "A badge tells you less than you'd hope. Certified firms get breached too." },
            { t: "\"Is our data safe with you?\"", ok: false, why: "The careless five would give the same answer as the careful five." },
            { t: "\"When did you last restore a backup?\"", ok: true },
          ],
        },
        {
          id: "sec.econ.do-now",
          q: "You are shipping fast with a small team. Which of these should you do now and not leave for later? (select all that apply)",
          a: "Separate customers' data. Also hash passwords properly, check permissions in one place, and be able to update what you shipped. These are very hard to add later.",
          points: ["Separate customers' data", "Hash passwords, permissions in one place", "Be able to update what you shipped"],
          options: [
            { t: "Separate customers' data", ok: true },
            { t: "Get a security certificate", ok: false, why: "It can wait until you have users. It isn't one of the things that are very hard to add later." },
            { t: "Hash passwords properly", ok: true },
            { t: "Be able to update what you've shipped", ok: true },
            { t: "Build everything a big customer might ask about one day", ok: false, why: "You don't have to do everything. That is how the careful start-up lost its market." },
          ],
        },
      ],
    },
    "how-much-is-enough": {
      attempt: "Security has no natural end, as there is always one more tool to buy. When should you stop spending?",
      attemptOptions: [
        { t: "When the risk reaches zero", ok: false, why: "It never does. Long before that, the money does more good elsewhere." },
        { t: "When you spend as much as you expect to lose in a year", ok: false, why: "That is far too much. The last dollars would each save much less than a dollar." },
        { t: "When the next dollar saves less than a dollar of loss", ok: true, why: "The first money buys big, cheap wins. Each further step costs more and removes less." },
        { t: "When you match what similar firms spend", ok: false, why: "Their losses aren't yours. Start from what you stand to lose." },
      ],
      recall: [
        {
          id: "sec.econ.keys-sum",
          q: "A stolen admin account would cost $400,000 and happens once in 20 years. Security keys cost $3,000 a year and stop four in five of those thefts. Buy them?",
          a: "Yes. The expected loss is $20,000 a year, and four in five of that is $16,000 saved for $3,000.",
          points: ["400,000 / 20 = 20,000 a year", "Four in five is 16,000 saved", "16,000 is more than 3,000"],
          options: [
            { t: "No, because one theft in 20 years is too rare to plan for", ok: false, why: "Rare times costly still adds up: $20,000 a year." },
            { t: "Yes: they save $16,000 a year", ok: true },
            { t: "Yes: they save $320,000 a year", ok: false, why: "That is per theft. Spread over 20 years it is $16,000 a year." },
            { t: "No, because one theft in five still gets through", ok: false, why: "A defence doesn't have to be perfect. It has to remove more than it costs." },
          ],
        },
        {
          id: "sec.econ.monitoring-sum",
          q: "After the security keys, $4,000 a year of that risk is left. Round-the-clock monitoring costs $60,000 a year. What does the sum say?",
          a: "For this risk alone it isn't worth it. It can save at most $4,000 for $60,000. It might be worth it if it also cut other risks.",
          points: ["At most $4,000 can be saved", "It costs $60,000", "Not worth it for this risk alone"],
          options: [
            { t: "Buy it, since it finishes the job that the keys began", ok: false, why: "Finishing the job saves at most $4,000 and costs $60,000." },
            { t: "Buy it in place of the keys, as it covers more", ok: false, why: "The keys save $16,000 for $3,000. That is the best buy here." },
            { t: "It isn't worth it for this risk alone", ok: true },
            { t: "It isn't worth it for any firm", ok: false, why: "The sum covers one risk at one shop. Monitoring may cut other risks too." },
          ],
        },
        {
          id: "sec.econ.careful-numbers",
          q: "How should you treat the numbers in an expected-loss sum? (select all that apply)",
          a: "Common losses can be counted, but rare ones are guesses, so try a low and a high value. Treat a loss that would close the company separately. Count harm to customers and the daily friction for staff.",
          points: ["Try low and high guesses", "An average hides ruin", "Count harm to others", "Count friction"],
          options: [
            { t: "Try \"1 in 5\" and \"1 in 50\" and see if the decision changes", ok: true },
            { t: "Use the average for an event that would close the company", ok: false, why: "An average hides ruin. Pay more to prevent it, limit it or insure it." },
            { t: "Count ten minutes a day for 200 people as a cost", ok: true },
            { t: "Leave out what your customers lose, since it isn't your money", ok: false, why: "Your sum may leave it out, but they won't." },
          ],
        },
      ],
    },
    "weakest-link-or-best-effort": {
      attempt: "Twelve teams each keep a copy of the same database password. Someone could paste it into a chat. What is the best fix?",
      attemptOptions: [
        { t: "Train all twelve teams to handle it carefully", ok: false, why: "That is the usual reply and the weak one. One slip in twelve teams still leaks it." },
        { t: "Make the password longer and change it each month", ok: false, why: "A long password leaks from a chat just as easily, and there are still twelve copies." },
        { t: "Give each service its own short-lived credential", ok: true, why: "It removes the links. There is no shared password left to paste." },
        { t: "Put the most careful team in charge of the other eleven", ok: false, why: "The result still depends on the worst holder, not on the best one." },
      ],
      recall: [
        {
          id: "sec.econ.three-patterns",
          q: "Your login library is used by every product. Its safety depends on how well it was designed. Which pattern is this, and what do you spend on?",
          a: "Best effort: the result depends on the strongest contribution. Spend on one excellent person, not ten average ones.",
          points: ["Best effort", "Depends on the strongest one", "One excellent person beats ten average ones"],
          options: [
            { t: "Best effort: one excellent designer", ok: true },
            { t: "Weakest link: train every product team that uses the library", ok: false, why: "The teams only use it. The result depends on whoever designs it." },
            { t: "Sum of efforts: ten average designers", ok: false, why: "Ten average designs don't add up to an excellent one." },
            { t: "Weakest link: more people to read each other's code", ok: false, why: "More people looking is a sum of efforts, which suits testing better than design." },
          ],
        },
        {
          id: "sec.econ.growth",
          q: "A company grows from five engineers to a hundred. What happens to the different kinds of security work?",
          a: "Sum-of-efforts work, such as testing and reporting odd emails, improves because more people are looking. Weakest-link work gets worse, because more people might slip.",
          points: ["Sum of efforts improves", "Weakest link gets worse", "Old habits stop working"],
          options: [
            { t: "All of it improves, as more people are looking", ok: false, why: "More people also means more who might slip, which hurts weakest-link work." },
            { t: "All of it gets worse, as there is more to protect", ok: false, why: "Testing and reporting get better by themselves with more people." },
            { t: "Testing gets better, and keeping shared secrets gets worse", ok: true },
            { t: "Testing gets worse, and keeping shared secrets gets better", ok: false, why: "It is the other way round." },
          ],
        },
        {
          id: "sec.econ.shared-library",
          q: "You move permission checks from twelve teams into one shared library. What do you gain or take on? (select all that apply)",
          a: "Your best work protects everyone, and one fix reaches everyone. In return one flaw hits everyone at once, teams wait for the owners, and it needs an owner for as long as it's used.",
          points: ["Best work protects every team", "One fix reaches everyone", "One flaw hits everyone", "It needs an owner"],
          options: [
            { t: "One fix reaches every team", ok: true },
            { t: "A flaw in it affects only the team that finds it", ok: false, why: "One flaw hits everyone at once. That is the price." },
            { t: "It needs an owner for as long as it's used", ok: true },
            { t: "Teams no longer have to wait for anyone else", ok: false, why: "They now wait for the library's owners when they need a change." },
          ],
        },
      ],
    },
    "bugs-for-sale": {
      attempt: "A student finds that changing a number in your web address shows another customer's invoice, and emails you. What should happen first?",
      attemptOptions: [
        { t: "Your lawyer writes to her, because she opened someone else's data", ok: false, why: "Threaten her, and the next person won't write to you at all." },
        { t: "You offer her money to stay quiet", ok: false, why: "The aim is to fix it and then publish with credit. Silence leaves other users in the dark." },
        { t: "You fix it, and stay silent so as not to admit it", ok: false, why: "Finders mostly want a fast answer. If they get none, they may post it in public." },
        { t: "You reply quickly, and tell her when it's fixed", ok: true, why: "Most finders want a fast answer, a thank-you and perhaps some money." },
      ],
      recall: [
        {
          id: "sec.econ.coordinated",
          q: "What does coordinated disclosure ask of someone who finds a flaw?",
          a: "Report it privately, give the maker a fixed time to fix it, then publish, with credit to the finder. It avoids both exposing users at once and letting the flaw sit for years.",
          points: ["Report privately", "A fixed time to fix", "Then publish, with credit"],
          options: [
            { t: "Tell the maker, and publish after a fixed time", ok: true },
            { t: "Tell the maker, and stay silent until they agree to publish", ok: false, why: "Then it may sit there for years. The fixed time is what pushes the maker." },
            { t: "Publish at once", ok: false, why: "That pushes the maker, but users are exposed meanwhile." },
            { t: "Sell it to the buyer who offers the most", ok: false, why: "That is a market for flaws. The maker may never hear about it." },
          ],
        },
        {
          id: "sec.econ.bounty-order",
          q: "You have no way for outsiders to report flaws yet. A colleague wants to open a paid bug bounty next week. What do you do first?",
          a: "Publish an address for reports and a promise not to sue people who act in good faith and stay within your rules. A paid bounty comes last, when reports are few and fixed quickly.",
          points: ["An address and a promise first", "Reply fast and look for repeats", "Pay once reports are few and fixed quickly"],
          options: [
            { t: "Open it with small rewards, and raise them as you learn", ok: false, why: "Reports without time to fix them only pile up, whatever the reward is." },
            { t: "Publish a contact address and a promise not to sue", ok: true },
            { t: "Open it to a few invited experts, so that reports stay good", ok: false, why: "It is still a bounty first. You need an address and a habit of fixing before you pay." },
            { t: "Wait until the product has no known flaws", ok: false, why: "People find flaws today and have nowhere to send them." },
          ],
        },
        {
          id: "sec.econ.bounty-costs",
          q: "Which are real costs of a paid bug bounty? (select all that apply)",
          a: "Many weak or repeated reports to sort, easy bugs that would have been cheaper to find in review, and a pile of reports if nobody has time to fix them.",
          points: ["Weak or repeated reports", "Easy bugs cost more than in review", "Reports pile up without time to fix"],
          options: [
            { t: "Many weak or repeated reports to sort", ok: true },
            { t: "You pay by the hour, even if nothing is found", ok: false, why: "It is the reverse. You pay for results, not hours." },
            { t: "Easy bugs cost more here than in review", ok: true },
            { t: "Finders lose their safe and legal route", ok: false, why: "A bounty gives them one. That is a gain." },
          ],
        },
      ],
    },
    "rules-insurance-and-patching": {
      attempt: "Four flaws need patching and you can do only one today. Which goes first?",
      attemptOptions: [
        { t: "The one that was reported first", ok: false, why: "Order of arrival says nothing about risk." },
        { t: "The one being attacked now, on a server the internet can reach", ok: true, why: "Both of those answers mean \"go first\". The rest move up only by degrees." },
        { t: "The one that would give full control, on a machine nobody outside can reach", ok: false, why: "Full control moves it up, but being attacked now and reachable from the internet go first." },
        { t: "The one that is quickest to install", ok: false, why: "Making patches cheap is a good aim, but it doesn't tell you which one matters today." },
      ],
      recall: [
        {
          id: "sec.econ.checklist",
          q: "A team passes every item of a security rule. What does that tell you?",
          a: "Only that they meet the rule. A team can pass every item and still be easy to break into. Meet the rule, then ask what would really hurt you.",
          points: ["Passing isn't the same as being safe", "Meet the rule", "Then ask what would really hurt you"],
          options: [
            { t: "They meet the rule, but may be easy to break into", ok: true },
            { t: "They are safe from the attacks that the rule's authors had in mind", ok: false, why: "Not even that. An item can be ticked without the defence really working." },
            { t: "They wasted their time, since rules don't help", ok: false, why: "Rules do push. Breach-notice laws got boards to ask questions." },
            { t: "They no longer need insurance", ok: false, why: "Insurance is for rare, huge losses, and those can still happen." },
          ],
        },
        {
          id: "sec.econ.insurance",
          q: "What should you expect from insurance against attacks? (select all that apply)",
          a: "It swaps a rare, huge loss for a small, steady one, so it suits events you couldn't survive alone. It doesn't bring back data or trust, and policies have exclusions.",
          points: ["Rare, huge loss for a small, steady one", "Doesn't restore data or trust", "Read the exclusions"],
          options: [
            { t: "It suits a loss that you couldn't survive alone", ok: true },
            { t: "It brings back customers' trust after a leak", ok: false, why: "It pays money. It doesn't bring back data or trust." },
            { t: "It may exclude a flaw that hits all its customers at once", ok: true },
            { t: "It is best for small losses that happen every week", ok: false, why: "You can count and carry those yourself. Insurance suits the rare, huge ones." },
          ],
        },
        {
          id: "sec.econ.patch-slips",
          q: "Why does patching so often slip by weeks?",
          a: "You pay to test and install it and risk breaking something, while part of the harm of delay falls on your customers. Automatic updates, good tests and an easy way back make it cheap enough not to argue about.",
          points: ["You pay for testing and risk", "Part of the harm falls on customers", "Make patching cheap"],
          options: [
            { t: "You carry the work, and others carry part of the harm", ok: true },
            { t: "Makers charge extra for fixes, so firms wait for a bundle", ok: false, why: "The maker pays to write the fix. Your cost is testing, installing and the risk of breaking something." },
            { t: "Attackers rarely use known flaws", ok: false, why: "In a 2026 report, exploited flaws were the first way in for 31% of breaches." },
            { t: "Most patches turn out to be faulty and must be taken back", ok: false, why: "There is a risk of breaking something, but good tests and an easy way back handle it." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
