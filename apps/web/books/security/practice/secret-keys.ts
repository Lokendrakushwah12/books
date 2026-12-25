import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "what-a-cipher-promises": {
      attempt: "You encrypt the disk that holds customers' tax numbers. Which of these does it stop?",
      attemptOptions: [
        { t: "Someone who signs in with a stolen staff login", ok: false, why: "The running system unlocks the data for whoever asks, and the stolen login asks." },
        { t: "Someone who takes over the web server", ok: false, why: "If the server can decrypt the numbers, so can a person who controls it." },
        { t: "Someone who walks off with the disk", ok: true, why: "The thief has the ciphertext but not the key. That's the case disk encryption is for." },
        { t: "Someone who changes a record through your own admin page", ok: false, why: "The page works on unlocked data. Encrypting the disk plays no part there." },
      ],
      recall: [
        {
          id: "sec.secret.cipher-promise",
          q: "Someone has your ciphertext but not the key. What can they still learn?",
          a: "Roughly how long the data is. The cipher hides what's inside, even from someone who knows the algorithm and can guess most of the message.",
          points: ["The contents stay hidden", "The rough length shows", "Knowing the algorithm doesn't help"],
          options: [
            { t: "The contents, if they know which algorithm was used", ok: false, why: "A good cipher holds even when the algorithm is known. Only the key is secret." },
            { t: "Roughly how long the data is", ok: true },
            { t: "The rest of a message, once they've guessed most of it correctly", ok: false, why: "The promise holds even when they can guess most of the message." },
            { t: "Nothing at all", ok: false, why: "Size still shows, along with when it was sent and between whom." },
          ],
        },
        {
          id: "sec.secret.kerckhoffs",
          q: "A colleague says your scrambling is safe because nobody has seen the code. What is the best reply?",
          a: "Design as if the attacker already has the source code. Code sits on laptops, in backups and with former staff, and can't be changed quickly. A key is short and can be replaced.",
          points: ["Assume the code is known", "Code spreads and is slow to change", "A key can be replaced"],
          options: [
            { t: "Fine, provided the code is kept in a private repository", ok: false, why: "Private code is still on laptops, in backups and with people who have left." },
            { t: "Only the key should need to be secret", ok: true },
            { t: "Then keep both the code and the key secret, and it's twice as safe", ok: false, why: "Hidden code isn't something to count on. If it leaks, you can't change it in an afternoon." },
            { t: "Publish the key too", ok: false, why: "The key is the one thing that must stay secret." },
          ],
        },
        {
          id: "sec.secret.not-promised",
          q: "Which jobs does encryption alone leave undone? (select all that apply)",
          a: "Encryption hides contents. It doesn't show that a message is unchanged, hide size, time, sender and receiver, or protect against someone who has the key.",
          points: ["No protection from edits", "Pattern of use stays visible", "No help against a key holder"],
          options: [
            { t: "Showing that the message wasn't changed", ok: true },
            { t: "Hiding who sent it and when", ok: true },
            { t: "Hiding what it says from someone without the key", ok: false, why: "This is the one thing it does promise." },
            { t: "Stopping someone who has the key", ok: true },
          ],
        },
      ],
    },
    "one-time-pad-perfect-and-unusable": {
      attempt: "One cipher can't be broken by any computer, ever. Why doesn't everybody use it?",
      attemptOptions: [
        { t: "Its key must be as long as all the data you'll ever send", ok: true, why: "To protect a 1 GB file you must first share 1 GB of key in secret." },
        { t: "It is far too slow, since every letter needs its own long calculation", ok: false, why: "The calculation is a simple addition. Getting the key across is the hard part." },
        { t: "It is still a secret held by governments", ok: false, why: "It's well known, and you can do it by hand with four letters." },
        { t: "It works only on letters, not on files", ok: false, why: "The same idea works on any data. Its key is what makes it unusable." },
      ],
      recall: [
        {
          id: "sec.secret.perfect-secrecy",
          q: "You hold the ciphertext IHXM, made with a one-time pad. You try every possible four-letter key. What do you learn?",
          a: "Nothing about the message. One key gives SELL, another gives KEEP, and every four-letter message has a key that fits. No key is more likely than another, so more computing power doesn't help.",
          points: ["Every message has a key that fits", "All keys are equally likely", "More computing power doesn't help"],
          options: [
            { t: "The message, since only one key gives a real word", ok: false, why: "SELL and KEEP both come out, each with its own key, and so does every other word." },
            { t: "The key, once you have found a word that makes sense in the order", ok: false, why: "Many words make sense. Nothing in the ciphertext prefers one of them." },
            { t: "The first letter", ok: false, why: "Each letter has its own random shift, so none of them gives anything away." },
            { t: "Nothing, as every message has a key that fits", ok: true },
          ],
        },
        {
          id: "sec.secret.pad-reuse",
          q: "Two messages were encrypted with the same pad. What can someone with both ciphertexts do?",
          a: "Subtract one from the other. The key cancels out, leaving the difference between the two messages, and with some guessing that is often enough to read both.",
          points: ["Subtracting cancels the key", "The difference between messages is left", "Often enough to read both"],
          options: [
            { t: "Read neither, because the pad itself is still random and unknown", ok: false, why: "They don't need the pad. It cancels out when they subtract." },
            { t: "Cancel out the key and often work out both messages", ok: true },
            { t: "Read the second message only", ok: false, why: "The two are in the same position. What's left is the difference between them." },
            { t: "Tell that a pad was reused, but learn nothing about the contents", ok: false, why: "The difference between the messages tells a lot, with some guessing." },
          ],
        },
        {
          id: "sec.secret.stream-cipher",
          q: "A stream cipher stretches a short key into a keystream. What does it have in common with the one-time pad? (select all that apply)",
          a: "Both weaknesses come along: reusing the keystream gives messages away, and ciphertext can be edited blind. What's lost is perfect secrecy, which becomes only far too expensive to break.",
          points: ["Reuse still gives messages away", "Still can be edited blind", "Secrecy is no longer perfect"],
          options: [
            { t: "Using the same keystream twice gives messages away", ok: true },
            { t: "Someone can change the message without seeing the key", ok: true },
            { t: "The secrecy is perfect against any computer", ok: false, why: "That was lost with the short key. It's now only far too expensive to break." },
            { t: "The key must be as long as the data", ok: false, why: "Dropping that giant key is the reason stream ciphers exist." },
          ],
        },
      ],
    },
    "blocks-and-modes": {
      attempt: "You encrypt a salary band column with AES. Each value is encrypted alone, with the same key. What can someone with a copy of the table learn?",
      attemptOptions: [
        { t: "Nothing, since AES has never been broken", ok: false, why: "Nobody has to break AES. Equal values give equal results, and that shows." },
        { t: "The key, by comparing enough rows", ok: false, why: "Comparing rows doesn't give the key. It gives groups of equal values." },
        { t: "The exact salary bands, once they have enough rows to compare them all", ok: false, why: "They can't read a value from the table alone. They can only see which ones match." },
        { t: "Which people share a band, though not what the band is", ok: true, why: "If they know their own band too, they have identified everybody in it." },
      ],
      recall: [
        {
          id: "sec.secret.ecb",
          q: "Why is ECB the mode to avoid for data?",
          a: "It encrypts each block by itself, so the same 16 bytes under the same key always give the same output. Repeats show through, and a block copied into another record decrypts cleanly.",
          points: ["Each block by itself", "Equal blocks give equal output", "Blocks can be copied between records"],
          options: [
            { t: "Equal blocks give equal output", ok: true },
            { t: "It uses a shorter key than the other modes do", ok: false, why: "The key is the same. The mode only says how blocks are chained." },
            { t: "It needs a start value that nobody can predict", ok: false, why: "That's CBC. ECB has no start value, which is part of its trouble." },
            { t: "It works on blocks of 16 bytes, while others take whole files", ok: false, why: "AES always works on 16 bytes. The mode decides how the blocks are joined." },
          ],
        },
        {
          id: "sec.secret.iv",
          q: "Which are true of the start value, or IV? (select all that apply)",
          a: "It makes two encryptions of the same message look different. It isn't secret and is stored next to the ciphertext. In CTR and GCM it must never repeat under one key.",
          points: ["Makes equal messages look different", "Not secret, stored with the ciphertext", "Must not repeat in CTR and GCM"],
          options: [
            { t: "It makes two encryptions of one message look different", ok: true },
            { t: "It must be kept as secret as the key", ok: false, why: "It isn't secret. You store it next to the ciphertext." },
            { t: "In GCM it must never repeat under one key", ok: true },
            { t: "In CTR it also shows whether the data was edited", ok: false, why: "CTR doesn't detect edits. GCM adds a check for that." },
            { t: "It can be stored next to the ciphertext", ok: true },
          ],
        },
        {
          id: "sec.secret.padding-oracle",
          q: "A server answers \"bad padding\" and \"bad message\" differently, and this leaks plaintext. What is the real cure?",
          a: "Reject altered messages before decrypting them. Rewording the error only hides one hint, while the server goes on decrypting messages that somebody changed.",
          points: ["Different answers give hints", "Hints add up to the plaintext", "Check for changes before decrypting"],
          options: [
            { t: "Give the same error text for both", ok: false, why: "The cure isn't a better error message. The altered message shouldn't be decrypted at all." },
            { t: "Use a longer key, so that more hints would be needed", ok: false, why: "The hints give the plaintext without the key, so its length doesn't matter." },
            { t: "Reject altered messages before decrypting", ok: true },
            { t: "Switch to ECB", ok: false, why: "ECB leaks repeats and doesn't detect edits either." },
          ],
        },
      ],
    },
    "keeping-it-unchanged": {
      attempt: "Your site stores role=user in an encrypted cookie. The key is safe and the cipher is strong. Can a user change the role?",
      attemptOptions: [
        { t: "No, changing the cookie would turn it into noise", ok: false, why: "In some modes a changed bit in the ciphertext changes just the same bit of the plaintext." },
        { t: "Possibly, because encryption alone doesn't detect edits", ok: true, why: "With CTR mode, for example, someone who knows the layout can edit it without the key." },
        { t: "Only if they can first find the key by trying many values", ok: false, why: "The key isn't needed. They edit the ciphertext without reading it." },
        { t: "No, since the server would see that the value isn't its own", ok: false, why: "It decrypts to a tidy value. Without a tag there's nothing to notice." },
      ],
      recall: [
        {
          id: "sec.secret.mac-not-hash",
          q: "Why doesn't a plain SHA-256 hash next to the message protect it from edits?",
          a: "A hash has no key, so anyone can edit the message and attach a new hash. A MAC such as HMAC needs the secret key to make a valid tag.",
          points: ["A hash has no key", "Anyone can work out a new one", "HMAC needs the secret key"],
          options: [
            { t: "SHA-256 is too short, so two messages often share a hash", ok: false, why: "Nobody has to find a clash. They just work out a new hash." },
            { t: "The hash can be run backwards to give the message", ok: false, why: "A hash is one-way. And the problem here is edits, not reading." },
            { t: "A hash changes only when many bits of the message have changed", ok: false, why: "One bit is enough to change it. The trouble is who can make a new one." },
            { t: "Anyone who edits the message can make a new hash to match", ok: true },
          ],
        },
        {
          id: "sec.secret.aad",
          q: "Customer 42's encrypted tax number is copied into customer 97's row. What stops it from opening there?",
          a: "Associated data such as customer:42:tax-number. It isn't hidden, but the tag covers it. When the row for customer 97 passes its own context, the check fails.",
          points: ["Associated data isn't hidden", "The tag covers it", "A different context fails the check"],
          options: [
            { t: "The customer id, passed as associated data", ok: true },
            { t: "The nonce, which is different in each row", ok: false, why: "The nonce would be copied along with the ciphertext, so it would still fit." },
            { t: "The tag alone, as it notices any ciphertext that has moved", ok: false, why: "The tag notices changes to what it covers. Without context, a moved copy is unchanged." },
            { t: "The key, since each row is locked with its own", ok: false, why: "One key seals many rows here. The context is what ties a value to a row." },
          ],
        },
        {
          id: "sec.secret.tag-limits",
          q: "You use AES-GCM. Which of these do you still have to handle yourself? (select all that apply)",
          a: "Stop if the check fails, and don't use or log partial output. The tag also can't tell you whether you've seen a message before, so you need replay defences.",
          points: ["Stop when the check fails", "Don't use or log partial output", "A tag says nothing about replays"],
          options: [
            { t: "An old, valid message being sent again", ok: true },
            { t: "Stopping, without using partial output, when the check fails", ok: true },
            { t: "Adding an HMAC to detect edits", ok: false, why: "AES-GCM encrypts and adds a tag in one call. That's why it's preferred." },
            { t: "Hiding the associated data, since GCM encrypts it", ok: false, why: "Associated data isn't encrypted. It's only covered by the tag, so don't put secrets there." },
          ],
        },
      ],
    },
    "hashes-and-the-birthday-problem": {
      attempt: "How many people must be in a room before two of them probably share a birthday?",
      attemptOptions: [
        { t: "About 183, half the days in a year", ok: false, why: "That's closer to somebody matching you. Here any two people will do." },
        { t: "About 365, one for each day", ok: false, why: "With that many people, a match is all but certain long before." },
        { t: "About 100, roughly a quarter of the days in the year", ok: false, why: "Far fewer. The number of pairs grows much faster than the number of people." },
        { t: "About 23", ok: true, why: "23 people make 253 pairs, and the odds of a match are just over half." },
      ],
      recall: [
        {
          id: "sec.secret.birthday-names",
          q: "You name uploads with 8 random hex characters: 32 bits, over four billion names. When does a clash become as likely as not?",
          a: "At about 77,000 uploads. The first match comes after roughly 2^(n/2) items, because it's the pairs that count, not the items.",
          points: ["Any two items may match", "Roughly the square root of all values", "About 77,000 for 32 bits"],
          options: [
            { t: "At about two billion uploads, half of all names", ok: false, why: "That counts items. Any two uploads may clash, so count the pairs." },
            { t: "At about 77,000 uploads", ok: true },
            { t: "At about 400 million uploads, a tenth of the names", ok: false, why: "Still far too many. The rule is the square root, not a share." },
            { t: "Only after four billion uploads, when the names run out", ok: false, why: "A clash is certain by then. It becomes likely much earlier." },
          ],
        },
        {
          id: "sec.secret.hash-properties",
          q: "Someone finds two different contracts with the same fingerprint. Which property of the hash has failed?",
          a: "Collision resistance: you shouldn't be able to find any two inputs with the same fingerprint. A signature on one contract would now fit the other.",
          points: ["Collision-resistant: no two inputs match", "One-way: can't go back from a fingerprint", "A signature on one fits the other"],
          options: [
            { t: "One-way", ok: false, why: "That's about going back from a fingerprint to an input. Here two inputs match." },
            { t: "Collision resistance", ok: true },
            { t: "Secrecy, since the key must have leaked", ok: false, why: "A hash has no key and keeps nothing secret." },
            { t: "None, as clashes are bound to exist somewhere", ok: false, why: "They do exist, but nobody should be able to find one." },
          ],
        },
        {
          id: "sec.secret.hash-jobs",
          q: "Which jobs are matched with the right tool? (select all that apply)",
          a: "Use SHA-256 or SHA-3 to fingerprint a file, HMAC to prove a message came from a key holder, and a slow password hash for passwords.",
          points: ["Fingerprints: SHA-256 or SHA-3", "Key holder's message: HMAC", "Passwords: a slow password hash"],
          options: [
            { t: "Fingerprint a file: SHA-256", ok: true },
            { t: "Store passwords: SHA-256 with a salt", ok: false, why: "It's too fast, so guesses are cheap. Use a slow password hash." },
            { t: "Prove a message came from a key holder: HMAC", ok: true },
            { t: "Fingerprint data you'll sign: MD5", ok: false, why: "MD5 collisions are easy to make, so a signature could fit another file." },
          ],
        },
      ],
    },
    "randomness-and-nonces": {
      attempt: "A service encrypts with AES-GCM and uses a counter, 1, 2, 3, as the one-time value for each message. After a restart the counter begins at 1 again. What happens?",
      attemptOptions: [
        { t: "Decryption starts to fail, so you notice within minutes", ok: false, why: "Everything still encrypts and decrypts. Nothing crashes and no test fails." },
        { t: "Nothing bad, because the key hasn't changed or leaked", ok: false, why: "The same key is the problem. The same key and number give the same keystream." },
        { t: "Messages lose their protection, and nothing shows it", ok: true, why: "It's the reused one-time pad again, and nothing tells you about it." },
        { t: "The library sees the repeated number and picks a new one", ok: false, why: "It can't know what was used before the restart. Avoiding repeats is your job." },
      ],
      recall: [
        {
          id: "sec.secret.nonce-repeat",
          q: "One nonce was used twice under an AES-GCM key. What is lost? (select all that apply)",
          a: "The messages that share the nonce lose their secrecy. The key also loses its power to detect forgeries, and that hits every message under the key.",
          points: ["The clashing messages lose secrecy", "The key can't detect forgeries any more", "The second part hits every message"],
          options: [
            { t: "The secrecy of the two messages that share it", ok: true },
            { t: "The ability to detect forgeries, for all messages under that key", ok: true },
            { t: "The ability to decrypt older messages", ok: false, why: "They still decrypt perfectly, which is why nobody notices." },
            { t: "Nothing, provided the nonce was kept secret", ok: false, why: "A nonce needn't be secret. It must not repeat." },
          ],
        },
        {
          id: "sec.secret.random-nonce-limit",
          q: "You pick GCM nonces at random. Why does each key still have a limit of 2^32 encryptions?",
          a: "Random values can clash, as in the birthday problem. NIST's limit of about 4.3 billion encryptions keeps that unlikely. Change the key well before you get there.",
          points: ["Random values can clash", "NIST's limit: 2^32 per key", "Change the key well before"],
          options: [
            { t: "The key wears out and becomes easier to guess", ok: false, why: "The key is as hard to guess as before. The clash is between nonces." },
            { t: "Two nonces picked at random may turn out the same", ok: true },
            { t: "The random generator runs out of unpredictable values", ok: false, why: "The generator can go on. The more nonces you draw, the likelier a match is." },
            { t: "After that the counter goes back to zero and starts over", ok: false, why: "There's no counter to go back when nonces are random." },
          ],
        },
        {
          id: "sec.secret.math-random",
          q: "A teammate makes password reset tokens with Math.random(). What is wrong with that?",
          a: "Its output can be predicted from earlier output. It's made for games and animations. Use the operating system's generator, such as randomBytes from node:crypto.",
          points: ["Predictable from earlier output", "Made for games and animations", "Use the operating system's generator"],
          options: [
            { t: "Its output is too short, so make two and join them", ok: false, why: "Joining two predictable values gives a longer predictable value." },
            { t: "It is slow, so a flood of resets could exhaust the server", ok: false, why: "Speed isn't the issue. Whether it can be predicted is." },
            { t: "It gives the same value on every server", ok: false, why: "It doesn't, but its values can still be worked out from earlier ones." },
            { t: "Someone who sees earlier output can predict what comes next", ok: true },
          ],
        },
      ],
    },
    "don-t-build-your-own": {
      attempt: "Your encryption code passes all its tests: everything encrypts and decrypts correctly. What does that tell you about its security?",
      attemptOptions: [
        { t: "Very little", ok: true, why: "A repeated nonce, a missing check or a leaked key all pass such tests." },
        { t: "That it's safe, as long as the cipher inside is AES", ok: false, why: "Almost nobody breaks AES. They break the code around it." },
        { t: "That it's safe until someone on your team manages to break it", ok: false, why: "You can't show it's safe by failing to break it yourself." },
        { t: "That the key, at least, is handled properly", ok: false, why: "A key written to a log file decrypts just as well." },
      ],
      recall: [
        {
          id: "sec.secret.own-mix",
          q: "A good engineer joins AES-CTR and SHA-256 in a format of their own. All parts are well known. What is the advice?",
          a: "Avoid it. The parts are sound, but the mix is new, and this is where good engineers get hurt. Use a library or key service whose call handles mode, nonce and tag itself.",
          points: ["Good parts, untested mix", "Where good engineers get hurt", "Prefer one high-level call"],
          options: [
            { t: "Fine, because each part has been tested by experts", ok: false, why: "The experts tested the parts, not this way of joining them." },
            { t: "Fine, if they also write AES themselves from the standard", ok: false, why: "That's worse. Own code can leak through timing even when it's correct." },
            { t: "Avoid it, and use a library that does the whole job", ok: true },
            { t: "Avoid it, and design a new cipher", ok: false, why: "Your own cipher is the one level with a flat \"never\"." },
          ],
        },
        {
          id: "sec.secret.small-habits",
          q: "Which habits make later changes and mistakes less painful? (select all that apply)",
          a: "Give each key one job, compare tags with a constant-time function, and store a version and key id beside each ciphertext. And ask first whether you need the data at all.",
          points: ["One key, one job", "Constant-time comparison", "Version and key id beside the ciphertext"],
          options: [
            { t: "Store a version and a key id beside each ciphertext", ok: true },
            { t: "Use one key for both encrypting and MACs, to have less to guard", ok: false, why: "One key, one job. Don't encrypt and compute MACs with the same key." },
            { t: "Don't store data that you don't need", ok: true },
            { t: "Compare tags with ===, which is easier to read", ok: false, why: "It can take slightly longer when more of the tag is right. Use timingSafeEqual." },
          ],
        },
        {
          id: "sec.secret.go-lower",
          q: "When is it reasonable to use raw building blocks instead of a high-level library?",
          a: "Only when you can name the reason, for instance an older partner that needs something the library doesn't offer. Then have a specialist review it.",
          points: ["You can name the reason", "A specialist reviews it", "Otherwise use the highest-level tool"],
          options: [
            { t: "When you want fewer dependencies to keep patched", ok: false, why: "A dependency is a real cost, but fixes then arrive as an update. Your own mix gets none." },
            { t: "When you can name the reason and a specialist reviews it", ok: true },
            { t: "When the code has full test coverage", ok: false, why: "These mistakes don't show up in tests." },
            { t: "When the data is only stored, and never sent between machines", ok: false, why: "Stored data has the same traps. A library or cloud key service handles them." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
