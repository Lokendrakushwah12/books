import type { Prereqs } from "@/books/types"

export const prereqs: Prereqs = {
  assumes: "This book assumes you can read a little code and know roughly what happens when you log in to a website: a request goes to a server, which checks your password and gives your browser a cookie.",
  check: [
    {
      q: "A site needs to check passwords without being able to read them. What should it store for each user?",
      options: [
        { t: "The password, encrypted with a key kept on the same server", ok: false, why: "Whoever takes over the server gets the key as well, and can then read every password." },
        { t: "A hash of it, which can be compared but not turned back", ok: true, why: "The site hashes what you type and compares. Nothing stored can be decrypted." },
        { t: "The password itself, in a database only administrators can open", ok: false, why: "One leaked backup or one curious administrator exposes everybody." },
        { t: "The first half of the password, so that a leak is incomplete", ok: false, why: "It gives attackers most of the work for free and lets wrong passwords in." },
      ],
    },
    {
      q: "After you log in, how does the site know that your next request comes from you?",
      options: [
        { t: "Your browser sends the password again with every request", ok: false, why: "It doesn't need to; the password is checked once, at login." },
        { t: "Your browser sends a cookie the server gave it at login", ok: true, why: "The cookie holds a random session id. Anyone who steals it can act as you." },
        { t: "The server remembers which internet address you logged in from", ok: false, why: "Addresses change and are shared by many people." },
        { t: "The connection stays open until you log out", ok: false, why: "Connections come and go; the session outlives them." },
      ],
    },
    {
      q: "Which of these count as a security failure? (select all that apply)",
      options: [
        { t: "Someone reads messages that weren't meant for them", ok: true, why: "A loss of secrecy." },
        { t: "Someone changes an amount in a payment without being noticed", ok: true, why: "A loss of integrity." },
        { t: "Someone floods a shop with traffic so customers can't buy", ok: true, why: "A loss of availability." },
        { t: "A page loads slowly because a picture is too large", ok: false, why: "A bug worth fixing, but nobody is attacking." },
      ],
    },
  ],
}
