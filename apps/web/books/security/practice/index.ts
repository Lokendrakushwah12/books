import type { ChapterPractice } from "@/books/practice-types"
import beforeYouStart from "./before-you-start"
import thinking from "./thinking"
import opponents from "./opponents"
import people from "./people"
import login from "./login"
import protocols from "./protocols"
import secretKeys from "./secret-keys"
import publicKeys from "./public-keys"
import accessControl from "./access-control"
import softwareBugs from "./software-bugs"
import web from "./web"
import networks from "./networks"
import privateData from "./private-data"
import money from "./money"
import economics from "./economics"
import building from "./building"
import incidents from "./incidents"
import designLogin from "./design-login"
import designSaas from "./design-saas"
import designPipeline from "./design-pipeline"

export const practice: Record<string, ChapterPractice> = {
  "before-you-start": beforeYouStart,
  "thinking": thinking,
  "opponents": opponents,
  "people": people,
  "login": login,
  "protocols": protocols,
  "secret-keys": secretKeys,
  "public-keys": publicKeys,
  "access-control": accessControl,
  "software-bugs": softwareBugs,
  "web": web,
  "networks": networks,
  "private-data": privateData,
  "money": money,
  "economics": economics,
  "building": building,
  "incidents": incidents,
  "design-login": designLogin,
  "design-saas": designSaas,
  "design-pipeline": designPipeline,
}
