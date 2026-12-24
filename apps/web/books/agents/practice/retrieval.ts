import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "do-you-need-an-index": {
      attempt: "Your agent must answer from your staff policies. They come to well under 500 pages and rarely change. What should you try first?",
      attemptOptions: [
        { t: "A vector database, since any question over documents needs one", ok: false, why: "Two simpler options come first. An index is another system to build and keep up to date." },
        { t: "Put all of it in the prompt", ok: true, why: "It is small and rarely changes. About 500 pages still fits this option, and caching makes re-reading it cheap." },
        { t: "Train a model on it", ok: false, why: "Retrieval puts the right text in the context. For a set this small you can simply put all of it there." },
        { t: "Search tools, because a prompt that long costs too much to re-read", ok: false, why: "The documents sit unchanged at the front of the prompt, so prompt caching makes re-reading them cheap." },
      ],
      recall: [
        {
          id: "ag.ret.start-simple",
          q: "In what order should you try the three ways of giving an agent your documents?",
          a: "Everything in the prompt, then search tools, then an index. Move on only when you can show a question the current option gets wrong.",
          points: ["Everything in the prompt first", "Then search tools, then an index", "Move on when you can show a failing question"],
          options: [
            { t: "An index, then search tools if it goes stale, then the whole set in the prompt", ok: false, why: "That starts with the option that takes the most building and upkeep." },
            { t: "Search tools, then the prompt, then an index", ok: false, why: "The prompt comes first. It needs no searching at all when the set is small." },
            { t: "Everything in the prompt, then search tools, then an index", ok: true },
            { t: "All three at once, then drop the ones that are rarely used", ok: false, why: "They can be mixed, but the rule is to move on only when the current option fails a real question." },
          ],
        },
        {
          id: "ag.ret.look-or-index",
          q: "When does a prepared index beat letting the agent look through files itself? (select all that apply)",
          a: "An index wins when there are too many passages to browse, when people use different words from the documents, or when the user can't wait for several search turns. Looking wins when files are named and structured, exact words matter, and you need the current version.",
          points: ["Too many documents to browse", "Questions use different words from the documents", "One fast lookup instead of several slow turns"],
          options: [
            { t: "People ask in words the documents don't use", ok: true },
            { t: "The files are code and logs, where exact words matter", ok: false, why: "That is where search and read tools do well. Files have names, structure and exact words." },
            { t: "There are far too many passages to browse", ok: true },
            { t: "You always need the current version of the file", ok: false, why: "Looking reads the file as it is now. An index is a copy you have to keep up to date." },
            { t: "The user is waiting and several search turns are too slow", ok: true },
          ],
        },
      ],
    },
    "how-a-basic-index-works": {
      attempt: "You ask a basic index for the 20 closest passages, but nothing in your documents answers the question. What comes back?",
      attemptOptions: [
        { t: "Nothing, because no passage is close enough to count as a match", ok: false, why: "A basic index has no idea of \"close enough\". It only ranks by distance." },
        { t: "Fewer than 20", ok: false, why: "It takes the 20 closest, however far away they are." },
        { t: "An error your code can catch", ok: false, why: "The search works normally. Nothing signals that the answer is missing." },
        { t: "20 passages, none of them useful", ok: true, why: "Something is always closest. Closest is not the same as right." },
      ],
      recall: [
        {
          id: "ag.ret.two-halves",
          q: "Which steps of a basic index run ahead of time, before any question arrives? (select all that apply)",
          a: "Ahead of time you cut documents into chunks, turn each chunk into an embedding, and store the embeddings with their text. For each question you embed the question with the same model, take the closest chunks and put them in the prompt.",
          points: ["Ahead: cut, embed, store", "Per question: embed the question, take the top-k, answer", "Same embedding model in both halves"],
          options: [
            { t: "Cutting documents into chunks", ok: true },
            { t: "Turning each chunk into an embedding", ok: true },
            { t: "Choosing the top-k chunks", ok: false, why: "Closest to what? That needs the question, so it runs per question." },
            { t: "Storing each embedding with its text", ok: true },
            { t: "Turning the question into an embedding", ok: false, why: "The question doesn't exist yet. It is embedded when it arrives, with the same model." },
          ],
        },
        {
          id: "ag.ret.closeness",
          q: "\"My parcel never came\" finds the \"Lost shipment policy\", though they share no words. Why?",
          a: "The embedding model has learned that people use those phrases about the same thing, so their lists of numbers sit close together. The same closeness can't tell a 2024 policy from a 2026 one.",
          points: ["Embeddings stand for meaning, not words", "Similar meanings sit close together", "Close is not the same as right"],
          options: [
            { t: "The index holds a list of synonyms and swaps in \"shipment\" for \"parcel\"", ok: false, why: "There is no synonym list. The closeness comes from the numbers the model produces." },
            { t: "The embedding model has learned that people use those phrases about the same thing", ok: true },
            { t: "The answering model rewrites the question before the search", ok: false, why: "In the basic version the question is embedded as it is, with no rewriting." },
            { t: "The two are of similar length", ok: false, why: "Embeddings stand for meaning. Length isn't what brings these two together." },
          ],
        },
      ],
    },
    "cutting-documents-into-chunks": {
      attempt: "A chunk in your index reads \"Revenue grew 3% over the previous quarter\". Searches for Acme's Q2 results never find it. What is the cheapest fix?",
      attemptOptions: [
        { t: "Put the document title and heading path at the top of every chunk", ok: true, why: "The document knew the company and the quarter, but the chunk lost them. This gives them back cheaply." },
        { t: "Take more chunks per search, so that this one has a better chance of getting in", ok: false, why: "The chunk still doesn't say which company or quarter, so nobody could use it if it did arrive." },
        { t: "Cut the document into smaller chunks", ok: false, why: "Smaller chunks lose even more of the text that explains them." },
        { t: "Switch to a larger embedding model", ok: false, why: "No model can embed a company name that isn't in the chunk." },
      ],
      recall: [
        {
          id: "ag.ret.chunk-start",
          q: "What is a sound starting point for cutting documents? (select all that apply)",
          a: "Chunks of 200 to 400 tokens, split where the document already breaks: headings, paragraphs and list items. Never cut a table or code block in half, and test overlap instead of assuming it helps.",
          points: ["200 to 400 tokens", "Split at the document's own breaks", "Keep tables and code blocks whole", "Test overlap both ways"],
          options: [
            { t: "Chunks of 200 to 400 tokens", ok: true },
            { t: "Splits at headings, paragraphs and list items", ok: true },
            { t: "Half of each chunk repeated in the next, as a safe default", ok: false, why: "Overlap stores and returns the same text twice, and the best simple results had none. Test with and without." },
            { t: "Tables and code blocks kept in one piece", ok: true },
            { t: "Equal chunk lengths, even if a table is cut", ok: false, why: "Never cut a table or a code block in half. Follow the document's own breaks." },
          ],
        },
        {
          id: "ag.ret.contextual",
          q: "What does contextual retrieval add to the basic index?",
          a: "A small model reads the whole document and writes a sentence or two placing each chunk in it. That text is added before indexing. In Anthropic's tests, misses in the top 20 fell from 5.7% to 3.7%.",
          points: ["A small model reads the whole document", "It writes a sentence or two per chunk", "The text is added before indexing"],
          options: [
            { t: "The neighbouring chunks, fetched and added to each result at question time", ok: false, why: "The work is done once, before indexing. Nothing extra is fetched per question." },
            { t: "The user's earlier questions", ok: false, why: "The context comes from the document, not from the conversation." },
            { t: "A second pass that scores chunks against the question", ok: false, why: "That is reranking. Contextual retrieval changes the chunks before anyone asks anything." },
            { t: "One or two sentences, written by a small model, that place each chunk in its document", ok: true },
          ],
        },
      ],
    },
    "search-by-words-and-by-meaning": {
      attempt: "A customer pastes \"Error TS-999\". One page in your documents names that code. Which search is most likely to put it at the top?",
      attemptOptions: [
        { t: "Search by meaning, since it understands what the customer needs", ok: false, why: "To an embedding a code is mostly noise, so you get passages about errors in general." },
        { t: "Either one", ok: false, why: "They behave very differently here. Only one of them rewards the exact code." },
        { t: "Search by words, such as BM25", ok: true, why: "A rare word that matches exactly counts for a lot, and TS-999 is about as rare as words get." },
        { t: "Neither, because codes need a lookup table of their own", ok: false, why: "Plain keyword search is strong on names, codes and product numbers." },
      ],
      recall: [
        {
          id: "ag.ret.bm25",
          q: "Which are true of BM25, the standard keyword formula? (select all that apply)",
          a: "BM25 scores a passage by the words it shares with the query. Rare words count for more, and long passages don't win just for being long. It knows nothing about meaning, which helps with codes and names and hurts with rephrased questions.",
          points: ["Scores shared words", "Rare words count for more", "Length alone doesn't win", "Knows nothing about meaning"],
          options: [
            { t: "Rare words count for more than common ones", ok: true },
            { t: "Longer passages score higher, since they share more words", ok: false, why: "The formula is built so long passages don't win just for being long." },
            { t: "It would miss \"lost shipment\" for \"my parcel never came\"", ok: true },
            { t: "Search by meaning has made it obsolete", ok: false, why: "BEIR found it a robust baseline across 18 test sets. Models that search by meaning often did worse on kinds of text they weren't trained on." },
          ],
        },
        {
          id: "ag.ret.join-by-rank",
          q: "Hybrid search joins the two lists by position. Why not just add up the scores?",
          a: "The two methods score on different scales, so a sum means nothing. Reciprocal rank fusion uses positions instead: 1 / (60 + rank) from each list, added up, so passages both methods agree on rise.",
          points: ["Scores are on different scales", "Positions can be compared", "Agreement between lists is rewarded"],
          options: [
            { t: "The two scores are on different scales", ok: true },
            { t: "Adding scores is too slow once there are millions of passages to join", ok: false, why: "Adding is cheap either way. The trouble is that the numbers can't be compared." },
            { t: "Keyword search has no scores", ok: false, why: "BM25 does give each passage a score. It just isn't on the same scale." },
            { t: "Scores would need a reranker to work out", ok: false, why: "Both methods already score their results. A reranker is a separate, later step." },
          ],
        },
      ],
    },
    "rerank-then-keep-less": {
      attempt: "A reranker judges passages better than the first search does. Why not use it on all one million passages?",
      attemptOptions: [
        { t: "It would return too many good passages for the prompt", ok: false, why: "You choose how many to keep. The problem is the work before that." },
        { t: "It is only accurate on short lists, and gets confused by longer ones", ok: false, why: "It scores one passage at a time against the question. The limit is time, not confusion." },
        { t: "It needs embeddings first", ok: false, why: "It reads the question and the passage themselves, not their embeddings." },
        { t: "It reads the question with each passage, which is too slow", ok: true, why: "That careful reading is why it is better. It suits 150 passages, not a million." },
      ],
      recall: [
        {
          id: "ag.ret.why-rerank",
          q: "Why does a reranker judge a passage better than an embedding does?",
          a: "An embedding is made before anyone asks, so it can't know what will matter about the passage. A reranker reads the question and the passage together and scores how well one answers the other.",
          points: ["Embeddings are made before the question", "A reranker reads question and passage together", "Slower, so it runs on a few passages"],
          options: [
            { t: "It searches more of the documents than the first search was able to", ok: false, why: "It sees only what the first search found, so it can't bring back what was missed." },
            { t: "It reads the question and passage together", ok: true },
            { t: "It uses longer embeddings", ok: false, why: "It doesn't compare embeddings. It reads both texts and scores the match." },
            { t: "It was trained on your own documents, so it knows your terms", ok: false, why: "Nothing here depends on that. The gain comes from seeing the question next to the passage." },
          ],
        },
        {
          id: "ag.ret.keep-few",
          q: "You reranked 150 passages. Why not pass all 150 to the model? (select all that apply)",
          a: "You pay for every token on every later turn, and models use facts in the middle of a long input worst. Anthropic found 20 best among 5, 10 and 20, so start there and put the strongest first.",
          points: ["Every token is paid for on every later turn", "Facts in the middle are used worst", "Start near 20, strongest first"],
          options: [
            { t: "You pay for those tokens again on every later turn", ok: true },
            { t: "Models make worst use of facts in the middle of a long input", ok: true },
            { t: "Fewer is always better, so 5 passages would beat 20", ok: false, why: "Anthropic tried 5, 10 and 20, and 20 did best. Treat it as a starting point." },
            { t: "The reranker's scores stop being valid after the first 20", ok: false, why: "Every passage gets a real score. You can even put a floor under it to return \"no good match\"." },
          ],
        },
      ],
    },
    "who-may-see-it-and-is-it-still-true": {
      attempt: "Some chunks in your index come from documents only managers may read. Where should that rule be enforced?",
      attemptOptions: [
        { t: "In the system prompt, telling the model what each user may hear", ok: false, why: "Once a passage is in the context, a clever question can draw it out. Don't ask the model to keep secrets." },
        { t: "In a filter your code adds to every search, using the groups from the signed-in session", ok: true, why: "Forbidden chunks never reach the model, and the user's groups come from the sign-in and not from the model." },
        { t: "In a groups argument that the model fills in on each search call", ok: false, why: "The model could be talked into the wrong value. The filter must come from the signed-in session." },
        { t: "In the search service", ok: false, why: "The service doesn't check who the user is. Your application must apply the filter to every query." },
      ],
      recall: [
        {
          id: "ag.ret.filter-after",
          q: "A user asks for 20 passages. The index looks at the 40 closest rows, then drops the ones the user can't read. The user may read 10% of rows. About how many are left?",
          a: "About 4, because 10% of 40 is 4. The user asked for 20 and quietly got 4. Test your search as a user who can see very little.",
          points: ["10% of 40 is about 4", "The shortfall is silent", "Test as a user with little access"],
          options: [
            { t: "40", ok: false, why: "The forbidden rows are dropped, so only about a tenth of the 40 survive." },
            { t: "About 20, because the index tops the list up to what you asked for", ok: false, why: "Only indexes that keep scanning do that. This one looks at 40 rows and then drops." },
            { t: "About 4", ok: true },
            { t: "0, since a filter that removes any row makes the search fail", ok: false, why: "The search succeeds with a short list. That is why the problem is easy to miss." },
          ],
        },
        {
          id: "ag.ret.stale",
          q: "Which habits keep an index true as the documents change? (select all that apply)",
          a: "Replace a changed document's old chunks in one step, remove the chunks of deleted documents, and filter on dates when old and new versions both stay. For a new embedding model, build a second index and switch over.",
          points: ["Replace changed chunks in one step", "Remove chunks of deleted documents", "Filter on dates when versions coexist", "Second index for a new embedding model"],
          options: [
            { t: "Remove a document's chunks when it is deleted", ok: true },
            { t: "Let search pick the newer of two policy versions", ok: false, why: "The 2024 and 2026 policies are close in meaning, so search alone won't pick the right one. Store dates and filter." },
            { t: "Track the gap between a source changing and the index catching up", ok: true },
            { t: "Use a new embedding model for new chunks and keep the old ones", ok: false, why: "Embeddings from two models can't be compared. Build a second index, switch over, then drop the first." },
            { t: "Compare a hash of the text, so you only redo what changed", ok: true },
          ],
        },
      ],
    },
    "when-one-search-is-not-enough": {
      attempt: "A user asks \"Which supplier makes the battery in our best-selling scooter?\" No document says it in one place. What gets the answer?",
      attemptOptions: [
        { t: "Find the best seller first, then search for its battery", ok: true, why: "The second search depends on the first answer. This is called multi-hop." },
        { t: "The same single search with many more passages, so that the right one is included", ok: false, why: "No single passage holds the answer, so a longer list doesn't contain it either." },
        { t: "Several rewordings of the question, joined by rank", ok: false, why: "Rewording helps when users phrase things oddly. Here the search needs a fact it doesn't have yet." },
        { t: "A better reranker", ok: false, why: "A reranker can only reorder what the search found, and one search finds little here." },
      ],
      recall: [
        {
          id: "ag.ret.loop-covers",
          q: "Which named designs does an agent with a good search tool cover from its ordinary loop? (select all that apply)",
          a: "It can rephrase when results are poor (multi-query), notice they don't answer the question (corrective), and use one answer to ask the next (multi-hop). GraphRAG is different, because its summaries must be built ahead of time.",
          points: ["Rephrasing: multi-query", "Noticing poor results: corrective", "Chaining searches: multi-hop", "GraphRAG needs work done beforehand"],
          options: [
            { t: "Multi-hop: using one answer to ask the next", ok: true },
            { t: "Multi-query: trying other wordings", ok: true },
            { t: "GraphRAG: summaries of the whole collection", ok: false, why: "Those need everything read and summarised before the first question. A search loop doesn't do that." },
            { t: "Corrective: noticing the results don't answer the question", ok: true },
          ],
        },
        {
          id: "ag.ret.graphrag",
          q: "Which question is worth building GraphRAG for?",
          a: "One about everything at once, such as the main themes of 5,000 support tickets. No passage contains that answer, so the collection must be read and summarised beforehand, which takes many model calls.",
          points: ["Questions about the whole collection", "No single passage holds the answer", "Many model calls up front, and again on changes"],
          options: [
            { t: "\"What does the refund policy say about orders placed in March?\"", ok: false, why: "The answer sits in a passage, so an ordinary search can find it." },
            { t: "\"How do I fix error TS-999?\"", ok: false, why: "That is an exact code. Keyword search alongside meaning handles it." },
            { t: "\"Who supplies the battery in our best-selling scooter?\"", ok: false, why: "That takes two searches in a row, which an agent can do in its loop." },
            { t: "\"What are the main themes of our tickets?\"", ok: true },
          ],
        },
      ],
    },
    "measure-the-search-and-the-answer-apart": {
      attempt: "Your agent gives a wrong answer from your documents. What should you check first?",
      attemptOptions: [
        { t: "Whether a stronger model gets it right when given the same prompt", ok: false, why: "If the right passage never arrived, no model could use it. Look at the search results first." },
        { t: "Whether the prompt tells the model to use only the passages", ok: false, why: "That matters only if the right passage was there. You don't know that yet." },
        { t: "Whether the right passage was in the results", ok: true, why: "It splits the problem in two. The fixes for a failed search and a failed answer have nothing in common." },
        { t: "Whether the chunks are the right size for your documents", ok: false, why: "Chunks are one possible cause of a failed search. First find out whether the search failed." },
      ],
      recall: [
        {
          id: "ag.ret.metrics",
          q: "A question has two good passages. The search returns five, with good ones at positions 2 and 5. Which scores are right? (select all that apply)",
          a: "Recall@5 is 2/2 = 100%, because both good passages came back. Precision@5 is 2/5 = 40%, because two of five were useful. The reciprocal rank is 1/2, because the first good one is second.",
          points: ["Recall: 2 of 2 good ones came back", "Precision: 2 of 5 were useful", "Reciprocal rank: first good one at position 2"],
          options: [
            { t: "Recall@5 is 100%", ok: true },
            { t: "Recall@5 is 40%", ok: false, why: "2 of 5 is precision. Recall asks how many of the 2 good passages came back." },
            { t: "Precision@5 is 40%", ok: true },
            { t: "The reciprocal rank is 1/2", ok: true },
            { t: "The reciprocal rank is 1/5", ok: false, why: "It uses the first good passage, at position 2, not the last one." },
          ],
        },
        {
          id: "ag.ret.citation-check",
          q: "Your code confirms that every cited passage id was in the search results. What is still unproven?",
          a: "Whether each passage supports the claim beside it. A real pointer shows the passage exists. Support is the faithfulness question, so check it on a sample.",
          points: ["The id check shows the passage is real", "It doesn't show the claim is supported", "Check faithfulness on a sample"],
          options: [
            { t: "Nothing, since a real citation means that the claim it sits beside is true", ok: false, why: "The passage can be real and still say something else. A real pointer isn't proof." },
            { t: "That the passage supports the claim", ok: true },
            { t: "That the model didn't make the id up", ok: false, why: "That is exactly what the check rules out." },
            { t: "That the passage came from your own search results", ok: false, why: "The check covers this. It looks for the id in the results." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
