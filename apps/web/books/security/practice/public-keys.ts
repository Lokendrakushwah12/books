import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "agree-on-a-key-in-public": {
      attempt: "Two people who have never met can only talk where strangers overhear every word. Can they agree on a secret number?",
      attemptOptions: [
        { t: "No, because anything they both know has also been heard", ok: false, why: "Each keeps one number that is never sent. The shared result is never sent either." },
        { t: "Yes, by each sending a number made from a secret they keep", ok: true, why: "Each combines their own secret with what arrived, and both get the same result." },
        { t: "Only if they first share a password by some other route", ok: false, why: "That was the problem to solve. Diffie-Hellman needs nothing shared in advance." },
        { t: "Yes, by sending the secret in several parts", ok: false, why: "A listener hears every part and can put them together." },
      ],
      recall: [
        {
          id: "sec.public.dh-listener",
          q: "Asha sends 8 and Ben sends 19, using the public numbers 23 and 5. Both arrive at 2. What does a listener hold?",
          a: "The four numbers 23, 5, 8 and 19. The secrets 6 and 15 and the result 2 were never sent. To get further, the listener must find which power of 5 gives 8.",
          points: ["Hears 23, 5, 8 and 19", "The secrets and the result are never sent", "Going backwards is very hard with large numbers"],
          options: [
            { t: "Everything, since 2 can be worked out by multiplying 8 and 19", ok: false, why: "Combining the two public numbers doesn't give 2. You need one of the secrets." },
            { t: "Only 8 and 19, because 23 and 5 are kept private", ok: false, why: "Everyone may know 23 and 5. They aren't secret." },
            { t: "23, 5, 8 and 19, but not 2", ok: true },
            { t: "2, but not which of them made it", ok: false, why: "2 was never sent, so nobody could overhear it." },
          ],
        },
        {
          id: "sec.public.dh-who",
          q: "Asha finishes a key exchange. What does she know?",
          a: "She shares a key with somebody, but not with whom. Someone in the middle could do one exchange with her and another with Ben. Proof of who sent the number is still missing.",
          points: ["She shares a key with somebody", "She doesn't know it's Ben", "Proof of the sender is missing"],
          options: [
            { t: "She shares a key with Ben, as only he could have finished it", ok: false, why: "Anybody can take part in the exchange. Nothing in it names Ben." },
            { t: "She shares a key with somebody", ok: true },
            { t: "Nobody is in the middle, because the maths would have failed", ok: false, why: "The maths works for the person in the middle too, once with each side." },
            { t: "Ben's secret number", ok: false, why: "Each side keeps its own secret. She only saw what he sent." },
          ],
        },
        {
          id: "sec.public.dh-terms",
          q: "Which are true of Diffie-Hellman as used today? (select all that apply)",
          a: "The number you send is the public key and the one you keep is the private key. Most systems use elliptic curves, where 256 bits give similar strength to numbers of 3,072 bits. The shared result goes through a function before it's used as a key.",
          points: ["Private key kept, public key sent", "Curves: 256 bits for similar strength to 3,072", "The result is turned into proper keys"],
          options: [
            { t: "The number you send is your public key", ok: true },
            { t: "Elliptic curves need much larger numbers for the same strength", ok: false, why: "The other way round: 256 bits on a curve are about as strong as 3,072." },
            { t: "The shared result goes through a function to become keys", ok: true },
            { t: "The shared result is sent once, to check that both agree", ok: false, why: "It's never sent. Sending it would give it to every listener." },
          ],
        },
      ],
    },
    "signatures": {
      attempt: "An app checks each update before installing it. The download server is broken into. What lets the app refuse a fake update?",
      attemptOptions: [
        { t: "A hash of the update, published on the same server", ok: false, why: "Whoever controls the server can replace the file and its hash together." },
        { t: "An encrypted connection to the download server", ok: false, why: "The connection is safe, but it leads to a server that now belongs to someone else." },
        { t: "A secret key inside the app, shared with the server", ok: false, why: "The intruder now has it from the server, and could make valid codes." },
        { t: "A signature whose private key was never on that server", ok: true, why: "The app has the public key and can check. The intruder can't make a new signature." },
      ],
      recall: [
        {
          id: "sec.public.sig-vs-mac",
          q: "Two firms protect their messages with a MAC. One later denies sending an order. Why can't the other prove it to a judge?",
          a: "Both hold the same key, so either could have made the message. A signature can only be made by the private key's holder, and anyone can check it.",
          points: ["A MAC uses one shared key", "Either side could have made it", "A signature points to one key holder"],
          options: [
            { t: "Either of them could have made the MAC", ok: true },
            { t: "A MAC can be made by anyone who has seen the message", ok: false, why: "It takes the shared key. But both firms have that key." },
            { t: "A MAC covers only the first part of a long message", ok: false, why: "It covers the whole message. The trouble is that two parties can make it." },
            { t: "MACs expire", ok: false, why: "They don't. A valid one stays valid, but it can't show which of the two made it." },
          ],
        },
        {
          id: "sec.public.sig-meaning",
          q: "The signature on a release is valid. What does that tell you?",
          a: "That this key signed these bytes, and nothing more. It doesn't say the file is safe, that the signer meant it, or that it's recent.",
          points: ["This key signed these bytes", "Not that it's safe or meant", "Not that it's recent"],
          options: [
            { t: "The file is the newest one", ok: false, why: "Last year's release, with last year's hole, still has a perfect signature." },
            { t: "The file was tested and contains nothing harmful", ok: false, why: "A signature says nothing about what the bytes do." },
            { t: "The signer read the file and agreed to publish it", ok: false, why: "The key signed it. That doesn't show the signer meant to." },
            { t: "The holder's key signed exactly these bytes", ok: true },
          ],
        },
        {
          id: "sec.public.sig-rollback",
          q: "Which checks belong in an updater that verifies signatures? (select all that apply)",
          a: "Check the signature before parsing, then the product, then that the build is newer than the one installed. Fix the algorithm and key in your own code, and never let the message choose.",
          points: ["Verify before parsing", "Check product and version", "Your code fixes the algorithm and key"],
          options: [
            { t: "Refuse a build that isn't newer than the installed one", ok: true },
            { t: "Read the algorithm to use from the message itself", ok: false, why: "Never let the message choose how it will be checked. Your code fixes that." },
            { t: "Check that it's for the right product", ok: true },
            { t: "Verify the signature before parsing the contents", ok: true },
          ],
        },
      ],
    },
    "whose-key-is-this": {
      attempt: "A website shows a padlock and a valid certificate. What can you be fairly sure of?",
      attemptOptions: [
        { t: "You've reached whoever controls the name in the address bar", ok: true, why: "That's what was checked for most sites. It says nothing about whether they're honest." },
        { t: "The company behind the site has been checked", ok: false, why: "For most certificates only control of the domain was checked, not the company." },
        { t: "The site isn't a phishing site", ok: false, why: "Phishing sites have certificates too. They control their own names." },
        { t: "The site keeps your data encrypted", ok: false, why: "The certificate concerns the connection. It says nothing about storage." },
      ],
      recall: [
        {
          id: "sec.public.cert-copy",
          q: "Someone copies your site's certificate and puts it on their own server. Why doesn't that work?",
          a: "A certificate is public, so holding one proves nothing. The site must also show that it has the matching private key, which happens during the TLS handshake.",
          points: ["Certificates are public", "Holding one proves nothing", "The private key must be shown to match"],
          options: [
            { t: "Certificates are kept secret, so it couldn't be copied", ok: false, why: "They are public. Every visitor receives a copy." },
            { t: "The CA is asked about every connection and would notice", ok: false, why: "The browser checks the chain itself, up to a root it already has." },
            { t: "They don't have the matching private key", ok: true },
            { t: "The certificate holds your server's network address", ok: false, why: "It holds a name, a public key and dates. The private key is what stops the copy." },
          ],
        },
        {
          id: "sec.public.chain-checks",
          q: "What does the browser check about a certificate? (select all that apply)",
          a: "It follows the chain up to a root it knows, checking every signature on the way, the dates, and that the name matches the address you asked for.",
          points: ["Signatures up to a known root", "Start and end dates", "Name matches the address"],
          options: [
            { t: "Every signature, up to a root it knows", ok: true },
            { t: "That the name matches the address you asked for", ok: true },
            { t: "That the owner is an honest business", ok: false, why: "Nobody checks for honesty. Most CAs only check control of the domain." },
            { t: "The start and end dates", ok: true },
            { t: "That the CA is the one the site's owner picked", ok: false, why: "In general any trusted CA can vouch for any name, and that's the weak spot." },
          ],
        },
        {
          id: "sec.public.ca-list",
          q: "You chose an excellent CA for your site. Why could a badly run CA elsewhere still hurt you?",
          a: "A browser trusts hundreds of CAs, and in general any of them can vouch for any name. So your safety rests on the worst one, not on the one you picked.",
          points: ["Browsers trust hundreds of CAs", "Any can vouch for any name", "Safety rests on the worst one"],
          options: [
            { t: "All CAs share one root key, so a leak at one hits all", ok: false, why: "Each has its own roots. The browser simply trusts all of them." },
            { t: "Any CA that browsers trust can vouch for your name", ok: true },
            { t: "Your CA has to accept what the others have signed", ok: false, why: "Your CA has no say in it. The browser is the one that accepts." },
            { t: "It could cancel your certificate", ok: false, why: "The danger is a second certificate for your name, held by somebody else." },
          ],
        },
      ],
    },
    "tls-step-by-step": {
      attempt: "Your browser opens a secure connection using today's TLS. What is the site's certificate key used for?",
      attemptOptions: [
        { t: "Encrypting the pages you receive", ok: false, why: "Pages are encrypted with shared keys that both sides worked out for this connection." },
        { t: "Encrypting a secret that your browser sends to the server", ok: false, why: "That was the older way, and it's gone from the current version." },
        { t: "Signing the conversation so far, to prove who the server is", ok: true, why: "The certificate's key only signs. Fresh key shares give the encryption keys." },
        { t: "Logging you in", ok: false, why: "Normally only the server proves who it is. You still have to log in." },
      ],
      recall: [
        {
          id: "sec.public.tls-signature",
          q: "Someone in the middle swaps the key shares and passes on the real certificate. Why does the browser notice?",
          a: "The server's signature covers the key shares the server saw. The browser saw different ones, so the check fails. The attacker can't make a new signature without the private key.",
          points: ["The signature covers the whole conversation", "The two sides saw different key shares", "A new signature needs the private key"],
          options: [
            { t: "The real certificate can't be passed on, as it's tied to one connection", ok: false, why: "Anyone can pass on a certificate. It's public." },
            { t: "The signature covers key shares that the browser didn't see", ok: true },
            { t: "The extra hop makes the handshake slower than a browser allows", ok: false, why: "Timing isn't checked here. The signature is." },
            { t: "The CA warns the browser", ok: false, why: "The CA takes no part in the handshake." },
          ],
        },
        {
          id: "sec.public.tls-early-data",
          q: "A returning browser can send early data with its first message. Which request should be allowed there?",
          a: "Only one that is safe to repeat, because an attacker can replay early data. Loading a public page is fine. A payment never is.",
          points: ["Early data can be replayed", "Allow only what is safe to repeat", "Never a payment"],
          options: [
            { t: "A payment, since the browser has been here before", ok: false, why: "The payment could be sent a second time by someone who recorded it." },
            { t: "Any request, because early data is encrypted", ok: false, why: "Encryption doesn't stop a copy from being sent again." },
            { t: "None, as early data can be read by anyone", ok: false, why: "Reading isn't the problem, replay is. Some requests are harmless to repeat." },
            { t: "Loading a public page", ok: true },
          ],
        },
        {
          id: "sec.public.tls-limits",
          q: "Your site uses TLS up to the load balancer. What is still not covered? (select all that apply)",
          a: "TLS protects the trip, not the ends. The hop behind the load balancer needs its own TLS, and the user hasn't been identified, because normally only the server proves who it is.",
          points: ["TLS protects the trip, not the ends", "The next hop needs its own", "The user still has to log in"],
          options: [
            { t: "The hop from the load balancer to your servers", ok: true },
            { t: "Who the user is", ok: true },
            { t: "Edits made to data between the browser and the load balancer", ok: false, why: "That trip is protected by authenticated encryption, so edits are noticed." },
            { t: "Which site the browser has reached", ok: false, why: "The certificate and the signature settle that." },
          ],
        },
      ],
    },
    "when-certificates-go-wrong": {
      attempt: "Which certificate problem is your team most likely to meet?",
      attemptOptions: [
        { t: "A CA is broken into and issues a certificate for your name", ok: false, why: "It has happened, to DigiNotar in 2011, but it isn't the everyday failure." },
        { t: "Somebody works out your private key from the certificate", ok: false, why: "The certificate holds only the public key. Going back from it isn't practical today." },
        { t: "A certificate expires because nobody renewed it", ok: true, why: "It won't be a spy. It'll be an expired certificate on a Saturday." },
        { t: "A browser drops your CA", ok: false, why: "Browser makers did this to DigiNotar, but it's far rarer than a missed renewal." },
      ],
      recall: [
        {
          id: "sec.public.ct-logs",
          q: "What does certificate transparency do about a wrong certificate for your name?",
          a: "It makes the certificate visible in a public log, so you can notice one you didn't ask for. It doesn't stop it being issued, and helps only if someone is watching.",
          points: ["Public logs that can only be added to", "Doesn't prevent wrong certificates", "Only helps if you watch"],
          options: [
            { t: "It stops the CA from issuing one without your consent", ok: false, why: "It prevents nothing. The certificate is issued and then shows up in a log." },
            { t: "It cancels the certificate as soon as it appears in a log", ok: false, why: "Cancelling is revocation, which has never worked reliably." },
            { t: "It lets you notice it, if you are watching the logs", ok: true },
            { t: "It hides your host names from the CA", ok: false, why: "The reverse: the logs show your host names to strangers." },
          ],
        },
        {
          id: "sec.public.short-life",
          q: "Why are website certificates getting shorter lives, down to 47 days from March 2029?",
          a: "Cancelling a certificate early has never worked reliably, because many clients don't check or carry on when the check fails. A short life limits the damage of a bad one.",
          points: ["Revocation is unreliable", "A short life limits a bad certificate", "Renewal has to be automated"],
          options: [
            { t: "Cancelling a bad one early doesn't work reliably", ok: true },
            { t: "Keys of this size can be broken in about two months", ok: false, why: "Nobody has a practical way to do that today. The worry is wrong or stolen certificates." },
            { t: "It makes teams renew by hand, so that a person looks each time", ok: false, why: "At 47 days, renewing by hand isn't a plan. It has to be automated." },
            { t: "The public logs would otherwise get too long to search", ok: false, why: "Shorter lives mean more certificates in the logs, not fewer." },
          ],
        },
        {
          id: "sec.public.reject-unauthorized",
          q: "A call to an internal service fails with a certificate error. Someone sets rejectUnauthorized to false. Which statements are true? (select all that apply)",
          a: "The connection is still encrypted, but to whoever answered, so anyone in the middle is accepted. The right fix is to trust your own CA's root, which keeps the check on.",
          points: ["Still encrypted, but to anyone", "Accepts anyone in the middle", "Trust your own CA instead"],
          options: [
            { t: "The traffic is still encrypted", ok: true },
            { t: "Someone in the middle would now be accepted", ok: true },
            { t: "It's safe, since the service is internal", ok: false, why: "Being internal doesn't show who answered the call." },
            { t: "Trusting your own CA's root would fix it and keep the check", ok: true },
            { t: "The server will refuse the connection from now on", ok: false, why: "The setting makes your side accept anyone. The server doesn't notice." },
          ],
        },
      ],
    },
    "forward-secrecy-and-quantum-computers": {
      attempt: "Someone records your site's encrypted traffic for two years, then steals the server's private key. With today's TLS, what can they read?",
      attemptOptions: [
        { t: "All of it, since that key protected every session", ok: false, why: "That was true of old setups. Now each session uses fresh keys that are deleted." },
        { t: "The last session only", ok: false, why: "That one had its own fresh keys too, deleted like the others." },
        { t: "None of the recorded sessions, apart from any early data", ok: true, why: "The stolen key can only sign. This is called forward secrecy." },
        { t: "All sessions recorded after the certificate was last renewed", ok: false, why: "Renewal makes no difference. The certificate's key never encrypted the traffic." },
      ],
      recall: [
        {
          id: "sec.public.fs-edges",
          q: "Your server uses TLS 1.3 and its certificate key is stolen. What is still at risk? (select all that apply)",
          a: "The thief can pretend to be you until the certificate ends. Forward secrecy also doesn't cover session keys you saved for debugging, or TLS early data.",
          points: ["The thief can pretend to be you", "Saved session keys aren't covered", "Early data isn't covered"],
          options: [
            { t: "New visitors, who may reach a server pretending to be yours", ok: true },
            { t: "Old sessions whose keys you saved for debugging", ok: true },
            { t: "Every session recorded before the theft", ok: false, why: "Those used fresh keys that both sides deleted afterwards." },
            { t: "Nothing, because the key only signs", ok: false, why: "Signing is how a server proves who it is, so the thief can now do that." },
          ],
        },
        {
          id: "sec.public.record-now",
          q: "No large quantum computer is known to exist. For which data does that risk matter today?",
          a: "Data that must stay secret for a long time, such as twenty years. Traffic can be recorded now and decrypted later. If it's stale in a month, it matters much less.",
          points: ["Record now, decrypt later", "Long-lived secrets matter today", "Short-lived data matters much less"],
          options: [
            { t: "Data sent today that must stay secret for twenty years", ok: true },
            { t: "Data that changes every hour, as it's sent so often", ok: false, why: "It's stale long before anyone could decrypt it." },
            { t: "None, until such a machine has been shown to work", ok: false, why: "The recording can be made now, so the risk starts before the machine does." },
            { t: "Data on an encrypted disk, since ciphers fall first", ok: false, why: "Secret-key ciphers are much less affected. Public keys are the weak part." },
          ],
        },
        {
          id: "sec.public.pq-first",
          q: "Why move key agreement to the new algorithms before most signatures?",
          a: "Recorded key exchanges can be broken later, so today's traffic is already at risk. A forged signature on a live connection needs the machine to exist at that moment. Long-lived signing keys need early attention too.",
          points: ["Recordings can be broken later", "A live forgery needs the machine now", "Long-lived signing keys are the exception"],
          options: [
            { t: "The new signature algorithms haven't been published yet", ok: false, why: "ML-DSA and SLH-DSA came out in August 2024, together with ML-KEM." },
            { t: "Signatures aren't affected by quantum computers", ok: false, why: "They are. A forgery just needs the machine to exist at that moment." },
            { t: "Forward secrecy already protects signatures", ok: false, why: "Forward secrecy concerns old recordings, and doesn't help against this risk." },
            { t: "Traffic recorded today can be decrypted later", ok: true },
          ],
        },
      ],
    },
    "keys-are-the-hard-part": {
      attempt: "A team encrypts its customer table correctly. The key is in the same repository as the code. What does a thief need to read a stolen copy of the table?",
      attemptOptions: [
        { t: "Control of the running service", ok: false, why: "That would be so if the key were only in the service's settings. Here it's in the code." },
        { t: "Any copy of the repository, even an old one", ok: true, why: "The code may be on dozens of laptops. The perfect maths no longer matters." },
        { t: "A computer strong enough to break the cipher", ok: false, why: "Nobody has to break it. The key is lying next to the code." },
        { t: "The newest copy of the repository, with today's code", ok: false, why: "An old copy will do, as long as it has the key." },
      ],
      recall: [
        {
          id: "sec.public.key-service",
          q: "Your key is in a key service that never hands it out. An intruder gets into your web server. What can they do?",
          a: "They can ask the service to decrypt things while they're inside, and each request can be logged and limited. They can't take the key with them.",
          points: ["They can use the key while inside", "Requests can be logged and limited", "They can't copy the key"],
          options: [
            { t: "Copy the key and decrypt at home later", ok: false, why: "The service never hands the key out, so there's nothing to copy." },
            { t: "Nothing, because the key is held elsewhere", ok: false, why: "Your server may use the key, so whoever controls the server may too." },
            { t: "Ask for decryptions while they're inside", ok: true },
            { t: "Change the service's permissions, as the server owns the key", ok: false, why: "The server has permission to use the key. That isn't the same as setting the rules." },
          ],
        },
        {
          id: "sec.public.envelope",
          q: "How does envelope encryption avoid calling the key service for every row?",
          a: "A data key encrypts the rows, and the key service encrypts only the data key. The locked data key is stored next to the data.",
          points: ["A data key encrypts the rows", "The service encrypts the data key", "The locked data key sits next to the data"],
          options: [
            { t: "The service hands out its master key once a day", ok: false, why: "The master key never leaves the service. That's the point of having one." },
            { t: "A data key locks the rows, and the service locks that key", ok: true },
            { t: "Only the most sensitive rows are encrypted, and the rest are left", ok: false, why: "All rows are encrypted, with the data key." },
            { t: "The rows are sent to the service in one large batch", ok: false, why: "The rows never go to the service. Only the small data key does." },
          ],
        },
        {
          id: "sec.public.leaked-key",
          q: "You find that an encryption key was committed to the repository last month. What should you do? (select all that apply)",
          a: "Replace the key at once and treat it as a data breach, since whatever the thief already copied stays readable. Deleting it from the latest commit isn't enough, because old copies still have it.",
          points: ["Replace the key at once", "Treat it as a data breach", "Old copies of the code still have it"],
          options: [
            { t: "Delete it from the latest commit, which closes the hole", ok: false, why: "Older commits and every existing copy still hold the key." },
            { t: "Replace the key at once", ok: true },
            { t: "Treat it as a data breach", ok: true },
            { t: "Rotate the key, after which copied data can't be read", ok: false, why: "Rotation isn't repair. Data copied earlier still opens with the old key." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
