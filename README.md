# MC Engagement Specialist: 3-Day Exam Sprint

An accelerated, self-paced prep course for the **Salesforce Certified Marketing Cloud Engagement Specialist** exam (formerly Marketing Cloud Email Specialist), built for a CRM team sitting the exam on **Monday, December 14, 2026**.

**Live site:** https://carywilliams.github.io/mc-engagement-specialist-prep/

## Which exam this covers

The version in effect **before the December 15, 2026 refresh**:

| | |
|---|---|
| Questions | 60 scored + up to 5 unscored |
| Time | 90 minutes |
| Passing score | 67% (41 of 60) |
| Release alignment | Summer '23 |

| Domain | Weight |
|---|---|
| Email Marketing Best Practices | 10% |
| Content Creation and Delivery | 24% |
| Marketing Automation | 26% |
| Subscriber and Data Management | 26% |
| Insights and Analytics | 14% |

Source: Salesforce exam guide (help article 005298950) and the official trailmix *Prepare for your Marketing Cloud Engagement Specialist Certification*. The refreshed exam (Winter '27: 105 min, 71%, new MCE+/Agentforce/SMS domains) is out of scope. This is **not** the Account Engagement (Pardot) exam.

## What's inside

- **3-day plan**: hour-by-hour schedule for Fri evening → Mon morning, with all 48 trailmix items triaged (Must / Skim / Optional) and placed on a day.
- **6 lessons**: written for zero Salesforce experience, one per domain plus a foundations lesson.
- **11 interactive exercises**: scenario sorting (which tool, which setting, why didn't they get the email) and a metrics calculator.
- **103 flashcards**, filterable by domain, with known/learning tracking.
- **66 drill questions**: untimed, instant feedback and explanations.
- **2 fixed 60-question mock exams** (A and B, no overlap) plus a **random mock** drawn from the full 186-question bank at exam weights. 90-minute timer, flagging, review screen, and per-domain scoring.
- **Review my misses**: every missed question is queued until you answer it correctly.
- **Cheat sheet** and **test-taking strategy** for exam morning.

Progress is stored in each person's browser (localStorage). Nothing is sent anywhere.

## Structure

```
index.html          app shell
css/style.css       styles (light/dark, mobile, print)
js/app.js           router, quiz engine, timer, storage
data/meta.js        exam facts, domains, schedule, Trailhead map, cheat sheet, strategy
data/lessons.js     lesson content
data/flashcards.js  flashcards
data/exercises.js   interactive exercises
data/q-drills.js    drill questions
data/q-mockA.js     Mock Exam A
data/q-mockB.js     Mock Exam B
```

There's no build step. Edit a data file and push, and GitHub Pages redeploys. Questions use `{ id, set, d, q, o: [options], a: [correct indices], x: explanation }`. More than one correct index makes it a "Choose N" question.

## Disclaimer

Independent study material. It is not affiliated with or endorsed by Salesforce, and it doesn't use real exam questions. Verify details against current Salesforce documentation.
