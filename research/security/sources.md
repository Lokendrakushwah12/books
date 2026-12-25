# Sources: Learn Security Engineering

Two kinds of source.

1. **The book this companion follows.** Anything not marked with an `[id]` comes from *Security
   Engineering*, 3rd edition, Ross Anderson, Wiley 2020, https://www.cl.cam.ac.uk/archive/rja14/book.html,
   or is general engineering knowledge.
2. **Current facts**, listed here, each read on the page itself on 2026-12-25. Writers cite the `[id]` and
   state only what the entry says. Dated numbers carry their year in the text.

## Login

### [nist-63b] SP 800-63B-4, Digital Identity Guidelines: Authentication. NIST, 2025
https://pages.nist.gov/800-63-4/sp800-63b.html
- Passwords used alone: at least 15 characters. Used only as part of multi-factor login: at least 8. Support at least 64.
- No rules about mixing character types. No forced periodic change; force one only on evidence of compromise.
- Check new passwords, whole, against a list of common, expected and compromised ones.
- Salt (at least 32 bits) and hash with a suitable scheme, cost as high as practical. A further keyed step, with the key stored separately, is recommended.
- At most 100 failed attempts in a row per account, then disable that authenticator.
- Phishing resistance means an impostor site gets nothing useful, without relying on the user to notice. Typed codes don't qualify.
- SMS and voice calls are a restricted method. Email must not be used to deliver login codes.
- Biometrics only together with a physical authenticator, with a non-biometric alternative. False match rate 1 in 10,000 or better. Voice is not allowed.
- Synced passkeys are not allowed at the highest level (AAL3).

### [owasp-pw] Password Storage Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- Argon2id: at least 19 MiB of memory, 2 iterations, 1 degree of parallelism. scrypt if that isn't available. bcrypt for older systems, work factor 10 or more, 72-byte input limit. PBKDF2-HMAC-SHA-256 with 600,000 iterations where FIPS is required.

### [owasp-session] Session Management Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- Session ids need at least 64 bits of entropy; build your own with a secure random source and at least 128 bits. `Secure`, `HttpOnly`, `SameSite`. Prefer the `__Host-` prefix. New id after login and any privilege change. Idle and absolute timeouts, enforced on the server.

### [owasp-reset] Forgot Password Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
- Same message and timing whether or not the account exists. Tokens random, long, stored securely, single use, expiring. Don't log the user in automatically. Offer to end other sessions. Security questions never as the only method.

### [webauthn] Web Authentication, Level 3. W3C Recommendation, 2026
https://www.w3.org/TR/webauthn-3/
- A credential can only be used by the site it was made for. The authenticator ignores requests naming another site. It signs the server's fresh challenge and the page's origin with a private key; the server checks both.

### [passkeys] Passkeys. FIDO Alliance
https://fidoalliance.org/passkeys/
- Key pairs instead of passwords, no shared secret. Can be synced between a user's devices or bound to one. Biometrics stay on the device.

### [hibp] Pwned Passwords. Have I Been Pwned
https://haveibeenpwned.com/API/v3
- Send only the first 5 characters of the password's SHA-1 hash; compare the rest locally. Free, no key needed.

### [google-2sv] How effective is basic account hygiene at preventing hijacking. Google, 2019
https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html
- SMS code blocked 100% of automated bots, 96% of bulk phishing, 76% of targeted attacks. On-device prompt: 100%, 99%, 90%. No users relying only on security keys fell to targeted phishing in the study. Google accounts, 2019.

### [cisa-phish] More than a Password. CISA
https://www.cisa.gov/mfa
- FIDO/WebAuthn is the only widely available phishing-resistant method. Number matching is an interim step.

### [ftc-voice] Scammers use AI to enhance their family emergency schemes. FTC, 2023
https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes
- A short clip is enough to clone a voice. Call the person back on a number you already know.

## Cryptography and TLS

### [rfc9846] TLS 1.3 (current text). IETF, 2026
https://www.rfc-editor.org/info/rfc9846/
- Replaces RFC 8446 as a minor update; still version 1.3. Old key exchange without forward secrecy is gone. Early data (0-RTT) can be replayed.

### [rfc5116] Authenticated Encryption. IETF, 2008
https://www.rfc-editor.org/rfc/rfc5116
- Every nonce must be different for a given key. Reusing one with AES-GCM breaks secrecy for those messages and integrity for the key.

### [sp800-38d] GCM and GMAC. NIST, 2007
https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-38d.pdf
- With random nonces, no more than 2^32 encryptions under one key.

### [shattered] SHAttered. CWI Amsterdam and Google, 2017
https://shattered.io/
- First real SHA-1 collision: about 9 quintillion SHA-1 computations, roughly 6,500 CPU-years and 110 GPU-years.

### [nist-pqc] Post-Quantum Cryptography project. NIST, 2024 to 2026
https://csrc.nist.gov/projects/post-quantum-cryptography
- August 2024: FIPS 203 (ML-KEM, key agreement), 204 (ML-DSA) and 205 (SLH-DSA) signatures. "Can and should be put into use now."

### [ir8547] Transition to Post-Quantum Cryptography Standards, IR 8547. NIST, October 2026
https://csrc.nist.gov/pubs/ir/8547/final
- NIST will deprecate today's quantum-vulnerable public-key algorithms after 2030 and disallow them after 2035.

### [cabf-47] Ballot SC-081v3 and TLS Baseline Requirements. CA/Browser Forum, 2025 and 2026
https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/
- Longest lifetime of a public website certificate: 200 days from 15 March 2026, 100 days from 15 March 2027, 47 days from 15 March 2029.

### [ct] How CT works. Certificate Transparency
https://certificate.transparency.dev/howctworks/
- Certificates go into public, append-only logs that anyone can watch. Site owners can spot certificates they didn't ask for.

### [letsencrypt] Let's Encrypt FAQ. ISRG, 2025
https://letsencrypt.org/docs/faq/
- Free, automated certificate authority. Default lifetime 90 days (as of April 2025).

## Web and software

### [owasp-top10] OWASP Top 10:2025
https://owasp.org/Top10/2025/
- In order: Broken Access Control; Security Misconfiguration; Software Supply Chain Failures; Cryptographic Failures; Injection; Insecure Design; Authentication Failures; Software or Data Integrity Failures; Security Logging and Alerting Failures; Mishandling of Exceptional Conditions.

### [owasp-sqli] SQL Injection Prevention Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- Parameterised queries for values; a fixed allow-list for table and column names. Escaping by hand is strongly discouraged. Least privilege for database accounts.

### [owasp-xss] Cross Site Scripting Prevention Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- No single technique solves it. Encode output for the place it lands. Sanitise HTML that users write. CSP is a second layer, not the main defence.

### [owasp-csrf] Cross-Site Request Forgery Prevention Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- Use the framework's protection first; else a token on every state-changing request. XSS defeats all CSRF defences.

### [owasp-ssrf] Server-Side Request Forgery Prevention Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- Allow-list destinations; don't take whole URLs from users; don't follow redirects; restrict at the network too. Deny-lists are easy to bypass.

### [owasp-idor] Insecure Direct Object Reference Prevention Cheat Sheet. OWASP
https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
- Check access for every object. Unguessable ids are only an extra layer.

### [mdn-sop] Same-origin policy. MDN
https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy
- An origin is scheme, host and port together.

### [mdn-samesite] Set-Cookie. MDN
https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
- `Strict`: same-site requests only. `Lax`: also top-level navigation with a safe method. `None`: all requests, and needs `Secure`. Only some browsers default to Lax, so set it yourself.

### [mdn-csp] Content Security Policy. MDN
https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
- Best form uses nonces or hashes; a nonce must differ in every response. Not a substitute for sanitising.

### [ms-memory] A proactive approach to more secure code. Microsoft, 2019
https://www.microsoft.com/en-us/msrc/blog/2019/07/a-proactive-approach-to-more-secure-code/
- About 70% of the vulnerabilities Microsoft gives a CVE each year are memory-safety bugs.

### [google-memory] Eliminating Memory Safety Vulnerabilities at the Source. Google, 2024
https://security.googleblog.com/2024/09/eliminating-memory-safety-vulnerabilities-Android.html
- Memory-safety share of Android vulnerabilities fell from 76% in 2019 to 24% in 2024 as new code moved to memory-safe languages.

### [google-rust] Rust in Android: move fast and fix things. Google, 2025
https://blog.google/security/rust-in-android-move-fast-fix-things/
- The share fell below 20% in 2025 for the first time.

### [xz] Backdoor in upstream xz/liblzma. Andres Freund, oss-security, 2024
https://www.openwall.com/lists/oss-security/2024/03/29/4
- xz 5.6.0 and 5.6.1 were backdoored (CVE-2024-3094). Part of it was only in the release tarballs, not in the repository. It was noticed because SSH logins had become slow.

### [log4j] Apache Log4j Vulnerability Guidance. CISA, 2021 to 2022
https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance
- CVE-2021-44228: anyone, without logging in, could take control through text that got logged.

### [npm-2025] Widespread Supply Chain Compromise Impacting npm. CISA, 2025
https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem
- A self-spreading worm got into over 500 packages. It stole developers' tokens and used them to publish more infected packages.

### [slsa] SLSA 1.2, Build track. OpenSSF
https://slsa.dev/spec/v1.2/build-track-basics
- L1: provenance exists. L2: signed provenance from a hosted build platform. L3: a hardened build platform.

### [nist-ssdf] Secure Software Development Framework 1.1, SP 800-218. NIST, 2022
https://csrc.nist.gov/projects/ssdf
- Four groups: prepare the organisation, protect the software, produce well-secured software, respond to vulnerabilities.

### [stride] Threats, Microsoft Threat Modeling Tool. Microsoft
https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats
- Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.

### [tm-manifesto] Threat Modeling Manifesto
https://www.threatmodelingmanifesto.org/
- What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?

## Networks and breaches

### [cisa-amp] UDP-Based Amplification Attacks. CISA, 2014, revised 2019
https://www.cisa.gov/news-events/alerts/2014/01/17/udp-based-amplification-attacks
- Reply bytes per request byte: DNS 28 to 54, NTP 556.9, Memcached 10,000 to 51,000, SSDP 30.8, CLDAP 56 to 70, SNMPv2 6.3.

### [cf-ddos] DDoS threat report, 2025 Q4. Cloudflare, 2026
https://blog.cloudflare.com/ddos-threat-report-2025-q4/
- An attack of 31.4 Tbps that lasted 35 seconds, a record at the time.

### [cf-ddos-q3] DDoS threat report, 2026 Q3. Cloudflare, 2026
https://blog.cloudflare.com/ddos-threat-report-2026-q3/
- 96% of network-layer attacks ended within 10 minutes.

### [dbir] 2026 Data Breach Investigations Report. Verizon, 2026
https://www.verizon.com/business/resources/reports/dbir/
- Breaches from November 2024 to October 2025. Ransomware in 48%. First way in: exploited vulnerabilities 31%, stolen credentials 13%. A third party involved in 48%. A human element in 62%. 69% of ransomware victims didn't pay; median payment $139,875. Median time to fully fix a known-exploited vulnerability: 43 days; only 26% were fully fixed. Phishing by voice and text got a 40% higher median click rate than email in simulations.

### [nist-zt] Zero Trust Architecture, SP 800-207. NIST, 2020
https://csrc.nist.gov/pubs/sp/800/207/final
- No trust from network location. All communication secured. Access granted per session, by a policy that looks at identity, device and behaviour. Collect data to improve.

### [cisa-bod] BOD 26-04: Prioritizing Security Updates Based on Risk. CISA, 2026
https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
- For US federal agencies. Replaced BOD 22-01. Deadlines depend on exposure, known exploitation, automation and impact; the worst cases get three days.

### [cisa-ransom] #StopRansomware Guide. CISA, 2023
https://www.cisa.gov/stopransomware/ransomware-guide
- Keep offline, encrypted backups and test restoring them. Ransomware looks for backups it can reach and destroys them.

### [nist-csf] Cybersecurity Framework 2.0. NIST, 2024
https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
- Six functions: Govern, Identify, Protect, Detect, Respond, Recover.

### [nist-ir] Incident Response Recommendations, SP 800-61r3. NIST, 2025
https://csrc.nist.gov/pubs/sp/800/61/r3/final
- Treats incident response as part of everyday risk management, organised by CSF 2.0.

## Privacy and payments

### [gdpr-33] GDPR Article 33
https://gdpr-info.eu/art-33-gdpr/
- Tell the regulator within 72 hours of becoming aware, where feasible, unless the breach is unlikely to put people at risk.

### [gdpr-34] GDPR Article 34
https://gdpr-info.eu/art-34-gdpr/
- Tell the affected people without undue delay when the risk to them is likely to be high.

### [gdpr-5] GDPR Article 5
https://gdpr-info.eu/art-5-gdpr/
- Purpose limitation, data minimisation, accuracy, storage limitation, security.

### [sweeney] Simple Demographics Often Identify People Uniquely. Latanya Sweeney, 2000
https://dataprivacylab.org/projects/identifiability/
- 87% of people in the US (1990 census) were likely unique by 5-digit ZIP code, sex and date of birth.

### [census-dp] Disclosure avoidance. US Census Bureau, 2023 and 2026
https://www.census.gov/newsroom/blogs/director/2026/08/understanding-the-new-disclosure-avoidance-policy.html
- The 2020 census added noise on purpose. A June 2026 order stops noise in new statistical products and prefers coarser categories.

### [eba-fraud] Joint report on payment fraud. EBA and ECB, 2024
https://www.eba.europa.eu/publications-and-media/press-releases/eba-and-ecb-release-joint-report-payment-fraud
- Payments with strong customer authentication had lower fraud rates. Card fraud was about 10 times higher where the other side was outside the EEA. €4.3bn of fraud in 2022.
