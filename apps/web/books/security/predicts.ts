import type { Choice } from "../practice-types"

/** Predict-first choices for figures and tradeoffs. The question text must match the figure's own. */
export const predicts: Record<string, Choice> = {
  // before-you-start
"tradeoff:Encrypting a stored value vs hashing it": {
    q: "Your app must send a partner's API key along with every call to that partner. How should you store the key?",
    options: [
      { t: "Hash it, since a hash can't be undone by a thief", ok: false, why: "You couldn't undo it either, and you have to send the real key." },
      { t: "Encrypt it, and guard the key that opens it", ok: true, why: "You must read the value again to send it on. The cost is a key you now have to store and guard." },
      { t: "Hash it slowly, as you would a password", ok: false, why: "A password is only checked for a match. This value has to be read back." },
      { t: "Encrypt it, which leaves nothing else to protect", ok: false, why: "Encryption leaves a key behind. Whoever steals that key can read the value." },
    ],
  },
  // thinking
"tradeoff:A short written policy vs a full rulebook": {
    q: "A new product team has no written security goals. A large customer may ask for a long document later. What should they write first?",
    options: [
      { t: "The full rulebook, since a short version would only be thrown away", ok: false, why: "The short one isn't wasted. The long document can explain it later." },
      { t: "Nothing until the customer says which document it wants", ok: false, why: "Then the arguments surface after the code exists, when they cost more." },
      { t: "A few plain sentences that could each become a test", ok: true, why: "People can read and remember them, and disagreements come up before the code does. The long version can follow." },
      { t: "A list of the security tools they use", ok: false, why: "Tools are mechanisms. Nobody can say if they are enough until the goal is written down." },
    ],
  },
  // opponents
"tradeoff:Two people for risky actions vs one": {
    q: "A firm of 80 people wants a second person to approve some actions. Where should it use the rule?",
    options: [
      { t: "On every action, so that no one can complain of being singled out", ok: false, why: "Used for everything, it becomes a rubber stamp." },
      { t: "Nowhere, since approval slows people down in an emergency", ok: false, why: "It is slower, but without it one dishonest or tricked person can finish the job alone." },
      { t: "Only on actions by staff the managers have doubts about", ok: false, why: "People's circumstances change. The rule protects honest staff too, so tie it to the action." },
      { t: "On the monthly payroll run", ok: true, why: "It is a risky action that comes once a month, so the delay is small and the second look stays real." },
    ],
  },
  // people
"tradeoff:Sending fake phishing emails to your own staff": {
    q: "You have budget for one: regular fake phishing emails to staff, or login that won't work on a fake site. Which do you pick?",
    options: [
      { t: "The safer login", ok: true, why: "It makes a stolen password useless. Fake emails upset staff and change behaviour little." },
      { t: "The fake emails, since people stop clicking once they have been caught", ok: false, why: "Behaviour changes little, and people learn to hide a mistake." },
      { t: "The fake emails, because login only matters after someone has clicked", ok: false, why: "Someone will click. What matters is that the click then gets the attacker nothing." },
      { t: "Neither, since good training already covers both", ok: false, why: "If 1 in 100 of 2,000 staff still falls for a fake, that is 20 people." },
    ],
  },
  "tradeoff:Shipping with the strict setting on": {
    q: "You launch a product for new customers. Should the second step at login start switched on or off?",
    options: [
      { t: "Off, with a clear banner that explains why it matters", ok: false, why: "Most people never touch the setting, banner or not." },
      { t: "On, though the first five minutes get harder", ok: true, why: "Doing nothing is now safe. You pay with some friction and more support questions early on." },
      { t: "Off, because strict settings can never be loosened later", ok: false, why: "They can. With the strict setting on, loosening it becomes a choice you can log." },
      { t: "On, and it costs you nothing", ok: false, why: "There is a cost: friction at the start and more support questions." },
    ],
  },
  // login
"tradeoff:Turning up the cost of the password hash": {
    q: "Your login servers run at half load. You could raise the password hash cost so each login takes a little more memory and time. Which plan fits best?",
    options: [
      { t: "Raise it as far as it goes, since slower is always safer", ok: false, why: "At some point a flood of logins can exhaust your own servers. The cost is yours too." },
      { t: "Leave it, because hash speed only matters while people log in", ok: false, why: "It matters most after a leak, when every offline guess pays the same cost." },
      { t: "Raise it, and stop checking for common passwords", ok: false, why: "A slower hash doesn't rescue very common passwords. They are among the first guesses." },
      { t: "Raise it, but leave room for a rush of logins", ok: true, why: "Each guess costs an attacker more, and you can still serve a busy hour." },
    ],
  },
  "tradeoff:Passkeys that sync between devices": {
    q: "You run a shop with ordinary customers, and a few administrators who can open everything. Who should get passkeys that sync between devices?",
    options: [
      { t: "The administrators only, since they need the most convenience", ok: false, why: "They need the most protection. With syncing, the sync account becomes a way in." },
      { t: "The customers, while administrators may need keys tied to one device", ok: true, why: "A lost phone shouldn't cost a customer the account. Administrators are few and worth stricter keys." },
      { t: "Nobody, because a synced passkey can be phished like a password", ok: false, why: "It still works only at your site's address. Syncing adds a different risk, the sync account." },
      { t: "Everybody, as syncing has no effect on security", ok: false, why: "It does have one: whoever gets into the sync account may get the passkeys." },
    ],
  },
  "fig:4.1": {
    q: "A site leaks its password file. The same 8 random characters were stored two ways: with a fast hash, and with a slow one built for passwords. How much longer does the slow one take to guess?",
    options: [
      { t: "About twice as long", ok: false, why: "The gap is far bigger. The figure uses 20 billion guesses a second for the fast hash and 1,000 for the slow one." },
      { t: "About 1,000 times as long", ok: false, why: "1,000 is the slow hash's guesses per second. Divide 20 billion by it to get the gap." },
      { t: "About 20 million times as long", ok: true, why: "20 billion divided by 1,000 is 20 million. With 10 machines, about 5 hours becomes over 10,000 years." },
      { t: "The same, since the password itself hasn't changed", ok: false, why: "The number of guesses is the same, but each one takes far longer." },
    ],
  },
  // protocols
"tradeoff:Doors that open as you walk up": {
    q: "You are fitting an unattended street door. The phones and readers you have can't measure distance. Should the door open as people walk up?",
    options: [
      { t: "Yes, provided the messages are strongly encrypted", ok: false, why: "A relay passes messages on without reading them, so encryption doesn't stop it." },
      { t: "No, ask the owner to unlock the phone and tap to open the door", ok: true, why: "Without measured distance a relay works. A tap shows that the owner meant to open the door." },
      { t: "Yes, since the phone must be close for the radio to reach", ok: false, why: "Two radios can carry the messages from a café down the street." },
      { t: "No, go back to badges that send a plain number", ok: false, why: "Anyone near enough with a receiver could copy the number. That's a step backwards." },
    ],
  },
  "tradeoff:Tickets that last five minutes, not a day": {
    q: "People leave your company often, and your ticket server is very reliable. How long should door tickets last?",
    options: [
      { t: "A few minutes, so that access ends soon after someone leaves", ok: true, why: "Short tickets cut off leavers quickly. The price is needing the server up and clocks that agree." },
      { t: "A day, so that nobody is ever locked out", ok: false, why: "Someone who left in the morning could still get in that evening." },
      { t: "No end time, because the server can take a ticket back whenever it likes", ok: false, why: "The door never contacts the server, so it wouldn't hear that a ticket was taken back." },
      { t: "It makes no difference, as tickets are sealed", ok: false, why: "The seal shows who made the ticket. Only the end time stops it from working for ever." },
    ],
  },
  // secret-keys
"tradeoff:Random nonces vs a counter": {
    q: "Several servers encrypt tax numbers under one AES-GCM key. They share no state and are sometimes restored from backups. How should they pick nonces?",
    options: [
      { t: "Each server counts up from 1", ok: false, why: "Two servers would both use 1, 2 and 3 under the same key, so nonces repeat straight away." },
      { t: "One saved counter, put back from the backup after a restore", ok: false, why: "A restored backup puts the counter back, and it then repeats values already used." },
      { t: "At random, with a limit on how many messages each key seals", ok: true, why: "Random nonces need no shared state and survive restores. The limit keeps clashes unlikely." },
      { t: "At random, and with no limit, because random values never clash", ok: false, why: "They can clash, by the birthday problem. NIST's limit is 2^32 encryptions per key." },
    ],
  },
  "tradeoff:High-level crypto library vs raw building blocks": {
    q: "Your team must encrypt a new column in your own database. No outside partner reads it. What should you use?",
    options: [
      { t: "AES and a hash joined by hand, so you understand every step", ok: false, why: "Your own mix of good parts is where good engineers get hurt, and tests won't show the mistakes." },
      { t: "Raw AES-GCM, because a library ties you to its data format", ok: false, why: "That cost is real, but nobody else reads this data. You'd take on mode, nonce and tag for little gain." },
      { t: "AES written from the standard, to avoid a dependency", ok: false, why: "It can leak through timing even when correct. A library's fixes arrive as an update." },
      { t: "A library with a single \"encrypt this\" call", ok: true, why: "It picks the mode, nonce and tag for you, and nothing here needs a special format." },
    ],
  },
  "fig:6.1": {
    q: "You encrypt a picture of a padlock with an unbreakable cipher, one small square at a time, always with the same key. What does the result look like?",
    options: [
      { t: "Random noise, with no shape left at all", ok: false, why: "You get that only when something changes for each block, such as a counter." },
      { t: "The padlock shape, only in different colours", ok: true, why: "Equal squares turn into equal results, so the shape survives although nobody broke the cipher." },
      { t: "The padlock exactly as it was before", ok: false, why: "Every square does change. What stays is which squares match each other." },
      { t: "A single flat colour", ok: false, why: "Different squares still give different results. The picture has three colours, and so does the output." },
    ],
  },
  "fig:6.2": {
    q: "A 32-bit fingerprint has about 4.3 billion possible values. Roughly how many files can you fingerprint before two of them probably match?",
    options: [
      { t: "About 77,000", ok: true, why: "Any two files may match, so the pairs count. An even chance comes near the square root of all values." },
      { t: "About 2.1 billion", ok: false, why: "Half of all values would fit if you were waiting for one particular match. Here any pair will do." },
      { t: "About 43 million", ok: false, why: "A hundredth of the values is still far too many. The match comes near the square root." },
      { t: "About 4.3 billion", ok: false, why: "Beyond that a match is certain. It becomes likely much earlier." },
      { t: "About 300", ok: false, why: "That is too few. It would fit a fingerprint of about 16 bits." },
    ],
  },
  // public-keys
"tradeoff:Public CA vs your own internal CA": {
    q: "You run a public web shop, and a set of services that only talk to each other on machines you control. Where does your own CA make sense?",
    options: [
      { t: "For both, so that no outside CA is involved", ok: false, why: "Your customers' browsers don't have your root, so they would refuse the shop." },
      { t: "For the shop only, as it carries the payments", ok: false, why: "The shop is the one place where strangers' browsers must accept the certificate." },
      { t: "For neither, because only public CAs can sign certificates", ok: false, why: "Anyone can run a CA. What matters is who has been told to trust its root." },
      { t: "For the services only, where you control both ends", ok: true, why: "You can put your root on every machine and trust nothing else. The shop needs a public CA." },
    ],
  },
  "tradeoff:Key service vs a key in your own config": {
    q: "You store customers' tax numbers. If your server is broken into, you want the key to stay out of reach and each use of it logged. What do you choose?",
    options: [
      { t: "A key in the code, in a private repository", ok: false, why: "Any copy of the repository, even an old one, would hold the key." },
      { t: "A key service that never hands the key out", ok: true, why: "An intruder could use it only while inside, and each use can be logged. You accept extra delay and a bill." },
      { t: "A key in the server's settings, changed often", ok: false, why: "Whoever controls the server can copy it, and uses of the copy are never logged." },
      { t: "A key service, called directly for every row", ok: false, why: "It keeps the key safe, but it's slow. Let a data key lock the rows and the service lock that key." },
    ],
  },
  "fig:7.1": {
    q: "Asha and Ben have never met. Everything they send is overheard. Can they still end up with a number that only the two of them know?",
    options: [
      { t: "No, whatever they can both work out, a listener can too", ok: false, why: "The listener lacks both secrets. Seeing 8 and 19 go by isn't enough to combine them." },
      { t: "Only if they meet once first to share a password", ok: false, why: "Nothing has to be shared in advance. The rules, 5 and 23, are public." },
      { t: "Yes, each keeps one number and sends another made from it", ok: true, why: "Asha keeps 6 and sends 8, Ben keeps 15 and sends 19, and both arrive at 2, which was never sent." },
      { t: "Yes, and it also proves to each of them who the other one is", ok: false, why: "It proves nothing about who is there. Someone in the middle could do this with each side." },
    ],
  },
  // access-control
"fig:8.1": {
    q: "Every file keeps its own list of who may open it. Ben leaves the company. How many places do you have to change?",
    options: [
      { t: "One, because Ben is one person", ok: false, why: "That is true when keys sit with people or files refer to groups. Here his name is written on each file." },
      { t: "Three, one per file naming him", ok: true, why: "Ben is on the lists for the Handbook, Source code and Roadmap. Each list has to be edited." },
      { t: "Four, one for each file in the company", ok: false, why: "He was never on the Payroll list, so there is nothing to change there. You still have to look." },
      { t: "None, because his account is gone", ok: false, why: "The lists still name him. The figure counts every place where that right is written down." },
    ],
  },
  "tradeoff:Look up the list every time vs trust a signed token": {
    q: "A request asks to pay out money. The caller holds a signed token that lasts an hour. What would you do?",
    options: [
      { t: "Trust the token, because its signature proves the role", ok: false, why: "The signature proves the token is genuine. The role may have been removed since it was issued." },
      { t: "Look up the caller's rights again before paying", ok: true, why: "Money deserves a fresh check. Removing access from a token waits until it expires." },
      { t: "Trust the token, but make it last a full day", ok: false, why: "A longer life makes it worse. Removed access and stolen tokens work for longer." },
      { t: "Trust the token, and check the rights tomorrow", ok: false, why: "By then the money has gone. The check has to come before the payment." },
    ],
  },
  "tradeoff:Container vs virtual machine for untrusted code": {
    q: "You run your own six services on a few machines, and your team wrote all of them. Which wall do you put between them?",
    options: [
      { t: "A virtual machine each, since containers are never safe", ok: false, why: "Containers are a fair choice for code you wrote. Virtual machines earn their cost with strangers' code." },
      { t: "No wall, since the same team wrote all of them", ok: false, why: "A bug in one would reach the others. A light wall is cheap here." },
      { t: "A container each, with safe settings that you check", ok: true, why: "They start fast, use little memory and suit code you wrote. Safe settings are still up to you." },
      { t: "A separate machine each, for the least sharing", ok: false, why: "It does share the least, but that is a lot of cost for code you already trust." },
    ],
  },
  // software-bugs
"fig:9.1": {
    q: "A program sets aside 8 bytes for a name and copies in whatever arrives without checking. Someone sends 12. Where do the extra 4 go?",
    options: [
      { t: "Nowhere, because the program stops at 8 bytes", ok: false, why: "Nothing checks the length, so nothing stops the copy." },
      { t: "Into a spare area kept for long input", ok: false, why: "There is no spare area. The next bytes in memory already hold something else." },
      { t: "Over the address the program will go back to", ok: true, why: "It sits right next to the buffer here, so the input now decides where the program goes next." },
      { t: "Over the first 4 bytes of the name itself", ok: false, why: "The copy doesn't wrap round to the start. It keeps going past the end." },
    ],
  },
  "tradeoff:New code in a memory-safe language vs hardening the old one": {
    q: "You need a new image decoder that will read strangers' files. The rest of the product is old C++. How do you build it?",
    options: [
      { t: "In C++, with the compiler's protections on", ok: false, why: "The protections make a bug harder to use. They don't stop you adding new ones to risky code." },
      { t: "In C++, to avoid joining two languages", ok: false, why: "The join takes care, but this code reads strangers' input. That is where a safe language pays off most." },
      { t: "In a safe language, after rewriting the old code", ok: false, why: "You don't need a grand rewrite. It works one component at a time." },
      { t: "In a memory-safe language, just this part", ok: true, why: "It removes a whole kind of bug from the riskiest spot. Logic bugs still need review." },
    ],
  },
  // web
"fig:10.1": {
    q: "A login page glues what the user typed into its database query. Someone types a quote mark followed by a condition that is always true. What comes back?",
    options: [
      { t: "Nothing, because nobody has that text as an email", ok: false, why: "That is what the safe version does. Glued in, the text isn't treated as an email at all." },
      { t: "Every user in the table", ok: true, why: "The quote ends the text early, and the rest becomes a condition that is true for every row." },
      { t: "An error, because the quotes no longer match", ok: false, why: "That happens with a stray apostrophe in a name. This input is shaped so that the query still works." },
      { t: "Only the first user", ok: false, why: "The query has no limit on it, so every row that matches comes back. Here that is all of them." },
    ],
  },
  "tradeoff:A Strict session cookie instead of Lax": {
    q: "Your shop emails customers a link to their order, and they should arrive signed in. No GET changes anything, and forms carry a token. Which setting fits the session cookie?",
    options: [
      { t: "Strict, because the tightest setting is always right", ok: false, why: "People arriving from the email link would look signed out." },
      { t: "None, so that the email link works everywhere", ok: false, why: "None sends the cookie on every request, including forged ones. You only need followed links." },
      { t: "Leave it out, since every browser picks Lax", ok: false, why: "Only some browsers assume Lax. Set it yourself." },
      { t: "Lax, set by you and not left to the browser", ok: true, why: "It sends the cookie on a followed link. GETs change nothing here, and the token covers the forms." },
    ],
  },
  "tradeoff:A separate, fenced-off service for fetching links": {
    q: "Your product shows a preview for any link a customer pastes. How do you fetch the pages?",
    options: [
      { t: "From a separate service that can't reach anything internal", ok: true, why: "Any address must work, so no list can cover it. If a check in code misses something, the wall still holds." },
      { t: "From the main app, with a list of blocked addresses", ok: false, why: "Blocking bad addresses is easy to get round. The main app can reach your internal systems." },
      { t: "From the main app, with a short list of allowed sites", ok: false, why: "That is the better choice when a short list covers you. Here any link must work." },
      { t: "From a separate service that shares the main app's keys", ok: false, why: "The service should hold no credentials worth stealing. Sharing the keys undoes much of the gain." },
    ],
  },
  // networks
"fig:11.1": {
    q: "An attacker sends 100 Mbit/s of small questions to open DNS servers, pretending to be you. Each answer can be up to 54 times the size of the question. How much traffic reaches you?",
    options: [
      { t: "100 Mbit/s, the same as was sent", ok: false, why: "The questions are small, but it is the answers that reach you, and each can be 54 times larger." },
      { t: "None, because you never asked anything", ok: false, why: "The servers see your address on each question, so they send the answers to you." },
      { t: "Up to 5.4 Gbit/s, which is 54 times what was sent", ok: true, why: "100 Mbit/s times 54 is 5,400 Mbit/s. That is more than five times what the 1 Gbit/s line in the figure can carry." },
      { t: "About 154 Mbit/s", ok: false, why: "The factor multiplies the traffic. It isn't added to it." },
    ],
  },
  "tradeoff:A DDoS protection service in front of a small website": {
    q: "A small shop earns most of its money on a few busy weekends, and a flood took it down on the last one. What would you do before the next?",
    options: [
      { t: "Put a protection service in front, and hide the server's address", ok: true, why: "It absorbs floods without you. It only works if the server's real address no longer answers visitors." },
      { t: "Put a protection service in front, and keep the old address open", ok: false, why: "Attackers can then go straight to the server, and the service is useless." },
      { t: "Block the attacking addresses at the office router when it happens", ok: false, why: "The line in front of the router is what fills up. The junk has already used it." },
      { t: "Sign up with a service, but turn it on only during an attack", ok: false, why: "Most attacks are over within minutes. Protection must already be on." },
    ],
  },
  "tradeoff:Four small zones instead of one office network": {
    q: "An office has staff laptops, a door camera, guest Wi-Fi and a customer database on one network. One person can look after the rules. What do you do?",
    options: [
      { t: "Keep one network with a strong firewall around the office", ok: false, why: "One wall treats everything inside as equal. An infected camera could still reach customer data." },
      { t: "Split it into zones, and allow every connection until one causes trouble", ok: false, why: "Zones without default deny are only labels. Refuse whatever isn't on the list." },
      { t: "Give every device its own zone from the first day", ok: false, why: "Someone must own the rules and remove old ones. One person would drown, and rushed exceptions would undo it." },
      { t: "Split it into a few zones, and allow only named connections", ok: true, why: "The camera can't reach customer data, and odd traffic stands out. New tools will fail until a rule is added." },
    ],
  },
  // private-data
"fig:12.1": {
    q: "A report tool never shows one person's salary, only totals. You ask for the total of the whole team of 8, then the total of everyone except the newest member. What have you learned?",
    options: [
      { t: "Nothing about one person, since both answers are totals", ok: false, why: "Each total is harmless alone. Subtract them and only one person is left." },
      { t: "The average salary of the team, and no more", ok: false, why: "You can work out the average, but the two totals together say more than that." },
      { t: "The newest member's exact salary", ok: true, why: "The first total minus the second is that one salary. Without noise it comes out exactly: $90k here." },
      { t: "A rough range for the newest member's salary", ok: false, why: "With no noise added, the difference is exact. Noise is what would turn it into a range." },
    ],
  },
  "tradeoff:Minimum group size vs added noise": {
    q: "You run an internal dashboard with a few fixed reports about staff. Which protection would you pick?",
    options: [
      { t: "Added noise, because it is the stronger promise", ok: false, why: "It is stronger, but totals stop adding up and small groups become useless. Few fixed reports don't need that." },
      { t: "A minimum group size, with coarse categories and dates", ok: true, why: "With a few fixed reports you can check them against each other. Noise suits wide publication or many questions from outsiders." },
      { t: "Neither, since only staff can see it", ok: false, why: "Colleagues are the people most likely to know enough to recognise someone." },
      { t: "Added noise, drawn fresh each time a report opens", ok: false, why: "Fresh noise averages out when someone opens the report again and again." },
    ],
  },
  "tradeoff:Break-glass access vs a hard no": {
    q: "A doctor in an emergency room needs the record of a patient who isn't on her list. What should the system do?",
    options: [
      { t: "Refuse, and tell her to ask for permission", ok: false, why: "She can't wait for an approval while someone is bleeding." },
      { t: "Open it without comment, since she is a doctor", ok: false, why: "Then every doctor can read every patient, and nobody would know." },
      { t: "Give all doctors wide access, so that this never comes up", ok: false, why: "Break-glass exists so that fewer people need wide access all the time." },
      { t: "Open it at once, ask for a reason and tell someone responsible", ok: true, why: "Urgent work goes on, and the exception leaves a name and a reason. The price is that misuse is found afterwards." },
    ],
  },
  // money
"fig:13.1": {
    q: "A fraud detector catches 99% of fraud and wrongly flags only 1% of honest payments. One payment in 1,000 is fraud. It flags a payment. How likely is it to be fraud?",
    options: [
      { t: "About 99%", ok: false, why: "That is the share of fraud it catches. You were asked what share of the flagged payments is fraud." },
      { t: "About 9%", ok: true, why: "In 100,000 payments it flags 99 of the 100 frauds and 999 of the 99,900 honest ones. 99 of 1,098 is about 9%." },
      { t: "About 50%", ok: false, why: "Honest payments outnumber fraud 999 to 1, so 1% of them is far more than 99% of the fraud." },
      { t: "About 0.1%, the same as any other payment", ok: false, why: "Being flagged does raise the odds a lot, from 0.1% to about 9%. It just doesn't make fraud likely." },
    ],
  },
  "tradeoff:Two approvals on every payout vs only on large ones": {
    q: "A company sends hundreds of small payouts a day and a few very large ones. Which rule for a second approver would you pick?",
    options: [
      { t: "On every payout, whatever its size", ok: false, why: "Asked hundreds of times a day, people approve without reading, and every payout waits." },
      { t: "On payouts above a limit, and leave it at that", ok: false, why: "Thieves may split a payout into pieces that each stay under the limit." },
      { t: "On none, if the staff are honest", ok: false, why: "One stolen account could then move money alone, however honest its owner is." },
      { t: "On large payouts, and once the day's total passes a limit", ok: true, why: "People read the few requests they get, and splitting a payout doesn't get round the rule." },
    ],
  },
  // economics
"fig:14.1": {
    q: "A breach would cost $2 million and has a 20% chance this year, so you expect to lose $400,000. How much is it worth spending to prevent it?",
    options: [
      { t: "Up to $400,000", ok: false, why: "Spending all of that leaves you worse off. The last dollars each remove far less than a dollar of loss." },
      { t: "Up to $2 million, the cost of a breach", ok: false, why: "The breach has only a 20% chance this year. You would pay more than you expect to lose." },
      { t: "Well under $400,000", ok: true, why: "Each extra dollar helps less than the one before. If $25,000 halves the risk, as the figure assumes, the best spend is about $75,000." },
      { t: "Enough to reach zero risk", ok: false, why: "The risk never reaches zero, and long before that a dollar spent saves less than a dollar." },
    ],
  },
  "tradeoff:One shared security library vs each team's own": {
    q: "Twelve teams each wrote their own permission checks, and one of them keeps getting it wrong. What would you pick?",
    options: [
      { t: "One shared library with a named owner", ok: true, why: "Your best work then protects every team, and one fix reaches all. It needs an owner for as long as it's used." },
      { t: "Twelve versions, so that one flaw can't hit everyone", ok: false, why: "That is a real gain, but here the result depends on the worst of twelve, and that one keeps failing." },
      { t: "Keep all twelve and train the team", ok: false, why: "Training is the weak answer to a weakest-link problem. The next slip may come from another team." },
      { t: "One shared library, finished once and then left alone", ok: false, why: "One flaw in it hits everyone at once, so someone must keep looking after it." },
    ],
  },
  "tradeoff:Opening a paid bug bounty": {
    q: "A small team has no address for security reports and a long list of unfixed bugs. Should it open a paid bug bounty?",
    options: [
      { t: "Yes, it pays only for results", ok: false, why: "That is a real gain, but reports without time to fix them only pile up." },
      { t: "Yes, with high rewards to attract the best finders", ok: false, why: "Better finders bring more reports. The team can't fix the ones it already has." },
      { t: "Not yet: first an address, quick replies and fixes", ok: true, why: "A bounty is a fine thing to have and a poor thing to start with. Consider paying when reports are few and fixed quickly." },
      { t: "No, never, because it invites people to attack", ok: false, why: "It gives finders a safe and legal route, and many different eyes on the product. The trouble is only the timing." },
    ],
  },
  // building
"fig:15.1": {
    q: "Three defences each miss 1 attack in 10. All three are managed from one admin account, which gets stolen in 2 cases out of 100. How often does an attack get through?",
    options: [
      { t: "About 1 in 1,000", ok: false, why: "That is right only if the layers share nothing. The stolen account walks past all three at once." },
      { t: "About 1 in 50", ok: true, why: "The shared account alone lets through 2 in 100. The three layers add only about 0.1 in 100 to that." },
      { t: "About 1 in 10", ok: false, why: "That is one layer by itself. Without the stolen account, an attack still has to beat all three." },
      { t: "About 1 in 3", ok: false, why: "Layers multiply, they don't add. Each one catches most of what the last one missed." },
    ],
  },
  "tradeoff:Fuzzing vs hand-written security tests": {
    q: "Your app lets customers upload spreadsheets, and your own code reads the file format. You worry about crashes from strange files. Which would you add?",
    options: [
      { t: "Hand-written tests for every strange file you can think of", ok: false, why: "They cover the cases you thought of. The trouble here is the ones you didn't." },
      { t: "A careful review by a person", ok: false, why: "People are good at missing checks and bad logic. Tired eyes miss odd input in a parser." },
      { t: "Fuzzing, and drop the tests on who may open which file", ok: false, why: "Fuzzing can't tell a permission mistake from correct behaviour. Keep those tests." },
      { t: "Fuzzing on the code that reads the file", ok: true, why: "It reaches inputs nobody would think to type and is very good at crashes in parsers. Someone has to sort the results." },
    ],
  },
  "tradeoff:Buying a certificate vs showing your own evidence": {
    q: "A large hospital can't sign without a certificate, and you want the deal. What would you do?",
    options: [
      { t: "Get the certificate, and let its checklist set your priorities", ok: false, why: "That rewards tidy paperwork over fixing real holes." },
      { t: "Get the certificate, and keep your own evidence too", ok: true, why: "Treat it as a cost of selling. Tests, patch times and restore drills still say more about today's version." },
      { t: "Refuse, and send test results", ok: false, why: "Your evidence may be better, but this buyer can't sign without the certificate." },
      { t: "Get the certificate, and stop the restore drills to pay for it", ok: false, why: "It says little about the version you ship today. The drills do." },
    ],
  },
  // incidents
"fig:16.1": {
    q: "Attackers got in 10 days before they locked your files. You back up every night and keep 14 days. Your backups can't be reached from the network. How much work do you lose?",
    options: [
      { t: "One day, since you back up every night", ok: false, why: "Last night's copy was made with the attackers already inside. It may bring them back." },
      { t: "None, because the backups are out of reach", ok: false, why: "Being out of reach keeps the copies. It doesn't make the recent ones clean." },
      { t: "11 days", ok: true, why: "The newest copy from before they got in is 11 days old. You kept 14 days, so it still exists." },
      { t: "All 14 days", ok: false, why: "You don't need the oldest copy. The ones from 11 to 14 days ago are all clean, so take the newest of those." },
      { t: "Everything", ok: false, why: "That happens if you keep copies for less time than the attackers hide, or if they can reach them." },
    ],
  },
  "tradeoff:Cutting everything off vs keeping the business running": {
    q: "At 05:20 you find attackers locking your servers, and you don't know how far they've got. The business can work on paper for a day. What would you pick?",
    options: [
      { t: "Cut only the damaged servers", ok: false, why: "You don't know how far they've got. The healthy-looking ones may be next." },
      { t: "Keep everything running, so that they don't learn they've been seen", ok: false, why: "They are already locking files. Hiding that you know isn't worth more damage." },
      { t: "Keep everything running until the owner can be reached", ok: false, why: "Files are locked while you wait. Decide in advance who may pull the cable." },
      { t: "Cut everything off, and work on paper", ok: true, why: "It stops the damage spreading and protects the evidence. Healthy systems go down too, and that is the price." },
    ],
  },
  "tradeoff:Locked backups vs ordinary ones": {
    q: "One administrator login controls your servers and your only backups. You can add one more backup copy. Which would you pick?",
    options: [
      { t: "A locked copy under a separate account", ok: true, why: "A stolen administrator login can't erase it. You pay for storage you can't delete early, and one more account to guard." },
      { t: "An hourly copy, same login", ok: false, why: "It loses less work on a good day, but the same stolen login deletes it." },
      { t: "A locked copy that you, as administrator, can unlock at any time", ok: false, why: "If your login can unlock it, so can whoever steals your login." },
      { t: "An ordinary copy, so that personal data can be erased on request", ok: false, why: "With a lock, that data stays until the lock ends. That is a real cost, but an ordinary copy may not survive the attack." },
    ],
  },
  // design-login
"tradeoff:Login system: requiring a second factor only for payout accounts": {
    q: "2 million accounts, 400,000 with payouts on, and a support team of 6. Who should be required to use a second factor?",
    options: [
      { t: "All 2 million accounts, since any of them can be phished", ok: false, why: "1.6 million users would carry the extra step with no payout to lose, and a small team would face more lost-phone cases." },
      { t: "The accounts with payouts on", ok: true, why: "The strongest check sits next to the money. The cost is that other accounts can still be phished, so their passwords must be longer." },
      { t: "Nobody, if every password has 15 characters", ok: false, why: "A long password can still be typed into a fake page, and then the money can go." },
      { t: "Only accounts that have already been attacked", ok: false, why: "By then the first $800 payout may be gone." },
    ],
  },
  // design-saas
"tradeoff:Shared product: one database for most customers": {
    q: "3,000 small customers, 25 engineers, and 5 contracts that demand separate storage. How do you store the data?",
    options: [
      { t: "One database for each customer, so that a slip leaks only one", ok: false, why: "A small team can't patch, back up and watch 3,000 databases well." },
      { t: "One shared database for everyone, with no exceptions", ok: false, why: "Five contracts demand separate storage, so this breaks them." },
      { t: "One shared database, and separate ones for the 5", ok: true, why: "One schema to change, patch and back up. The cost is that one missed check can expose many customers, so a second layer is needed." },
      { t: "A separate copy of the app and database for each country", ok: false, why: "Nothing here asks for it. Strict rules on where data stays would be a reason to separate." },
    ],
  },
  // design-pipeline
"tradeoff:Build pipeline: letting only the gate deploy": {
    q: "40 engineers make 30 deploys a day, and you expect one stolen laptop a year. Who may put code into production?",
    options: [
      { t: "Any engineer, with a deploy command and a log", ok: false, why: "Then 40 laptops hold production keys, and a log only tells you afterwards." },
      { t: "Only a gate that checks each package itself", ok: true, why: "A stolen laptop can't reach production, and every version has a source and an approver. The cost: if the gate breaks, nothing ships." },
      { t: "The build job, because it already made the package", ok: false, why: "Whoever takes over the build would then be in production." },
      { t: "The gate, plus a few senior engineers for quick fixes by hand", ok: false, why: "Those few laptops become the way round the gate. There should be only one path." },
    ],
  },
}
