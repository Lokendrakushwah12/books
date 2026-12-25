import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "a-protocol-is-a-conversation-with-rules": {
      attempt: "A door badge sends its number, 4417, by radio, and the door opens if that number is on a list. What would fix the main weakness?",
      attemptOptions: [
        { t: "A much longer number that nobody could guess", ok: false, why: "Nobody is guessing. Anyone near enough with a receiver hears the number, however long it is." },
        { t: "A shorter list, so that fewer numbers can open the door", ok: false, why: "Ana's number would still be on it, and it can still be overheard." },
        { t: "Printing the number on the inside of the badge instead", ok: false, why: "That hides one copy. The badge still says the number aloud each time." },
        { t: "A way for the badge to prove itself without saying a secret", ok: true, why: "The number is a name, not a proof. The door needs something a listener can't copy." },
      ],
      recall: [
        {
          id: "sec.proto.identifier-secret",
          q: "What was the badge that says \"I'm badge 4417\" getting wrong?",
          a: "It used an identifier, which is a name for you, as if it were a secret, which is a proof of you. The number is heard on the air and may be printed in several places.",
          points: ["An identifier is a name", "A secret is a proof", "The number can be heard and is written down"],
          options: [
            { t: "It used a name as if it were a proof", ok: true },
            { t: "It used a number short enough to be guessed", ok: false, why: "Length isn't the problem. The number is overheard, not guessed." },
            { t: "It trusted the reader to keep its list up to date", ok: false, why: "The list may be perfect. The trouble is who can say a number that's on it." },
            { t: "It had no server", ok: false, why: "A server would check the same number, and a copied one would still pass." },
          ],
        },
        {
          id: "sec.proto.three-questions",
          q: "You are reviewing a protocol. Which of these questions is most often left unwritten, and is where most of them break?",
          a: "What must be true about the world for the proof to hold? The other two, what each side knows at the start and what each message proves, are easier to see.",
          points: ["What does each side know at the start?", "What does each message prove, and to whom?", "What must be true for the proof to hold?"],
          options: [
            { t: "What does each side know at the start?", ok: false, why: "It's worth asking, but it's usually written down." },
            { t: "How many messages are sent before the lock opens?", ok: false, why: "That affects speed. It isn't one of the three questions." },
            { t: "What must be true about the world for the proof to hold?", ok: true },
            { t: "What does each message prove?", ok: false, why: "You need this one too, but the hidden assumptions are where most of them break." },
          ],
        },
        {
          id: "sec.proto.plain-number-ok",
          q: "Where is a badge that only says its number good enough?",
          a: "For a cupboard of printer paper beside a busy desk. The people around are the security there. For an unattended street door it isn't enough.",
          points: ["It depends on what's at stake", "People nearby can be the security", "Not for an unattended street door"],
          options: [
            { t: "A street door that nobody watches, if the numbers are long", ok: false, why: "Length doesn't stop someone listening, and nobody is there to notice." },
            { t: "Nowhere, because a protocol that can be copied is always wrong", ok: false, why: "It depends on the place. Sometimes the surroundings do the work." },
            { t: "Any door, as long as the list is short", ok: false, why: "A short list doesn't stop a number on it from being copied." },
            { t: "A paper cupboard beside a busy desk", ok: true },
          ],
        },
      ],
    },
    "replay-and-how-to-stop-it": {
      attempt: "A badge sends its number, and someone can record the signal and send it again. You encrypt the number. What happens?",
      attemptOptions: [
        { t: "The recording no longer works, because its contents can't be read", ok: false, why: "Nobody needs to read it. Sending the same scrambled signal again is enough." },
        { t: "The recording still works, though nobody can read it", ok: true, why: "The encrypted message is the same each time. Secrecy wasn't the problem, freshness was." },
        { t: "The recording works only if the key has leaked as well", ok: false, why: "The key isn't needed. The door accepts the same scrambled message again." },
        { t: "The recording works only until the end of that day", ok: false, why: "Nothing in the message says when it was made, so it never goes stale." },
      ],
      recall: [
        {
          id: "sec.proto.freshness-choices",
          q: "You add something that changes to each badge message. Which catches are matched correctly? (select all that apply)",
          a: "A counter leaves gaps when the badge is pressed away from the door, so allow some. A random number means remembering every one seen. A time needs clocks that agree on both sides.",
          points: ["Counter: allow some gaps", "Random number: memory keeps growing", "Time: clocks must agree"],
          options: [
            { t: "A counter: some gaps must be allowed", ok: true },
            { t: "A random number: remembering just the last one is enough", ok: false, why: "Then two recordings played in turn would pass. The reader must remember every one." },
            { t: "The time: both sides need clocks that agree", ok: true },
            { t: "A random number: the reader's memory keeps growing", ok: true },
            { t: "A counter: the reader must accept lower numbers too", ok: false, why: "Only higher ones. Accepting lower numbers would let old messages back in." },
          ],
        },
        {
          id: "sec.proto.webhook-twice",
          q: "A payment webhook arrives with a valid signature. What else must you check before acting on it?",
          a: "Check that it's new. The signature proves who wrote it, not when. Check the signed timestamp, and store the message id so a second copy does nothing.",
          points: ["A signature proves who, not when", "Check the signed timestamp", "Store the message id"],
          options: [
            { t: "Nothing, since only the provider could have signed it", ok: false, why: "The provider did sign it, but this may be the second time you receive it." },
            { t: "That it came over an encrypted connection from a known address", ok: false, why: "That says something about the sender again. It doesn't say the message is new." },
            { t: "That its signature differs from the last one", ok: false, why: "An older message sent again would also differ from the last one." },
            { t: "Its signed timestamp, and that its id hasn't been seen before", ok: true },
          ],
        },
        {
          id: "sec.proto.unasked-gap",
          q: "A badge sends a counter with a keyed code. Someone borrows it, triggers it at a desk and uses that message later. Why does the door accept it?",
          a: "The message is genuine and the door has never heard it, so it looks new. The badge talks without being asked, so the reader can't tell when a message was made.",
          points: ["Genuine and never used", "The badge speaks without being asked", "The reader can't tell when it was made"],
          options: [
            { t: "The keyed code can be worked out from one recorded message", ok: false, why: "It can't be made without the key. This message came from the real badge." },
            { t: "The reader can't tell when it was made", ok: true },
            { t: "The counter in it is lower than the last one", ok: false, why: "A lower counter would be refused. This one is higher and unused." },
            { t: "The badge gave away its secret key", ok: false, why: "The key stayed inside. Only a finished message was taken." },
          ],
        },
      ],
    },
    "challenge-and-response": {
      attempt: "Instead of letting the badge speak first, the door sends a fresh random number and the badge must answer it. What does the door gain?",
      attemptOptions: [
        { t: "It knows that the answer was made just now", ok: true, why: "Nobody could have prepared an answer to a question that didn't exist yet." },
        { t: "It no longer needs to share a key with the badge", ok: false, why: "The badge still needs a key to work out an answer that others can't." },
        { t: "It knows that the badge is right in front of it", ok: false, why: "It knows the badge is answering. An answer can be passed along from far away." },
        { t: "It can keep a record of every number it has ever sent, to spot repeats", ok: false, why: "It needs less memory, not more: one question, for a second or two." },
      ],
      recall: [
        {
          id: "sec.proto.challenge-needs",
          q: "What does challenge and response need in order to work? (select all that apply)",
          a: "It needs a two-way conversation and a random source nobody can predict. It doesn't need clocks or a long memory, because the reader remembers one question for a second or two.",
          points: ["A two-way conversation", "Random numbers nobody can predict", "No clocks, no long memory"],
          options: [
            { t: "A conversation that goes both ways", ok: true },
            { t: "Clocks on both sides that agree", ok: false, why: "Freshness comes from the question, so nobody needs to know the time." },
            { t: "Random numbers that can't be predicted", ok: true },
            { t: "A memory of all past questions", ok: false, why: "The reader remembers one question for a second or two." },
          ],
        },
        {
          id: "sec.proto.reflection",
          q: "Phone and door use the same key, and each may ask the other to prove itself. Someone without the key gets in by sending the door's question back to it. What was missing from the answer?",
          a: "Nothing in the answer said who was speaking, so the door accepted its own answer. This is a reflection attack. Putting the direction and both names in the message stops it.",
          points: ["The door answered its own question", "The answer didn't say who was speaking", "Include the direction and names"],
          options: [
            { t: "A longer random number", ok: false, why: "The number was fresh and hard to guess. The door still worked out the answer itself." },
            { t: "The time at which it was made", ok: false, why: "It was made a moment ago, so a time would have looked fine." },
            { t: "Encryption, so that nobody else could read it", ok: false, why: "Nobody had to read it. It only had to be handed back." },
            { t: "Who was speaking, and to whom", ok: true },
          ],
        },
        {
          id: "sec.proto.named-parts",
          q: "The final answer covers a purpose, a direction, both names and a fresh number. What does the purpose, \"door-entry-v1\", protect against?",
          a: "It stops an answer made for one use from being accepted in another. If the meaning of a message depends on where it turned up, someone will make it turn up elsewhere.",
          points: ["Ties the answer to one use", "Meaning shouldn't depend on where a message turns up"],
          options: [
            { t: "An answer made for something else being accepted here", ok: true },
            { t: "An old answer being used again", ok: false, why: "That's the job of the fresh number." },
            { t: "The door's own answer being handed back to it", ok: false, why: "That's the job of the direction, badge-to-door or door-to-badge." },
            { t: "An answer for a different door in the same building being used", ok: false, why: "That's the job of the names, which include the door's id." },
          ],
        },
      ],
    },
    "the-person-in-the-middle": {
      attempt: "A phone unlocks your office door by radio. Every message is fresh, encrypted and correctly named. What can the door still not be sure of?",
      attemptOptions: [
        { t: "That the answer came from the right phone", ok: false, why: "It can be sure of this. Only that phone has the key to make the answer." },
        { t: "That the answer is new", ok: false, why: "The door asked a fresh question, so an old answer won't fit." },
        { t: "That the phone is anywhere near the door right now", ok: true, why: "Messages can be passed along by radio from a café. The phone was answering, not necessarily here." },
        { t: "That the answer was meant for this door and not for another one", ok: false, why: "The names in the message settle that." },
      ],
      recall: [
        {
          id: "sec.proto.relay-encryption",
          q: "Why doesn't stronger encryption stop a relay?",
          a: "The person in the middle only passes messages on and never needs to read them. The door needs new evidence: that the phone is near, or that its owner meant to open the door.",
          points: ["Nobody has to read the messages", "All messages are genuine", "New evidence is needed: distance or intent"],
          options: [
            { t: "The messages are passed on without being read", ok: true },
            { t: "Radio signals are too weak to carry longer keys", ok: false, why: "Key length isn't the limit. A longer key would be relayed just as well." },
            { t: "The key was stolen from the phone earlier on", ok: false, why: "No key was stolen. The phone gave a genuine answer itself." },
            { t: "The door's question can be predicted", ok: false, why: "The question was fresh and random. It was simply carried to the phone." },
          ],
        },
        {
          id: "sec.proto.relay-fixes",
          q: "Which changes help against relays at the door? (select all that apply)",
          a: "Ask the owner to unlock the phone and tap, so it won't answer from a pocket. Or measure the distance by timing the radio, with the timing inside the protected exchange so it can't be faked.",
          points: ["Ask the owner to confirm", "Measure distance by timing", "Protect the timing itself"],
          options: [
            { t: "The phone answers only after its owner taps \"Open front door\"", ok: true },
            { t: "The door's question becomes twice as long", ok: false, why: "A longer question is passed on in the same way." },
            { t: "The radio's travel time is measured inside the protected exchange", ok: true },
            { t: "The phone reports its distance in a separate, unprotected message", ok: false, why: "Anything outside the protected exchange can be faked by the one in the middle." },
          ],
        },
        {
          id: "sec.proto.web-relay",
          q: "On the web, putting the page's address in the answer defeats a relay. Why didn't names help at the door?",
          a: "A fake page has a different address, so the answer is useless elsewhere. At the door the name was right, because the question really came from that door. Only the distance was wrong.",
          points: ["A fake page has another address", "The door's name was genuine", "Only the distance was wrong"],
          options: [
            { t: "The door has no name that a phone could check", ok: false, why: "It has one, and it was in the message." },
            { t: "The name was right, and only the distance was wrong", ok: true },
            { t: "The name was sent without any protection, so it was changed on the way", ok: false, why: "It wasn't changed. Everything arrived just as it was sent." },
            { t: "Names work only with passwords", ok: false, why: "Passkeys use the address and have no password." },
          ],
        },
      ],
    },
    "sharing-a-key-through-someone-both-trust": {
      attempt: "You have 40 doors and 600 phones. To keep it simple, each phone has one key, and all 40 doors store it. What is the danger?",
      attemptOptions: [
        { t: "There are 24,000 keys to look after, too many for one team", ok: false, why: "That's the other design, with a separate key per phone and door. Here there are 600." },
        { t: "Phones can no longer tell which door they are talking to", ok: false, why: "The door's name can still be in the message. The danger is in what each door stores." },
        { t: "A door has to ask the server each time", ok: false, why: "It holds the keys itself, so it needn't ask. That is just the problem." },
        { t: "Opening up one reader gives away everybody's keys", ok: true, why: "The weakest reader, say one in the car park, holds the keys to every door." },
      ],
      recall: [
        {
          id: "sec.proto.ticket-trust",
          q: "The door never contacts the server. Why does it trust the ticket Ana's phone hands over?",
          a: "The ticket is sealed with a key that only the door and the server share, so only the server could have made it. It holds the session key, Ana's name and an end time.",
          points: ["Sealed with the door's own key", "Only the server could have sealed it", "Holds the session key, name and end time"],
          options: [
            { t: "Only the server could have sealed it for this door", ok: true },
            { t: "Ana's phone signed it with its own key", ok: false, why: "The phone can't even open the ticket. It only passes it on." },
            { t: "It carries a list of all the doors Ana may open", ok: false, why: "It's for one door. A list wouldn't prove who made it." },
            { t: "It came by radio from a phone standing close to the door", ok: false, why: "Being close proves nothing about who made the ticket." },
          ],
        },
        {
          id: "sec.proto.ticket-end-time",
          q: "What went wrong in the 1978 design that left the date out of its tickets? (select all that apply)",
          a: "A session key stolen long ago could be presented as new, and access was hard to take back. Kerberos added times, and in return everybody's clocks have to agree.",
          points: ["Old stolen keys looked new", "Access was hard to take back", "Times need clocks that agree"],
          options: [
            { t: "A session key stolen long ago could pass as new", ok: true },
            { t: "Small clock errors locked people out", ok: false, why: "That's the price of adding times. Without them, clocks didn't matter." },
            { t: "Access was hard to take back", ok: true },
            { t: "Doors had to ask the server about each visit", ok: false, why: "The point of a ticket is that the door needn't ask." },
          ],
        },
        {
          id: "sec.proto.server-prize",
          q: "With tickets in place, which single break-in would now open every door?",
          a: "Control of the server. It shares a key with every phone and door and decides who gets in, so guard it, log it and keep a metal key for when it fails.",
          points: ["The server can open every door", "Guard it and log it", "Keep a metal key for when it fails"],
          options: [
            { t: "Opening up the reader in the car park", ok: false, why: "That reader now has only its own key, so the damage stops at one door." },
            { t: "Stealing one employee's phone", ok: false, why: "It opens what that person may open, until it's reported and its tickets end." },
            { t: "Taking control of the server", ok: true },
            { t: "Recording a ticket as it passes from a phone to a door", ok: false, why: "The ticket is sealed for one door, and it's no use without the session key." },
          ],
        },
      ],
    },
    "change-the-setting-and-it-breaks": {
      attempt: "Your secure door system has worked for three years. The canteen asks to take payments with the same key on each phone. What do you say?",
      attemptOptions: [
        { t: "Yes, a key that is safe for doors is safe for lunch", ok: false, why: "Each use can be safe alone and unsafe together. A fake till could ask a door's question." },
        { t: "Yes, once the payments are encrypted as well", ok: false, why: "Encryption doesn't stop the key from answering a question meant for something else." },
        { t: "No, unless payments get their own key", ok: true, why: "One key per purpose. Then nothing said at a till can count at a door." },
        { t: "No, because phones should never be used to pay for anything", ok: false, why: "Paying by phone is fine. Sharing one key between two uses is the trouble." },
      ],
      recall: [
        {
          id: "sec.proto.assumption-table",
          q: "Nobody touched the protocol, yet the door became unsafe. Which changes could do that? (select all that apply)",
          a: "Each of these removes something the protocol was standing on: the key had one use, the cable was inside, and everybody spoke the new version.",
          points: ["The key gained a second use", "The cable moved outside", "Old versions were still accepted"],
          options: [
            { t: "The reader is moved to the outside wall, with its cable", ok: true },
            { t: "Old badges still work until everyone has switched", ok: true },
            { t: "The same key starts paying for lunch", ok: true },
            { t: "The assumptions are written down next to the protocol", ok: false, why: "That helps. You can check them each time someone reuses it." },
          ],
        },
        {
          id: "sec.proto.old-versions",
          q: "Your new badges are strong, but old ones are accepted \"for now\". How safe is the door?",
          a: "As safe as the old badges, because an attacker picks the weakest version you accept. Give old versions an end date.",
          points: ["The attacker picks the version", "The weakest accepted one counts", "Set an end date"],
          options: [
            { t: "Somewhere between the two, depending on how many people have switched", ok: false, why: "The share doesn't matter. One accepted old badge is enough." },
            { t: "Only as safe as the old badges, whoever holds the new ones", ok: true },
            { t: "As safe as the new badges, for those who have them", ok: false, why: "The door is shared. Whoever pretends to be an old badge gets through the same door." },
            { t: "Safer than before, as there are two systems", ok: false, why: "Two ways in don't add up. Either one opens the door." },
          ],
        },
        {
          id: "sec.proto.bank-cards",
          q: "Early bank cards kept unprotected data on the strip. Why did that become a problem later?",
          a: "Cards only went into the banks' own machines at first, so it was a fair assumption. Then shops and petrol stations got card readers, the assumption became false, and criminals tapped the lines.",
          points: ["At first only the banks' own machines read cards", "Shops then got readers", "The old assumption quietly became false"],
          options: [
            { t: "Computers became fast enough to break the encryption", ok: false, why: "There was no encryption to break. The data was unprotected from the start." },
            { t: "Banks replaced the strip with a weaker version", ok: false, why: "The cards didn't change. The places they were used did." },
            { t: "Customers began to share their cards", ok: false, why: "The change was in who ran the machines, not in what customers did." },
            { t: "Cards began to be read outside the banks' own machines", ok: true },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
