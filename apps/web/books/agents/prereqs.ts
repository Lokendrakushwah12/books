import type { Prereqs } from "@/books/types"

export const prereqs: Prereqs = {
  assumes: "This book assumes you can read a little code and have called a language model through its API: you know what tokens, messages and a tool call are.",
  check: [
    {
      q: "You call a model API twice. The second request doesn't include the first conversation. What does the model know about it?",
      options: [
        { t: "Nothing: each call sees only the text sent with it", ok: true, why: "The API is stateless; continuing a conversation means resending it." },
        { t: "Everything, because the first call updated its weights", ok: false, why: "Weights are fixed after training; using the model never changes them." },
        { t: "A summary, which the provider keeps for each API key", ok: false, why: "By default nothing carries over between calls." },
        { t: "The last message only", ok: false, why: "There is no buffer between calls; the request is all it sees." },
      ],
    },
    {
      q: "Which count against the context window of one call? (select all that apply)",
      options: [
        { t: "The system prompt", ok: true, why: "Everything you send counts." },
        { t: "Tool results included in the messages", ok: true, why: "They are messages like any other." },
        { t: "The reply the model writes", ok: true, why: "The window includes the response itself." },
        { t: "Other users' conversations on the same model", ok: false, why: "Each call sees only its own request." },
      ],
    },
    {
      q: "A model is given a `delete_file(path)` tool and decides to use it. Who deletes the file?",
      options: [
        { t: "The model, directly, through the provider's servers", ok: false, why: "A model only produces text; it can't touch your system." },
        { t: "Your code, if it chooses to run the requested call", ok: true, why: "The model asks; your program runs the tool, or refuses." },
        { t: "The operating system, which watches the model's output", ok: false, why: "Nothing runs a tool except the code you wrote around the model." },
        { t: "No one: tools are never run", ok: false, why: "Your code does run them; that's what makes the model useful." },
      ],
    },
  ],
}
