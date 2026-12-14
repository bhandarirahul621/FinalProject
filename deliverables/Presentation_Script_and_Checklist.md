# Final Presentation: Blackjack Strategy Lab

**App:** https://myproject58.netlify.app
**Slides:** https://claude.ai/artifact/2qpM12adEUkqxpuNYUfPFM (Present button = full screen; Export = PowerPoint or PDF)
**Paper:** `Final_Paper_Blackjack_Strategy_Lab.docx` (exactly 2 pages)

---

## 1. The 7-minute plan (follows *The Art of the SaaS Pitch*)

| # | Time | Slide | Pitch step | Seconds |
|---|------|-------|-----------|---------|
| 1 | 0:00–0:20 | Cover | Hook: who you are and what it is | 20 |
| 2 | 0:20–1:05 | The pain | **Start with the pain** | 45 |
| 3 | 1:05–1:40 | Meet Alex | **Make it real with a person** | 35 |
| 4 | 1:40–2:10 | Every decision comes with a reason | **Show the after picture** | 30 |
| 5 | 2:10–4:10 | Watch it work (then switch to the app) | **Demo the app live** | 120 |
| 6 | 4:10–4:55 | How you play changes what you lose | **Tell the story with data** | 45 |
| 7 | 4:55–5:15 | A four-hour night at $25 a hand | Data, in dollars | 20 |
| 8 | 5:15–5:45 | Free to learn, paid to master | **Show how it makes money** | 30 |
| 9 | 5:45–6:25 | Built by my AI agent team | **Explain why you win** (part 1) | 40 |
| 10 | 6:25–6:45 | The only option that teaches… | **Explain why you win** (part 2) | 20 |
| 11 | 6:45–7:00 | Try it before your next casino trip | **Close with your ask** | 15 |

About 950 spoken words, roughly 140 words a minute plus demo clicks, so it lands just under 7:00.

---

## 2. Word-for-word script

(The same text is in each slide's speaker notes.)

**[1, 0:00] Cover**
Hi, I'm Rahul Bhandari. This is Blackjack Strategy Lab: a free web app that teaches you the math of blackjack before the casino teaches it to you the expensive way. And I didn't code it line by line. I built it with my own team of AI agents.

**[2, 0:20] The pain**
Here's the pain. Blackjack is the one casino game where your decisions really matter, but most people play on gut feeling. They copy the dealer and hit until 17. They're scared to split 8s. And when they lose, they double the next bet to win it back. Every one of these habits costs money. The right answers already exist. It's called basic strategy. But a printed chart never tells you *why*, and there's no safe place to practise, or to test a betting system, without risking real money. So people learn at the table, the expensive way.

**[3, 1:05] Meet Alex**
Let me make it real. Meet Alex. Alex is an illustrative customer. Alex is 27, goes to Las Vegas once a year with five hundred dollars, and plays the way the dealer plays: hit below 17, stand on 17. Alex has heard about card counting and the Martingale and wonders whether they work. Alex doesn't want a math lecture. Alex wants to know what to do with this hand, why, and whether a system is worth trying, before walking into the casino.

**[4, 1:40] The after picture**
Here's the after picture. With Blackjack Strategy Lab, every decision comes with a reason. Alex holds a hard 16, the dealer shows a 10. Alex presses Hint, and the app says: Hit, because the dealer's strong card will usually end on 17 or more. Alex can learn the Hi-Lo count with a live counter, and test any strategy against a million hands in a few seconds. Let me show you.

**[5, 2:10] Live demo: switch to the browser at myproject58.netlify.app**
- *Play tab:* This is the Play tab. I start with 1,000 play chips; there's no real money, ever. I'll bet 10 and press Deal. The cards come from the free Deck of Cards API, and if that service is down, the app switches to its own shuffled shoe and tells you. Now, I'm not sure what to do, so I press **Hint**. *(Read the hint out loud.)* It gives the move and one plain sentence on why. I'll follow it. *(Play the hand out; read the result.)*
- *Count panel:* Down here is the Hi-Lo count. Cards 2 to 6 count plus one, 7 to 9 count zero, tens and aces minus one. The true count divides by the decks left, and the app suggests a bet size. You can hide the panel to practise counting in your head.
- *Simulator tab:* Now the part Alex really needs. Strategy A: basic strategy, flat bet. Strategy B: mimic the dealer, flat bet. One million hands each, on the very same shuffled cards, so the luck cancels out. *(Press Run; wait a few seconds.)* It tells me in plain words which one is better and whether the difference is real at 95% confidence. *(Read the verdict. With the default seed 12345 it should say **A is better**, by about **5.13% per unit bet**.)*

**[6, 4:10] The data**
Here's the story in data, straight from the app's own simulator, one million hands of each technique. Basic strategy loses just under half a percent of each bet. Copying the dealer loses 5.6 percent: about twelve times worse. The Martingale feels safe, but it still loses more than basic strategy, and in 24 percent of sessions it wiped out the entire bankroll. And card counting with a Hi-Lo bet ramp pushes the edge toward the player, plus 0.12 percent. But the app is honest: at a million hands that difference is not yet proven. It could still be luck.

**[7, 4:55] In dollars**
In dollars: a four-hour night is about 400 hands at 25 dollars. Playing basic strategy, Alex expects to lose about 47 dollars. Copying the dealer, about 560. Same cards, same night. That difference is the value of the app.

**[8, 5:15] How it makes money**
How does it make money? The lab stays free; that builds the audience. A Pro plan, around 4.99 a month, adds scored practice drills, custom house rules, so you learn to spot bad tables like 6-to-5 payouts, plus longer simulations and progress tracking. And a classroom licence: statistics instructors and responsible-gambling educators get a ready-made lab for teaching expected value and variance.

**[9, 5:45] My AI agent team**
Why do we win? It starts with how this was built. I followed the course guide and acted as the founder, with a team of AI agents. Priya, the product owner, wrote the user stories. Vic, the blackjack expert, wrote the rules, the strategy tables, the sentence behind every hint, and the benchmark numbers we test against. An architect agent designed a pure game engine and a seeded shuffle, so every simulation can be repeated exactly. Developer and tester agents built it and tested every cell of the strategy chart against Vic's tables. My job was direction, review, and deploying it to Netlify.

**[10, 6:25] Why we win**
So, compared with a printed chart or a video, we're the only option that explains why, lets you practise safely, and proves the result with data, and it's free to start. And because my agent team works from written specifications, adding the next feature is fast.

**[11, 6:45] The ask**
My ask: open myproject58.netlify.app today. Play twenty hands with Hint on, run one simulation of your own system, and tell me what would make you use it before your next casino trip. Thank you.

---

## 3. Where the numbers come from

The app's own simulator engine, run on 1,000,000 hands per technique with the app's default seed (12345) and its rules: 6 decks, dealer stands on soft 17, double after split, blackjack pays 3:2, reshuffle below 78 cards, 1,000-unit bankroll per 1,000-hand session.

| Technique | Result per unit bet (95% margin) | Other facts |
|---|---|---|
| Basic strategy, flat | −0.47% (± 0.23%) | wins 43.3%, losses 47.9%, pushes 8.8% |
| Mimic the dealer, flat | −5.60% (± 0.19%) | about 12× worse than basic |
| Basic + Martingale | −1.09% (± 0.78%) | 271 of 1,122 sessions busted (24%); hit the 500-unit table limit 1,267 times |
| Basic + Hi-Lo ramp 1–8 | +0.12% (± 0.31%) | average bet 1.47 units; not statistically proven at 1M hands |

Dollar example: 400 hands × $25 × 0.47% ≈ $47; 400 × $25 × 5.60% ≈ $560.

---

## 4. Recording tips

1. **Rehearse twice with a timer.** If you're over 7:00, shorten the demo (skip the count panel), not the pain or the ask.
2. **Record screen and webcam together** (Canvas Studio, Zoom or Loom all work). Present the slides full screen with the **Present** button, then switch to the browser tab for the demo.
3. **Open the app in a tab before you start**, so the demo isn't waiting on a page load.
4. **Slides 2–4 and 6–11 are visual aids.** Talk to the camera, not to the slide text.
5. **If you're in a group:** everyone must speak. A natural split: person 1 = slides 1–4, person 2 = live demo, person 3 = slides 6–11. Still 7:00 total.

---

## 5. Submission checklist (due Tuesday, December 15, 11:59 PM)

**End of Term Project (40 pts)**
- [ ] Submit the URL: `https://myproject58.netlify.app`
- [ ] Open it in a private/incognito window first to confirm it works for anyone.

**Final Presentation (60 pts): all three**
- [ ] Upload `Final_Paper_Blackjack_Strategy_Lab.docx` (or export it to PDF).
- [ ] Upload the video (7:00 max).
- [ ] Paste the app link: `https://myproject58.netlify.app`
- [ ] If in a group, put your group members' names in the submission comment.

**Before you submit, check these against your own build:**
- [ ] The agent names and roles (Priya = product owner, Vic = blackjack expert, plus architect, developer and tester) match the team *you* set up from the guide. Priya and Vic are named in the app's code. The other three roles were inferred from what the code shows (architecture docs, design decisions, tests). Rename them if your team used different names.
- [ ] The $4.99 Pro price and the classroom licence are *proposed* business ideas. Present them as plans, not as current revenue.
