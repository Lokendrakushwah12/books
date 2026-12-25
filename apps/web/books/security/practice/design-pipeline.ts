import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements": {
      attempt: "A team makes 30 deploys a day. A new safety step costs 10 minutes of someone's time on each. What is the main risk?",
      attemptOptions: [
        { t: "People build a quicker, unsafe path around it", ok: true, why: "It costs 5 hours a day. The safe path has to be the fast one, or it gets avoided." },
        { t: "None worth naming, since 10 minutes is short", ok: false, why: "30 times 10 minutes is 5 hours a day." },
        { t: "Attackers learn how long the step takes and plan around it", ok: false, why: "The danger comes from your own team avoiding a slow path." },
        { t: "The step makes the build servers too busy", ok: false, why: "The cost described is people's time, not machine time." },
      ],
      recall: [
        {
          id: "sec.dpipe.why-protect",
          q: "Why does the chapter say to protect the pipeline like production?",
          a: "It can change every line that runs in production, so whoever controls it controls production without attacking production.",
          points: ["The pipeline can change everything that runs", "Controlling it means controlling production"],
          options: [
            { t: "It holds copies of the customer data", ok: false, why: "The point is what it can change, not what it stores." },
            { t: "It is the part that fails most often, so it needs the most care", ok: false, why: "The chapter says nothing about failure rates here." },
            { t: "Whoever controls it can change what runs", ok: true },
            { t: "Customers connect to it directly", ok: false, why: "Customers use the servers that it feeds." },
          ],
        },
        {
          id: "sec.dpipe.policy",
          q: "Which statements are in the pipeline's policy? (select all that apply)",
          a: "No single person or stolen login can put code into production. Everything running can be traced to its source and approver. A leaked build secret stops being useful within the hour.",
          points: ["No single person or login", "Traceable to source and approver", "Leaked secrets die within the hour"],
          options: [
            { t: "No single stolen login can put code into production", ok: true },
            { t: "No engineer's login will ever be stolen", ok: false, why: "With 40 engineers, plan for one a year." },
            { t: "We can say who approved anything that is running", ok: true },
            { t: "A leaked build secret stops being useful within the hour", ok: true },
            { t: "Urgent fixes may use a separate path with fewer checks", ok: false, why: "There is one path. It carries normal changes and urgent fixes alike." },
          ],
        },
        {
          id: "sec.dpipe.laptop",
          q: "How does the design treat an engineer's laptop?",
          a: "As untrusted. With 40 engineers, plan for one stolen login or laptop a year.",
          points: ["Laptops aren't trusted", "Plan for one theft a year"],
          options: [
            { t: "As trusted, once its disk is encrypted and up to date", ok: false, why: "An attacker signed in as Tom is Tom, whatever the disk does." },
            { t: "As a thing that will sometimes be stolen", ok: true },
            { t: "As trusted for senior engineers only", ok: false, why: "Senior laptops get stolen as well." },
            { t: "As part of production", ok: false, why: "The laptop sits at the untrusted end, and production at the protected end." },
          ],
        },
      ],
    },
    "who-can-change-the-code": {
      attempt: "40 engineers make 30 changes a day. No single stolen login may reach production. Which review rule fits?",
      attemptOptions: [
        { t: "Two approvals on every change, since two is safer than one", ok: false, why: "That doubles the waiting and adds little. Keep it for changes that can't be undone." },
        { t: "Approval only for changes by new engineers", ok: false, why: "A stolen senior login would then go straight to production." },
        { t: "No approval, but a full log of every push to main", ok: false, why: "A log tells you afterwards. The attacker is already in production." },
        { t: "One approval from someone who didn't write the change", ok: true, why: "It is the smallest rule that meets \"no single person\"." },
      ],
      recall: [
        {
          id: "sec.dpipe.late-commit",
          q: "A harmless change is approved, then its author adds one more commit and merges. Which rule stops this?",
          a: "New commits cancel the approval, so the final version is always the one that was reviewed.",
          points: ["New commits cancel approval", "The reviewer must see the final version"],
          options: [
            { t: "Signing in with a passkey or a security key", ok: false, why: "The author is properly signed in. The added code is what nobody saw." },
            { t: "Requiring small changes, so that a reviewer can read them properly", ok: false, why: "The last commit was never read at all, however small." },
            { t: "New commits cancel the approval", ok: true },
            { t: "A longer commit message", ok: false, why: "Nobody has to read it before the merge." },
          ],
        },
        {
          id: "sec.dpipe.night-fix",
          q: "It is 3 a.m. Which actions need only one person?",
          a: "Undoing a deploy, because the older version has already been approved. The urgent fix still needs two, so two are on call.",
          points: ["Rollback needs one", "A new fix still needs two", "Two people on call"],
          options: [
            { t: "An urgent fix, as long as it is reviewed the next morning", ok: false, why: "The fix still needs two people. That is why two are on call." },
            { t: "Going back to an older, approved version", ok: true },
            { t: "Neither, since every change to production needs two", ok: false, why: "The old version already had its approval, so one person may bring it back." },
            { t: "Both", ok: false, why: "New code is new code, even at night." },
          ],
        },
        {
          id: "sec.dpipe.review-gaps",
          q: "Which settings would let one person get round the review rule? (select all that apply)",
          a: "Letting administrators skip it, letting the last person to push approve, and letting a bot merge alone.",
          points: ["Administrators included", "Last pusher can't approve", "Bots count as people"],
          options: [
            { t: "Administrators can skip the rule", ok: true },
            { t: "The last person to push may also approve", ok: true },
            { t: "Pipeline files need approval from a small named group", ok: false, why: "That is a stricter rule for the files that matter most." },
            { t: "An automated account can merge on its own", ok: true },
          ],
        },
      ],
    },
    "secrets-the-build-needs": {
      attempt: "The build needs permission to upload packages. A cloud key pasted years ago sits in its settings. What is the best replacement?",
      attemptOptions: [
        { t: "A pass that lasts minutes, given to a build that proves itself", ok: true, why: "Nothing is stored, and a leaked pass expires while everyone sleeps." },
        { t: "The same key in a secrets store, fetched by each build", ok: false, why: "You get a better record of who took it, but a leaked copy still works." },
        { t: "A new key for each of the 6 services, changed once a year", ok: false, why: "A leaked key could then work for up to a year." },
        { t: "The same key, readable only by administrators", ok: false, why: "The build still has to use it, and it still never expires." },
      ],
      recall: [
        {
          id: "sec.dpipe.test-job",
          q: "Why does the test job get no secrets?",
          a: "It runs code from proposals that nobody has approved yet.",
          points: ["Runs unapproved code", "Separate from the release job"],
          options: [
            { t: "Tests run faster when they don't have to fetch secrets first", ok: false, why: "Speed isn't the reason. Any hostile test could read them." },
            { t: "Tests write their settings to a public log", ok: false, why: "That isn't claimed. The trouble is who wrote the code." },
            { t: "It runs only on main", ok: false, why: "That's the release job. The test job runs on every proposal." },
            { t: "It runs code that nobody has approved yet", ok: true },
          ],
        },
        {
          id: "sec.dpipe.release-job",
          q: "What limits the release job? (select all that apply)",
          a: "It runs only on the main branch, gets a pass good for 15 minutes for that one job, runs as little as possible, and uses a fresh machine.",
          points: ["Main branch only", "15-minute pass for one job", "Runs little", "Fresh machine"],
          options: [
            { t: "It runs only on the main branch", ok: true },
            { t: "Its pass is good for 15 minutes and one job", ok: true },
            { t: "It keeps its machine between runs, to save time", ok: false, why: "A reused machine lets a test leave something behind for the release." },
            { t: "It runs as little code as possible", ok: true },
            { t: "It runs the tests again with the pass at hand", ok: false, why: "That puts test code and power in the same place, which the split avoids." },
          ],
        },
        {
          id: "sec.dpipe.fixed-key",
          q: "An outside service accepts only a fixed key. What do you do with it?",
          a: "Keep it in a secrets store with the least power possible, and change it on a schedule you have practised.",
          points: ["Secrets store", "Least power", "Practised changes"],
          options: [
            { t: "Put it in the repository, where every change is reviewed", ok: false, why: "Every copy of the repository would then hold the key." },
            { t: "Store it safely, limit it and change it on schedule", ok: true },
            { t: "Refuse to use the service until it offers short-lived passes", ok: false, why: "The chapter allows the exception, with limits around it." },
            { t: "Leave it in the build settings", ok: false, why: "Every test script there could read it." },
          ],
        },
      ],
    },
    "what-you-pull-in": {
      attempt: "You use 900 outside packages. A popular one releases a new version today. When should your builds take it?",
      attemptOptions: [
        { t: "After 7 days, or sooner for a checked security fix", ok: true, why: "A noisy attack tends to be found quickly, and waiting lets someone else find it." },
        { t: "Straight away, because new versions fix known bugs", ok: false, why: "That also takes a freshly poisoned version on its first day." },
        { t: "Never, unless something of yours breaks", ok: false, why: "You avoid fresh poison, but you also miss every fix." },
        { t: "As soon as your own tests pass on it", ok: false, why: "Tests check that your features work. A hidden harmful part can pass them." },
      ],
      recall: [
        {
          id: "sec.dpipe.wait-misses",
          q: "Which kind of attack does the 7-day wait not stop?",
          a: "A patient one, such as the xz backdoor found in 2024. So limit what a package can do once it is in.",
          points: ["Patient attackers outlast the wait", "Limit what packages can do"],
          options: [
            { t: "A noisy worm that infects hundreds of packages", ok: false, why: "That is the kind somebody notices quickly, so waiting helps." },
            { t: "A changed file behind the same version number", ok: false, why: "The lockfile records the hash, so the swap is caught there." },
            { t: "A patient one that stays quiet for longer than a week", ok: true },
            { t: "Any attack on a package you chose yourself", ok: false, why: "The wait covers all 900, chosen or pulled in." },
          ],
        },
        {
          id: "sec.dpipe.do-we-use-it",
          q: "A serious flaw is announced in a logging library. What lets you answer \"do we use it?\" within a minute?",
          a: "A package inventory kept for each release.",
          points: ["Inventory for each release", "Answer in a minute"],
          options: [
            { t: "A signature on each release", ok: false, why: "It says which build made the package, not what is easy to search inside it." },
            { t: "An inventory of packages for each release", ok: true },
            { t: "A mirror that keeps every copy you have ever accepted", ok: false, why: "It shows what was accepted, not what each running release contains." },
            { t: "A message to all 40 engineers", ok: false, why: "That takes far longer, and few people know all 900." },
          ],
        },
        {
          id: "sec.dpipe.limit-packages",
          q: "How do you limit a hostile package that has already got in? (select all that apply)",
          a: "No install scripts unless allowed, no secrets in the test job, and few outgoing connections.",
          points: ["Install scripts off by default", "No secrets in tests", "Few outgoing connections"],
          options: [
            { t: "Allow no install scripts unless approved", ok: true },
            { t: "Keep secrets out of the test job", ok: true },
            { t: "Always take its newest version", ok: false, why: "The newest version may be the poisoned one." },
            { t: "Allow few outgoing connections", ok: true },
            { t: "Sign the finished build", ok: false, why: "You would get a perfectly signed poisoned package." },
          ],
        },
      ],
    },
    "prove-what-you-shipped": {
      attempt: "Your build platform signs every package it makes. A poisoned library went into today's build. What does the signature tell you?",
      attemptOptions: [
        { t: "The package is safe, because the platform checked it", ok: false, why: "The platform records and signs. It doesn't judge the source." },
        { t: "The signature will fail, because the library was changed", ok: false, why: "The library was poisoned before the build, so the build signed the result." },
        { t: "Which engineer added the poisoned library to the project, and why", ok: false, why: "It names the source, the build and the time. It doesn't explain motives." },
        { t: "Only that our build made it from that source", ok: true, why: "It says nothing about whether the source is good. Review and the mirror do that part." },
      ],
      recall: [
        {
          id: "sec.dpipe.level-two",
          q: "A thief can upload files to your package store. What does SLSA level 2 give you that level 1 doesn't?",
          a: "A signed record from a hosted build platform. A swapped file has no valid signature, while at level 1 the thief can write a false record.",
          points: ["Level 1 record can be faked", "Level 2 record is signed by a hosted platform"],
          options: [
            { t: "A record of where each package came from", ok: false, why: "Level 1 already has a record. The thief can write a false one." },
            { t: "A promise that nobody tampered with the build while it was running", ok: false, why: "Making that harder is what level 3 adds." },
            { t: "A swapped file that has no valid signature", ok: true },
            { t: "A store that thieves can't write to", ok: false, why: "The level doesn't guard the store. It makes a swap show." },
          ],
        },
        {
          id: "sec.dpipe.build-once",
          q: "A team tests a package, then builds it again for production from the same source. What is wrong?",
          a: "They tested something else. Build once, name it by its hash, test that package and ship that package.",
          points: ["Build once", "Ship exactly what was tested"],
          options: [
            { t: "The package that ships is not the one they tested", ok: true },
            { t: "The second build will be missing its signature", ok: false, why: "The platform could sign both. They are still two packages." },
            { t: "It wastes build time, but the result is the same", ok: false, why: "You can't assume that. Making two builds identical is a separate, later project." },
            { t: "Production should be built first, and only then tested", ok: false, why: "The order isn't the fault. There should be one build." },
          ],
        },
        {
          id: "sec.dpipe.level-three",
          q: "When does the chapter say to aim for level 3?",
          a: "When customers install your software on their own machines, because a bad release then lands in places you can't reach.",
          points: ["Customers install it themselves", "You can't reach or fix those machines"],
          options: [
            { t: "When you have more than 6 services", ok: false, why: "The number of services isn't the reason. All 6 here use level 2." },
            { t: "When engineers hold the signing key", ok: false, why: "At level 2 no engineer holds it. That is a fault to remove, not a reason for level 3." },
            { t: "When a build key still sits in a settings page", ok: false, why: "Level 3 doesn't matter until that key is gone." },
            { t: "When customers install your software on their own machines", ok: true },
          ],
        },
      ],
    },
    "deploy-and-roll-back": {
      attempt: "Who or what should be able to put a new package into production?",
      attemptOptions: [
        { t: "The release job, since it already has a short-lived pass", ok: false, why: "Whoever takes over the build would be in production." },
        { t: "Production itself, after its own check", ok: true, why: "A stolen laptop or build pass then gets no further than the gate." },
        { t: "Any engineer, using a deploy command from their laptop", ok: false, why: "Then 40 laptops hold production keys." },
        { t: "Only the two on-call engineers", ok: false, why: "Two laptops with production keys are still laptops that can be stolen." },
      ],
      recall: [
        {
          id: "sec.dpipe.gate-checks",
          q: "What must a package have before the deploy gate accepts it? (select all that apply)",
          a: "A signature from our build platform, an origin on the main branch and a recorded approval.",
          points: ["Signed by our build platform", "From the main branch", "Recorded approval"],
          options: [
            { t: "A signature from our build platform", ok: true },
            { t: "An origin on the main branch", ok: true },
            { t: "A recorded approval", ok: true },
            { t: "A successful run on an engineer's laptop", ok: false, why: "Laptops aren't trusted, so this proves nothing." },
            { t: "A message from the on-call engineer that says it is urgent", ok: false, why: "Urgent fixes shorten the canary steps but still pass the gate." },
          ],
        },
        {
          id: "sec.dpipe.canary",
          q: "A faulty version is sent to 2% of 2 million users first. How many meet the fault in that step?",
          a: "About 40,000. The first small group is called a canary.",
          points: ["2% of 2 million is 40,000", "A canary limits the harm"],
          options: [
            { t: "About 4,000", ok: false, why: "That would be 0.2%." },
            { t: "About 40,000", ok: true },
            { t: "About 200,000", ok: false, why: "That is the 10% step that follows." },
            { t: "All 2 million, but only for 10 minutes", ok: false, why: "Only the canary group gets it in the first 10 minutes." },
          ],
        },
        {
          id: "sec.dpipe.rollback-traps",
          q: "You fixed a security hole this morning. Tonight someone rolls back over an unrelated fault. How do you keep the hole from returning?",
          a: "Give the gate a list of blocked packages, so nobody can roll back into the vulnerable one.",
          points: ["Old versions have old holes", "Gate keeps a block list"],
          options: [
            { t: "Have the gate refuse a list of blocked packages", ok: true },
            { t: "Require two people for every rollback", ok: false, why: "Two people can still pick the vulnerable version. One person is meant to be enough." },
            { t: "Switch off rollback for a week after each security fix", ok: false, why: "You would lose the 5-minute way back when you need it." },
            { t: "Delete the deploy log", ok: false, why: "The log records what happened. It doesn't choose versions." },
          ],
        },
      ],
    },
    "what-i-d-build-first": {
      attempt: "You can do one thing to your pipeline this afternoon. Which closes the widest door?",
      attemptOptions: [
        { t: "Set up a package mirror with a 7-day wait", ok: false, why: "Useful, but it needs an owner, so it comes last." },
        { t: "Aim for hardened level 3 builds with signed records", ok: false, why: "That doesn't matter while a build key sits in a settings page." },
        { t: "Require one approval on the main branch", ok: true, why: "It takes an afternoon and stops a single stolen login." },
        { t: "Turn on the deploy gate, refusing at once", ok: false, why: "It comes fifth, and runs in warning mode for two weeks first." },
      ],
      recall: [
        {
          id: "sec.dpipe.forgotten-step",
          q: "A team moved its release job to short-lived passes last month. Which step do people often forget?",
          a: "Deleting the old long-lived key. Until it is gone, a leaked copy still works.",
          points: ["Delete the old key", "A leaked copy works until then"],
          options: [
            { t: "Giving the test job a pass too", ok: false, why: "The test job must have no secrets." },
            { t: "Deleting the old key", ok: true },
            { t: "Making the passes last longer, so that slow builds can finish", ok: false, why: "Short life is the whole point." },
            { t: "Signing the old key", ok: false, why: "Signatures are for packages. The old key should go." },
          ],
        },
        {
          id: "sec.dpipe.gate-rollout",
          q: "How should a new deploy gate be introduced?",
          a: "In warning mode for two weeks. Fix what it finds, then let it refuse.",
          points: ["Warning mode first", "Fix findings", "Then refuse"],
          options: [
            { t: "Refusing from the first day, so that nothing slips through", ok: false, why: "You would block honest deploys before you know what it catches." },
            { t: "Warning only, for good, so that urgent fixes are never held up", ok: false, why: "A gate that never refuses stops nobody. Urgent fixes pass the gate too." },
            { t: "On one service only", ok: false, why: "The chapter's rollout is by mode, for all services." },
            { t: "Warning for two weeks, then refusing", ok: true },
          ],
        },
        {
          id: "sec.dpipe.whats-left",
          q: "Which risks remain after everything in the chapter is built? (select all that apply)",
          a: "Two people who agree to cheat, and whoever runs the build platform itself.",
          points: ["Two people working together", "The build platform's operator"],
          options: [
            { t: "Two people who agree to cheat", ok: true },
            { t: "One engineer with a stolen laptop", ok: false, why: "The reviewer and the deploy gate stop that." },
            { t: "Whoever runs the build platform", ok: true },
            { t: "A file swapped in the package store", ok: false, why: "The hash, the signature and the gate catch it." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design a build and deploy pipeline for 40 engineers, 6 services, 30 deploys a day and 900 outside packages, with urgent fixes live within 1 hour and bad deploys undone within 5 minutes.",
    steps: [
      {
        q: "How does a change get onto the main branch?",
        options: [
          { t: "Engineers push directly, and a log records it", ok: false, why: "A stolen login would reach production on its own." },
          { t: "Two others approve each change", ok: false, why: "It doubles the waiting at 30 changes a day and adds little." },
          { t: "One other person approves the final version", ok: true, why: "It is the smallest rule that means no single login is enough." },
          { t: "A bot approves any change that passes the tests, with people checking weekly", ok: false, why: "An automated account that can merge is a login to steal." },
        ],
      },
      {
        q: "How does the build get the power to release?",
        options: [
          { t: "It proves which job it is and gets a 15-minute pass", ok: true, why: "Nothing is stored, and a leaked pass soon stops working." },
          { t: "It reads a cloud key from its settings page", ok: false, why: "The key never expires and every test script can read it." },
          { t: "It fetches a permanent key from a secrets store each time it runs", ok: false, why: "Better records, but the same key if it leaks." },
          { t: "An engineer types a password", ok: false, why: "That makes a person's login the thing to steal, 30 times a day." },
        ],
      },
      {
        q: "How do you handle the 900 outside packages? (select all that apply)",
        options: [
          { t: "A lockfile with the exact version and hash of each", ok: true, why: "Every build then gets the same thing." },
          { t: "A 7-day wait for new versions, except checked security fixes", ok: true, why: "Noisy attacks tend to be found by somebody quickly." },
          { t: "Always the newest version, to stay ahead of bugs", ok: false, why: "That takes poisoned versions on their first day." },
          { t: "An inventory for each release", ok: true, why: "It answers \"do we use it?\" in a minute." },
          { t: "Reading all 900 before the first release", ok: false, why: "Nobody has time to. The design limits what a package can do." },
        ],
      },
      {
        q: "How can production tell that a package is really yours?",
        options: [
          { t: "Its name and build number follow your pattern", ok: false, why: "A name can't tell you where a package came from." },
          { t: "It was uploaded from inside the company network", ok: false, why: "A thief who can upload would pass that test." },
          { t: "A text file next to it says which source it was built from", ok: false, why: "An unsigned record can be faked along with the package." },
          { t: "A gate checks a signed record from the build platform", ok: true, why: "A swapped file has no valid signature, and no engineer holds the signing key." },
        ],
      },
      {
        q: "How do you release, and how do you go back?",
        options: [
          { t: "Everywhere at once, with the old source ready to rebuild", ok: false, why: "Everyone meets a fault, and rebuilding makes a new, untested package." },
          { t: "In steps of 2%, 10% and all, with old packages kept ready", ok: true, why: "A fault meets about 40,000 users first, and one person can switch back within 5 minutes." },
          { t: "In steps, with two approvals needed before anyone can roll back", ok: false, why: "The older version was already approved, so one person is enough." },
          { t: "In steps, skipping the gate for urgent fixes", ok: false, why: "Shorten the steps for an urgent fix, but keep the gate." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
