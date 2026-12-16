import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "what-a-model-call-is": {
      attempt: "You tell a chatbot your name, then open a new conversation and ask what your name is. Assuming no memory feature is switched on, what happens?",
      attemptOptions: [
        { t: "It remembers, because each conversation updates the model's weights a little", ok: false, why: "Weights are fixed after training; using the model never changes them." },
        { t: "It doesn't know: each call sees only the text sent with it", ok: true, why: "The API is stateless. The new conversation's request doesn't contain your name, so the model can't see it." },
        { t: "It remembers for about a day, like a cache", ok: false, why: "There is no hidden cache of past chats inside the model. Anything remembered was resent by the app." },
        { t: "It knows, because the provider stores every message in the model's context for you", ok: false, why: "By default nothing carries over: to continue a conversation you send the whole history again yourself." },
      ],
      recall: [
        {
          id: "ag.pre.two-sources",
          q: "Where can a model's knowledge come from during one call? (select all that apply)",
          a: "Only two places: what it absorbed in training (its fixed weights) and the text you send in this request. Your database, today's date and recent files are invisible unless you include them.",
          points: ["Training, fixed in the weights", "The text in this request", "Nothing else unless you send it"],
          options: [
            { t: "What it learned in training, stored in its weights", ok: true },
            { t: "The text you sent in this request", ok: true },
            { t: "Your earlier conversations with it, which it keeps between calls", ok: false, why: "The API is stateless; earlier conversations exist only if you resend them." },
            { t: "Live reads of your database whenever it needs a fact", ok: false, why: "A model can't reach anything by itself. It can only ask your code to run a tool." },
            { t: "Corrections users made yesterday, which update its weights overnight", ok: false, why: "Weights are fixed after training; inference never changes them." },
          ],
        },
        {
          id: "ag.pre.stateless",
          q: "A chat app seems to remember the whole conversation. How, given a stateless API?",
          a: "The app resends the full conversation history with every request. The model itself keeps nothing between calls.",
          points: ["The API keeps no state", "The app resends the history every time"],
          options: [
            { t: "The model keeps a notebook per user", ok: false, why: "There is no per-user memory inside the model." },
            { t: "Each reply fine-tunes the model slightly toward this user", ok: false, why: "Running the model (inference) never changes its weights." },
            { t: "The app sends the whole conversation again on every call", ok: true },
            { t: "The provider streams only the newest message and links it to the old ones", ok: false, why: "By default the request must contain everything the model should see." },
          ],
        },
      ],
    },
    "tokens-and-the-context-window": {
      attempt: "Roughly how many tokens is a 750-word English article?",
      attemptOptions: [
        { t: "About 190, since a token is roughly four words", ok: false, why: "It's the other way round: a token is about four characters, or three-quarters of a word." },
        { t: "About 1,000, since a token is roughly three-quarters of a word", ok: true, why: "100 tokens is about 75 words, so 750 words is about 1,000 tokens." },
        { t: "Exactly 750: one token per word", ok: false, why: "Tokens are often parts of words; English averages more tokens than words." },
        { t: "About 4,500, since every character is its own token, spaces included", ok: false, why: "A token is roughly four characters, not one." },
      ],
      recall: [
        {
          id: "ag.pre.window",
          q: "What counts against a model's context window on one call? (select all that apply)",
          a: "Everything the model can see while writing: the system prompt, all the messages and tool results you send, and the reply it is writing.",
          points: ["Everything you send", "Its own reply too"],
          options: [
            { t: "The system prompt and all messages you send", ok: true },
            { t: "Tool results you include in the conversation", ok: true },
            { t: "The reply the model writes on this call", ok: true },
            { t: "Every conversation it has had with other users", ok: false, why: "Each call sees only its own request." },
            { t: "The text of its training data", ok: false, why: "Training data shaped the weights; it isn't in the window." },
          ],
        },
        {
          id: "ag.pre.rag",
          q: "You want a model to answer from your company's policy documents. What is retrieval-augmented generation (RAG)?",
          a: "Fetch the relevant passages first and paste them into the request, so the answer can draw on them. It's a fixed recipe: retrieve, then answer.",
          points: ["Fetch relevant text first", "Put it in the request", "A fixed two-step recipe"],
          options: [
            { t: "Retraining the model on the documents so the weights hold them", ok: false, why: "That is fine-tuning. RAG leaves the weights alone." },
            { t: "Fetching the relevant passages and putting them in the request", ok: true },
            { t: "Letting the model browse your file server whenever it likes", ok: false, why: "A model can't browse anything itself; and RAG always retrieves first, by a fixed recipe." },
            { t: "Asking the model the same question many times over and taking a vote", ok: false, why: "That is self-consistency, a reasoning technique, not retrieval." },
          ],
        },
      ],
    },
    "messages-and-the-system-prompt": {
      attempt: "Where should the rule \"refunds over $100 need a manager\" go so that it applies for the whole conversation?",
      attemptOptions: [
        { t: "In the system prompt, sent with every call", ok: true, why: "The system prompt is the standing instruction that comes with every request." },
        { t: "In the first user message only; the model will remember it from then on", ok: false, why: "The model remembers nothing; it applies only while that message is still in what you send." },
        { t: "In the temperature setting", ok: false, why: "Temperature controls randomness, not rules." },
        { t: "Nowhere: models follow refund policies by default", ok: false, why: "The model only knows your policy if the request contains it." },
      ],
      recall: [
        {
          id: "ag.pre.roles",
          q: "In a chat request, what does each part hold? Pick the true statements. (select all that apply)",
          a: "The system prompt holds standing instructions. User messages hold what the person or your program sent. Assistant messages hold what the model said earlier. The model writes the next assistant message.",
          points: ["System: standing rules", "User: input from the person or program", "Assistant: the model's earlier replies"],
          options: [
            { t: "The system prompt holds standing rules and the output format", ok: true },
            { t: "Assistant messages hold what the model said earlier", ok: true },
            { t: "User messages hold the model's private reasoning", ok: false, why: "User messages are what the person or your program sent." },
            { t: "The model writes the next user message", ok: false, why: "It writes the next assistant message." },
          ],
        },
        {
          id: "ag.pre.temperature",
          q: "What does lowering the temperature do?",
          a: "It makes the model pick the likeliest next token more consistently, so replies vary less. It doesn't make them correct, and identical output still isn't guaranteed.",
          points: ["Less randomness in token choice", "Not a guarantee of identical or correct output"],
          options: [
            { t: "Makes replies shorter by capping the tokens it may write", ok: false, why: "That's the maximum output tokens setting." },
            { t: "Makes it pick the likeliest next token more consistently", ok: true },
            { t: "Makes every reply correct, since it stops guessing", ok: false, why: "A consistent answer can still be consistently wrong." },
            { t: "Gives the model more of its context window to work with on each call", ok: false, why: "The window size is fixed by the model, not by temperature." },
          ],
        },
      ],
    },
    "how-a-model-asks-for-a-tool": {
      attempt: "You give a model a `refund(order_id, amount)` tool and it decides a refund is due. What actually happens next?",
      attemptOptions: [
        { t: "The model connects to your payment system and issues the refund", ok: false, why: "A model only produces text. It can't reach your systems." },
        { t: "It replies with a structured request; your code decides whether to run it", ok: true, why: "The model proposes a call with arguments. Your program runs it, or refuses, and sends back the result." },
        { t: "The provider runs the refund on your behalf using the credentials you stored with it", ok: false, why: "Tools you define run in your application, not on the provider's side." },
        { t: "Nothing, because models can't use tools without fine-tuning", ok: false, why: "Tool use is a standard API feature: you describe tools in the request." },
      ],
      recall: [
        {
          id: "ag.pre.tool-steps",
          q: "Put the tool-use exchange in order. Which statements are true? (select all that apply)",
          a: "You describe each tool (name, description, JSON Schema for arguments). The model replies with a request to call one. Your code runs it and sends the result back as a message. You call the model again, and it either asks for another tool or answers.",
          points: ["You describe tools with a schema", "The model asks for a call", "Your code runs it and returns the result", "You call the model again"],
          options: [
            { t: "Each tool is described with a name, a description and an argument schema", ok: true },
            { t: "Your code runs the requested tool and sends the result back", ok: true },
            { t: "After the result, you call the model again with the longer list", ok: true },
            { t: "The model runs the tool itself and reports back what it did", ok: false, why: "The model can only ask; your program runs tools." },
            { t: "Tool results go into the system prompt", ok: false, why: "They come back as a new message in the conversation." },
          ],
        },
        {
          id: "ag.pre.json-schema",
          q: "What is a tool's JSON Schema for?",
          a: "It tells the model the shape of the tool's arguments: each argument's name and type, and which are required, so it can write a valid call.",
          points: ["Describes the arguments", "Names, types, which are required"],
          options: [
            { t: "Describing the shape of the tool's arguments", ok: true },
            { t: "Storing the tool's results between calls", ok: false, why: "Nothing is stored between calls; results come back as messages." },
            { t: "Encrypting the request so the provider can't read it", ok: false, why: "A schema describes data; it doesn't hide it." },
            { t: "Choosing which model version to call", ok: false, why: "The model is chosen separately; the schema belongs to one tool." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
