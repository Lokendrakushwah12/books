import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "the-internet-trusts-too-much": {
      attempt: "A visitor types your shop's name, but a lying DNS server sends them to a stranger's machine. Your whole site uses HTTPS. What does the visitor see?",
      attemptOptions: [
        { t: "A perfect copy of your shop with a valid padlock", ok: false, why: "The stranger's machine can't prove it is your site, so there is no valid connection." },
        { t: "A browser error, and not a page from the stranger", ok: true, why: "The wrong machine can't prove it is `www.example.com`. The lie becomes much less useful." },
        { t: "Your real shop, because HTTPS corrects the address", ok: false, why: "HTTPS doesn't fix the address. It checks who answered." },
        { t: "Your shop, but slower, through the stranger's machine", ok: false, why: "The browser stops first, because the machine that answers can't prove its name." },
      ],
      recall: [
        {
          id: "sec.net.three-liars",
          q: "Which of these can lie to a visitor or a server? (select all that apply)",
          a: "The sender's address on an IP packet can be forged. A hijacked account or resolver can give a wrong DNS answer. With BGP, a network can announce addresses that aren't its own.",
          points: ["IP: the sender's address can be forged", "DNS: a wrong address for a name", "BGP: a network announces addresses it doesn't own"],
          options: [
            { t: "The sender's address on a packet", ok: true },
            { t: "The answer that DNS gives for a name", ok: true },
            { t: "A network's claim about which addresses it can reach", ok: true },
            { t: "A machine's proof, under TLS, that it is `www.example.com`", ok: false, why: "This is what makes the other lies less useful. The wrong machine can't give that proof." },
          ],
        },
        {
          id: "sec.net.domain-account",
          q: "Your site has HTTPS everywhere. Why does the account that manages your domain still need a strong second factor?",
          a: "Whoever controls that account can point the name anywhere, and can then usually get a valid certificate too. HTTPS no longer helps the visitor. An alert from the public certificate logs tells you if it happens.",
          points: ["They can point the name anywhere", "They can usually get a valid certificate", "Certificate log alerts tell you"],
          options: [
            { t: "Whoever holds it can read all past traffic to your site", ok: false, why: "The account controls where the name points. It doesn't open old traffic." },
            { t: "HTTPS stops working if that password is too short", ok: false, why: "The two aren't connected. The trouble is who can move the name." },
            { t: "Whoever holds it can move the name and get a valid certificate", ok: true },
            { t: "It holds the customer database and all of the bookings", ok: false, why: "The database is somewhere else. This account only manages the domain." },
          ],
        },
      ],
    },
    "floods-and-amplification": {
      attempt: "Junk traffic has filled your office line and your site is down. You add a rule to your own router that drops all of the junk. Does the site come back?",
      attemptOptions: [
        { t: "Yes, once the rule covers every address that sends junk", ok: false, why: "The junk still crosses the line before your router can drop it." },
        { t: "Yes, but only if the router is fast enough", ok: false, why: "A faster router doesn't widen the line. The line is what is full." },
        { t: "No, because the junk is encrypted", ok: false, why: "Encryption isn't the issue. Even junk you can recognise has already used up the line." },
        { t: "No, the line in front of it is still full", ok: true, why: "Someone with a much bigger line has to absorb the flood before it reaches you." },
      ],
      recall: [
        {
          id: "sec.net.amplification",
          q: "In an amplification attack, why do the large answers arrive at the victim?",
          a: "The attacker sends small questions with the victim's address forged as the sender. The server answers the address it sees. It works with protocols that answer without checking that the asker is real.",
          points: ["Small question, large answer", "The victim's address is forged as sender", "The server doesn't check the asker"],
          options: [
            { t: "The victim's address was forged as the sender's", ok: true },
            { t: "The public servers were infected and joined a botnet", ok: false, why: "They are innocent servers doing their normal job. They answer whoever seems to ask." },
            { t: "The attacker changed the victim's DNS records", ok: false, why: "Nothing of the victim's was changed. The lie is on the packets." },
            { t: "The victim's own machines asked the questions", ok: false, why: "They asked nothing. The attacker did, using their address." },
          ],
        },
        {
          id: "sec.net.always-on",
          q: "Most attacks Cloudflare saw in the third quarter of 2026 ended within 10 minutes. What does that mean for your protection?",
          a: "It must already be on. By the time a person notices and turns something on, most attacks are over and the damage is done.",
          points: ["Most floods are short", "People react too slowly", "Protection must already be on"],
          options: [
            { t: "You don't need any, because short attacks do no harm", ok: false, why: "Ten minutes at the wrong moment still hurts, and the next one may last longer." },
            { t: "It must already be on at the moment the flood starts", ok: true },
            { t: "It can be switched on by whoever is on call that night", ok: false, why: "By the time they have read the message, most attacks are over." },
            { t: "A bigger office line is enough for ten minutes", ok: false, why: "The record in late 2025 was 31.4 Tbps. No office line comes near that." },
          ],
        },
        {
          id: "sec.net.hide-origin",
          q: "You put a protection service in front of a small website. Which statements are true? (select all that apply)",
          a: "The service absorbs floods before they reach your line. It is useless if the server's real address still answers. The provider can usually read your traffic, and if it goes down, so do you.",
          points: ["Give the site a new, unpublished address", "Accept visitors only from the service", "The provider can read your traffic", "You depend on the provider"],
          options: [
            { t: "The server should accept visitors only from the service", ok: true },
            { t: "The provider can usually read your traffic", ok: true },
            { t: "The server's old public address can stay open as a spare", ok: false, why: "Then attackers go round the service. It is useless if the real address still answers." },
            { t: "If the provider goes down, your site stays up", ok: false, why: "Visitors reach you only through it. If it goes down, so do you." },
          ],
        },
      ],
    },
    "malware-and-how-it-spreads": {
      attempt: "One laptop in accounts gets infected. It holds almost nothing of value. Why is this still serious?",
      attemptOptions: [
        { t: "Repairing a laptop costs more than replacing it", ok: false, why: "The laptop is the small part. The danger is what it can connect to." },
        { t: "An attacker can move on from it to other machines", ok: true, why: "It can reach the other 39 laptops, the file server and the database." },
        { t: "Malware always destroys the hardware it runs on", ok: false, why: "What it does on arrival varies: steal, encrypt, attack others, or wait." },
        { t: "It isn't, if a malware scanner is installed", ok: false, why: "Attackers test against scanners before they launch, and some leave no file at all." },
      ],
      recall: [
        {
          id: "sec.net.malware-names",
          q: "A piece of malware copies itself from machine to machine with no help from anyone. What is it called?",
          a: "A worm. A trojan pretends to be something useful and you run it yourself. A virus hides inside other files.",
          points: ["Worm: spreads by itself", "Trojan: you run it yourself", "Virus: hides inside other files", "Names describe travel, not harm"],
          options: [
            { t: "A trojan", ok: false, why: "A trojan pretends to be useful, and a person runs it." },
            { t: "A virus", ok: false, why: "A virus hides inside other files. It travels when they do." },
            { t: "A worm", ok: true },
            { t: "Ransomware", ok: false, why: "That describes what it does on arrival. It says nothing about how it travels." },
          ],
        },
        {
          id: "sec.net.slow-the-spread",
          q: "An attacker already controls one laptop. Which steps slow the spread to others? (select all that apply)",
          a: "Automatic updates, no daily admin rights, laptops that refuse connections from other laptops, and a different admin password on each machine all slow the spread.",
          points: ["Laptops refuse connections from laptops", "A different admin password on each machine", "No daily admin rights", "Automatic updates"],
          options: [
            { t: "Laptops refuse connections from other laptops", ok: true },
            { t: "The same strong admin password on every machine", ok: false, why: "Found once, it opens them all. Use a different one on each machine." },
            { t: "A different admin password on each machine", ok: true },
            { t: "No admin rights for daily work", ok: true },
            { t: "A longer warning about attachments", ok: false, why: "That may slow the way in. The attacker is already inside." },
          ],
        },
        {
          id: "sec.net.lateral-question",
          q: "Besides \"how does it get in?\", what should you ask about every machine?",
          a: "Ask what it can reach next. The first machine is rarely the goal, and attackers move from machine to machine.",
          points: ["The first machine is rarely the goal", "Moving on is called lateral movement", "Ask what it can reach next"],
          options: [
            { t: "Which malware scanner does it run?", ok: false, why: "Scanners help, but don't lean on them. This doesn't tell you what a bad click costs." },
            { t: "How old is it, and when is it due to be replaced?", ok: false, why: "Age matters less than reach. A new laptop can open the same doors." },
            { t: "How much secret data is stored on it?", ok: false, why: "The accounts laptop holds little. The harm lies in what it can connect to." },
            { t: "What can an attacker reach from it next?", ok: true },
          ],
        },
      ],
    },
    "walls-and-what-gets-through": {
      attempt: "Your firewall lets only web traffic through to your website. Which attack does it still let in?",
      attemptOptions: [
        { t: "A stranger connecting straight to the database", ok: false, why: "That isn't web traffic to the website, so the rule refuses it." },
        { t: "SQL injection sent through a form on the website", ok: true, why: "It arrives through the web door, which has to be open. The fix belongs in the code." },
        { t: "A guest's phone opening a connection to the printer", ok: false, why: "That isn't web traffic to the website. It never matches this rule." },
        { t: "None, because everything else is refused", ok: false, why: "Refusing everything else helps, but attacks can travel inside traffic you allow." },
      ],
      recall: [
        {
          id: "sec.net.default-deny",
          q: "A firewall uses default deny. A new tool needs a connection that nobody has listed. What happens?",
          a: "It is refused until someone adds a rule. Whatever isn't on the list doesn't pass. The cost is that new tools fail at first.",
          points: ["Not on the list means refused", "New tools fail until a rule is added", "Apply it in both directions"],
          options: [
            { t: "It passes, and the firewall writes it to a log", ok: false, why: "That is default allow with a log. Default deny refuses it." },
            { t: "It passes if it comes from inside the office", ok: false, why: "Being inside earns nothing here. The connection has to be on the list." },
            { t: "It is refused until someone adds a rule for it", ok: true },
            { t: "It is refused for good, since rules can't change", ok: false, why: "Rules can be added. Someone must own them and remove old ones too." },
          ],
        },
        {
          id: "sec.net.outgoing",
          q: "Why refuse connections that the database starts towards the internet?",
          a: "A database that can't start a connection to the internet is a much worse place to steal from. Default deny applies to traffic going out as well.",
          points: ["Default deny covers outgoing traffic", "Stolen data has no easy way out"],
          options: [
            { t: "Stolen data then has no easy way out", ok: true },
            { t: "Customers then can't open the website", ok: false, why: "The website reaches the database by its own allowed line. Visitors aren't affected." },
            { t: "It makes every query faster", ok: false, why: "Speed isn't the reason. It is about what an intruder can do." },
            { t: "It stops SQL injection from reaching the database", ok: false, why: "Injection comes in through the website, along the line that must stay open." },
          ],
        },
        {
          id: "sec.net.firewall-blind",
          q: "What can a firewall that looks at addresses and ports not help with? (select all that apply)",
          a: "It can't see attacks inside allowed traffic, can't read encrypted content, and sees nothing when people go round it with a phone hotspot. It can refuse a connection that isn't on the list.",
          points: ["Attacks inside allowed traffic", "Encrypted content", "Ways round it, such as a hotspot"],
          options: [
            { t: "An attack inside a normal web request", ok: true },
            { t: "What is said inside an encrypted connection", ok: true },
            { t: "A camera trying to reach the database", ok: false, why: "This is what zones and default deny are good at. The connection is refused." },
            { t: "A laptop that uses a phone hotspot", ok: true },
          ],
        },
      ],
    },
    "watching-for-intruders": {
      attempt: "Your company makes 50,000 connections a day and one is hostile. A detector is wrong only once in 1,000. What will most of its alarms be?",
      attemptOptions: [
        { t: "Real, because it is right 999 times out of 1,000", ok: false, why: "That is the rate per connection. With so many harmless ones, the few mistakes pile up." },
        { t: "About half real and half false", ok: false, why: "There is one real one, and about 50 mistakes on harmless connections." },
        { t: "There will be no false alarms on most days", ok: false, why: "Once in 1,000 across 50,000 connections is about 50 every day." },
        { t: "False, about 50 for the one real one", ok: true, why: "50,000 divided by 1,000 is 50. Soon nobody opens the alarms." },
      ],
      recall: [
        {
          id: "sec.net.two-ways",
          q: "Which statements about the two ways to detect intruders are true? (select all that apply)",
          a: "Looking for known bad is precise and blind to anything new. Looking for unusual can catch new attacks, and it also catches harmless oddities, such as a designer uploading holiday photos.",
          points: ["Known bad: precise, blind to new things", "Unusual: catches new things, and harmless ones too"],
          options: [
            { t: "Looking for known bad misses attacks nobody has listed", ok: true },
            { t: "Looking for unusual can catch a new attack", ok: true },
            { t: "Looking for unusual raises no false alarms", ok: false, why: "It also catches the designer uploading holiday photos." },
            { t: "Looking for known bad mostly flags harmless traffic", ok: false, why: "It is the precise one. A match with a list of botnet controllers is rarely innocent." },
          ],
        },
        {
          id: "sec.net.good-signals",
          q: "A small team can handle three alerts. Which are worth having? (select all that apply)",
          a: "Pick signals that are almost never innocent: the database trying to reach the internet, a new admin account, and someone using a decoy login. A decoy has no real user, so any touch means something.",
          points: ["Signals that are rarely innocent", "Database reaching out", "New admin account", "Decoy login used"],
          options: [
            { t: "The database tries to reach the internet", ok: true },
            { t: "Someone uses a decoy login on the file server", ok: true },
            { t: "A laptop connects to a site it has not visited before", ok: false, why: "That happens all day for harmless reasons. Nobody would read these for long." },
            { t: "A new admin account appears", ok: true },
            { t: "A member of staff mistypes a password", ok: false, why: "That is almost always innocent, so it teaches people to ignore alerts." },
          ],
        },
        {
          id: "sec.net.separate-logs",
          q: "Servers send copies of their logs to a separate store. What should the servers be able to do there?",
          a: "Add but not delete. An intruder who controls a server can edit its own logs, so the copy must be out of reach.",
          points: ["An intruder can edit logs on the server", "Send copies as they're written", "Servers can add but not delete"],
          options: [
            { t: "Add and edit, so that mistakes can be fixed", ok: false, why: "An intruder on the server could then edit the evidence too." },
            { t: "Add new lines as they happen, but never delete", ok: true },
            { t: "Add and delete, so the store never fills up", ok: false, why: "An intruder would delete the lines that show what they did." },
            { t: "Read all of it, to compare with their own copy", ok: false, why: "Servers have no need for that, and an intruder could read what you know." },
          ],
        },
      ],
    },
    "zero-trust-stop-trusting-the-inside": {
      attempt: "Staff want to work from home. You consider a VPN that puts home laptops on the office network. What is the main weakness?",
      attemptOptions: [
        { t: "Traffic between home and the office can be read by anyone", ok: false, why: "A VPN is an encrypted tunnel. The road is covered. The trouble starts at the far end." },
        { t: "It stops working when the office Wi-Fi is busy", ok: false, why: "That would be a nuisance, not the main weakness. Ask what a connected laptop can reach." },
        { t: "A stolen home laptop then counts as being inside", ok: true, why: "Whoever is on the network can reach whatever the staff zone can reach." },
        { t: "Home laptops can't be given a second factor", ok: false, why: "People can use a second factor from anywhere. The weakness is trusting the network." },
      ],
      recall: [
        {
          id: "sec.net.zt-checks",
          q: "An access proxy sits in front of each internal tool. What does it ask about a request? (select all that apply)",
          a: "Who is this, what device are they using, and may this person use this tool. Being on a certain network earns nothing.",
          points: ["Who is this, with a second factor", "Is the device known and up to date", "May this person use this tool"],
          options: [
            { t: "Who is this?", ok: true },
            { t: "Is the laptop on the company's list, and up to date?", ok: true },
            { t: "Is the request coming from the office?", ok: false, why: "That earns nothing. The office Wi-Fi is worth no more than a café's." },
            { t: "May this person use this tool?", ok: true },
          ],
        },
        {
          id: "sec.net.services-prove",
          q: "Under zero trust, why does the database accept the website?",
          a: "Because the website holds the right credential, not because of the address it calls from. Services prove themselves too.",
          points: ["Services prove themselves too", "A credential, not an address"],
          options: [
            { t: "It calls from an address inside the office", ok: false, why: "An address isn't proof. It can be forged, and being inside earns nothing." },
            { t: "It holds the right credential", ok: true },
            { t: "It has connected safely before", ok: false, why: "Past visits don't count. Access is granted per session." },
            { t: "It sits behind a firewall", ok: false, why: "The wall is still useful, but it isn't what proves who is calling." },
          ],
        },
        {
          id: "sec.net.zt-keep-walls",
          q: "You move to zero trust. The door camera can never do a modern login. What do you do with your zones?",
          a: "Keep them. The camera stays behind its wall. Zero trust means not relying on the wall, not knocking it down.",
          points: ["Zones and logs stay", "Old devices stay behind the wall", "Don't rely on the wall alone"],
          options: [
            { t: "Remove them, because the proxy checks every request", ok: false, why: "The camera never goes through such a login, so it still needs a wall." },
            { t: "Remove them, but give the camera a longer password", ok: false, why: "It can't do a modern login. A wall is what limits its reach." },
            { t: "Move the camera to the staff zone, where people watch it", ok: false, why: "Then an infected camera could reach laptops and the file server." },
            { t: "Keep them, and leave the camera behind its own wall", ok: true },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
