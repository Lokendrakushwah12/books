import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "removing-names-isn-t-enough": {
      attempt: "A bike-hire company wants to give its rides to a university. It deletes names and emails, and swaps each customer number for a random code. What is left to worry about?",
      attemptOptions: [
        { t: "Nothing, as long as the list linking codes to customers is deleted", ok: false, why: "Nobody needs that list. The rides themselves can show who the rider is." },
        { t: "Someone could reverse the random codes back into customer numbers", ok: false, why: "A random code can't be worked backwards. The risk is in the rest of the row." },
        { t: "A few known trips can reveal whose code it is", ok: true, why: "Know where a nurse lives and works, and two or three mornings give you her code. Then you have every other ride she took." },
        { t: "Only riders who took very few trips could be found", ok: false, why: "It is closer to the other way round. More rides under one code give a longer, more personal trail." },
      ],
      recall: [
        {
          id: "sec.priv.quasi",
          q: "A table has no names, only 5-digit ZIP code, sex and date of birth. What makes these three columns risky?",
          a: "They are quasi-identifiers. None of them is a name, but together they point at one person. An estimate from the 1990 US census found 87% of people were likely unique by these three.",
          points: ["Harmless one at a time", "Together they point at one person", "Someone who already knows the facts can match them"],
          options: [
            { t: "Each one is a secret that people are told never to share", ok: false, why: "They are ordinary facts that many people know. That is exactly why matching is easy." },
            { t: "Together they are often unique to one person", ok: true },
            { t: "The date of birth names the person by itself", ok: false, why: "Many people share a birthday. The combination is what narrows it to one." },
            { t: "They can be decrypted into names", ok: false, why: "Nothing is encrypted here. Someone matches them to facts they already have." },
          ],
        },
        {
          id: "sec.priv.pseudonym",
          q: "Which are true of swapping each name for a random code? (select all that apply)",
          a: "A pseudonym helps against a casual glance. But the same code links all of a person's rows, and that trail gives them away. Location, purchases, searches and free text are the worst.",
          points: ["Helps against a casual glance", "Links all of a person's rows", "The trail is what identifies them"],
          options: [
            { t: "It stops a casual reader from seeing who is who", ok: true },
            { t: "It ties all of one person's rows together", ok: true },
            { t: "It makes the data anonymous to everybody", ok: false, why: "Data is only anonymous against someone who knows a certain amount. You don't control what they know." },
            { t: "It works best on searches and free text", ok: false, why: "Those are among the worst cases, because everyone's trail is different." },
          ],
        },
        {
          id: "sec.priv.share-order",
          q: "A researcher asks for your customer table. Which offer should you try first?",
          a: "Share the answer, not the rows. If that isn't enough, run approved queries on your side and let only totals out. Rows under a contract come last, with few columns and coarse values.",
          points: ["The answer first", "Then approved queries on your side", "Rows under contract last, still personal data"],
          options: [
            { t: "The rows with coarse values, under a contract", ok: false, why: "That is the last choice. The rows still count as personal data." },
            { t: "The rows with names replaced by random codes", ok: false, why: "The codes link each person's rows, and the trail gives them away." },
            { t: "Access to run approved queries on your side", ok: false, why: "That is the second choice. Often you can hand over less than that." },
            { t: "The answer to their question, without any rows", ok: true },
          ],
        },
      ],
    },
    "small-counts-and-differencing": {
      attempt: "A staff survey tool shows average stress for any group a manager picks, but refuses groups of fewer than five. Can a manager still learn one person's score?",
      attemptOptions: [
        { t: "No, because every answer covers at least five people", ok: false, why: "Each answer alone is safe. Two of them together may not be." },
        { t: "Yes, by comparing two groups that differ by one person", ok: true, why: "Both groups are large enough to be allowed. The difference between them is one person's score." },
        { t: "Yes, but only if the tool also shows the names in each group", ok: false, why: "The manager already knows who joined this year. The tool doesn't have to say it." },
        { t: "No, because an average can't be turned back into scores", ok: false, why: "Average times group size gives the total, and totals can be subtracted." },
      ],
      recall: [
        {
          id: "sec.priv.diff-sum",
          q: "Everyone in design: 9 people, average stress 5.0. Everyone in design who joined before this year: 8 people, average 4.5. What did the one new joiner score?",
          a: "9. Nine people at 5.0 add up to 45, and eight at 4.5 add up to 36. The difference is the new joiner's score. This is differencing.",
          points: ["9 × 5.0 = 45", "8 × 4.5 = 36", "45 − 36 = 9"],
          options: [
            { t: "0.5, the gap between the two averages", ok: false, why: "Turn averages into totals first. The gap between averages isn't anyone's score." },
            { t: "5.0, the group average", ok: false, why: "Adding this person raised the average from 4.5 to 5.0, so the score is well above 5." },
            { t: "9, the gap between the two totals", ok: true },
            { t: "It can't be known from two averages", ok: false, why: "The group sizes are known, so both totals are too: 45 and 36." },
          ],
        },
        {
          id: "sec.priv.diff-fixes",
          q: "Which changes make differencing harder in a reporting tool? (select all that apply)",
          a: "Offer fixed reports in place of free filters, refuse a filter that leaves out fewer than five people, and use coarse groups and dates. Watch for change over time as well.",
          points: ["Fixed reports, not free filters", "Check the leftover too", "Coarse groups and dates", "Watch totals that change over time"],
          options: [
            { t: "Refusing a filter that leaves out fewer than five people", ok: true },
            { t: "Showing totals by day in place of totals by quarter", ok: false, why: "Finer dates give more pairs to subtract. Yesterday's total minus today's can be one person." },
            { t: "Offering ten fixed reports in place of a filter builder", ok: true },
            { t: "Hiding the one small cell and printing the row total", ok: false, why: "The hidden number is the total minus the rest. You have to hide a second cell too." },
            { t: "Grouping people more coarsely", ok: true },
          ],
        },
      ],
    },
    "adding-noise-on-purpose": {
      attempt: "You want to know how many staff have shared a password. Each person flips a coin in private: heads, answer honestly; tails, flip again and let that coin pick \"yes\" or \"no\". What do you get?",
      attemptOptions: [
        { t: "Useless data, because half of the answers are random", ok: false, why: "You know how the coin behaves, so you can take its share out of the total." },
        { t: "A list of people who probably shared a password", ok: false, why: "A \"yes\" may have come from the coin, so it proves nothing about anyone." },
        { t: "An exact count of the people who did it", ok: false, why: "Coins don't land exactly half and half, so the result is an estimate." },
        { t: "A usable estimate for the whole group", ok: true, why: "The coin's yeses can be estimated and subtracted, while each person keeps a real excuse." },
      ],
      recall: [
        {
          id: "sec.priv.coin-sum",
          q: "1,000 people answer with the coin method: heads, be honest; tails, let a second coin decide. You count 300 yeses. Roughly what share of people have really done it?",
          a: "About 10%. Around 500 answered by coin, giving about 250 yeses. The other 50 came from the 500 honest answers.",
          points: ["About 500 answers come from the coin", "About 250 of those are yes", "50 of 500 honest answers is 10%"],
          options: [
            { t: "About 5%", ok: false, why: "The 50 real yeses came from about 500 honest answers, not from all 1,000." },
            { t: "About 10%", ok: true },
            { t: "About 30%", ok: false, why: "That counts the coin's yeses as real. About 250 of the 300 came from the coin." },
            { t: "About 60%", ok: false, why: "That puts all 300 on the honest half. About 250 of them came from the coin." },
          ],
        },
        {
          id: "sec.priv.budget",
          q: "A tool adds fresh random noise to every answer. Someone asks the same question a hundred times. What goes wrong, and what fixes it?",
          a: "The noise averages out and the true value shows. So there is a privacy budget: each answer spends some, and you stop when it's gone. Save an answer and repeat it, rather than drawing fresh noise.",
          points: ["Noise averages out over many answers", "A privacy budget limits the total", "Repeat the saved answer"],
          options: [
            { t: "The noise averages out, so repeat the saved answer", ok: true },
            { t: "The noise adds up until answers are useless, so reset it daily", ok: false, why: "Averaging makes the noise smaller, not larger. A reset would only help the person asking." },
            { t: "Epsilon falls with each answer, so raise it as you go", ok: false, why: "Small epsilon means more privacy. Raising it gives more away." },
            { t: "Nothing, since each answer is private by itself", ok: false, why: "Answers add up. A hundred noisy answers together say far more than one." },
          ],
        },
        {
          id: "sec.priv.noise-fit",
          q: "Where does added noise fit well? (select all that apply)",
          a: "Consider noise when you publish widely or let outsiders ask many questions, and when groups are large. Noise of about 10 is nothing on 50,000 people and ruins a count of 12.",
          points: ["Wide publication", "Many questions from outsiders", "Large groups, not small ones"],
          options: [
            { t: "Statistics that you publish to everybody", ok: true },
            { t: "A count of 12 people that must stay useful", ok: false, why: "Noise of about 10 ruins a count of 12. Small groups suffer most." },
            { t: "A tool where outsiders may ask many questions", ok: true },
            { t: "An internal dashboard with a few fixed reports", ok: false, why: "Group size and coarse categories are usually enough there." },
          ],
        },
      ],
    },
    "who-inside-may-look": {
      attempt: "A singer is admitted to a hospital. By evening forty staff have opened her file, and four of them were treating her. Everyone used their own valid login. What should change first?",
      attemptOptions: [
        { t: "Ask for a second factor each time staff sign in", ok: false, why: "Nobody stole a login. The right people signed in and looked at the wrong file." },
        { t: "Encrypt the patient files in the database", ok: false, why: "The system decrypts them for any allowed user, and all forty were allowed." },
        { t: "Limit staff to patients they are caring for", ok: true, why: "A role alone opens every patient to every nurse. Adding the relationship leaves those who treat her." },
        { t: "Give fewer people the nurse role", ok: false, why: "The remaining nurses would still see every patient, and the others couldn't do their work." },
      ],
      recall: [
        {
          id: "sec.priv.relationship",
          q: "All support agents can open any customer's record. How do you apply the idea of role plus relationship here?",
          a: "Allow an agent to open customers who have an open ticket assigned to that agent. The role says what kind of work someone does, and the relationship says for whom.",
          points: ["A role alone is too wide", "Add a link between worker and person", "For support: an open ticket assigned to them"],
          options: [
            { t: "Let agents open customers with a ticket assigned to them", ok: true },
            { t: "Split agents into junior and senior roles, with seniors seeing everyone", ok: false, why: "That is still only a role. Every senior can open every customer." },
            { t: "Let agents open any customer, and write each view to a log", ok: false, why: "Logs are the other half. You also need to keep uninvolved staff out." },
            { t: "Let agents open customers in their own region", ok: false, why: "Better than everyone, but it still opens thousands of people they aren't helping." },
          ],
        },
        {
          id: "sec.priv.break-glass",
          q: "What makes a break-glass path for emergencies work? (select all that apply)",
          a: "Access is given at once, the person states a reason, and someone responsible for that patient is told. It stops meaning anything if it is used daily or nobody reads the alerts.",
          points: ["Access at once", "A stated reason", "Someone responsible is told", "Rare use, and alerts that are read"],
          options: [
            { t: "Access is given at once", ok: true },
            { t: "A manager approves before the record opens", ok: false, why: "A doctor can't wait for an approval while someone is bleeding. The check comes after." },
            { t: "The person must state a reason", ok: true },
            { t: "Someone responsible for the patient is told", ok: true },
            { t: "Staff use it daily, so that they stay in practice", ok: false, why: "If it's used daily it stops meaning anything, and nobody reads the alerts." },
          ],
        },
        {
          id: "sec.priv.split-record",
          q: "The billing clerk needs the date and price of a blood test. Date, price and result sit in one record with one permission. What is the fix?",
          a: "Split the record where the audience changes. Billing then gets the date and price without the result.",
          points: ["Billing needs date and price only", "One permission shows everything", "Split where the audience changes"],
          options: [
            { t: "Hide the result on the billing screen and leave the record as it is", ok: false, why: "The permission still covers the result. The clerk's access hasn't changed, only the screen." },
            { t: "Ask billing staff to sign a promise not to read results", ok: false, why: "Curious insiders are the usual threat. A promise doesn't keep them out." },
            { t: "Give billing the break-glass path", ok: false, why: "That is for emergencies. Billing is everyday work." },
            { t: "Split the record, so the result has its own permission", ok: true },
          ],
        },
      ],
    },
    "collect-less": {
      attempt: "A food delivery app stores every customer's date of birth. No code has ever read it. What is the best protection for that field?",
      attemptOptions: [
        { t: "Encrypt it with its own key", ok: false, why: "That protects a field nobody needs. Every defence can fail, and this one has something to lose." },
        { t: "Drop it and stop asking", ok: true, why: "Data you never collected can't leak, can't be browsed by staff and can't be demanded by anyone." },
        { t: "Limit it to a few senior staff", ok: false, why: "It can still leak, and no feature gains anything from keeping it." },
        { t: "Keep it, in case a later feature needs it", ok: false, why: "You carry the risk of a leak for years in return for nothing. Collect it if the feature arrives." },
      ],
      recall: [
        {
          id: "sec.priv.coarser",
          q: "Which swaps keep the job working with less personal data? (select all that apply)",
          a: "Often a rougher fact does the job: \"over 18: yes\" for a birth date, the delivery area once per order for a live location, and a provider's token for a card number.",
          points: ["Ask whether you need it this exact", "A yes or no, an area or a token can be enough", "Shorten and expire the rest"],
          options: [
            { t: "\"Over 18: yes\" in place of a date of birth", ok: true },
            { t: "Location every minute in place of once per order", ok: false, why: "That collects more. The delivery area, once per order, is the smaller fact." },
            { t: "A payment provider's token in place of a card number", ok: true },
            { t: "A full IP address kept for ever, in place of a shortened one", ok: false, why: "It is the wrong way round. A shortened address, kept for a few weeks, is enough." },
          ],
        },
        {
          id: "sec.priv.copies",
          q: "You deleted old customers from the main table on time. Where is their data most likely still sitting? (select all that apply)",
          a: "In the copies: logs, analytics, a test database, an exported spreadsheet and last month's backups. Keep real customers out of test systems, and personal data out of logs from the start.",
          points: ["Logs and analytics", "Test databases and exports", "Backups"],
          options: [
            { t: "In application logs and analytics", ok: true },
            { t: "Nowhere, if the deletion job reported success", ok: false, why: "The job tidied one table. The same emails sit in several other places." },
            { t: "In a spreadsheet that someone exported", ok: true },
            { t: "In a test database and last month's backups", ok: true },
            { t: "Only on customers' own phones", ok: false, why: "What matters is what you hold. Your own copies are the ones that are forgotten." },
          ],
        },
        {
          id: "sec.priv.end-date",
          q: "A table of personal data has no plan for deletion. The team says \"we'll clean up later\". What should replace that?",
          a: "Give the table an end date and a job that enforces it. \"Later\" means never. If there is a reason to keep something longer, such as invoices by law, write it next to the field.",
          points: ["An end date per table", "A job that enforces it", "Write down reasons to keep longer"],
          options: [
            { t: "An end date and a job that enforces it", ok: true },
            { t: "A yearly reminder for the team to review the table", ok: false, why: "That still depends on someone remembering and finding time." },
            { t: "A rule that everything goes after 30 days", ok: false, why: "Some records, such as invoices, must be kept by law, and a fraud team needs some history." },
            { t: "A move to cheaper storage once it is a year old", ok: false, why: "It can still leak from there. Moving data isn't deleting it." },
          ],
        },
      ],
    },
    "what-the-law-expects-in-one-page": {
      attempt: "Your analytics table has customer numbers but no names or emails. Another table links numbers to people. Under Europe's GDPR, is the analytics table personal data?",
      attemptOptions: [
        { t: "No, because it holds no name, email or address", ok: false, why: "Names aren't the test. What counts is whether a person can be identified, even indirectly." },
        { t: "Only if both tables sit in the same database", ok: false, why: "Where the tables sit doesn't matter. Someone can still link the number back." },
        { t: "Only if the table has health or payment data in it", ok: false, why: "Those often have extra rules, but ordinary data about a person counts too." },
        { t: "Yes, because someone can link the number back", ok: true, why: "Personal data is anything about a person who can be identified, even indirectly. A pseudonym still counts." },
      ],
      recall: [
        {
          id: "sec.priv.purpose",
          q: "You collected emails to send receipts. Marketing wants to use them for a newsletter about something unrelated. Which GDPR principle is in the way?",
          a: "Purpose limitation. Data collected for one purpose isn't free to use for something unrelated. You need a legal reason for each use, decided and written down before you start.",
          points: ["Collected for one purpose", "Not free for an unrelated one", "Each use needs its own legal reason"],
          options: [
            { t: "Storage limitation", ok: false, why: "That is about how long you keep data. Here the trouble is what you use it for." },
            { t: "Accuracy", ok: false, why: "That gives people a way to get wrong data fixed. The emails are correct." },
            { t: "Purpose limitation", ok: true },
            { t: "Data minimisation", ok: false, why: "That asks whether you need the field at all. You do, for receipts." },
          ],
        },
        {
          id: "sec.priv.clock",
          q: "Personal data has leaked and people may be harmed. Which statements match GDPR's rules on telling? (select all that apply)",
          a: "The regulator must be told within 72 hours of you becoming aware, where feasible, unless risk to people is unlikely. If the risk is likely to be high, the people must be told too, without undue delay.",
          points: ["72 hours, where feasible", "Counted from becoming aware", "High risk: tell the people too"],
          options: [
            { t: "The regulator hears within 72 hours, where feasible", ok: true },
            { t: "The clock starts when the investigation is finished", ok: false, why: "It starts when you become aware. The investigation runs inside that time." },
            { t: "People at high risk must be told without undue delay", ok: true },
            { t: "Only leaks with card numbers in them need to be reported", ok: false, why: "Any personal data counts, unless the breach is unlikely to put people at risk." },
          ],
        },
        {
          id: "sec.priv.data-list",
          q: "Which one record helps most with lawyers, customers and auditors, and is the first thing you want in a breach?",
          a: "A simple list of the personal data you hold: what, where, why, who receives it, and when it goes. Without it you may need a week just to learn whose rows were in the file.",
          points: ["What you hold and where", "Why, and who receives it", "When it goes"],
          options: [
            { t: "A list of what data you hold, where, why and until when", ok: true },
            { t: "A signed copy of the privacy policy, with the date of every change", ok: false, why: "It says what you promised. It won't tell you whose rows were in the leaked file." },
            { t: "A full log of every query run in the last year", ok: false, why: "Useful to investigators, but it doesn't say what you hold, why, or who receives it." },
            { t: "A record of which customers ticked the consent box", ok: false, why: "Consent is one legal reason among others. It doesn't say where the data is." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
