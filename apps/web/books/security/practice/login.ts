import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "what-a-password-has-to-survive": {
      attempt: "To stop password guessing, your site locks an account after five wrong tries. What new problem does this create?",
      attemptOptions: [
        { t: "Attackers can read how many tries each account has left", ok: false, why: "Knowing the count gains them little. The trouble is what they can do to the owner." },
        { t: "The server has to store every wrong password that people type", ok: false, why: "It only needs to count failures. Storing what was typed would be a new danger." },
        { t: "None, since real owners rarely fail five times in a row", ok: false, why: "The five failures don't have to come from the owner." },
        { t: "Anyone who knows a customer's email can lock them out", ok: true, why: "Five wrong tries on purpose is all it takes. A growing wait after each failure is kinder." },
      ],
      recall: [
        {
          id: "sec.login.online-offline",
          q: "Your user table has been copied by a thief. Which defences still slow down the guessing? (select all that apply)",
          a: "After a leak the guessing is offline: it runs on the attacker's own computers, where you can't limit or see it. Only what was built into the stored data helps, which means slow hashing and long passwords.",
          points: ["Offline guessing runs on the attacker's hardware", "Your limits and logs don't apply", "Slow hashing and long passwords still help"],
          options: [
            { t: "The slow hash the passwords were stored with", ok: true },
            { t: "The limit of 10 guesses an hour on your login page", ok: false, why: "The guesses never reach your login page, so its limit is never applied." },
            { t: "Long passwords chosen by your users", ok: true },
            { t: "Alerts on failed logins in your logs", ok: false, why: "Offline guesses leave nothing in your logs. You may not know it's happening." },
          ],
        },
        {
          id: "sec.login.spraying",
          q: "One common password is tried once on each of 50,000 accounts. Where would you see it?",
          a: "This is password spraying. Each account has only one failure, so no single account looks odd. It shows up only when you count failures across all accounts.",
          points: ["One password, many accounts", "Limits per account never trigger", "Count failures across the whole site"],
          options: [
            { t: "In the failure count of each account", ok: false, why: "Each account has one failure, which looks like an ordinary typing mistake." },
            { t: "In the list of accounts that were locked that day", ok: false, why: "One failure won't lock anything, so the list stays empty." },
            { t: "In the total number of failures, counted across the whole site", ok: true },
            { t: "Nowhere, because these guesses are made offline", ok: false, why: "They are requests to your server, so you can see them if you add them up." },
          ],
        },
        {
          id: "sec.login.log-username",
          q: "A teammate wants to log the username from every failed login. What is the risk?",
          a: "People sometimes type their password into the username box. Logging the name from a failed login then writes a real password into your logs.",
          points: ["People mix up the two boxes", "The log would then hold real passwords"],
          options: [
            { t: "The logs grow so large that spraying is harder to spot", ok: false, why: "Size can be managed. The danger is what one of those lines may contain." },
            { t: "It slows each login, which helps an attacker time the replies", ok: false, why: "Writing a log line isn't the concern here. Its contents are." },
            { t: "Usernames are secret", ok: false, why: "A username says who you are. It isn't what proves it." },
            { t: "Somebody types a password into the wrong box, and it ends up in the logs", ok: true },
          ],
        },
      ],
    },
    "store-it-so-a-leak-hurts-less": {
      attempt: "You switch from a fast hash to a slow one, with a salt for each user. After a leak, which password is still in trouble?",
      attemptOptions: [
        { t: "Any password, since a hash can be run backwards once the salt is known", ok: false, why: "A hash can't be run backwards. An attacker has to guess and compare." },
        { t: "One that two users happen to share", ok: false, why: "The salt gives those two users different hashes, so sharing no longer shows." },
        { t: "One near the top of the list of common passwords", ok: true, why: "It's among the first guesses. Making each guess slow doesn't help if few are needed." },
        { t: "None of them, because each guess is now too slow to be worth making", ok: false, why: "Slow guesses still add up. Only passwords that need very many guesses are safe." },
      ],
      recall: [
        {
          id: "sec.login.salt",
          q: "What does a different salt for each user change for someone holding the stolen table?",
          a: "Two people with the same password now have different hashes. So one guess no longer tests everybody, and the work has to be repeated for each user. The salt itself isn't secret.",
          points: ["Same password, different hashes", "Each guess must be repeated per user", "The salt isn't secret"],
          options: [
            { t: "They must first find the salt, which is stored somewhere else", ok: false, why: "The salt sits beside the hash and isn't secret. The separate secret key is another idea." },
            { t: "They must repeat each guess for every user", ok: true },
            { t: "Each single guess takes far more time and memory to work out", ok: false, why: "That's the job of the slow hash. A salt adds almost nothing to one guess." },
            { t: "Weak passwords become strong", ok: false, why: "A common password is still guessed early. It just has to be guessed for each user." },
          ],
        },
        {
          id: "sec.login.rehash-moment",
          q: "You raise the hash settings. Why are old hashes upgraded when people log in, and not all at once overnight?",
          a: "Making a new hash needs the password itself, and the stored hash can't be turned back into it. A successful login is the one moment you hold the password.",
          points: ["A new hash needs the password", "A hash can't be run backwards", "Login is when you hold it"],
          options: [
            { t: "Hashing everyone in one night would use too much memory for one server", ok: false, why: "You could spread the work out. What you lack is the password." },
            { t: "Old hashes stay valid only until the next login", ok: false, why: "They stay valid. The settings are kept inside the result, so old ones still verify." },
            { t: "Login is the one time you hold the password", ok: true },
            { t: "The salt has to be picked by the user while signing in", ok: false, why: "The library adds the salt. The user never sees it." },
          ],
        },
        {
          id: "sec.login.cost-tradeoff",
          q: "What do you accept when you turn up the cost of the password hash? (select all that apply)",
          a: "Each login uses more memory and processor time, and a flood of logins can exhaust your servers. It buys time after a leak, but doesn't rescue very common passwords.",
          points: ["More memory and time per login", "A flood of logins can exhaust servers", "Very common passwords still fall"],
          options: [
            { t: "A flood of logins can exhaust your servers", ok: true },
            { t: "Every login takes more memory and processor time", ok: true },
            { t: "Users must choose new passwords", ok: false, why: "Nobody has to change anything. Hashes are upgraded as people log in." },
            { t: "Losing the settings means nobody can log in", ok: false, why: "The settings are kept inside each result. It's losing the separate secret key that locks everyone out." },
          ],
        },
      ],
    },
    "what-current-guidance-says": {
      attempt: "Your company makes everyone change their password every 90 days. What does this mostly lead to?",
      attemptOptions: [
        { t: "Fewer break-ins, because a stolen password soon stops working", ok: false, why: "The new password is often easy to work out from the old one, so little is gained." },
        { t: "Longer passwords, as people get practice at choosing", ok: false, why: "People take the shortest way that passes the rule. They change a word or a number." },
        { t: "More people using a password manager with random passwords", ok: false, why: "Some may, but the common way of coping is a small edit to the old password." },
        { t: "Small changes that are easy to guess from the old password", ok: true, why: "Autumn24! becomes Winter24!. In one study, over 40% of new passwords could be worked out from earlier ones." },
      ],
      recall: [
        {
          id: "sec.login.nist-rules",
          q: "Which rules match NIST's 2025 guidance? (select all that apply)",
          a: "Ask for at least 15 characters if the password is the only check, or 8 with a second factor. Allow at least 64. Drop the rules on character types and regular changes, and reject common, expected and leaked passwords.",
          points: ["15 alone, 8 with a second factor", "Allow at least 64", "No character mix, no timed changes", "Reject known bad passwords"],
          options: [
            { t: "At least 15 characters when the password is the only check", ok: true },
            { t: "At least one capital, one digit and one symbol", ok: false, why: "That rule is gone. People meet it in ways that are easy to guess." },
            { t: "Reject passwords known from leaks", ok: true },
            { t: "A new password every 90 days", ok: false, why: "Change it only when there's evidence of a leak." },
            { t: "Allow at least 64 characters", ok: true },
          ],
        },
        {
          id: "sec.login.paste",
          q: "A bank's site blocks pasting into the password box \"for security\". What does this do to users?",
          a: "It gets in the way of password managers, which make a different random password per site and fill it in only at the right address. People go back to short passwords they can remember.",
          points: ["It blocks password managers", "Users fall back to short, memorable passwords", "Managers fill in only at the right address"],
          options: [
            { t: "It keeps their passwords out of the hands of fake sites", ok: false, why: "It does the opposite. A manager fills in only at the right address, and this blocks it." },
            { t: "It pushes them back to short passwords they can remember", ok: true },
            { t: "It protects them from guessing after a leak of the bank's table", ok: false, why: "How a password was entered makes no difference once the table has leaked." },
            { t: "Nothing much", ok: false, why: "It breaks the tool that gives each site its own random password." },
          ],
        },
        {
          id: "sec.login.auditor",
          q: "An auditor insists on 90-day changes for one system, and the contract really does demand it. What do you do?",
          a: "Show the auditor the current NIST page first. If the rule stays, meet it where it applies and nowhere else.",
          points: ["Check the current text of the contract", "Show the NIST guidance", "Limit the rule to where it applies"],
          options: [
            { t: "Follow it on that system only", ok: true },
            { t: "Apply it everywhere, so that all systems have the same rule", ok: false, why: "That spreads a harmful habit to places where nobody asked for it." },
            { t: "Ignore it, since NIST dropped the rule in 2017", ok: false, why: "NIST's change doesn't cancel your contract. You can argue, but it still binds you." },
            { t: "Drop the block list there", ok: false, why: "The block list does the most work of all the rules. Nothing here asks you to remove it." },
          ],
        },
      ],
    },
    "stolen-lists-and-stuffing": {
      attempt: "Your shop never leaked anything, yet thousands of logins arrive with the correct password. What is the likeliest reason?",
      attemptOptions: [
        { t: "Your password hash is too fast", ok: false, why: "The hash matters only after your own table leaks. Here it hasn't." },
        { t: "Attackers guessed them slowly enough to stay below your limits", ok: false, why: "Guessing gives many failures per account. These come right on the first try." },
        { t: "Customers used the same password on a site that leaked", ok: true, why: "This is credential stuffing. Pairs stolen from one site are tried on others." },
        { t: "Someone is listening to the traffic between customers and your shop", ok: false, why: "Reused passwords explain it more simply, and are far more common." },
      ],
      recall: [
        {
          id: "sec.login.stuffing-limits",
          q: "Why do strict limits per account do little against credential stuffing?",
          a: "Stuffing isn't guessing. The attacker already has an email and password from another site and tries each pair about once, so a limit on failures per account is never reached.",
          points: ["The pairs are already known", "About one try per person", "Per-account limits never trigger"],
          options: [
            { t: "The tries happen on the attacker's own computers, out of your sight", ok: false, why: "That's offline guessing. Stuffing happens at your login page." },
            { t: "Limits stop working once a password has leaked", ok: false, why: "The limits still work. They just count failures, and there are hardly any per account." },
            { t: "The passwords are too long", ok: false, why: "Length doesn't matter here. The attacker already has the whole password." },
            { t: "Each account gets only a try or two", ok: true },
          ],
        },
        {
          id: "sec.login.hibp",
          q: "How does the Have I Been Pwned check work without seeing the password?",
          a: "Your server hashes the password with SHA-1 and sends only the first five characters of the hash. It gets back the matching endings and compares them itself.",
          points: ["Hash with SHA-1 on your server", "Send only the first five characters", "Compare the returned endings yourself"],
          options: [
            { t: "You send the first five characters of the password", ok: false, why: "That would give away a good part of the password. It's five characters of the hash." },
            { t: "You send the full SHA-1 hash, which can't be run backwards", ok: false, why: "The full hash is never sent. A common password could be guessed from it." },
            { t: "You send the first five characters of its hash", ok: true },
            { t: "You download every leaked password and search the list each night", ok: false, why: "The check sends a short piece of the hash and gets back only the matching endings." },
          ],
        },
        {
          id: "sec.login.stuffing-signs",
          q: "Which signs point to stuffing on your site? (select all that apply)",
          a: "The failure rate jumps while each account sees only a try or two. Many accounts are tried from one network or kind of browser. Successful logins come from new devices and go straight to saved cards or the email setting.",
          points: ["Failures jump across the site, not per account", "Many accounts from one network or browser", "New devices going straight to cards or email settings"],
          options: [
            { t: "The failure rate jumps, with a try or two per account", ok: true },
            { t: "One account sees thousands of failures in an hour", ok: false, why: "That's someone guessing one person's password. Stuffing spreads over many accounts." },
            { t: "New devices log in and go straight to saved cards", ok: true },
            { t: "Many accounts are tried from one kind of browser", ok: true },
            { t: "Password resets take longer than usual to arrive", ok: false, why: "Slow mail is a different problem. Stuffing uses the normal login with a working password." },
          ],
        },
      ],
    },
    "second-factors-ranked": {
      attempt: "Maya types her password and a six-digit app code into a fake copy of your login page. Does the code protect her?",
      attemptOptions: [
        { t: "Yes, since the code changes too fast for anyone to use it", ok: false, why: "The fake page passes it on straight away, while it still works." },
        { t: "Yes, because the code only works from Maya's own phone", ok: false, why: "Her phone makes the code, but it works wherever it's typed." },
        { t: "No, because app codes can be worked out from the password", ok: false, why: "The code doesn't come from the password. The trouble is that she gave away both." },
        { t: "No, the fake page can pass the code on in time", ok: true, why: "A code proves that Maya has the phone. It says nothing about which site she typed it into." },
      ],
      recall: [
        {
          id: "sec.login.factor-kinds",
          q: "Which of these is a real second factor, on top of a password?",
          a: "A second factor must be of a different kind: something you have or something you are, next to something you know. Then stealing one isn't enough.",
          points: ["Know, have, are", "The second must be a different kind", "Two passwords are one kind"],
          options: [
            { t: "A second password that must differ from the first one", ok: false, why: "Both are things you know, so whatever stole one can steal the other." },
            { t: "A PIN sent by post and learned by heart", ok: false, why: "Once it's learned by heart, it's another thing you know." },
            { t: "A security key on a keyring", ok: true },
            { t: "The answer to a question about your first school", ok: false, why: "That's still something you know, and others may know it too." },
          ],
        },
        {
          id: "sec.login.phish-resistant",
          q: "Which of these resists phishing?",
          a: "Only a passkey or hardware security key does. Typed codes and prompts can be passed on by a fake page, because they don't say which site they were meant for.",
          points: ["Passkeys and security keys only", "Codes don't say which site", "SMS adds the SIM swap risk"],
          options: [
            { t: "A code from an authenticator app", ok: false, why: "A fake page can pass the code on while it still works." },
            { t: "A prompt where you type the number shown on the screen", ok: false, why: "It stops careless taps, but a convincing fake page can show the same number." },
            { t: "A hardware security key", ok: true },
            { t: "An SMS code", ok: false, why: "It can be passed on like any code, and someone may take over the phone number too." },
          ],
        },
        {
          id: "sec.login.match-factor",
          q: "Your site has a few administrators and many ordinary customers. Which choices make sense? (select all that apply)",
          a: "Match the factor to who is after you. Administrators are few and can open everything, so require security keys or passkeys. For ordinary customers an app code may be plenty, and even SMS beats nothing.",
          points: ["Strongest factor for administrators", "The choice depends on who's after you", "A weak second factor still beats none"],
          options: [
            { t: "Require security keys or passkeys for administrators", ok: true },
            { t: "Offer nothing until every customer can have a security key", ok: false, why: "A weak second factor still beats none. In Google's study, SMS blocked 96% of bulk phishing." },
            { t: "Let customers of a low-risk site use app codes", ok: true },
            { t: "Send administrators' codes by email", ok: false, why: "Email is the weakest on the list, and NIST rules it out for login codes." },
          ],
        },
      ],
    },
    "passkeys-why-phishing-stops-working": {
      attempt: "Maya uses a passkey for your site. A fake page fools her completely and she tries to sign in. What happens?",
      attemptOptions: [
        { t: "The fake page gets her private key", ok: false, why: "The private key is never sent to any page, real or fake." },
        { t: "She signs in, but your server blocks the unknown computer", ok: false, why: "It never gets that far. The stop comes from her device, not your server." },
        { t: "Her device won't use the passkey at that address", ok: true, why: "A passkey belongs to one site's address. Software checks that, so it doesn't matter that Maya was fooled." },
        { t: "Her fingerprint is sent to the fake page, but the password isn't", ok: false, why: "The fingerprint check stays on the device. It's never sent anywhere." },
      ],
      recall: [
        {
          id: "sec.login.passkey-leak",
          q: "Your user table leaks, and everyone in it signs in with a passkey. What did the thief get that lets them sign in?",
          a: "Nothing. The server holds only public keys, which can check a signature but can't make one. There is no password in the table to guess.",
          points: ["The server stores the public key", "It can check signatures, not make them", "No password to guess"],
          options: [
            { t: "Private keys, protected by a slow hash that takes time to guess", ok: false, why: "Your server never had the private keys. They stay with the user's device or manager." },
            { t: "Fingerprints", ok: false, why: "The finger or face check stays on the device." },
            { t: "Old signed challenges, which can be sent again", ok: false, why: "Each sign-in uses a fresh challenge, so a recorded answer is no good later." },
            { t: "Nothing, as a public key can only check signatures", ok: true },
          ],
        },
        {
          id: "sec.login.passkey-signed",
          q: "What does the device sign when Maya signs in with a passkey?",
          a: "It signs the server's fresh challenge together with the address of the page that is asking. The challenge stops old answers being reused, and the address stops a fake site using hers.",
          points: ["The fresh challenge", "The address of the page asking", "The server checks both and the signature"],
          options: [
            { t: "Her password together with the time", ok: false, why: "There's no password in it, and freshness comes from the challenge." },
            { t: "The challenge alone, since the browser checks the address by itself", ok: false, why: "The address is signed as well, and your server checks it." },
            { t: "The challenge and the page's address", ok: true },
            { t: "Her username and a picture of her fingerprint", ok: false, why: "The fingerprint only unlocks the device. It never leaves it." },
          ],
        },
        {
          id: "sec.login.passkey-gaps",
          q: "Everyone on your site now has a passkey. What can still go wrong? (select all that apply)",
          a: "Malware on the device or a stolen session cookie gets round the login. A leftover password option can still be phished. And a user who loses every device needs a way back in.",
          points: ["Malware or a stolen session cookie", "A leftover password can be phished", "Losing every device"],
          options: [
            { t: "A session cookie is stolen after the login", ok: true },
            { t: "A fake page asks for the password you still accept", ok: true },
            { t: "A fake page passes on your challenge and gets a usable answer", ok: false, why: "The device won't use the passkey at another address, so there's no answer to pass back." },
            { t: "Someone loses every device they own", ok: true },
            { t: "A weak passkey is guessed from a list of common ones", ok: false, why: "People don't choose passkeys. The device makes the keys." },
          ],
        },
      ],
    },
    "getting-back-in": {
      attempt: "Your login needs a passkey. Your \"lost my device\" page needs only a link sent by email. How hard is it to get into an account?",
      attemptOptions: [
        { t: "As hard as getting past the passkey, because that is the main door", ok: false, why: "An attacker picks the door. They won't choose the harder one." },
        { t: "As hard as getting into the mailbox", ok: true, why: "Recovery is a second front door, and attackers use the weaker of the two." },
        { t: "As hard as both together, because the two checks add up", ok: false, why: "They'd add up only if both were asked for. Here either one is enough." },
        { t: "Impossible without the passkey", ok: false, why: "The recovery page exists to let people in without it." },
      ],
      recall: [
        {
          id: "sec.login.reset-reply",
          q: "Someone asks for a reset for an address with no account. What should the page say?",
          a: "The same thing, in the same time, as for an address that does have an account. Otherwise strangers can find out who your customers are.",
          points: ["Same reply either way", "Same time either way", "Hides who has an account"],
          options: [
            { t: "\"No account found\", so that people notice a typing mistake", ok: false, why: "It's friendly, but it lets strangers test which addresses are your customers." },
            { t: "The usual reply, but faster, as there's no email to send", ok: false, why: "The time gives it away as clearly as the words would." },
            { t: "An error", ok: false, why: "An error only for unknown addresses tells strangers which ones are known." },
            { t: "The same reply as always, after the same time", ok: true },
          ],
        },
        {
          id: "sec.login.reset-token",
          q: "Which belong in a well-made reset link? (select all that apply)",
          a: "The token is long and random, works once, expires soon and is stored as carefully as a password. If the account has a second factor, ask for it too, because the link only proves control of the mailbox.",
          points: ["Long, random, single use, short life", "Stored like a password", "Ask for the second factor too"],
          options: [
            { t: "A long random token that works once", ok: true },
            { t: "A second factor check, if the account has one", ok: true },
            { t: "A token that stays valid until the user gets round to it", ok: false, why: "It should expire soon. An old link in a mailbox is a way in." },
            { t: "A token stored as it is, since it isn't a password", ok: false, why: "Store it as carefully as a password. Whoever reads it can take the account." },
          ],
        },
        {
          id: "sec.login.recovery-wait",
          q: "A customer has lost both ways into an account that matters. What is a sound way to let them back in?",
          a: "Go slowly. Tell every known contact, wait a day or two before giving access, and let the owner cancel. The wait annoys genuine users, so keep it for accounts where a theft would hurt more.",
          points: ["Tell every known contact", "Wait a day or two", "The real owner can cancel"],
          options: [
            { t: "Ask three security questions, and let them in if all are right", ok: false, why: "Answers can be guessed, and owners forget them. Never make them the only method." },
            { t: "Tell every known contact, then wait a day or two", ok: true },
            { t: "Have support let them in at once if they sound genuine on the phone", ok: false, why: "Support staff can be fooled. They need the same rules as everyone else." },
            { t: "Check their voice", ok: false, why: "NIST doesn't allow voice at all, and biometrics need a physical device with them." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
