import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "double-entry-the-oldest-security-system": {
      attempt: "A marketplace keeps one `balance` number per seller. One morning a seller has €900 too much, and nobody can say why. Which change to the design helps most?",
      attemptOptions: [
        { t: "Encrypt the balance column so that nobody can edit it by hand", ok: false, why: "The app must still change it, so a bug or a thief can too. The old value would still be lost." },
        { t: "Take a snapshot of all balances every night", ok: false, why: "You would learn which day it changed, but not where the €900 came from or who did it." },
        { t: "Store every movement twice: where it leaves and where it arrives", ok: true, why: "Money then can't just appear. The €900 must have come from another account, with a record of who asked." },
        { t: "Alert someone when a balance rises by more than €500", ok: false, why: "That may catch this one, but it still can't tell a bug from a mistake or a theft." },
      ],
      recall: [
        {
          id: "sec.money.zero-sum",
          q: "A buyer pays €40 and the marketplace keeps a €4 fee. The buyer's account changes by −40. What are the other entries?",
          a: "+36 owed to the seller and +4 to our fees. The entries add up to zero: −40 + 36 + 4.",
          points: ["+36 to the seller", "+4 to fees", "The sum is zero"],
          options: [
            { t: "+40 to the seller, and the fee is noted for later", ok: false, why: "The seller is owed 36, and the €4 needs its own entry now." },
            { t: "+36 to the seller", ok: false, why: "Then the sum is −4. The missing €4 is a one-sided change, which should raise an alarm." },
            { t: "+36 to the seller and +4 to fees", ok: true },
            { t: "+40 to the seller and −4 to fees", ok: false, why: "The sum is −4, not zero, and fees should go up when we earn one." },
          ],
        },
        {
          id: "sec.money.ledger-rules",
          q: "Which rules belong in the code of a ledger? (select all that apply)",
          a: "Store entries and work out balances from them. Only add, and correct a mistake with a reversing entry. Let one small service write, refusing any set that doesn't add to zero, and use whole cents.",
          points: ["Entries, not balances", "Only add; reverse mistakes", "Refuse sets that don't sum to zero", "Whole cents"],
          options: [
            { t: "Correct a mistake with a new entry that reverses it", ok: true },
            { t: "Delete a wrong entry, so that the books stay tidy", ok: false, why: "Then nobody can see what happened. Never edit or delete an entry." },
            { t: "Refuse a set of entries that doesn't add to zero", ok: true },
            { t: "Store amounts as floating-point numbers of euros", ok: false, why: "Use whole cents. Floating-point numbers can't hold every amount exactly." },
            { t: "Record who asked and why with each entry", ok: true },
          ],
        },
        {
          id: "sec.money.reconcile",
          q: "Every set of entries in your ledger adds to zero. What can still be wrong, and how do you find it?",
          a: "Balanced isn't the same as true. You can pay the wrong seller in perfect balance, or record money that isn't there. Compare the ledger with an outside record, such as the bank's statement, every day.",
          points: ["Balanced isn't the same as true", "Compare with an outside record", "Do it daily: reconciliation"],
          options: [
            { t: "Nothing: a sum of zero shows that the payments were right", ok: false, why: "You can pay the wrong seller and still balance." },
            { t: "The cached balances, so recalculate them", ok: false, why: "Worth checking, but it only compares the ledger with itself." },
            { t: "The entries may be false, so have a second service add them up again", ok: false, why: "It would get zero as well. False entries can balance." },
            { t: "The entries may be false, so compare them with the bank's statement", ok: true },
          ],
        },
      ],
    },
    "split-the-dangerous-job": {
      attempt: "An honest operations lead can add a supplier, approve its invoice and send the payment. Why is that a problem?",
      attemptOptions: [
        { t: "One stolen account is enough to move money", ok: true, why: "Her honesty doesn't help if her laptop is infected. Whoever has her account can do all three steps." },
        { t: "Honest people tend to turn dishonest once they are given enough power", ok: false, why: "It can happen, but the design is weak even if she never does anything wrong." },
        { t: "She will make more mistakes than three people would", ok: false, why: "A second person does catch mistakes. The bigger gap is that nobody else is needed at all." },
        { t: "It isn't, provided that she uses a strong password", ok: false, why: "An infected laptop can act as her after she signs in, however good the password is." },
      ],
      recall: [
        {
          id: "sec.money.two-forms",
          q: "One team adds suppliers, another confirms that goods arrived, and a third pays. What is this called, and why does it often beat asking two people to click \"approve\"?",
          a: "Functional separation. Each team sees a different part, so a false story has to fool all of them. It is part of the normal job and not an extra click.",
          points: ["Functional separation", "Each sees a different part", "Part of the normal job"],
          options: [
            { t: "Dual control; two approvers are slower than three separate teams", ok: false, why: "Dual control is two people approving the same action. Here each team does a different step." },
            { t: "Functional separation; a false story must fool every team", ok: true },
            { t: "Functional separation; no one needs to check anything", ok: false, why: "Each step is a check, made as part of the ordinary work." },
            { t: "Dual control; the last team approves the work of the first two", ok: false, why: "The last team pays. It doesn't approve the same action a second time." },
          ],
        },
        {
          id: "sec.money.approval-real",
          q: "What must be true for a two-person approval to be real? (select all that apply)",
          a: "The server checks that approver and requester differ. The approval is void if the amount or account changes. And side doors, such as editing the approver list or resetting a colleague's login, are guarded too.",
          points: ["Checked on the server", "Void if the details change", "Side doors guarded"],
          options: [
            { t: "The server refuses an approver who is also the requester", ok: true },
            { t: "The approve button is hidden from the person who asked", ok: false, why: "If the rule lives only in the interface, it isn't a rule." },
            { t: "A changed amount or account cancels the approval", ok: true },
            { t: "Changes to the approver list are guarded as well", ok: true },
            { t: "Every payout needs it, however small", ok: false, why: "Asked too often, people approve without reading. It suits rare, large actions." },
          ],
        },
        {
          id: "sec.money.split-limit",
          q: "Payouts above a limit need a second approver. A thief sends many payouts, each just under it. What do you change?",
          a: "Apply the limit to the day's total as well as to each payment. Then splitting a payout doesn't get round it.",
          points: ["Thieves split payouts", "Limit the day's total too"],
          options: [
            { t: "Lower the limit until the thief gives up", ok: false, why: "They split into smaller pieces, and honest staff get more requests to approve unread." },
            { t: "Keep the limit secret from the staff", ok: false, why: "Staff find it by using the system, and so does whoever has their account." },
            { t: "Apply the limit to the day's total as well", ok: true },
            { t: "Ask for a third approver above it", ok: false, why: "These payouts never go above it, so no approver sees them." },
          ],
        },
      ],
    },
    "how-cards-are-attacked": {
      attempt: "A thief copies everything a shop's card terminal exchanged with a chip card yesterday. Why can't they use the copy to pay today?",
      attemptOptions: [
        { t: "The copy is encrypted, and only the bank can read it", ok: false, why: "Even a readable copy wouldn't help, because the next payment needs a different answer." },
        { t: "The terminal sends a new number, so yesterday's answer is wrong", ok: true, why: "The card answers each new number with a secret key that never leaves it." },
        { t: "The bank blocks any card that is used on two days in a row", ok: false, why: "People use cards every day. The protection is in the fresh number." },
        { t: "The chip's secret key changes at midnight", ok: false, why: "The key stays the same and stays in the card. What changes is the terminal's number." },
      ],
      recall: [
        {
          id: "sec.money.next-door",
          q: "Chips made cards hard to copy. What did thieves do next?",
          a: "They used the places that still accepted strips, and they moved online, where there is no chip to ask. Close one door and check which door is next.",
          points: ["Places that still took strips", "Online payments", "Each fix moves the attack"],
          options: [
            { t: "They went where the chip wasn't asked", ok: true },
            { t: "They found a way to copy the chip's key from the terminal", ok: false, why: "The key never leaves the card, so the terminal doesn't have it." },
            { t: "They gave up on cards and turned to other kinds of crime", ok: false, why: "Card fraud moved. It didn't stop." },
            { t: "They guessed the answers to the terminal's numbers", ok: false, why: "Without the key there is nothing useful to guess from." },
          ],
        },
        {
          id: "sec.money.hosted-form",
          q: "A shop moves to its payment provider's hosted form and keeps only a token. Which are true now? (select all that apply)",
          a: "Card numbers go straight to the provider, and the token is useless elsewhere. PCI DSS still applies, but to far less of the system. The page still needs protecting, because a bad script can put a fake form in place of the real one.",
          points: ["Card numbers bypass the shop", "The token is useless elsewhere", "PCI DSS covers less", "The page can still be tampered with"],
          options: [
            { t: "Card numbers no longer pass through the shop's servers", ok: true },
            { t: "PCI DSS no longer applies to the shop", ok: false, why: "It still applies, but far less of the system falls under it." },
            { t: "A stolen token is useless elsewhere", ok: true },
            { t: "A bad script on the page can do no harm to buyers", ok: false, why: "It can't read the provider's form, but it can put a fake one in its place." },
            { t: "The shop should store the short security code with the token", ok: false, why: "The short security code must never be kept after the payment." },
          ],
        },
        {
          id: "sec.money.card-testing",
          q: "Someone is trying thousands of stolen card numbers on your small shop's checkout to see which ones work. What helps? (select all that apply)",
          a: "Rate limits, bot checks and vague decline messages. The attack works because the shop says a clear yes or no to anyone who asks.",
          points: ["Rate limits", "Bot checks", "Vague decline messages"],
          options: [
            { t: "A limit on how many attempts one visitor can make", ok: true },
            { t: "A chip challenge for each card", ok: false, why: "Online there is no chip to ask, only numbers to type." },
            { t: "Vague decline messages", ok: true },
            { t: "A clear reason for each decline, so that honest buyers can fix it", ok: false, why: "Clear reasons help the tester sort good cards from bad ones." },
            { t: "A check for bots", ok: true },
          ],
        },
      ],
    },
    "finding-fraud-among-millions": {
      attempt: "One payment in 10,000 is fraud. Your detector catches 90% of fraud and wrongly flags only 0.1% of good payments. Of the payments it flags, about how many are really fraud?",
      attemptOptions: [
        { t: "About nine in ten", ok: false, why: "90% is the share of fraud it catches. The share of alarms that are fraud is a different number." },
        { t: "Nearly all of them, since only 0.1% are mistakes", ok: false, why: "It is 0.1% of all good payments, and there are thousands of good ones for each fraud." },
        { t: "About half", ok: false, why: "Good payments outnumber fraud so heavily that even 0.1% of them swamps the real cases." },
        { t: "About one in twelve", ok: true, why: "In 2 million payments: 180 frauds caught and about 2,000 good payments flagged. 180 of 2,180 is about one in twelve." },
      ],
      recall: [
        {
          id: "sec.money.base-rate",
          q: "2 million payments a day, 200 of them fraud. The detector catches 180 and also flags about 2,000 good payments. Which change improves the share of real alarms most?",
          a: "Halving the false alarms. Then 180 of about 1,180 alarms are real, roughly 15%. Catching all 200 frauds only gives 200 of 2,200, about 9%.",
          points: ["Now: 180 of 2,180, about 8%", "Half the false alarms: about 15%", "Catching every fraud: about 9%"],
          options: [
            { t: "Catching all 200 frauds", ok: false, why: "200 of 2,200 is about 9%, hardly better than now." },
            { t: "Halving the false alarms", ok: true },
            { t: "Checking twice as many payments a day", ok: false, why: "Real and false alarms both double, so the share stays the same." },
            { t: "Hiring more reviewers", ok: false, why: "They get through the pile faster, but the share of real cases in it doesn't change." },
          ],
        },
        {
          id: "sec.money.alarm-handling",
          q: "Your fraud alarms are mostly false. Which steps make sense? (select all that apply)",
          a: "Let low scores through, ask the middle ones for an extra check, and block only the worst. Look for better signals, such as a new device, and count the good customers you turned away.",
          points: ["Treat scores differently", "Better signals before better models", "Count good customers turned away", "Someone owns the rules"],
          options: [
            { t: "Block every flagged payment, to be safe", ok: false, why: "Most of those are good customers. Block only the worst scores." },
            { t: "Ask middle scores for an extra check", ok: true },
            { t: "Count the good customers you turned away", ok: true },
            { t: "Replace the model before looking at new signals", ok: false, why: "Look at better signals first, such as account age or many cards from one address." },
            { t: "Give the rules an owner who can change them the same day", ok: true },
          ],
        },
      ],
    },
    "making-payments-safe-to-repeat-and-to-undo": {
      attempt: "A customer presses \"Pay\" and the network drops before your app hears back. What should the app assume?",
      attemptOptions: [
        { t: "It failed, so send a new payment", ok: false, why: "It may have worked and only the reply was lost. A new payment could charge the customer twice." },
        { t: "It worked, so show the receipt", ok: false, why: "The request may never have arrived. You would ship goods that nobody paid for." },
        { t: "It is unknown, so retry with the same key", ok: true, why: "A timeout means \"unknown\". With one key per intended payment, a repeat has the same effect as doing it once." },
        { t: "It is unknown, so ask the customer to check their bank and try again tomorrow", ok: false, why: "Unknown is right, but the system can settle this by itself if repeating is harmless." },
      ],
      recall: [
        {
          id: "sec.money.idem-key",
          q: "A refund request arrives with a key you have already seen, for the same payment and the same amount. What should the server do?",
          a: "Return the earlier refund. Same request, same answer. If the key came with a different payment or amount, refuse it as a reused key.",
          points: ["Same request: same answer", "No second refund", "Different details with the same key: refuse"],
          options: [
            { t: "Return the earlier refund", ok: true },
            { t: "Make a second refund, if enough of the payment is left", ok: false, why: "A repeat of the same key is the same refund. Money left doesn't make it a new one." },
            { t: "Refuse it with an error", ok: false, why: "The caller lost the first reply and needs the answer. Refuse only if the details differ." },
            { t: "Queue it until someone has checked it by hand", ok: false, why: "Retries are normal. The key exists so that nobody has to look." },
          ],
        },
        {
          id: "sec.money.refund-lock",
          q: "Two refunds for one payment, with different keys, arrive at the same moment. Each would fit alone, but not both. What stops the second?",
          a: "The lock on the payment. Refunds for that payment run one at a time, so the second sees what the first already refunded and is refused as too much.",
          points: ["Lock the payment", "One refund at a time", "The second sees the new refunded total"],
          options: [
            { t: "The unique index on the organisation and key", ok: false, why: "The keys differ, so the index lets both in. It stops repeats of one request." },
            { t: "The check that the user may refund", ok: false, why: "That user is allowed to refund. The trouble is the total." },
            { t: "The provider, which will turn down the second one", ok: false, why: "Don't lean on that. Your own record would already say that too much was refunded." },
            { t: "A lock on the payment, so that refunds run one at a time", ok: true },
          ],
        },
        {
          id: "sec.money.push-fraud",
          q: "A supplier emails \"our bank details have changed\". The next bank transfer can't be undone. Which steps protect you? (select all that apply)",
          a: "Hold the first payout to the new account for a day, tell the old contact address, and confirm by calling a number you already had. If the bank provides the account holder's name, show it before sending.",
          points: ["Hold the first payout", "Tell the old contact address", "Call a number you already had", "Show the account holder's name"],
          options: [
            { t: "Hold the first payout to the new account for a day", ok: true },
            { t: "Call the number given in the email", ok: false, why: "If the email is false, so is the number. Use one you already had." },
            { t: "Tell the old contact address about the change", ok: true },
            { t: "Pay now and reverse it later if it proves false", ok: false, why: "An instant bank transfer often can't be reversed. That's why criminals like them." },
            { t: "Delay every payout by a day, including to accounts you know", ok: false, why: "Honest sellers pay for that. Keep the delay for new details and unusual amounts." },
          ],
        },
      ],
    },
    "who-pays-when-it-fails": {
      attempt: "In one country, banks must refund a disputed cash withdrawal unless they show that the customer was at fault. In another, banks can insist that their machines are never wrong. Which banks look harder for faults?",
      attemptOptions: [
        { t: "The second, since they need to defend their claim", ok: false, why: "Nobody could make them prove it, so they had less reason to look." },
        { t: "The first, because they carry the loss", ok: true, why: "Whoever carries the loss has a reason to prevent it. Whoever doesn't, looks away." },
        { t: "Both the same, since the machines are the same", ok: false, why: "The machines may match, but the reasons to look for faults don't." },
        { t: "Neither, because looking for faults is the job of the machine's maker", ok: false, why: "Banks run the machines. Rules on who pays do change how they act." },
      ],
      recall: [
        {
          id: "sec.money.chargeback",
          q: "A customer disputes an online card payment. The bank never checked the owner during the payment. Who usually ends up paying?",
          a: "The shop. The money is taken back from it, plus a fee: a chargeback. If the bank had checked the owner, the loss would often move away from the shop.",
          points: ["A chargeback takes the money from the shop", "Plus a fee", "A check by the bank often moves the loss"],
          options: [
            { t: "The customer, until they can prove that it wasn't them", ok: false, why: "In a chargeback the money is usually taken back from the shop." },
            { t: "The bank, because it approved the payment", ok: false, why: "The loss often moves away from the shop only if the bank checked the owner." },
            { t: "The shop, plus a fee", ok: true },
            { t: "The card scheme", ok: false, why: "The scheme sets rules on who pays. It doesn't usually take the loss." },
          ],
        },
        {
          id: "sec.money.accuse",
          q: "Your software can show that a branch manager is short of money. What should it have, so that it can be questioned? (select all that apply)",
          a: "Evidence for both sides, logs that even your own administrators can't easily change, and a way to dispute with a person who can say \"we were wrong\". Look for your own bug first.",
          points: ["Evidence for both sides", "Logs that are hard to change", "A way to dispute", "Look for your own bug first"],
          options: [
            { t: "A record of what was shown and confirmed, and when", ok: true },
            { t: "Logs that administrators can tidy up when they find an error", ok: false, why: "Logs must be hard to change, including for your own administrators." },
            { t: "A person who can say \"we were wrong\"", ok: true },
            { t: "Proof that the software passed its tests before release", ok: false, why: "Tests don't show that this shortfall is real. An outside expert must be able to check the record." },
          ],
        },
        {
          id: "sec.money.own-bug",
          q: "Five branch managers report shortfalls that they can't explain, all within a month. What do you do first?",
          a: "Look for a bug in your own system. Several similar complaints are a signal, not a coincidence. \"The computer says so\" isn't proof.",
          points: ["Similar complaints are a signal", "Suspect your own system first", "Don't punish on an unchecked record"],
          options: [
            { t: "Look for a bug in your own system", ok: true },
            { t: "Ask each of them to repay, and refund later if they were right", ok: false, why: "That punishes people on a record nobody has checked." },
            { t: "Check whether the five know each other", ok: false, why: "It starts from guilt. Similar complaints point at the system first." },
            { t: "Wait for a sixth", ok: false, why: "Five similar complaints are already a signal, not a coincidence." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
