import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements": {
      attempt: "An invoicing site has 2 million accounts, 3,000 forgotten passwords a day and 6 support staff. Which part of its login will attackers study most?",
      attemptOptions: [
        { t: "Account recovery, because it has to run without staff", ok: true, why: "3,000 resets a day is 500 per agent, so no person can check them. An automatic way in gets the most study." },
        { t: "The sign-in page, because every user passes through it", ok: false, why: "It gets the most traffic, but it is also the part everyone thinks to protect." },
        { t: "The password table, because it holds all 2 million accounts", ok: false, why: "A stolen database is on the list of threats, but the chapter singles out recovery." },
        { t: "The sign-up form, because anyone can reach it", ok: false, why: "Opening a new account gives no access to somebody else's money." },
      ],
      recall: [
        {
          id: "sec.dlogin.policy",
          q: "Which sentences belong in this login system's policy? (select all that apply)",
          a: "Only the owner can sign in. One wrong click must not redirect their money. A stolen database must not let anyone sign in. The owner can end a stolen session within one minute.",
          points: ["Only the owner signs in", "One wrong click isn't enough to move money", "A stolen database opens nothing", "Stolen sessions end within a minute"],
          options: [
            { t: "One wrong click by the owner must not redirect their money", ok: true },
            { t: "A stolen copy of the database must not let anyone sign in", ok: true },
            { t: "The database must never be stolen", ok: false, why: "The design assumes it will be stolen one day, and limits what that gives the thief." },
            { t: "The owner can end a stolen session within one minute", ok: true },
            { t: "Malware on the owner's laptop must not be able to do anything", ok: false, why: "Login can't promise that. The design accepts it, limits quick damage and tells the user." },
          ],
        },
        {
          id: "sec.dlogin.near-money",
          q: "The typical payout is $800. Where should the strongest checks sit?",
          a: "Around the money. A login protects something behind it, so the strictest check belongs next to that thing and not only at the front door.",
          points: ["Login protects something behind it", "Strongest checks near the payout"],
          options: [
            { t: "At the front door, so that nothing bad gets inside at all", ok: false, why: "The front door will sometimes fail, and then nothing stands before the payout." },
            { t: "Spread evenly over every page", ok: false, why: "Most pages can't lose anyone $800. Effort should follow the harm." },
            { t: "Around the payout, not only at sign-in", ok: true },
            { t: "At sign-up, where false identities are first created", ok: false, why: "The feared attack is changing the bank account of a real user." },
          ],
        },
        {
          id: "sec.dlogin.known-person",
          q: "A former partner still has the user's old tablet, signed in. Why name this person as an attacker?",
          a: "They need different defences from bots and phishers. They already hold a working device, so the owner must be able to see and end sessions.",
          points: ["A known person already has access", "Different attackers need different defences"],
          options: [
            { t: "They will probably try passwords leaked from other sites in bulk", ok: false, why: "That describes bots, which don't care whose account opens." },
            { t: "They already have a way in, so password strength doesn't help", ok: true },
            { t: "They are the most common attacker by number of attempts", ok: false, why: "The chapter gives no such count, and bots make far more attempts." },
            { t: "They can read the password table", ok: false, why: "That is the database thief, a separate entry on the list." },
          ],
        },
      ],
    },
    "sign-up-and-storage": {
      attempt: "Most accounts won't be made to use a second factor. What should the password rule be?",
      attemptOptions: [
        { t: "At least 8 characters, with a symbol and a digit", ok: false, why: "8 fits only when a second factor is always required, and symbol rules are skipped." },
        { t: "At least 12 characters, changed every 90 days to limit leaks", ok: false, why: "Forced regular changes are advised against, and 12 is not the number for a password standing alone." },
        { t: "Any length, since slow hashing protects it", ok: false, why: "Slow hashing makes each guess cost more. It can't rescue a password that is guessed at once." },
        { t: "At least 15 characters, checked against leaked ones", ok: true, why: "The password stands alone for these accounts, so it needs the longer minimum." },
      ],
      recall: [
        {
          id: "sec.dlogin.pepper",
          q: "A thief copies the account table but not the pepper key. What can they do with the password hashes?",
          a: "Nothing useful. The keyed step uses a secret held outside the database, so without it the thief can't even check a guess.",
          points: ["Pepper kept outside the database", "Without it, guesses can't be checked"],
          options: [
            { t: "Test guesses slowly, since each one costs memory and time", ok: false, why: "That is the position with a slow salted hash alone. The pepper takes away the ability to check." },
            { t: "Test guesses fast, because the salt is stored in the same row", ok: false, why: "The salt isn't the secret. The missing pepper key is what stops them." },
            { t: "Not even test whether a guess is right", ok: true },
            { t: "Sign in by sending the hash itself", ok: false, why: "The server hashes what it is sent, so a hash is not accepted as a password." },
          ],
        },
        {
          id: "sec.dlogin.pepper-cost",
          q: "You add a pepper key. What new duty comes with it?",
          a: "Back the key up separately. If it is lost, every password stops working.",
          points: ["One more key to look after", "Losing it breaks every password", "Separate backup"],
          options: [
            { t: "Back it up separately from the database", ok: true },
            { t: "Store it next to each user's salt", ok: false, why: "Then a stolen database includes it, and it protects nothing." },
            { t: "Send it to each user's browser so that hashing can happen there", ok: false, why: "The key is a server secret. Sharing it ends its use." },
            { t: "Change it at every sign-in, as you would a session id", ok: false, why: "Stored hashes depend on it. Losing the old key stops every password working." },
          ],
        },
        {
          id: "sec.dlogin.signup-checks",
          q: "Which choices does the chapter make for sign-up? (select all that apply)",
          a: "Accept at least 64 characters, check the whole password against common and leaked ones, and fall back to a local list if the leak service is down. No symbol rules and no forced changes.",
          points: ["Accept long passwords", "Check against leaked ones", "Local list as fallback"],
          options: [
            { t: "Accept passwords of at least 64 characters", ok: true },
            { t: "Send the leak service only the first 5 characters of the password's hash", ok: true },
            { t: "Block sign-up while the leak service is down", ok: false, why: "Fall back to a local list of common passwords and let sign-up continue." },
            { t: "Require at least one symbol", ok: false, why: "Symbol rules are skipped. Length and the leaked-password check do the work." },
          ],
        },
      ],
    },
    "sign-in-and-the-second-factor": {
      attempt: "A fake copy of your sign-in page passes on whatever the user types within seconds. Which sign-in method survives it?",
      attemptOptions: [
        { t: "A password and an authenticator app code", ok: false, why: "The user types the code too, and the fake page passes it on in time." },
        { t: "A password and a code sent by text message", ok: false, why: "The texted code is typed into the fake page like any other." },
        { t: "A password of 15 or more characters", ok: false, why: "Length doesn't matter once the user has typed it into the wrong page." },
        { t: "A passkey", ok: true, why: "It works only on the site it was made for, so the fake page gets nothing it can use." },
      ],
      recall: [
        {
          id: "sec.dlogin.who-second",
          q: "Who must use more than a password alone on this site?",
          a: "Every account with payouts on: a passkey, or a password with an authenticator app. The other 1.6 million are invited, not forced.",
          points: ["Payout accounts must", "Others are invited", "The rule follows the money"],
          options: [
            { t: "All 2 million accounts, since any of them can be phished", ok: false, why: "The extra step is placed where real money can be lost." },
            { t: "The 400,000 accounts with payouts on", ok: true },
            { t: "Accounts that have been attacked before", ok: false, why: "Waiting for an attack means the first one succeeds." },
            { t: "Nobody, but everyone is invited to add one", ok: false, why: "Payout accounts are required to. Only the other 1.6 million are just invited." },
          ],
        },
        {
          id: "sec.dlogin.no-such-user",
          q: "How do you avoid telling a bot which email addresses have accounts? (select all that apply)",
          a: "One message for every failure, run the slow hash even when the account doesn't exist, and say \"check your email\" either way at sign-up and reset.",
          points: ["One failure message", "Same work, so same time", "Same reply at sign-up and reset"],
          options: [
            { t: "Give the same message for every failed sign-in", ok: true },
            { t: "Run the slow hash even when there is no such account", ok: true },
            { t: "Reply quickly when the account doesn't exist, to save processor time", ok: false, why: "The quick reply is itself the answer the bot wants." },
            { t: "Say \"check your email\" at reset whether or not the account exists", ok: true },
            { t: "Tell people at sign-up that the address is taken, since they need to know", ok: false, why: "That confirms the account. Say \"check your email\" either way." },
          ],
        },
        {
          id: "sec.dlogin.sms",
          q: "Many payout users have no smartphone. What does the chapter say about texted codes for them?",
          a: "Use them. A texted code beats nothing, even though numbers can be hijacked and it doesn't survive a live fake page.",
          points: ["Normally left out", "Better than nothing", "Still phishable"],
          options: [
            { t: "Accept them, because a weak second step beats none", ok: true },
            { t: "Refuse them, because phone numbers can be hijacked", ok: false, why: "The weakness is real, but the alternative here is no second factor at all." },
            { t: "Accept them, because they stop a live fake page as well as a passkey does", ok: false, why: "They don't. The code is typed into the fake page and passed on." },
            { t: "Turn payouts off for those users", ok: false, why: "The chapter doesn't cut them off. It accepts a weaker factor." },
          ],
        },
      ],
    },
    "sessions": {
      attempt: "Your policy says a stolen session must end within one minute. What should the browser hold after sign-in?",
      attemptOptions: [
        { t: "A signed token valid for a day", ok: false, why: "The app checks it alone, so it keeps working until it expires." },
        { t: "The password, encrypted, sent again with each request", ok: false, why: "Then every request carries the most valuable secret you have." },
        { t: "A random id that your server looks up", ok: true, why: "Delete the record and the session ends at the next request." },
        { t: "A signed token holding the user's role and address", ok: false, why: "The contents don't matter. Nothing on the server can end it early." },
      ],
      recall: [
        {
          id: "sec.dlogin.lookup-cost",
          q: "A colleague says a session lookup on every request won't cope with 3,000 requests a second. What is the chapter's answer?",
          a: "A lookup by key is a small job at that size, and it buys the ability to end a session at once.",
          points: ["Lookup by key is cheap at this size", "It lets you end sessions at once"],
          options: [
            { t: "Right, so check only one request in ten", ok: false, why: "Then a deleted session could go on working for a while." },
            { t: "A lookup by key is a small job at that size", ok: true },
            { t: "Right, so use signed tokens and accept that they run until expiry", ok: false, why: "That breaks the one-minute rule. Tokens suit many far-apart services." },
            { t: "Sign-ins are only 20 a second, so requests don't matter", ok: false, why: "The session is checked on every request, not only at sign-in." },
          ],
        },
        {
          id: "sec.dlogin.payout-wait",
          q: "A phished code has just passed the check for a payout change. What still protects the owner?",
          a: "The new bank account waits 3 days before it receives anything, and the owner is told. That gives them time to object.",
          points: ["3-day wait on a new bank account", "Time for the owner to object"],
          options: [
            { t: "A call from support before the money moves", ok: false, why: "That needs more than 6 people, so the design doesn't use it." },
            { t: "The HttpOnly flag", ok: false, why: "It keeps page scripts from reading the cookie. It doesn't slow a payout." },
            { t: "The 14-day idle limit, which signs the attacker out in time", ok: false, why: "An active attacker isn't idle, and 14 days is far longer than they need." },
            { t: "A 3-day wait before the new account is paid", ok: true },
          ],
        },
        {
          id: "sec.dlogin.session-care",
          q: "Which session choices does the chapter make? (select all that apply)",
          a: "At least 128 random bits, a new id after sign-in, only a hash of the id stored, and idle and hard limits checked on the server.",
          points: ["128 random bits", "New id after sign-in", "Store only a hash", "Limits on the server"],
          options: [
            { t: "Issue a new id after sign-in", ok: true },
            { t: "Store only a hash of the id on the server", ok: true },
            { t: "Drop CSRF protection, because SameSite=Lax replaces it", ok: false, why: "Lax helps, but the framework's CSRF protection stays too." },
            { t: "Check the idle limit and the hard limit on the server", ok: true },
            { t: "Let the browser enforce the time limits to save lookups", ok: false, why: "A thief controls their own browser. The server must check." },
          ],
        },
      ],
    },
    "recovery": {
      attempt: "A user has lost their phone, their codes and their password. An attacker sends you exactly the same story. What do you do?",
      attemptOptions: [
        { t: "Ask three security questions chosen at sign-up", ok: false, why: "Answers can be guessed or looked up." },
        { t: "Have a support agent listen and decide who sounds genuine", ok: false, why: "3,000 cases a day is too many for 6 people, and agents can be talked round." },
        { t: "Email a link, wait 3 days and notify every device", ok: true, why: "The wait costs an honest user time, but it costs an attacker their secrecy." },
        { t: "Email a link that opens the account at once", ok: false, why: "Then whoever holds the inbox holds the account." },
      ],
      recall: [
        {
          id: "sec.dlogin.reset-scope",
          q: "Someone has lost only their password. What should the emailed link do?",
          a: "Reset the password and nothing else. A second factor is still required if the account has one, and the user isn't signed in automatically.",
          points: ["Random, single use, expires", "Resets only the password", "Second factor still required"],
          options: [
            { t: "Reset the password and nothing else", ok: true },
            { t: "Reset the password and sign the user straight in", ok: false, why: "Don't sign them in automatically. A stolen inbox would then be enough." },
            { t: "Reset the password and remove the second factor, in case that is lost too", ok: false, why: "That turns the inbox into a full way in, round the second factor." },
            { t: "Show the old password", ok: false, why: "The server keeps only a hash, so it couldn't, and it shouldn't." },
          ],
        },
        {
          id: "sec.dlogin.just-once",
          q: "A stressed caller asks a support agent to skip the 3-day wait \"just this once\". What should the agent's tool allow?",
          a: "It lets the agent explain and start the slow path. There is no button to skip it, because that is exactly what an attacker will ask for.",
          points: ["Agents can explain and start", "No skip button"],
          options: [
            { t: "Skipping it after the caller answers two personal questions correctly", ok: false, why: "Answers can be looked up, so this puts the weak path back." },
            { t: "Skipping it with a manager's approval", ok: false, why: "Any skip button is what callers will aim for. The chapter builds none." },
            { t: "Nothing at all, not even an explanation", ok: false, why: "Agents can explain and can start the slow path." },
            { t: "Starting the slow path, but never skipping it", ok: true },
          ],
        },
        {
          id: "sec.dlogin.recovery-notices",
          q: "Which steps help the real owner notice or undo a takeover? (select all that apply)",
          a: "Notify the old address when the email changes, tell every known address and device during the wait, let any of them cancel, and list signed-in devices with a remove button.",
          points: ["Tell the old address", "Notify all devices, any can cancel", "Device list with remove"],
          options: [
            { t: "Tell the old email address when the address changes", ok: true },
            { t: "Tell only the new email address when the address changes", ok: false, why: "The new one may belong to the attacker. The old one reaches the owner." },
            { t: "Let any known device cancel a recovery during the wait", ok: true },
            { t: "Show a list of signed-in devices with a button to remove each", ok: true },
            { t: "Keep the wait silent so that the attacker isn't warned", ok: false, why: "The notices are what cost the attacker their secrecy." },
          ],
        },
      ],
    },
    "abuse-and-monitoring": {
      attempt: "One password hash takes 0.1 seconds of a processor core. A flood of 2,000 sign-in attempts a second arrives. What goes wrong first?",
      attemptOptions: [
        { t: "The bots guess passwords 100 times faster than before", ok: false, why: "The more urgent problem is that each attempt costs you processor time." },
        { t: "The hashing needs 200 cores and knocks the service over", ok: true, why: "2,000 times 0.1 is 200 cores, against 2 at the normal peak. So limits must come before the hash." },
        { t: "The session store fills up with new sessions from the failed attempts", ok: false, why: "Failed attempts don't create sessions." },
        { t: "Nothing, because the slow hash slows the bots down", ok: false, why: "The slow hash protects a stolen database. Here it helps the attacker overload you." },
      ],
      recall: [
        {
          id: "sec.dlogin.lockout",
          q: "Why not lock an account after 5 wrong passwords?",
          a: "Because anyone could then lock out anyone. Slow repeated failures down instead, and watch the total.",
          points: ["Lockout can be used against the owner", "Slow down instead"],
          options: [
            { t: "Anyone could lock out any user they like", ok: true },
            { t: "NIST requires that you allow exactly 100 attempts before acting", ok: false, why: "100 is the most to allow, not a number you must wait for." },
            { t: "Bots would simply wait", ok: false, why: "The problem named is harm to the real owner, not patient bots." },
            { t: "Counting failures for each account would need too much storage", ok: false, why: "The design does count by account. Storage isn't the objection." },
          ],
        },
        {
          id: "sec.dlogin.stuffing-signal",
          q: "Bots with a stolen list try each account once. Which signal shows it?",
          a: "The overall failure rate. A limit per account never notices a single try.",
          points: ["One try per account hides from per-account limits", "Watch the overall failure rate"],
          options: [
            { t: "The count of failures in a row on each account", ok: false, why: "Each account sees one try, so this counter never rises." },
            { t: "The number of accounts that reached 100 failures in a row", ok: false, why: "None will, because each account is tried once." },
            { t: "The failure rate across all sign-ins", ok: true },
            { t: "The number of resets", ok: false, why: "Stuffing uses the sign-in form, not the reset form." },
          ],
        },
        {
          id: "sec.dlogin.best-alert",
          q: "Which alert does the chapter call the most valuable?",
          a: "Many payout accounts changing to the same bank account. It spots the thief even if you never learn how they got in.",
          points: ["Same bank account on many payouts", "Works however they got in"],
          options: [
            { t: "Failures rise from 10% of attempts to 30%", ok: false, why: "Useful, but it only catches noisy password guessing." },
            { t: "Many payout accounts switch to one bank account", ok: true },
            { t: "One network address touches 50 accounts in an hour", ok: false, why: "Useful, but attackers who got in another way never trigger it." },
            { t: "A user signs in from a new device late at night, far from their usual city", ok: false, why: "That isn't one of the chapter's alerts." },
          ],
        },
      ],
    },
    "what-i-d-build-first": {
      attempt: "You have the password path working. Which should you build next?",
      attemptOptions: [
        { t: "Passkeys for everybody, since they beat phishing", ok: false, why: "They come fifth, offered to payout accounts first." },
        { t: "Alerts with carefully tuned thresholds for every kind of attack", ok: false, why: "Alerts come last, once you've seen a month of normal traffic." },
        { t: "Signing in through a customer's own company", ok: false, why: "That is on the leave-for-later list." },
        { t: "Rate limiter and security log", ok: true, why: "Bots arrive in the first week, and without a log you won't know." },
      ],
      recall: [
        {
          id: "sec.dlogin.build-or-buy",
          q: "Three engineers with no custom login rules need a login system. What should they use?",
          a: "A hosted login provider. The library inside your own app fits when login is central to the business and needs custom steps.",
          points: ["Small team, no custom rules: hosted provider", "Never write your own hashing or passkey code"],
          options: [
            { t: "Their own code, kept small enough to review", ok: false, why: "Writing your own passkey or hashing code is never the pick." },
            { t: "A well-kept library in their app, as the invoicing site does", ok: false, why: "That site has custom payout rules. This team has none." },
            { t: "A hosted login provider", ok: true },
            { t: "A shared password", ok: false, why: "That gives no way to tell who is at the keyboard." },
          ],
        },
        {
          id: "sec.dlogin.stolen-password",
          q: "A thief has a payout user's password. What stops them from taking the money? (select all that apply)",
          a: "The second factor on payout accounts, and after it the 3-day wait on a new bank account.",
          points: ["Second factor first", "Then the 3-day wait"],
          options: [
            { t: "The second factor required on payout accounts", ok: true },
            { t: "The 3-day wait on a new bank account", ok: true },
            { t: "The pepper key", ok: false, why: "That protects a stolen database. Here the thief already has the password itself." },
            { t: "The hashed session ids", ok: false, why: "Those make a stolen session table useless, not a stolen password." },
          ],
        },
        {
          id: "sec.dlogin.accepted-gap",
          q: "Which gap does the finished design knowingly leave open?",
          a: "An account with no second factor whose owner's inbox is stolen. The thief can read its invoices. It is written down as accepted.",
          points: ["No second factor plus stolen inbox", "Accepted and written down"],
          options: [
            { t: "A stolen inbox opens an account that has no second factor", ok: true },
            { t: "A stolen database lets the thief sign in as payout users", ok: false, why: "The slow hash, pepper key and hashed session ids stop that." },
            { t: "A stolen session can change the payout account without any further check at all", ok: false, why: "The payout check asks for a fresh passkey or code." },
            { t: "Support agents can skip recovery", ok: false, why: "They can only start the slow path." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design the login for an invoicing site with 2 million accounts, 400,000 of them with payouts averaging $800, 3,000 forgotten passwords a day and 6 support staff.",
    steps: [
      {
        q: "How do you store passwords so that a stolen database opens no account?",
        options: [
          { t: "A fast hash with a different salt for each user", ok: false, why: "A fast hash lets a thief try guesses quickly. The chapter says never." },
          { t: "Encryption, with the key in the same database for easy backup", ok: false, why: "The thief then takes the key together with the passwords." },
          { t: "A slow hash with one shared salt", ok: false, why: "The design uses a different salt for each user." },
          { t: "A slow salted hash plus a key kept elsewhere", ok: true, why: "The slow hash makes guesses expensive, and without the key they can't be checked at all." },
        ],
      },
      {
        q: "Who must use a passkey or a second factor?",
        options: [
          { t: "Everyone, from the first day", ok: false, why: "1.6 million accounts have no payouts, and forcing them means many lost-phone cases." },
          { t: "Every account with payouts on", ok: true, why: "Those accounts can lose real money, so they carry the extra step." },
          { t: "Nobody, as long as passwords have 15 characters", ok: false, why: "A long password still gets typed into a fake page." },
          { t: "Only accounts that sign in from a new country or a new device", ok: false, why: "Guessing risk from behaviour is left for later." },
        ],
      },
      {
        q: "Where do sessions live?",
        options: [
          { t: "In a server-side store, found by a random id", ok: true, why: "Deleting the record ends the session, and the lookup is a small job at 3,000 requests a second." },
          { t: "In a signed token that lasts until the user signs out", ok: false, why: "The server can't end it early, so the one-minute rule fails." },
          { t: "In browser storage that page scripts can read", ok: false, why: "HttpOnly exists to keep scripts away from the session." },
          { t: "In the page address", ok: false, why: "The design uses a Secure, HttpOnly cookie." },
        ],
      },
      {
        q: "What must happen when someone changes the bank account for payouts? (select all that apply)",
        options: [
          { t: "Ask for a fresh passkey or code", ok: true, why: "A stolen session alone must not be enough." },
          { t: "Hold the new account for 3 days before paying it", ok: true, why: "A phished code can pass the check. The wait gives the owner time to object." },
          { t: "Tell the user about the change", ok: true, why: "The wait only helps if the owner hears about it." },
          { t: "Have a support agent phone the user each time", ok: false, why: "That needs more than 6 people." },
        ],
      },
      {
        q: "A user has lost everything: password, phone and recovery codes. How do they get back in?",
        options: [
          { t: "An agent checks their story and resets the account", ok: false, why: "Agents can be talked round, and there are 3,000 resets a day for 6 people." },
          { t: "A link by email that works straight away", ok: false, why: "Whoever holds the inbox would hold the account." },
          { t: "An emailed link, a 3-day wait and notices that can cancel it", ok: true, why: "No human is needed, and an attacker can't stay hidden for three days." },
          { t: "Security questions, then a new password", ok: false, why: "Answers can be guessed or looked up." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
