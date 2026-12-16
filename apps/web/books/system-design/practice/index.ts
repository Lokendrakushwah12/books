import type { ChapterPractice } from "@/books/practice-types"
import beforeYouStart from "./before-you-start"
import autocomplete from "./autocomplete"
import chat from "./chat"
import consistentHashing from "./consistent-hashing"
import estimation from "./estimation"
import framework from "./framework"
import googleDrive from "./google-drive"
import keyValueStore from "./key-value-store"
import newsFeed from "./news-feed"
import notifications from "./notifications"
import rateLimiter from "./rate-limiter"
import scale from "./scale"
import uniqueId from "./unique-id"
import urlShortener from "./url-shortener"
import webCrawler from "./web-crawler"
import youtube from "./youtube"

export const practice: Record<string, ChapterPractice> = {
  "before-you-start": beforeYouStart,
  "autocomplete": autocomplete,
  "chat": chat,
  "consistent-hashing": consistentHashing,
  "estimation": estimation,
  "framework": framework,
  "google-drive": googleDrive,
  "key-value-store": keyValueStore,
  "news-feed": newsFeed,
  "notifications": notifications,
  "rate-limiter": rateLimiter,
  "scale": scale,
  "unique-id": uniqueId,
  "url-shortener": urlShortener,
  "web-crawler": webCrawler,
  "youtube": youtube,
}
