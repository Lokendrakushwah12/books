# Learn Security Engineering: outline

Slug `security`. Companion to *Security Engineering*, 3rd edition (Ross Anderson, 2020), free on the
author's site: https://www.cl.cam.ac.uk/archive/rja14/book.html. Our own words throughout; the PDF is
linked, never hosted. Fast-moving facts come from `sources.md` and carry an `[id]`.

**Reader:** a working software engineer who builds web services and has never studied security.
**Promise:** after this you can look at a design, say how it will be attacked, and choose defences
that are worth their cost.
**Stance:** defensive. Attacks are explained as far as needed to stop them; no ready-to-run exploits.

`SE n` = the book's chapter. Sections are 5 to 7 per chapter, 180 to 350 words each.

| n | slug | title | from | figure / scene | video |
| --- | --- | --- | --- | --- | --- |
| 0 | before-you-start | Before you start | - | - | - |
| **Foundations** | | | | | |
| 1 | thinking | Thinking about security | SE 1 | - | - |
| 2 | opponents | Who attacks, and why | SE 2 | - | - |
| 3 | people | People and phishing | SE 3 | - | - |
| 4 | login | Passwords and proving who you are | SE 3, 17 | `<GuessTime />` 4.1 | guess-time |
| 5 | protocols | Protocols | SE 4 | `<ProtocolsScene />` | replay |
| **Cryptography** | | | | | |
| 6 | secret-keys | Secret-key cryptography | SE 5 | `<BlockModes />` 6.1, `<Birthday />` 6.2 | block-modes |
| 7 | public-keys | Public keys, certificates and TLS | SE 5, 21 | `<KeyExchange />` 7.1, `<TlsScene />` | key-exchange |
| **Systems** | | | | | |
| 8 | access-control | Access control | SE 6, 9, 10 | `<AccessMatrix />` 8.1 | - |
| 9 | software-bugs | When software breaks | SE 6, 19, 27 | `<StackSmash />` 9.1 | stack-smash |
| 10 | web | Web attacks | sources | `<InjectionLab />` 10.1 | injection |
| 11 | networks | Networks under attack | SE 21 | `<Amplification />` 11.1, `<NetworkScene />` | amplification |
| 12 | private-data | Private data that leaks anyway | SE 10, 11 | `<SmallCounts />` 12.1 | small-counts |
| 13 | money | Money, fraud and bookkeeping | SE 12 | `<FalseAlarms />` 13.1 | false-alarms |
| **Making it good** | | | | | |
| 14 | economics | The economics of security | SE 8 | `<SecuritySpend />` 14.1 | - |
| 15 | building | Building it in | SE 27 | `<Layers />` 15.1 | layers |
| 16 | incidents | When it goes wrong | SE 27, 28 | `<RestorePoint />` 16.1, `<IncidentScene />` | - |
| **Systems you'll design** (each has a drill) | | | | | |
| 17 | design-login | Design: a login system | 3, 4, 5, 10 | `<LoginScene />` | - |
| 18 | design-saas | Design: a product with many customers | 8, 10, 12 | `<TenantScene />` | - |
| 19 | design-pipeline | Design: a build and deploy pipeline | 7, 15, 16 | `<PipelineScene />` | - |
| A | cheat-sheet | Cheat sheet | | | |
| B | glossary | Glossary | | | |
| C | references | References | | | |

## Sections and what each must land

**0 before-you-start:** What "secure" means (secrecy, integrity, availability; always: against whom?) ·
What happens when you log in to a website (request, server, session cookie) · Scrambling and
fingerprints (encryption with a key, hash without one; what each is for) · Programs, users and
permissions (process, user id, least privilege).

**1 thinking:** Four parts of every secure system (policy, mechanism, assurance, incentive) · Three
systems, three different threats (bank, hospital, base or home) · Words that cause arguments (trusted vs
trustworthy, authentic vs intact, secrecy vs privacy) · Say what you're protecting (policy in a few
sentences) · Attackers go round, not through (whole-system view) · How to read an attack story.

**2 opponents:** Know who before you choose how · States · Criminals as an industry (roles, markets,
ransomware today) · Insiders · Bullies, stalkers and people you know · From opponent to defence (table).

**3 people:** Mistakes have patterns (slips, wrong rules, wrong models) · How persuasion works on
everyone · Phishing, and why training isn't enough · Warnings nobody reads · Safe defaults beat good advice ·
Calls, texts and fake voices (verify by another route).

**4 login:** What a password has to survive (online vs offline guessing) · Store it so a leak hurts less
(salt, slow hash) `GuessTime` · What current guidance says (length, block lists, no forced change) ·
Stolen lists and stuffing · Second factors, ranked · Passkeys: why phishing stops working · Getting back in
(recovery is the real front door; biometrics in brief).

**5 protocols:** A protocol is a conversation with rules · Replay, and how to stop it (nonce, counter,
time) · Challenge and response (reflection too) · The person in the middle · Sharing a key through someone both
trust (Kerberos idea) · Change the setting and it breaks. Scene grows a car-key or door-entry protocol
from "send the code" to safe.

**6 secret-keys:** What a cipher promises (Kerckhoffs) · One-time pad: perfect and unusable · Blocks and
modes `BlockModes` · Keeping it unchanged (MAC, then AEAD) · Hashes and the birthday problem `Birthday` ·
Randomness and nonces (reuse is fatal) · Don't build your own.

**7 public-keys:** Agree on a key in public `KeyExchange` · Signatures · Whose key is this? (certificates,
CAs) · TLS, step by step `TlsScene` · When certificates go wrong (mis-issue, transparency, expiry) ·
Forward secrecy, and quantum computers (post-quantum standards) · Keys are the hard part (storage, rotation).

**8 access-control:** Subjects, objects, rights `AccessMatrix` · Lists on the object, or keys in the hand ·
Roles and groups at scale · Least privilege, and the confused deputy · Isolation: users, containers, virtual machines,
sandboxes · Information that must only flow one way (multilevel, integrity) · Separate compartments (customer, patient).

**9 software-bugs:** Data that turns into instructions (the shared root cause) · Overflowing a buffer
`StackSmash` · Defences that raised the price (canary, NX, ASLR) and memory-safe languages · Two things at
once (race, check then use) · Numbers that wrap and other quiet bugs · Secrets that leak through time and power.

**10 web:** One origin, many tabs (same-origin policy) · Injection `InjectionLab` · Script in someone
else's page (XSS, CSP) · Requests you didn't mean to send (CSRF, SameSite) · Asking the server to fetch
(SSRF) · The most common flaw: missing permission checks (IDOR) · Code you didn't write (dependencies).

**11 networks:** The internet trusts too much (spoofing, DNS, BGP) · Floods and amplification
`Amplification` · Malware and how it spreads · Walls, and what gets through · Watching for intruders ·
Zero trust: stop trusting the inside. Scene grows a small company network.

**12 private-data:** Removing names isn't enough (re-identification) · Small counts and differencing
`SmallCounts` · Adding noise on purpose (differential privacy) · Who inside may look (hospital records) · Collect less ·
What the law expects, in one page (GDPR basics as an engineer meets them).

**13 money:** Double-entry: the oldest security system · Split the dangerous job · How cards are attacked (CNP,
chip, skimming) · Finding fraud among millions `FalseAlarms` · Making payments safe to repeat and to
undo · Who pays when it fails (liability).

**14 economics:** Security fails when the wrong person pays · Why insecure products win (first mover,
lemons) · How much is enough `SecuritySpend` · Weakest link, or best effort · Bugs for sale (disclosure,
bounties) · Rules, insurance and patching.

**15 building:** Start with threats (four questions, STRIDE as a prompt) · Attack trees · Layers, and
what they share `Layers` · Reviews, tests, fuzzing · Dependencies, secrets and builds · Prove it to
someone else (assurance) · Ten checks before launch.

**16 incidents:** Assume you'll be breached · Notice · Contain, then clean · Backups that survive an attacker
`RestorePoint` · Tell people · Learn without blame · Patch for the life of the product. Scene follows
one ransomware incident.

**17 design-login:** Requirements · Sign-up and storage · Sign-in and the second factor · Sessions · Recovery ·
Abuse and monitoring · What I'd build first.

**18 design-saas:** Requirements · Where the wall goes (one database or many) · Every query knows its
customer · Roles inside a customer · Support staff and other insiders · Exports, logs and deletion · What
I'd build first.

**19 design-pipeline:** Requirements · Who can change the code · Secrets the build needs · What you pull
in · Prove what you shipped (signing, provenance) · Deploy and roll back · What I'd build first.
