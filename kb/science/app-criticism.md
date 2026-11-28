> Research compiled 2026-11-28. Reddit scores are approximate (archive snapshots); paywalled articles are cited by title only.

# Criticism of language-learning apps, with lessons for Sanskrit (as of Nov 2026)

**How this was researched.** The built-in web search tool wasn't available in this session, and DuckDuckGo and Bing returned nothing usable from scripts. Brave Search worked for a few queries and then rate-limited me. Everything below comes from:
- Hacker News, through the Algolia and Firebase APIs.
- Reddit, through the Arctic Shift archive API and Wayback Machine snapshots.
- Pages I fetched directly or through Wayback.
- Crossref and OpenAlex for academic papers.
- PDFs I extracted myself (Vesselinov & Grego 2012, Krashen 2014, Jiang et al. 2020).

Reddit scores are approximate (they reflect the archive's snapshot). Some sources I could not read in full:
- NYT, WSJ and Bloomberg are paywalled; I cite only their titles, found through HN.
- For Luca Lampariello and the "languagejones" linguist channel I saw only YouTube video titles, not the content.
- I could not find a specific "Settles research blog" post; I cite Settles's paper instead.

---

## TL;DR

- **The most common complaint about Duolingo is that it optimizes for engagement rather than learning.** Users, teachers and Duolingo's own former Chief Product Officer agree. The CPO's growth write-up measures daily active users, retention and streaks; it doesn't report learning outcomes. Users describe keeping a streak for its own sake, and an app that leaves them "a master of multiple-choice Italian" but "speechless" without a prompt.
- **A run of product decisions since 2021 removed the community and explanation layers users valued.** In order:
  - The volunteer contributor program ended (2021).
  - The forums and sentence discussions were shut (March 2022).
  - The skill tree became a linear path (2022), and grammar tips disappeared from many courses.
  - Hearts were replaced by "energy" (2025).
  - The company declared itself "AI-first" (April 2025), saying it would rather "take occasional small hits on quality than move slowly." Users now report AI-generated errors.
- **The evidence on outcomes is narrow.** Duolingo-funded studies show real gains in reading (and weaker gains in listening) for motivated beginners who finish the beginner course. They say little about speaking, about learners who drop out, or about anything past roughly A2/B1. Independent research is small and mostly about app design rather than outcomes.
- **Platform risk is a recurring theme.** Community-built content keeps dying when companies pivot: Memrise community courses, Duolingo's volunteer-built and incubator courses, the frozen Welsh course, Clozemaster's free tier, Rosetta Stone's "permanent" licenses, and Anki's change of ownership in 2026. For niche languages this is the biggest single risk.
- **Classical and less-resourced languages fare worst.** Duolingo's Latin course is widely mocked (parrots, silly sentences, little grammar). There is no Duolingo Sanskrit or Ancient Greek, and the volunteer route that could have produced them closed in 2021. Early Sanskrit apps get criticized for wrong pronunciation and for AI that slips into Hindi. Serious Sanskrit learners lean on textbooks, structured courses and graded reading.

---

## 1. Duolingo

### 1.1 Timeline of contested decisions

| Date | Decision | Source |
|---|---|---|
| Mar 10, 2021 | Volunteer Contributor program ended. More than 1,000 volunteers had built courses such as Navajo, Hawaiian, Welsh and Irish. Duolingo said "volunteer-supported course creation is not sustainable long-term." This also closed the "Incubator" route for new community courses. | [Duolingo blog](https://blog.duolingo.com/ending-honoring-our-volunteer-contributor-program-2/) |
| Mar 22, 2022 | Forums shut down; sentence discussions made read-only. | [r/duolingo announcement](https://www.reddit.com/r/duolingo/comments/sn7op1/announcement_duolingo_forums_will_no_longer_be/), [r/duolingo, forums shut (423 pts)](https://www.reddit.com/r/duolingo/comments/tk8v1q/duolingos_discussion_forums_just_shut_down/) |
| 2022 | The skill "tree" replaced by a linear "path". | [r/duolingo: New path vs old tree](https://www.reddit.com/r/duolingo/comments/voyun2/new_path_vs_old_tree/), [Duolingo has self-sabotaged with the new path](https://www.reddit.com/r/duolingo/comments/103faia/now_duolingo_has_self_sabotaged_with_the_new_path/) |
| Mar 2023 | Duolingo Max launched (GPT-4 RolePlay and Explain My Answer) as a pricier tier. | [Duolingo blog via HN](https://news.ycombinator.com/item?id=35154870) |
| Oct–Nov 2023 | Welsh course frozen. Errors introduced by a last update can no longer be fixed. | [Nation.Cymru](https://nation.cymru/news/welsh-government-accused-of-breaking-welsh-duolingo-course/) |
| Jan 2024 | About 10% of contractors cut "as it uses more AI to create app content". | [Bloomberg, HN discussion](https://news.ycombinator.com/item?id=38918279) |
| Jan 30, 2025 | r/duolingo moderators (about 13.4k upvotes) stop acting as "unpaid customer support". | [r/duolingo mod post](https://www.reddit.com/r/duolingo/comments/1idyufa/rduolingo_will_no_longer_be_duolingos_unpaid/) |
| Apr 28, 2025 | "AI-first" memo from CEO Luis von Ahn. | [The Verge](https://www.theverge.com/news/657594/duolingo-ai-first-replace-contract-workers) |
| Apr 30, 2025 | "148 new courses" built with generative AI. | [Duolingo IR](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-148-new-language-courses) |
| May 2025 | Social-media backlash; Duolingo deletes its TikTok and Instagram posts; von Ahn's walk-back is widely judged a failure. | [Fast Company via HN](https://news.ycombinator.com/item?id=44084298), [htxt.co.za](https://htxt.co.za/2025/05/duolingo-ceo-tries-to-walk-back-ai-first-comments-fails/), [HN, 459 pts](https://news.ycombinator.com/item?id=44100035) |
| May–Jul 2025 | Hearts replaced by "Energy". | [The Verge](https://www.theverge.com/news/665315/duolingo-hearts-energy-system), [Duolingo blog](https://blog.duolingo.com/duolingo-energy/) |
| Jan 2026 | A Super upsell shown in the iPhone Dynamic Island. Apple's guidelines forbid ads in Live Activities. | [MacRumors](https://www.macrumors.com/2026/01/02/duolingo-dynamic-island-ad/) |

### 1.2 Widely shared complaints

**a) Engagement over learning: streaks, XP, leagues, guilt notifications.** This is the most consistent theme across Reddit, HN and journalism.
- **Duolingo's own account.** Former CPO Jorge Mazal's [Lenny's Newsletter piece](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth) describes the North Star metric as current-user retention. He wrote that it "had a gigantic impact on DAU", and that leaderboards had "a huge and almost immediate impact on our metrics." The piece reports engagement and retention numbers, not learning outcomes. An [HN commenter](https://news.ycombinator.com/item?id=44100035) calls it "the best documentation for Duolingo's decline".
- **Streaks without learning.**
  - "My 1800 day streak didn't mean that I spent 1800 days learning Spanish." ([isomorphism.xyz critique, 2025](https://isomorphism.xyz/blog/2025/duolingo/); [HN, 251 pts](https://news.ycombinator.com/item?id=45425061))
  - "she'd at some point begun maintaining a streak just for the sake of maintaining a streak" (a nearly 6-year paid user, [HN](https://news.ycombinator.com/item?id=44100035)).
  - On r/latin: "it actively saps my will to actually do stuff in the language… barely doing anything more than my minimum 1 lesson a day to keep my streak going" ([thread](https://www.reddit.com/r/latin/comments/1d8yh2s/duolingo_is_inferior_to_text/)).
- **Guilt marketing.** Business Insider's ["The world's meanest app"](https://www.businessinsider.com/duolingo-meanest-app-nagging-notifications-melting-icon-gen-z-marketing-2024-7) (2024) quotes the email subject lines a lapsed user got: "🥺It's been three days…" and "It looks like you've learned how to say 'quitter' in Portuguese." An HN user who tried to delete their account found "a tearful owl above the 'Erase personal data' button" ([HN](https://news.ycombinator.com/item?id=45425061)).
- **Other blunt summaries.**
  - "It's a gaming platform with language as its gaming skill." ([HN, LibreLingo thread](https://news.ycombinator.com/item?id=43829035))
  - "very good at teaching me the gamification" ([HN](https://news.ycombinator.com/item?id=35662260))

**b) Shallow learning, the "perpetual beginner", and receptive multiple-choice skill without production.**
- The Atlantic ([Dec 2018](https://www.theatlantic.com/magazine/archive/2018/12/language-apps-duolingo/573919/)): "The app had made me a master of multiple-choice Italian. But without a prompt, I was speechless."
- A commenter whose parents are linguistics PhDs and language teachers (anecdotal, [HN](https://news.ycombinator.com/item?id=45425061)): "not once has anyone using Duolingo been able to 'test out' of the first ('101') class… a very unequal mix of vocabulary and… not much else."
- A 2019 Forbes passage quoted [on HN](https://news.ycombinator.com/item?id=45425061): von Ahn "promises only to get users to a level between advanced beginner and early intermediate." The same piece describes him mangling French tenses after months of daily use.
- "Duolingo is for the perpetual beginner." ([HN](https://news.ycombinator.com/item?id=43829035))
- "you know a ton of words but can't hold a conversation because you don't know how to form sentences" ([HN](https://news.ycombinator.com/item?id=43829035)).
- Translation as the core method is attacked from several directions. "I wonder at the sheer lunacy of dumping thousands of random sentences into your lap and translating it" ([HN](https://news.ycombinator.com/item?id=43829035)). Krashen makes the theoretical version of this critique (section 2).
- **Word banks** turn exercises into pattern-matching. Power users suggest typing everything to avoid "the trap of being really good at pattern recognition instead of really learning all the grammar quirks" ([HN Ask: alternatives without gamification](https://news.ycombinator.com/item?id=37801261)). AI-era word-bank typos are a running joke: "they gave me a word bank with a misspelled word then told me i have a typo" ([r/duolingo, 474 pts](https://www.reddit.com/r/duolingo/comments/1888vt5/they_gave_me_a_word_bank_with_a_mispelled_word/)).

**c) Weak explanations, and the loss of the community layer that compensated.**
- **Sentence discussions** were where learners got real explanations. "i cant count how many times ive looked at the discussion and saw someone who knew the language saying how this translation is wrong… the user would have never known unless they already know the language" ([r/duolingo](https://www.reddit.com/r/duolingo/comments/tk8v1q/duolingos_discussion_forums_just_shut_down/)).
- On HN: "The comments in these threads – from unpaid users – were frequently much more helpful than the official teaching notes" ([HN](https://news.ycombinator.com/item?id=38918279)).
- **Tips in the new path.** "Duolingo says there's grammar, not true. It disappeared from Dutch with the new path" ([r/duolingo, 629 pts](https://www.reddit.com/r/duolingo/comments/11gss2s/duolingo_says_theres_grammar_not_true_it/)). From that thread: "Since I started, Duolingo has removed the forums, classes, and grammar tips." Another reply: "It teaches grammar…but only in the most used and popular languages."
- r/languagelearning, ["What's so wrong about Duolingo?"](https://www.reddit.com/r/languagelearning/comments/1eh3sja/whats_so_wrong_about_duolingo/):
  - "with each new iteration they seem to be slowly phasing them [grammar notes] out. They also removed the crowdsourcing aspect."
  - "They also made a huge mistake getting rid of the forum… especially in a language like Welsh which is already starved for resources."
  - "I remember when Duo had audio lessons… I'm very sad they've gotten rid of it."

**d) The path redesign and the loss of learner control.** The common complaints are:
- You can't choose what to review.
- Skipping is awkward.
- Courses feel longer and padded.
- Repetition feels mis-scheduled. Thread titles include ["This new path makes it harder to remember new words"](https://www.reddit.com/r/duolingo/comments/zh7mb9/this_new_path_makes_it_harder_to_remember_new/), ["isn't enough repetition in the new path"](https://www.reddit.com/r/duolingo/comments/zvx62s/anyone_else_feel_like_there_isnt_enough/), ["take forever to complete"](https://www.reddit.com/r/duolingo/comments/11uptzg/is_it_me_or_does_the_new_path_take_forever_to/) and ["I've lost most of my progress because of the new update"](https://www.reddit.com/r/duolingo/comments/ym8v7m/ive_lost_most_of_my_progress_because_of_the_new/).

Steve Kaufmann's [review](https://blog.thelinguist.com/duolingo/) (2026) names "no learner control: Duolingo decides which lessons you get, and you can't choose what to review." There is a counter-view: some users like the path ([215 pts](https://www.reddit.com/r/duolingo/comments/16x0tfy/im_not_sure_why_so_many_people_are_hating_on_the/)). LibreLingo commenters concede Duolingo's real value is that it "takes the burden of decision making away" ([HN](https://news.ycombinator.com/item?id=43829035)).

**e) Monetization pressure: hearts, energy, ads, Super/Max, paywalled "Legendary" lessons.**
- **Duolingo's rationale for energy:** beginners were "2X more likely to run out of hearts mid-lesson", and energy "helps more learners complete lessons" ([blog](https://blog.duolingo.com/duolingo-energy/)).
- **Users disagree.**
  - ["Duo Lingo has officially ruined their app by making it near unusable to non-paying customers"](https://www.reddit.com/r/duolingo/comments/1fprso6/duo_lingo_has_officially_ruined_their_app_by/).
  - In 2026, ["Duolingo's new 'Energy' system is blatant behavioral coercion (and it ruined Legendary lessons)"](https://www.reddit.com/r/duolingo/comments/1vpwzs2/duolingos_new_energy_system_is_blatant_behavioral/): "Duolingo took 4 energy units for a single answer during a Legendary lesson… held my lesson progress hostage unless I paid gems." The top reply: "legendary lessons are straight up unusable without super."
  - Kaufmann also ran out of hearts mid-lesson ([review](https://blog.thelinguist.com/duolingo/)).
- **Trustpilot:** 1.5/5 from 8,305 reviews, about 67% one-star ([Trustpilot](https://www.trustpilot.com/review/www.duolingo.com)). Themes: billing, ads ("constant adds on the free version"), slow energy refill, unavailable support, and inaccurate content ("It often teaches incorrect syntax", Nov 2026).
- **Paying users resent AI being sold as premium.** "I find it INSULTING that I'm paying Plus and they're offering Max as if it were an improvement… I'm paying for teachers or better resources" ([r/duolingo mod thread](https://www.reddit.com/r/duolingo/comments/1idyufa/rduolingo_will_no_longer_be_duolingos_unpaid/)).

**f) AI-first and AI-generated content quality.**
- **The memo** ([Verge](https://www.theverge.com/news/657594/duolingo-ai-first-replace-contract-workers)):
  - "gradually stop using contractors to do work that AI can handle"
  - "headcount will only be given if a team cannot automate more of their work"
  - the most quoted line: "We'd rather move with urgency and take occasional small hits on quality than move slowly and miss the moment."
- **The 148 "new courses"** were mostly the 7 most popular languages (Spanish, French, German, Italian, Japanese, Korean, Mandarin) made available from all 28 interface languages. They target "beginner levels (CEFR A1–A2)", using a base course "quickly customize[d]" for other languages ([Duolingo IR](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-148-new-language-courses)). Von Ahn: "Developing our first 100 courses took about 12 years." In other words, the AI scale-up was not spent on minority or classical languages.
- **Quality reports.**
  - A Portuguese-to-Korean course had "no intro lessons devoted to learning the writing system" ([r/duolingo](https://www.reddit.com/r/duolingo/comments/1kclpxi/i_tried_one_of_the_new_built_with_ai_courses_and/)). A reply: "portuguese > chinese is just google translate of the english > chinese course."
  - A 2026 thread (about 790 pts), ["Canceling Duolingo Max and selling my stock. The 'AI-First' pivot has completely broken the German course"](https://www.reddit.com/r/duolingo/comments/1ujtebv/canceling_duolingo_max_and_selling_my_stock_the/), lists errors such as "Es" = "She", fahren = ride, and "Sister" = "Schwestern".
  - "Look at that human made English-French course and its hand crafted tips, now look at intern-with-chatgpt" ([r/duolingo](https://www.reddit.com/r/duolingo/comments/1kh9ysd/look_at_that_human_made_englishfrench_course_and/)).
  - "The AI radio lessons feel alienating and demoralizing compared to voice-acted stories" ([HN](https://news.ycombinator.com/item?id=44100035)).
- **The commercial logic gets turned around.** "If an LLM is what's going to teach me a new language, why would I ever pay some middleman $100-200 a year for an app wrapper?" ([HN](https://news.ycombinator.com/item?id=44100035)). Some paying users cancelled specifically over it: "I want said money going to humans."
- Users linked the backlash to a mid-2025 share drop ([r/duolingo, 1.1k pts](https://www.reddit.com/r/duolingo/comments/1ln1rzz/duolingo_stock_plummets_after_slowing_user_growth/)). That causal link is speculative.

**g) Customer support.** The r/duolingo moderators claimed that Duolingo, "despite being a $16B company… [has] only two regular, full-time support staff (plus some freelancers)." They also said that "the CEO… has made it clear… they will focus more on AI and automation" ([mod post](https://www.reddit.com/r/duolingo/comments/1idyufa/rduolingo_will_no_longer_be_duolingos_unpaid/)). These are the moderators' claims and I have not verified them.

### 1.3 Less common or niche complaints

- **Speech recognition and TTS.** Android speech-to-text quirks reject "Café" and "Euro" ([r/duolingo](https://www.reddit.com/r/duolingo/comments/1ujtebv/canceling_duolingo_max_and_selling_my_stock_the/)). The same thread complains about the character Falstaff "butchering German 'W'". Rosetta Stone gets the same complaint ("cannot recognize my voice", [r/languagelearning](https://www.reddit.com/r/languagelearning/comments/1k9igvl/rosetta_stone_is_quite_possibly_the_worst_piece/)). A Seedlang user prefers recording and replaying your own voice over "some shitty model" scoring it ([HN](https://news.ycombinator.com/item?id=44100035)).
- **Neglect of smaller courses.**
  - Duolingo's curriculum lead Bozena Pajak "acknowledged that courses in the app's less widely studied languages still need work" ([New Yorker, 2023](https://www.newyorker.com/magazine/2023/04/24/how-much-can-duolingo-teach-us)). The same article quotes a teacher saying Turkish sentences "didn't have any context or learning objectives".
  - A Polish user calls the Polish–Italian course "just very low quality" ([HN](https://news.ycombinator.com/item?id=45425061)).
  - Welsh: "disheartening to see nine years of developing the Duolingo Welsh course being thrown away" (a former contributor, [Nation.Cymru](https://nation.cymru/news/welsh-government-accused-of-breaking-welsh-duolingo-course/)).
- **Clutter and scope creep.** "You can get 10+ pop-ups after a lesson" ([HN](https://news.ycombinator.com/item?id=44100035)). On r/sanskrit: "Now they have included chess in the app. What is this...?" ([thread](https://www.reddit.com/r/sanskrit/comments/1ubew9x/is_there_any_app_like_duolingo_which_could_be/)).
- **Screen-time blocker.** Duolingo's blocker can block "All Apps and Categories" until you do a lesson, and once granted Screen Time permission it can't be uninstalled without the Screen Time passcode ([blog](https://blog.rhett.info/duolingo-screen-time-uninstall/)). This is contested: HN commenters showed the uninstall block is iOS behavior for any Screen Time app ([HN](https://news.ycombinator.com/item?id=50520825)).

### 1.4 What users praise

These points show up often enough to matter:
- **Habit and low friction.**
  - "it beats doomscrolling, what else do you want?"
  - "I don't see any other way how I could have progressed in French by spending exactly 3 minutes per day with near-zero mental effort… After 1000 days… I can have simple conversations" ([HN](https://news.ycombinator.com/item?id=45425061)).
- **A useful first step when combined with other things.** A Dutch user: "Duolingo really got me started", and four years later he works full-time in Dutch, alongside comics and conversation ([HN](https://news.ycombinator.com/item?id=35662260)). A 1,100-day Italian learner says he can manage casual conversation and simple emails ([HN](https://news.ycombinator.com/item?id=45425061)).
- **Defenders' main argument is realistic expectations.** "it is not a fucking miracle worker" (citing FSI hour estimates, [HN](https://news.ycombinator.com/item?id=35662260)). Teacher Giovanni Zimotti told the New Yorker that time on Duolingo mostly replaces "TikTok or watching television, not learning a second language in some more optimal way."
- **Most common advice from experienced users:** ignore XP, leagues and side quests; type instead of using word banks; use the web version; treat Duolingo as a supplement ([HN](https://news.ycombinator.com/item?id=45425061), [HN](https://news.ycombinator.com/item?id=37801261)).

---

## 2. Evidence on outcomes

| Study | Funding / authors | Sample and design | Finding | Caveats |
|---|---|---|---|---|
| [Vesselinov & Grego 2012](http://static.duolingo.com/s3/DuolingoReport_Final.pdf) | Funded by Duolingo; analysis by outside academics | 196 sampled US adult Spanish learners, about 88 completed; 8 weeks; WebCAPE placement test before and after; $20 gift card | Mean 8.1 points per hour; "between 26 and 49 hours (or 34 hours on average) to cover the material for the first college semester". Learners studying for travel gained most; those studying for personal interest gained least. | No control group, self-selected volunteers, high dropout, a form-focused multiple-choice test. This study is the basis of the old "trumps university-level language learning" marketing claim. |
| [Krashen 2014 critique](https://www.sdkrashen.com/content/articles/krashen-does-duolingo-trump.pdf) (IJFLT) | Independent | Re-analysis of the above | Median gain was only **3.9 points per hour** (SD 12.1); "only 90 of the 156 subjects who started… lasted until the end". Subjects were older and highly educated, unlike university students. Satisfaction (78.8%) came from 66 of 156. | Krashen argues that the method and the test both measure conscious learning rather than acquisition. |
| [Jiang, Rollinson, Plonsky & Pajak 2020/2021](https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_language_read_listen_2020.pdf) (later in *Foreign Language Annals*) | Three authors are Duolingo employees; Plonsky is academic | n=225 US learners who **completed** the beginner Spanish or French course using Duolingo only; ACTFL reading and listening tests | Reading reached Intermediate (Low to Mid); **listening remained Novice**. Comparable to 4th-semester university students. Mean **141 hours**, median 112. | Completers only (survivorship bias); no speaking or writing measured; compared with other studies' university cohorts, whose listening was also only about Novice High; "half the time" relies on contact-hour assumptions. |
| [Loewen et al. 2019, ReCALL](https://doi.org/10.1017/s0958344019000065) | Independent | 9 university learners of Turkish over one semester | Improvement on L2 measures; moderate correlation between time and gains. "variability in motivation to study and frustration with instructional materials." | Tiny sample. |
| [Loewen, Isbell & Sporn 2020, FLA](https://doi.org/10.1111/flan.12454) (Babbel) | Check the funding statement | 54 learners, 12 weeks of Babbel Spanish at about 10 minutes a day | Gains in grammar, vocabulary and oral ability; study time was the strongest predictor. | No control group. |
| [Shortt et al. 2021, systematic review](https://doi.org/10.1080/09588221.2021.1933540) (CALL) | Independent | 35 Duolingo studies, 2012–2020 | Research was "design-focused, quantitative… non-probability sampling"; "an emphasis on the creation of tools rather than the process and outcomes of language learning." | |
| [Settles & Meeder 2016 (half-life regression)](https://doi.org/10.18653/v1/p16-1174) | Duolingo | Spaced-repetition model fitted on Duolingo logs | Over 45% lower error predicting recall. In live use, HLR "improve[d] Duolingo daily student engagement by 12%". | Even the core spaced-repetition research reported its production result in engagement terms. |

**What the evidence supports.** For motivated adult beginners in big, well-resourced courses (Spanish, French) who actually finish, Duolingo produces measurable receptive gains: reading more than listening. It takes on the order of 100 to 150 hours to finish the beginner content. Gains scale with time on task and motivation, and are largest at the very start. There is essentially no evidence for speaking ability, for learners who drop out, for small courses, or for anything past roughly A2/B1. The marketing claims ("a semester in 34 hours", "four semesters") each rest on a single company-funded, completers-only study. The flattering comparison also partly reflects how low university outcomes are.

---

## 3. Other apps: what users criticize and value

| App | Valued for | Criticized for | Platform-risk events |
|---|---|---|---|
| **Memrise** | Community courses covering huge long-tail coverage (rare languages, dialects, textbook-aligned decks); native-speaker videos; offline mode (formerly) | Paid courses only for popular languages; "they replaced [native-speaker clips] with AI!!!"; ["The death of Memrise"](https://www.reddit.com/r/languagelearning/comments/19a4gak/the_death_of_memrise/): "a once great free app with a lot of community content… descend into a mediocre paid app with ten pre-made courses" | Community courses were pulled from the app and main site on **Mar 31, 2024** and moved to a separate web site ([Memrise blog](https://www.memrise.com/blog/changes-to-the-memrise-app)). Access was extended "through 2025"; Nov 2025: "We are not shutting Community Courses down"; Nov 2026: community word lists "coming to mobile." An earlier move-off attempt came in 2019 ("Decks", [r/memrise](https://www.reddit.com/r/memrise/comments/asgi5a/introducing_decks_by_memrise_from_march_all/)). Users say offline mode was removed in 2024 ([r/memrise](https://www.reddit.com/r/memrise/comments/1vvnpv7/dear_memrise_if_you_reintegrate_memrise_community/)). |
| **Babbel** | More structured; "not 'silly sentences'"; useful dialogues | Short grammar notes followed by lots of repetitive drills ("two min grammar lesson and 20 mins of repeating…"); aggressive "lifetime" deals ([r/languagelearning](https://www.reddit.com/r/languagelearning/comments/1hwnx8h/does_babbel_work/)) | |
| **Busuu** | "a much warmer product… videos of native-language speakers"; native-speaker corrections ([HN](https://news.ycombinator.com/item?id=44100035), [HN](https://news.ycombinator.com/item?id=37801261)) | Added leagues ("you can just ignore it") | |
| **Rosetta Stone** | Picture-to-word association without translation (some HN fans) | Immersion with no explanations; seen as "a relic from the pre internet era"; poor speech recognition ([r/languagelearning](https://www.reddit.com/r/languagelearning/comments/1k9igvl/rosetta_stone_is_quite_possibly_the_worst_piece/)); the method suits languages close to English but not heavily inflected ones like Russian ([thread](https://www.reddit.com/r/languagelearning/comments/yzfd2k/rosetta_stone_is_terrible/)). Krashen [also criticized it](https://www.sdkrashen.com/content/articles/krashen-does-duolingo-trump.pdf). | **Feb 2026:** users report Rosetta Stone refusing activation codes for $500 permanent licenses to push subscriptions ([PSA, about 2.3k pts](https://www.reddit.com/r/languagelearning/comments/1qt3jx8/psa_rosetta_stone_is_bricking_permanent_licenses/)); ["Lifetime Membership Trap"](https://www.reddit.com/r/languagelearning/comments/1uk68c8/tl_buyer_beware_the_rosetta_stone_lifetime/) |
| **Drops** | Attractive, quick vocabulary | "Words without context mean squat… Even worse in languages with gender and/or cases… pointless for beginners… pointless for intermediates" ([review thread](https://www.reddit.com/r/languagelearning/comments/rpsx6b/honest_app_review_drops/)) | |
| **Clozemaster** | Sentence-level context at volume; users proudly "finish" it ([790 pts](https://www.reddit.com/r/languagelearning/comments/r8fbwy/yesterday_i_finished_clozemaster/)) | Sentence quality "borrow[ed]… from other source[s]" | 2022: free tier limited to 30 sentences a day ([thread](https://www.reddit.com/r/languagelearning/comments/wj9g9k/starting_aug_14_clozemasters_free_version_will_be/)): "in the internet age you don't know what will happen to your favourite things" |
| **LingQ** | Input-based reading of your own content | Buggy, frequent UI redesigns ("allergic to leaving a working thing alone"), billing and cancellation complaints going back to 2022, poor Japanese parsing ([Stay away from LingQ](https://www.reddit.com/r/languagelearning/comments/1qkctvn/stay_away_from_lingq/), [Nov 2026 redesign](https://www.reddit.com/r/languagelearning/comments/1y4r4ln/what_is_going_on_over_at_lingq_are_they_trying_to/)) | |
| **Anki** | Power, flexibility, open source, works for anything; the "Anki + immersion" combination | Steep learning curve, dated UI, a neglected iOS client; shared decks are generic ("too much I already knew or… never used"); advice is "make your own cards from the stuff you're actually encountering" ([thread](https://www.reddit.com/r/languagelearning/comments/1uh2jsj/i_dont_understand_anki_and_i_didnt_find/), [HN](https://news.ycombinator.com/item?id=39163094)); review backlog burnout ("I can never keep the workload under control"); slow adoption of the FSRS algorithm | **Feb 2026:** ownership transferred to AnkiHub ([HN, 573 pts](https://news.ycombinator.com/item?id=46861313)), raising governance worries ("Anki is a community project, not a corporate product"). Sept 2026: Google Play dispute over AnkiDroid's donation link ([HN](https://news.ycombinator.com/item?id=49520022)). |
| **Pimsleur** | Audio-only, spoken production; some users finish all 150 lessons ([395 pts](https://www.reddit.com/r/languagelearning/comments/1x64p7g/i_finished_all_150_lessons_of_pimsleur_mandarin/)) | Every course "feels the same", dated scenarios ("designed to help me cheat on my wife on a business trip"), "30 minutes per day while driving car – is a lie" ([thread](https://www.reddit.com/r/languagelearning/comments/1skcnx7/my_experience_with_pimsleur_all_5_levels/)) | |
| **Lingvist** | Fast, efficient high-frequency vocabulary: "500 unique words" in 14 days vs. a month of Duolingo ([586 pts](https://www.reddit.com/r/languagelearning/comments/qmig7l/i_ditched_duolingo_for_lingvist_and_its_so_much/)) | No grammar; the free-to-paid change felt like a bait-and-switch ([2019](https://www.reddit.com/r/languagelearning/comments/ak1h8n/lingvist_premium_is_a_scam/)) | |
| **Also frequently praised** | Language Transfer (free, one-person audio course), Seedlang (real video of native speakers), Assimil, Dreaming Spanish, LWT/Readlang-style readers, italki/Preply tutors ([HN](https://news.ycombinator.com/item?id=35662260), [HN](https://news.ycombinator.com/item?id=37801261)) | | |

The Memrise story stings most for niche-language learners. One user: "I've been using Memrise to learn Bengali, my late husband's native language… it was the only large app to have it, even though it was a community course. It's now been removed" ([247 pts](https://www.reddit.com/r/languagelearning/comments/1amo3bb/memrise_kills_off_community_courses/)). A course creator: "They started out by promising to pay course creators, then reneged… I put hundreds of hours into making courses that they still profit from." Another: "Between them and Duolingo they really show that you need to be careful about where you build communities… Both sites have destroyed thousands of hours of free labor and volunteer content" ([thread](https://www.reddit.com/r/languagelearning/comments/19a4gak/the_death_of_memrise/)). Rescuers exported courses to Anki, which shows why open formats matter.

---

## 4. Classical and less-resourced languages (most relevant to you)

**Duolingo Latin** is widely considered a novelty in r/latin.
- "Duolingo isn't good for learning languages in general: all it does is make you memorise a bunch of silly sentences… strangely obsessed with parrots" (149 pts, ["My honest thoughts… after a year"](https://www.reddit.com/r/latin/comments/1ehfh9d/my_honest_thoughts_on_duolingo_latin_after_a_year/)).
- "Duolingo used to have lessons that explained the grammar… they removed them… The entire course uses only the present tense." This is a user claim I haven't verified.
- ["Duolingo is inferior to text"](https://www.reddit.com/r/latin/comments/1d8yh2s/duolingo_is_inferior_to_text/) (134 pts): "I learned more from finishing the [Oxford Latin Course] textbook and a solid L-E dictionary than I did in 74 straight days of Duo."
- A completer's satirical AMA admits "I would however never recommend anyone to solely use Duolingo and expect to have anything more than a lose comprehension" ([AMA](https://www.reddit.com/r/latin/comments/1865rps/i_just_finished_the_duolingo_latin_course_ama/)).

There is a structural mismatch too. Duolingo's tourist-communicative framing makes little sense for a classical language: "If anyone knows a place where you have to order a coffee or catch a cab in Latin, let me know." Classical learners' goal is reading texts.

**No Ancient Greek or Sanskrit on Duolingo.** Ancient Greek fans tried to rally volunteers for the Incubator in 2019 ([r/AncientGreek](https://www.reddit.com/r/AncientGreek/comments/bbbdtk/how_can_i_get_enough_volunteers_to_get_incubation/)). That route closed when the volunteer program ended in 2021. On r/sanskrit: "it is sad Duolingo has languages like Klingon but not sanskrit" ([thread](https://www.reddit.com/r/sanskrit/comments/1ubew9x/is_there_any_app_like_duolingo_which_could_be/)). The 2025 AI scale-up added more interface languages for the seven biggest courses, not new classical ones.

**Community content dies when platforms pivot.** The pattern repeats: Duolingo forums and sentence discussions (2022), volunteer courses (2021), the Welsh course frozen with unfixable errors (2023), Memrise community courses (2024), the Clozemaster free tier (2022), Rosetta Stone permanent licenses (2026), and Anki's change of steward (2026). For a language with a small learner base, whatever content exists is often volunteer-made and hosted by someone else, so this risk is existential.

**Sanskrit apps so far.** Small apps keep appearing on r/sanskrit, and the feedback is telling:
- **Pronunciation errors.** "the pronunciations of ऋ, ॠ, अः, ङ, and ज्ञ are all wrong, while ऌ is just missing" ([Duolingo-style Sanskrit app](https://www.reddit.com/r/sanskrit/comments/1oav2te/duolingostyle_sanskrit_learning_app/)).
- **LLM tutors drift into Hindi and break on basic grammar** (Indilingo, [thread](https://www.reddit.com/r/sanskrit/comments/1kc775h/just_launched_an_app_for_learning_sanskrit_and/)):
  - "the AI adds in quite a bit of Hindi… हाँ, शाबाश"
  - when the user replied आम् or एवम्, "it quite regularly restarts the entire conversation"
  - it failed on रामेण सह क्रीडामि
  - Another commenter suggests introducing forms like kṛdanta, taddhita, sandhi and samāsa early, but only if vocabulary is "brought down *dramatically*".
- **Generic LLM warnings.** "please for the love of god don't have it come up with anything in Sanskrit it will be wrong… it gets confused half way through and just starts writing Hindi." Another user: "for the love of Krshna do not use chatgpt for Sanskrit" ([thread](https://www.reddit.com/r/sanskrit/comments/1eng6hn/why_is_sanskrit_learning_resources_so_hard_to/)).
- **What gets praised, and what gets asked.** A Nov 2026 app was praised for being "Fully offline, no account, no ads, no data collected", with declension tables, Laghu Siddhānta Kaumudī sūtras, and the Gītā with word-by-word transliteration. Pushback and requests: "IAST is deprecated in favour of ISO-15919… What other scripts do you support?" and "When will you add audio?" ([thread](https://www.reddit.com/r/sanskrit/comments/1xxi3bq/i_built_a_sanskrit_learning_app_and_would_value/)).
- **Devanagari.** Kaufmann found he was "often guessing" with Devanagari in Duolingo Hindi ([review](https://blog.thelinguist.com/duolingo/)). An AI-built Korean course skipped teaching the script entirely ([thread](https://www.reddit.com/r/duolingo/comments/1kclpxi/i_tried_one_of_the_new_built_with_ai_courses_and/)). Script onboarding is a known failure point.

**What serious Sanskrit self-learners actually use** ([r/sanskrit self-study thread, Oct 2026](https://www.reddit.com/r/sanskrit/comments/1xbf63x/has_anyone_self_studied_sanskrit_what_resources/)):
- Antonia Ruppel's *Cambridge Introduction to Sanskrit*. She replied in the thread herself: the companion site cambridge-sanskrit.org has videos for every chapter, "online flash cards for all forms and vocabulary", and a self-paced email course.
- Samskrita Bharati correspondence courses.
- The Chinmaya Mission's free 95-episode "Sanskrit for Shastra Studies" on YouTube.
- Central Sanskrit University's *Teach Self Samskrit*, and Satwelkar's self-study books for reading fluency.
- Devavāṇīpraveśikā, Vyoma Labs and NCERT school textbooks.
- One HN commenter learning Sanskrit describes graded stories: "After a year and a half of false starts, I started reading a couple of Sanskrit stories every day. Because the context is maintained across the story, your brain starts recognizing patterns… you automatically associate sarvē (all) with janāḥ (people) without needing to know the declension" ([HN](https://news.ycombinator.com/item?id=43834588)). He also recommends Ørberg's *Lingua Latina* approach.

Also note: "There is no shortage of learning resources… There is an ocean of resources." The problem is curation, trust and integration, not existence.

---

## 5. Expert and press criticism

- **Stephen Krashen** ([2014](https://www.sdkrashen.com/content/articles/krashen-does-duolingo-trump.pdf)): Duolingo is "largely based on translation… clearly aimed at conscious learning." He calls the "trumps university" claim unsupported and argues acquisition-oriented, comprehensible-input methods are more efficient.
- **Steve Kaufmann** ([2026 review](https://blog.thelinguist.com/duolingo/); he co-founded LingQ, so note the conflict of interest): Duolingo is "a good starting point… but it has its limits." He cites disconnected sentence fragments, no control over review, weak speaking, guessing with Devanagari and the heart paywall. "For serious language development, Duolingo should be used in addition to extensive listening, reading, and meaningful speaking and writing" (translated from the German original).
- **The New Yorker** ([2023](https://www.newyorker.com/magazine/2023/04/24/how-much-can-duolingo-teach-us)): teachers see Duolingo as "supplemental to the kind of deep immersion that language learning requires." Pajak says the app "deliberately downplays the kind of explicit instruction" of a classroom, and admits less-studied courses "still need work." Von Ahn, on teachers losing jobs: "a small number of people are out of a job, but suddenly we can tea[ch everyone]…"
- **The Atlantic** ([2018](https://www.theatlantic.com/magazine/archive/2018/12/language-apps-duolingo/573919/)): the "master of multiple-choice Italian" piece. It quotes von Ahn: "That's why we spend a lot of our energy just trying to keep people hooked."
- **NYT** ["500 days of Duolingo: What you can and can't learn"](https://www.nytimes.com/2019/05/04/smarter-living/500-days-of-duolingo-what-you-can-and-cant-learn-from-a-language-app.html) (2019), **WSJ** ["The Only App That Always Wins the Battle for Your Attention"](https://www.wsj.com/tech/personal-tech/duolingo-streaks-notifications-app-spanish-bc87d6e4) (2024) and **Bloomberg** ["Can Duolingo actually teach you Spanish?"](https://www.bloomberg.com/news/features/2022-12-02/duolingo-plus-gave-fans-of-free-app-a-cost-worth-paying) (2022) are all paywalled; I found the titles and HN discussions only.
- **YouTube linguists and polyglots** (titles only, not reviewed): languagejones' ["The REAL problem with duolingo"](https://www.youtube.com/watch?v=sCou7ut2L-o) and ["A Linguist explains how to make duolingo actually work"](https://www.youtube.com/watch?v=WXHtwQP9DnQ); Luca Lampariello's ["Why I Don't Use Anki to Learn Vocabulary"](https://www.youtube.com/watch?v=tCBbGbRvkGo); ["Why a Gamification Expert HATES Duolingo's Strategy"](https://www.youtube.com/watch?v=51bM1W89WoE).

---

## 6. What users say they want (unmet needs)

Roughly ordered by how often it comes up:

1. **Real explanations on demand.** Grammar notes per unit, "why is this wrong?", and a place to ask humans. This is the gap the sentence discussions filled.
2. **Real, connected input.** Stories, graded readers, native audio and video rather than disconnected sentences: "Learning in context… having audio for each card" ([HN](https://news.ycombinator.com/item?id=39163094)). Seedlang, Busuu and LingQ get praise for real speakers and real texts.
3. **Learner control.** Skip what you know, test out, review freely, set your own pace: "My level is around B1/B2, I don't want to do placement tests and then re-learning the words I already know" ([HN](https://news.ycombinator.com/item?id=39163094)). Also high-intensity sessions: "I want to pack as much content as I can into it."
4. **Honest progress measurement.** Measures tied to skills or CEFR levels rather than XP: "If I collect 100 XP, what does it mean for my language skills?" ([critique](https://isomorphism.xyz/blog/2025/duolingo/)).
5. **No dark patterns.** No guilt notifications, no paywalls that interrupt mistakes, no ads in learning flows, no sunk-cost traps.
6. **Human-made, accurate content.** Especially for paid products, and especially in small languages, where learners can't spot errors themselves.
7. **Offline use, no account, no tracking.** Praised explicitly for Sanskrit apps and Memrise's former offline mode.
8. **Ownership: export, open formats, APIs.** Users who rescued Memrise courses to Anki; praise for "platforms with public APIs that support third-party tools" ([critique](https://isomorphism.xyz/blog/2025/duolingo/)). Fear of losing licenses and decks.
9. **Community that is moderated and durable,** not deleted to save moderation costs.
10. **Still some guidance.** A clear default path so beginners don't face decision paralysis (the LibreLingo critique). Gamification is acceptable only when it serves learning.

---

## Lessons for a Sanskrit learner choosing tools

1. **Don't wait for a "Duolingo for Sanskrit."** The evidence says that even in Duolingo's best-resourced courses, the payoff is beginner-level reading. Listening stays at Novice, and the beginner course takes 100 to 150 hours to finish. A gamified Sanskrit app would at best do the same.
2. **Anchor on a structured course with explanations.** Ruppel's *Cambridge Introduction* (with its free online flashcards and videos), Goldman's *Devavāṇīpraveśikā*, Deshpande, or Samskrita Bharati or *Teach Self Samskrit* if you prefer the spoken, direct method. Classical learners consistently find a good textbook beats any app.
3. **Add graded reading early.** Stories and readers in the *Lingua Latina* style. Context does much of the work of teaching paradigms.
4. **Use spaced repetition for vocabulary and paradigms, with your own cards.** Build Anki (or similar) cards from the texts you actually read. Pre-made decks are generic and backlogs cause burnout. Keep your data in open formats you control, given the Memrise, Rosetta Stone and Anki ownership stories.
5. **Treat any LLM as a tutor to check, not a source of Sanskrit.** r/sanskrit's consensus is that LLMs are sometimes useful for explaining or translating *from* Sanskrit, but unreliable at *producing* it. They drift into Hindi.
6. **Be picky about audio.** Several apps get basic phonemes wrong (ऋ, ङ, ज्ञ, visarga). Prefer recordings from known teachers or traditions.
7. **Treat streaks and XP as habit tools, not progress measures.** If you use a gamified app, ignore leagues and side quests, and measure progress by texts you can read.
8. **Avoid "lifetime" deals and locked-in platforms.**

---

## Anti-patterns and opportunities if building a Sanskrit learning app

**Anti-patterns to avoid**
- **Engagement as the North Star.** Optimizing for daily actives and streaks produces streak-keeping, not learning. Even Duolingo's spaced-repetition research reported its production result in engagement terms.
- **Punishing mistakes or metering practice** (hearts or energy, paywalled "Legendary" review). It discourages exactly the beginners who need practice.
- **Guilt notifications, sad-owl retention screens, ads inside learning flows,** and any "you can't uninstall" style friction.
- **Translation drills and word banks as the main mechanic.** They train recognition and guessing, not reading or production, and fit an inflected language like Sanskrit badly.
- **Isolated words and sentences without context** (the Drops and Duolingo-Latin "parrot" problem).
- **Hiding grammar for a language whose learners want grammar.** Classical learners are reading-oriented and often analytical; Pāṇinian metalanguage and paradigm tables are features, not friction.
- **Unreviewed AI-generated Sanskrit content or chat tutors.** A user base this small catches errors slowly, and LLMs drift into Hindi. "Occasional small hits on quality" is what users never forgave.
- **Skipping script onboarding.** Devanagari needs a proper on-ramp, plus transliteration support (ISO 15919 as well as IAST, and Harvard-Kyoto/SLP1 for input).
- **Hosting community contributions where they can be deleted, or locking user data in.**
- **Feature creep** (chess and math in a language app) and frequent UI churn that breaks daily workflows (LingQ).

**Opportunities (unmet needs Sanskrit is well placed for)**
- **Graded reading as the core loop.** Leveled stories (pañcatantra, hitopadeśa, simplified epics, then Gītā and kāvya) with tap-to-analyze. Each word shows its stem, case, number and gender, its root and lakāra (tense/mood), and how sandhi was split. Pull this from existing computational resources: a morphological analyzer, the Sanskrit Heritage Platform or DCS-style tagged corpora, and a dictionary such as Monier-Williams. Parsing is a solved-enough problem; the integration is what's missing.
- **Explanations as a first-class feature,** linked to the reference grammar (and optionally Pāṇini or Laghu Siddhānta Kaumudī sūtras for those who want them). Add per-sentence discussion that you host and moderate, or that can be exported.
- **Honest progress.** Measure known lemmas, mastered paradigms, and the share of a target text (for example, the Gītā) you can read unaided. Offer "coverage of text X" dashboards instead of XP.
- **Learner control.** A placement or test-out step, free review, "I know this" skips, adjustable intensity, and no meters.
- **Spaced repetition done right.** FSRS scheduling, cards generated from what you read (sentence mining), paradigm drills that adapt to your weak cells, and Anki/CSV import and export.
- **Trustworthy audio.** Recorded by qualified reciters, with clear choices of pronunciation tradition and accent marking for Vedic. Use text-to-speech only if validated (note the new Sanskrit TTS work, e.g. [Vāgdhenu](https://prathosh.in/vagdhenu/), discussed on [HN](https://news.ycombinator.com/item?id=48896149)).
- **Privacy and permanence.** Offline-first, no account required, no ads; open content licenses and a public data format so courses outlive the app. This would directly address the Memrise and Duolingo trauma, and it was the most praised feature of the Nov 2026 Sanskrit app.
- **Community contribution with a durable home.** Corrections and graded texts contributed under an open license (CC BY-SA, kept in a git repository), so volunteer work can't be "thrown away" as happened with Duolingo's Welsh course and Memrise's community courses.
- **Use AI where it is verifiable.** Explaining an existing analyzed sentence, generating drills from validated paradigms, or giving feedback checked against a morphological analyzer. Avoid open-ended Sanskrit generation.
- **A modest default path.** Script, then core grammar alongside graded stories, then real texts. That keeps beginners from decision paralysis without taking control away from advanced users.
