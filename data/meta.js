/* Course metadata: exam facts, domains, schedule, Trailhead map, cheat sheet, strategy. */
window.COURSE = {
  exam: {
    title: 'Marketing Cloud Engagement Specialist',
    date: '2026-12-14',
    questions: 60, unscored: 5, minutes: 90, passPct: 67,
    blurb: 'An accelerated course for a CRM team sitting the Salesforce Certified Marketing Cloud Engagement Specialist exam (formerly Marketing Cloud Email Specialist) on Monday, December 14, 2026. It assumes zero Salesforce experience and pairs the official Trailhead trailmix with lessons, exercises, drills, and two full timed mock exams.',
    versionNote: 'You are taking the exam <strong>before</strong> the December 15, 2026 refresh, so you sit the current version: aligned to the Summer \'23 release, 60 scored questions, 90 minutes, 67% to pass, five domains. The refreshed exam (Winter \'27 alignment: 105 minutes, 71% to pass, new domains such as Administration &amp; Compliance, Mobile Studio/SMS, MCE+ and Agentforce) is <em>not</em> what you will see, so this course leaves its new-only topics out. Also, this is not the Marketing Cloud <em>Account</em> Engagement (Pardot) exam. Different product, different exam.'
  },
  domains: [
    { id: 1, name: 'Email Marketing Best Practices', short: 'Best Practices', weight: 10, count: 6,
      objectives: ['Given a scenario, evaluate email elements and techniques for effective emails and email programs.', 'Differentiate the email elements that affect deliverability.', 'Apply subscriber acquisition and retention methods.'] },
    { id: 2, name: 'Content Creation and Delivery', short: 'Content & Delivery', weight: 24, count: 14,
      objectives: ['Recommend Marketing Cloud tools to prepare an email for sending.', 'Create and customize an email to meet customer needs.', 'Configure send settings to meet requirements.', 'Organize and manage email campaign content.'] },
    { id: 3, name: 'Marketing Automation', short: 'Automation', weight: 26, count: 16,
      objectives: ['Recommend the appropriate automation solution.', 'Build the appropriate Automation Studio solution.', 'Build the appropriate Journey Builder solution.'] },
    { id: 4, name: 'Subscriber and Data Management', short: 'Subscribers & Data', weight: 26, count: 16,
      objectives: ['Set up data extensions to meet output requirements.', 'Determine how to import data into Marketing Cloud.', 'Configure segmentation tools to model subscribers and data.', 'Identify and troubleshoot send discrepancies caused by subscriber preference management.'] },
    { id: 5, name: 'Insights and Analytics', short: 'Insights & Analytics', weight: 14, count: 8,
      objectives: ['Explain the available email campaign metrics and what each means.', 'Describe the steps to analyze campaign performance.', 'Configure and run ad hoc and automated reports.', 'Recommend an Einstein product for analyzing campaign effectiveness.'] }
  ],
  howTo: [
    { title: '1. Follow the 3-day plan', text: 'Hour-by-hour blocks for Fri evening, Sat, Sun, and Mon morning, with each Trailhead item placed on its day.', href: '#/plan' },
    { title: '2. Read the lessons', text: 'Six lessons written for zero experience. Each ends with "exam traps" and links to its drill.', href: '#/lessons' },
    { title: '3. Drill each domain', text: 'Instant feedback and explanations. Every miss goes into your review queue.', href: '#/drills' },
    { title: '4. Do the exercises', text: 'Scenario sorting (which tool, which setting, why didn\'t they get the email) plus metric calculations.', href: '#/exercises' },
    { title: '5. Take two timed mocks', text: 'Mock A Sunday afternoon, Mock B Sunday night or Monday morning. Aim for 75%+.', href: '#/mocks' },
    { title: '6. Cheat sheet before the exam', text: 'One page of numbers, names, and distinctions. Read it in the last 30 minutes.', href: '#/cheatsheet' }
  ],
  trailmixUrl: 'https://trailhead.salesforce.com/users/strailhead/trailmixes/prepare-for-your-marketing-cloud-email-specialist-credential',
  planIntro: 'About 20 focused hours: a short Friday evening, two full days, and a Monday-morning tune-up. The two biggest domains (Subscribers & Data, Automation, 26% each) get the most time. Domain weights decide the order: data is the foundation everything else uses, so it comes before content and automation. If your exam is Monday morning, move Mock B to Sunday night.',
  dayNames: { Fri: 'Friday, Dec 11 (evening)', Sat: 'Saturday, Dec 12', Sun: 'Sunday, Dec 13', Mon: 'Monday, Dec 14 (exam day)' },
  schedule: [
    { day: 'Friday, Dec 11', title: 'Foundations + Best Practices', hours: 'Evening, about 3.5 hours', blocks: [
      { t: '6:00 PM', html: 'Read the <a href="#/">exam facts</a>. Confirm your registration says <em>Marketing Cloud Engagement Specialist</em> and the Dec 14 date. (15 min)' },
      { t: '6:15 PM', html: '<a href="#/lessons/d0">Lesson 0: Marketing Cloud from zero</a>. The vocabulary everything else uses. (40 min)' },
      { t: '6:55 PM', html: 'Trailhead: <em>Marketing Cloud Engagement Basics</em>. (20 min)' },
      { t: '7:15 PM', html: '<a href="#/lessons/d1">Lesson 1: Email Marketing Best Practices</a>. (35 min)' },
      { t: '7:50 PM', html: 'Trailhead: <em>CAN-SPAM Compliance</em>, <em>Email Deliverability Best Practices</em>, <em>Email Deliverability Essentials</em>. (40 min)' },
      { t: '8:30 PM', html: 'Break. (15 min)' },
      { t: '8:45 PM', html: 'Exercise: <a href="#/exercises/deliver">Deliverability &amp; compliance sort</a>, then the <a href="#/drills/1">Best Practices drill</a>. (25 min)' },
      { t: '9:10 PM', html: '<a href="#/flashcards">Flashcards</a>: Best Practices filter. Stop by 9:30. Sleep matters more than one more module.' } ] },
    { day: 'Saturday, Dec 12', title: 'Subscribers & Data (26%) + Content & Delivery (24%)', hours: 'About 8 hours with breaks', blocks: [
      { t: '9:00 AM', html: '<a href="#/lessons/d4">Lesson 2: Subscriber &amp; Data Management</a>. The single most important lesson. (60 min)' },
      { t: '10:00 AM', html: 'Trailhead: <em>Marketing Cloud Engagement Data Management</em>, <em>Autosuppression Lists</em>, <em>Use the SQL Query Activity</em>. (70 min)' },
      { t: '11:10 AM', html: 'Exercises: <a href="#/exercises/listde">Lists vs data extensions</a>, <a href="#/exercises/import">Import &amp; data actions</a>, <a href="#/exercises/whynot">Why didn\'t they get the email?</a> (30 min)' },
      { t: '11:40 AM', html: '<a href="#/drills/4">Subscribers &amp; Data drill</a>. (25 min)' },
      { t: '12:05 PM', html: 'Lunch. (45 min)' },
      { t: '12:50 PM', html: 'Trailhead: <em>Audience Segmentation</em>. Focus on the units on data extensions, filters, and groups. (65 min)' },
      { t: '1:55 PM', html: '<a href="#/lessons/d2">Lesson 3: Content Creation &amp; Delivery</a>. (60 min)' },
      { t: '2:55 PM', html: 'Break. (15 min)' },
      { t: '3:10 PM', html: 'Trailhead: <em>Content Builder Basics</em>, <em>Content Builder Features</em>, <em>Email Creation and Sending</em>, <em>Email Creation Best Practices and Tips</em>. (1 hr 45 min)' },
      { t: '4:55 PM', html: 'Exercises: <a href="#/exercises/sendclass">Send classification builder</a>, <a href="#/exercises/content">Content tool picker</a>, then the <a href="#/drills/2">Content &amp; Delivery drill</a>. (40 min)' },
      { t: '5:35 PM', html: '<a href="#/flashcards">Flashcards</a>: Subscribers &amp; Data + Content filters. (20 min)' },
      { t: 'Optional', html: 'Evening, if you have energy: skim <em>Transactional Messaging</em> and unit 1 of <em>Interactive Email Forms</em>. Otherwise rest.' } ] },
    { day: 'Sunday, Dec 13', title: 'Automation (26%) + Insights (14%) + Mock A', hours: 'About 8.5 hours with breaks', blocks: [
      { t: '8:30 AM', html: '<a href="#/lessons/d3">Lesson 4: Marketing Automation</a>. (60 min)' },
      { t: '9:30 AM', html: 'Trailhead: <em>Automation Studio Activities</em>, <em>Journey Builder Basics</em>, <em>Journey Builder Campaigns</em>, <em>Path Optimizer in Journey Builder</em>. (1 hr 40 min)' },
      { t: '11:10 AM', html: 'Exercises: <a href="#/exercises/tool">Automation Studio or Journey Builder?</a>, <a href="#/exercises/asact">Automation activity picker</a>, <a href="#/exercises/jbact">Journey activity picker</a>, then the <a href="#/drills/3">Automation drill</a>. (50 min)' },
      { t: '12:00 PM', html: 'Lunch. (45 min)' },
      { t: '12:45 PM', html: '<a href="#/lessons/d5">Lesson 5: Insights &amp; Analytics</a>. (40 min)' },
      { t: '1:25 PM', html: 'Trailhead: <em>Tracking in Email Studio</em>, <em>Journey Campaign Analytics and Optimization</em>, <em>Intelligence Reports for Engagement</em>, <em>Einstein Messaging Insights</em>, <em>Einstein Send Time and Frequency Optimization</em>. (1 hr 25 min)' },
      { t: '2:50 PM', html: 'Exercises: <a href="#/exercises/metrics">Metrics calculator</a>, <a href="#/exercises/einstein">Einstein feature picker</a>, then the <a href="#/drills/5">Insights drill</a>. (25 min)' },
      { t: '3:15 PM', html: 'Break. Water, snack, phone away. (15 min)' },
      { t: '3:30 PM', html: '<strong><a href="#/mocks/A">MOCK EXAM A</a></strong>: 90 minutes, real conditions, no notes. Practice flagging and returning.' },
      { t: '5:00 PM', html: 'Review <strong>every</strong> Mock A miss, including the explanations of answers you guessed right. Re-read the lesson for any domain under 70%. (45 min)' },
      { t: 'Evening', html: '<a href="#/review">Review my misses</a> until the queue is empty, then the <a href="#/drills/all">mixed drill</a>. Flashcards with "Hide known" on. (60 min) If your exam is Monday <em>morning</em>, take Mock B tonight instead.' } ] },
    { day: 'Monday, Dec 14', title: 'Exam day', hours: 'About 2.5 hours before your appointment', blocks: [
      { t: 'T minus 3h', html: '<strong><a href="#/mocks/B">MOCK EXAM B</a></strong>: 90 minutes timed. (Skip it if you took it last night.)' },
      { t: 'T minus 1h20', html: 'Review Mock B misses only. No new Trailhead modules today. (30 min)' },
      { t: 'T minus 50m', html: '<a href="#/cheatsheet">Cheat sheet</a> (20 min), then <a href="#/strategy">test-taking strategy</a> (10 min).' },
      { t: 'T minus 20m', html: 'Online proctoring: close every other app, clear your desk, have ID ready, run the system check. Testing center: arrive early.' } ] }
  ],
  trailhead: [
    { day: 'Fri', d: 0, title: 'Marketing Cloud Engagement Specialist Overview', url: 'https://trailhead.salesforce.com/credentials/marketingcloudemailspecialist', type: 'Credential page', mins: 10, priority: 'skim', note: 'Exam logistics. You already have the key facts on this site.' },
    { day: 'Fri', d: 0, title: '7 Key Tips for Acing Your Marketing Cloud Engagement Specialist Certification', url: 'https://www.salesforce.com/blog/get-marketing-cloud-email-specialist-certified/#h-get-cert-ready', type: 'Blog', mins: 10, priority: 'skim', note: 'Quick motivation and study tips.' },
    { day: 'Fri', d: 1, title: 'Marketing Cloud Engagement Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/mrkt_cloud_basics', type: 'Module', mins: 20, priority: 'must', note: 'Tour of the studios and builders. Pairs with Lesson 0.' },
    { day: 'Fri', d: 1, title: 'CAN-SPAM Compliance', url: 'https://help.salesforce.com/articleView?id=mc_es_can_spam_compliance.htm&type=5', type: 'Help doc', mins: 10, priority: 'must', note: 'Commercial vs transactional, required footer elements.' },
    { day: 'Fri', d: 1, title: 'Email Deliverability Best Practices', url: 'https://help.salesforce.com/articleView?id=mc_es_email_deliverability_best_practices.htm&type=5', type: 'Help doc', mins: 10, priority: 'must', note: 'Reputation, authentication, list hygiene.' },
    { day: 'Fri', d: 1, title: 'Email Deliverability Essentials', url: 'https://trailhead.salesforce.com/content/learn/modules/email-deliverability-essentials', type: 'Module', mins: 20, priority: 'must', note: 'From the trailmix\'s "Additional Preparation" section. High yield for the deliverability objective.' },
    { day: 'Fri', d: 1, title: 'Email Marketing Strategies', url: 'https://trailhead.salesforce.com/content/learn/modules/mr-email-marketing-strategies', type: 'Module', mins: 75, priority: 'skim', note: 'Skim the design and deliverability units. Skip anything you already know from work.' },
    { day: 'Fri', d: 1, title: 'Easy Ways to Grow Subscriber Acquisition', url: 'https://www.salesforce.com/products/marketing-cloud/best-practices/easy-ways-to-grow-email-subscriber-base/', type: 'Article', mins: 10, priority: 'skim', note: 'Acquisition methods (an exam objective).' },
    { day: 'Fri', d: 1, title: 'Marketing and Consumer Privacy', url: 'https://trailhead.salesforce.com/content/learn/modules/marketing-and-consumer-privacy', type: 'Module', mins: 15, priority: 'skim', note: 'Consent concepts. Light exam coverage.' },
    { day: 'Fri', d: 1, title: 'European Union Privacy Law Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/european-union-privacy-law-basics', type: 'Module', mins: 30, priority: 'optional', note: 'GDPR background. Lesson 1 covers what the exam needs.' },
    { day: 'Fri', d: 1, title: 'California Consumer Privacy Act Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/california-consumer-privacy-act-basics', type: 'Module', mins: 35, priority: 'optional', note: 'CCPA background. Rarely tested directly.' },
    { day: 'Fri', d: 1, title: 'Marketing Automation Strategies', url: 'https://trailhead.salesforce.com/content/learn/modules/marketing-automation-strategies', type: 'Module', mins: 40, priority: 'optional', note: 'General strategy. Low exam yield for the time.' },
    { day: 'Sat', d: 4, title: 'Marketing Cloud Engagement Data Management', url: 'https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-data-management', type: 'Module', mins: 40, priority: 'must', note: 'Data extensions, data model, retention. Core of the 26% domain.' },
    { day: 'Sat', d: 4, title: 'Autosuppression Lists', url: 'https://help.salesforce.com/articleView?id=mc_es_auto_suppresion_lists.htm&type=5', type: 'Help doc', mins: 15, priority: 'must', note: 'Do-not-contact lists applied automatically to sends.' },
    { day: 'Sat', d: 4, title: 'Use the SQL Query Activity', url: 'https://help.salesforce.com/articleView?id=mc_as_use_the_sql_query_activity.htm&type=5', type: 'Help doc', mins: 15, priority: 'must', note: 'Target DE + data action (Append, Update, Overwrite).' },
    { day: 'Sat', d: 4, title: 'Audience Segmentation', url: 'https://trailhead.salesforce.com/content/learn/modules/audience-segmentation', type: 'Module', mins: 65, priority: 'must', note: 'Filters, groups, filtered and random data extensions.' },
    { day: 'Sat', d: 4, title: 'Data Extensions with Enhanced Subscriber Feature', url: 'https://help.salesforce.com/articleView?id=mc_es_de_enhanced_subscriber.htm&type=5', type: 'Help doc', mins: 30, priority: 'skim', note: 'Sendable DEs relating to All Subscribers via Subscriber Key.' },
    { day: 'Sat', d: 4, title: 'Audience Builder', url: 'https://help.salesforce.com/articleView?id=mc_ab_audience_builder.htm&type=5', type: 'Help doc', mins: 15, priority: 'optional', note: 'Separately licensed segmentation tool. Know the name only.' },
    { day: 'Sat', d: 4, title: 'Getting Started with the Marketing Cloud: Adding Subscribers', url: 'http://salesforce.vidyard.com/watch/qlfB0MbLtTE7vfq-FAWG5w', type: 'Video', mins: 60, priority: 'optional', note: 'Older UI. Watch at 1.5x only if you\'re ahead.' },
    { day: 'Sat', d: 4, title: '8 Stories of Email Success', url: 'https://a.sfdcstatic.com/content/dam/www/ocms-backup/assets/pdf/datasheets/mc-8-stories-of-email-success.pdf', type: 'PDF', mins: 20, priority: 'optional', note: 'Customer stories. Not tested.' },
    { day: 'Sat', d: 2, title: 'Content Builder Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/content-builder-basics', type: 'Module', mins: 30, priority: 'must', note: 'Folders, blocks, templates, sharing.' },
    { day: 'Sat', d: 2, title: 'Content Builder Features', url: 'https://trailhead.salesforce.com/content/learn/modules/content-builder-features', type: 'Module', mins: 35, priority: 'must', note: 'Dynamic content, A/B test blocks, reusable content.' },
    { day: 'Sat', d: 2, title: 'Email Creation and Sending', url: 'https://trailhead.salesforce.com/content/learn/modules/email-creation-and-sending', type: 'Module', mins: 30, priority: 'must', note: 'Build, test, send flow.' },
    { day: 'Sat', d: 2, title: 'Email Creation Best Practices and Tips', url: 'https://help.salesforce.com/articleView?id=mc_ceb_email_creation_best_practices_and_tips.htm&type=5', type: 'Help doc', mins: 10, priority: 'must', note: 'Short and directly testable.' },
    { day: 'Sat', d: 2, title: 'Email Design Best Practices', url: 'https://www.salesforce.com/products/marketing-cloud/best-practices/email-design-best-practices/', type: 'Article', mins: 10, priority: 'skim', note: 'Mobile-first design rules.' },
    { day: 'Sat', d: 2, title: 'Quick Start: Create and Send an Email with Marketing Cloud Engagement', url: 'https://trailhead.salesforce.com/content/learn/modules/quick-start-create-and-send-an-email-with-marketing-cloud', type: 'Module', mins: 45, priority: 'skim', note: 'Read the steps. There\'s no Marketing Cloud playground, so focus on the order of steps.' },
    { day: 'Sat', d: 2, title: 'Transactional Messaging', url: 'https://trailhead.salesforce.com/content/learn/modules/transactional-messaging', type: 'Module', mins: 40, priority: 'skim', note: 'When a message is transactional vs commercial.' },
    { day: 'Sat', d: 2, title: 'Introduction to Programmatic Marketing Content', url: 'https://developer.salesforce.com/docs/atlas.en-us.mc-programmatic-content.meta/mc-programmatic-content/index.htm', type: 'Dev doc', mins: 5, priority: 'skim', note: 'Names of AMPscript, SSJS, GTL. Recognition level only.' },
    { day: 'Sat', d: 2, title: 'Einstein Content Selection Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/einstein-content-selection-basics', type: 'Module', mins: 20, priority: 'skim', note: 'Picks the best asset per subscriber at open time.' },
    { day: 'Sat', d: 2, title: 'Interactive Email Forms', url: 'https://trailhead.salesforce.com/content/learn/modules/interactive-email-forms', type: 'Module', mins: 50, priority: 'skim', note: 'Unit 1 only: what it is, where responses go.' },
    { day: 'Sat', d: 2, title: 'Marketing Content Creation', url: 'https://trailhead.salesforce.com/content/learn/modules/marketing-content-creation', type: 'Module', mins: 25, priority: 'optional', note: 'General content strategy.' },
    { day: 'Sun', d: 3, title: 'Automation Studio Activities', url: 'https://trailhead.salesforce.com/content/learn/modules/automation-studio-activities', type: 'Module', mins: 25, priority: 'must', note: 'Activities, starting sources, steps.' },
    { day: 'Sun', d: 3, title: 'Journey Builder Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/journey-builder-basics', type: 'Module', mins: 20, priority: 'must', note: 'Entry sources, activities, settings.' },
    { day: 'Sun', d: 3, title: 'Journey Builder Campaigns', url: 'https://trailhead.salesforce.com/content/learn/modules/journey-builder-campaigns', type: 'Module', mins: 25, priority: 'must', note: 'Goals, exit criteria, entry modes.' },
    { day: 'Sun', d: 3, title: 'Path Optimizer in Journey Builder', url: 'https://trailhead.salesforce.com/content/learn/modules/path-optimizer-in-journey-builder', type: 'Module', mins: 30, priority: 'must', note: 'Up to 10 paths; winner by clicks, opens, or unsubscribes, or chosen manually.' },
    { day: 'Sun', d: 3, title: 'Customer Journey Basics', url: 'https://trailhead.salesforce.com/content/learn/modules/customer-journey-basics', type: 'Module', mins: 25, priority: 'skim', note: 'Concepts only.' },
    { day: 'Sun', d: 3, title: 'Quick Start: Create and Send a Message in Journey Builder', url: 'https://trailhead.salesforce.com/content/learn/modules/quick-start-create-and-send-a-message-in-journey-builder', type: 'Module', mins: 10, priority: 'skim', note: 'Single Send journeys.' },
    { day: 'Sun', d: 3, title: 'Advanced Customer Journeys', url: 'https://trailhead.salesforce.com/content/learn/modules/advanced-customer-journeys', type: 'Module', mins: 35, priority: 'skim', note: 'Lifecycle journey patterns (welcome, abandon, win-back).' },
    { day: 'Sun', d: 3, title: 'Email Marketing Automation Tips', url: 'https://www.salesforce.com/products/marketing-cloud/best-practices/email-marketing-automation/', type: 'Article', mins: 15, priority: 'optional', note: 'General tips.' },
    { day: 'Sun', d: 3, title: 'Marketing Cloud Engagement APIs', url: 'https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-apis', type: 'Module', mins: 30, priority: 'optional', note: 'The exam doesn\'t test API detail. Just know REST/SOAP exist and that API events can start journeys.' },
    { day: 'Sun', d: 5, title: 'Tracking in Email Studio', url: 'https://help.salesforce.com/articleView?id=mc_es_tracking_overview.htm&type=5', type: 'Help doc', mins: 15, priority: 'must', note: 'Where send metrics live.' },
    { day: 'Sun', d: 5, title: 'Journey Campaign Analytics and Optimization', url: 'https://trailhead.salesforce.com/content/learn/modules/journey-campaign-analytics-and-optimization', type: 'Module', mins: 20, priority: 'must', note: 'Journey analytics and goal tracking.' },
    { day: 'Sun', d: 5, title: 'Intelligence Reports for Engagement', url: 'https://trailhead.salesforce.com/content/learn/modules/datorama-reports-for-marketing-cloud', type: 'Module', mins: 20, priority: 'must', note: 'Formerly Datorama Reports. Ad hoc pivots, saved and scheduled reports.' },
    { day: 'Sun', d: 5, title: 'Einstein Messaging Insights: Quick Look', url: 'https://trailhead.salesforce.com/content/learn/modules/einstein-messaging-insights-quick-look', type: 'Module', mins: 5, priority: 'must', note: 'Anomaly alerts for sends and journeys.' },
    { day: 'Sun', d: 5, title: 'Einstein Send Time and Frequency Optimization', url: 'https://trailhead.salesforce.com/content/learn/modules/einstein-send-time-and-frequency-optimization', type: 'Module', mins: 25, priority: 'must', note: 'STO and Engagement Frequency (Saturated / On Target / Undersaturated).' },
    { day: 'Sun', d: 5, title: 'Einstein Engagement Scoring in Marketing Cloud Engagement', url: 'https://trailhead.salesforce.com/content/learn/modules/einstein-engagement-scoring-in-marketing-cloud', type: 'Module', mins: 45, priority: 'skim', note: 'Personas: Loyalists, Window Shoppers, Selective Subscribers, Winbacks.' },
    { day: 'Sun', d: 5, title: 'Marketing Cloud Engagement Einstein Activation: Quick Look', url: 'https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-einstein-activation-quick-look', type: 'Module', mins: 15, priority: 'optional', note: 'Admin activation steps.' },
    { day: 'Mon', d: 0, title: 'Official Practice Exam (trailmix → Additional Preparation)', url: 'https://trailhead.salesforce.com/users/strailhead/trailmixes/prepare-for-your-marketing-cloud-email-specialist-credential', type: 'Practice exam', mins: 30, priority: 'optional', note: 'Only if you finished both mocks here. Don\'t take it in the last hour before the exam.' }
  ],
  cheatsheet: `
<div class="grid c2">
<div class="card"><h2>Exam facts</h2><table><tbody>
<tr><td>Questions / time</td><td>60 scored (+ up to 5 unscored) / 90 min</td></tr>
<tr><td>Pass</td><td>67% ≈ 41 of 60</td></tr>
<tr><td>Weights</td><td>Automation 26 · Subscribers &amp; Data 26 · Content 24 · Insights 14 · Best Practices 10</td></tr>
<tr><td>Release</td><td>Summer '23 (pre-Dec 15 version)</td></tr></tbody></table></div>
<div class="card"><h2>Numbers worth memorizing</h2><table><tbody>
<tr><td>Held status</td><td>3 bounces, and 15+ days between the 1st and 3rd</td></tr>
<tr><td>Path Optimizer</td><td>Up to 10 paths</td></tr>
<tr><td>Random split</td><td>Up to 10 paths, % must total 100</td></tr>
<tr><td>Data views</td><td>About 6 months of tracking data</td></tr>
<tr><td>Einstein STO</td><td>90 days of engagement data; best hour in next 24 hours or next week</td></tr>
<tr><td>Lists vs DEs</td><td>Lists for &lt; 500,000 subscribers and simple needs; DEs for scale/flexibility</td></tr>
<tr><td>Email width</td><td>600–640 px; Gmail clips over ~102 KB</td></tr>
<tr><td>CAN-SPAM opt-out</td><td>Honor within 10 business days (MC processes immediately)</td></tr></tbody></table></div>
</div>
<div class="card"><h2>Which tool?</h2><table><thead><tr><th>Need</th><th>Tool</th></tr></thead><tbody>
<tr><td>Build/store emails, templates, blocks, images</td><td>Content Builder</td></tr>
<tr><td>Send one-off emails, lists, DEs, A/B tests, tracking, reports</td><td>Email Studio</td></tr>
<tr><td>Data model, attribute groups, link DEs to Contact Key, contact delete</td><td>Contact Builder (Data Designer)</td></tr>
<tr><td>Scheduled or file-triggered batch work: import, SQL, filter, extract, transfer, send</td><td>Automation Studio</td></tr>
<tr><td>Multi-step, real-time, individualized, cross-channel customer paths</td><td>Journey Builder</td></tr>
<tr><td>Landing pages, Smart Capture forms</td><td>CloudPages</td></tr>
<tr><td>Real-time single message (password reset, order confirm)</td><td>Transactional Send journey or triggered send (API)</td></tr></tbody></table></div>
<div class="grid c2">
<div class="card"><h2>Send classification =</h2><table><tbody>
<tr><td><strong>Sender Profile</strong></td><td>From name &amp; from email (and reply handling)</td></tr>
<tr><td><strong>Delivery Profile</strong></td><td>IP address, header &amp; footer, domain</td></tr>
<tr><td><strong>CAN-SPAM type</strong></td><td>Commercial (honors unsubscribes) or Transactional (sends to unsubscribed, never to held)</td></tr></tbody></table>
<p class="small">SAP (Sender Authentication Package) = private domain + dedicated IP + Reply Mail Management + account branding.</p></div>
<div class="card"><h2>Subscriber statuses</h2><table><tbody>
<tr><td>Active</td><td>Can receive</td></tr>
<tr><td>Bounced</td><td>Recent bounce; still sendable</td></tr>
<tr><td>Held</td><td>Not sent (3 bounces / 15 days); admin can reactivate</td></tr>
<tr><td>Unsubscribed</td><td>No commercial email (master unsub on All Subscribers)</td></tr></tbody></table>
<p class="small">Unsubscribe levels: list or publication list (that list only), All Subscribers (master: everything commercial).</p></div>
</div>
<div class="grid c2">
<div class="card"><h2>Imports and query actions</h2><table><tbody>
<tr><td>Add Only</td><td>New rows; existing rows untouched</td></tr>
<tr><td>Update Only</td><td>Existing rows only; needs a primary key</td></tr>
<tr><td>Add and Update</td><td>Upsert; needs a primary key</td></tr>
<tr><td>Overwrite</td><td>Replace all rows (DEs only)</td></tr>
<tr><td>SQL Query action</td><td>Append · Update (needs PK) · Overwrite</td></tr></tbody></table></div>
<div class="card"><h2>Metrics</h2><table><tbody>
<tr><td>Delivery rate</td><td>Delivered ÷ Sent</td></tr>
<tr><td>Bounce rate</td><td>Bounces ÷ Sent</td></tr>
<tr><td>Open rate</td><td>Unique opens ÷ Delivered</td></tr>
<tr><td>Click-through rate</td><td>Unique clicks ÷ Delivered</td></tr>
<tr><td>Click-to-open rate</td><td>Unique clicks ÷ Unique opens</td></tr>
<tr><td>Unsubscribe rate</td><td>Unsubscribes ÷ Delivered</td></tr></tbody></table>
<p class="small">Apple Mail Privacy Protection inflates opens, so judge winners on clicks and conversions.</p></div>
</div>
<div class="card"><h2>Journey Builder essentials</h2><table><tbody>
<tr><td>Entry sources</td><td>Data Extension · API Event · Salesforce Data · CloudPages (Smart Capture) · Audience · Event</td></tr>
<tr><td>Re-entry</td><td>No re-entry · Re-entry anytime · Re-entry only after exiting</td></tr>
<tr><td>Decision split</td><td>Branch by attribute or contact data (has a remainder path)</td></tr>
<tr><td>Engagement split</td><td>Opened? Clicked? Bounced? (must follow an email activity)</td></tr>
<tr><td>Random split / Path Optimizer</td><td>Random % / test up to 10 paths and pick a winner</td></tr>
<tr><td>Goal vs Exit criteria</td><td>Goal = success measure (can exit contacts on goal). Exit criteria = remove contacts who meet a condition; checked after wait activities</td></tr>
<tr><td>Editing an active journey</td><td>Create a new version</td></tr>
<tr><td>Einstein in JB</td><td>STO activity (before the email) · Scoring split · Frequency split</td></tr></tbody></table></div>
<div class="grid c2">
<div class="card"><h2>Automation Studio</h2><table><tbody>
<tr><td>Starting sources</td><td>Schedule · File Drop (or Run Once manually)</td></tr>
<tr><td>Steps</td><td>Run in order; activities in one step run in parallel</td></tr>
<tr><td>File in → data</td><td>File Transfer (unzip/decrypt) → Import File</td></tr>
<tr><td>Data out → file</td><td>Data Extract → File Transfer (to FTP)</td></tr>
<tr><td>Segment</td><td>SQL Query or Filter activity</td></tr>
<tr><td>Safety check</td><td>Verification activity (row counts; stop or notify)</td></tr>
<tr><td>Start a journey</td><td>Journey Builder entry event / DE entry on automation</td></tr></tbody></table></div>
<div class="card"><h2>Einstein picker</h2><table><tbody>
<tr><td>Best time to send each contact</td><td>Send Time Optimization</td></tr>
<tr><td>How often to send / fatigue</td><td>Engagement Frequency</td></tr>
<tr><td>Likelihood to open/click/stay subscribed; personas</td><td>Engagement Scoring</td></tr>
<tr><td>Alerts when a send or journey behaves abnormally</td><td>Messaging Insights</td></tr>
<tr><td>Which subject-line language performs</td><td>Copy Insights</td></tr>
<tr><td>Best image/offer per person at open time</td><td>Content Selection</td></tr>
<tr><td>Personalized product recommendations</td><td>Recommendations</td></tr></tbody></table></div>
</div>
<div class="card"><h2>Personalization quick reference</h2>
<table><tbody>
<tr><td><code>%%FirstName%%</code></td><td>Attribute or DE field value (name must match exactly)</td></tr>
<tr><td><code>%%emailaddr%%</code> · <code>%%_subscriberkey%%</code></td><td>System strings</td></tr>
<tr><td><code>%%view_email_url%%</code> · <code>%%ftaf_url%%</code></td><td>View as web page · Forward to a friend</td></tr>
<tr><td><code>%%profile_center_url%%</code> · <code>%%subscription_center_url%%</code> · <code>%%unsub_center_url%%</code></td><td>Opt-out links (one is required in commercial email)</td></tr>
<tr><td><code>%%Member_Busname%%</code>, <code>%%Member_Addr%%</code>…</td><td>Physical mailing address (CAN-SPAM)</td></tr>
<tr><td><code>%%[ SET @x = AttributeValue("Tier") ]%%</code> then <code>%%=v(@x)=%%</code></td><td>AMPscript block, then inline output</td></tr>
<tr><td><code>IF … THEN … ELSEIF … ELSE … ENDIF</code></td><td>AMPscript conditionals</td></tr>
<tr><td><code>Lookup("DE","ReturnField","MatchField",value)</code></td><td>Pull a value from another DE</td></tr></tbody></table></div>`,
  strategy: `
<div class="card"><h2 style="margin-top:0">Pacing</h2>
<ul><li>90 minutes ÷ 60 questions = <strong>1.5 minutes each</strong>. Up to 5 unscored questions look identical, so pace for 65: about <strong>1 minute 20 seconds each</strong>.</li>
<li>Checkpoints: question 20 by about 28 minutes, question 40 by about 56 minutes, finish your first pass by about 80 minutes.</li>
<li>First pass: answer everything, and flag anything that takes more than 2 minutes. Second pass: flagged questions only. Never leave a blank, because unanswered questions score as wrong.</li></ul></div>
<div class="card"><h2 style="margin-top:0">Reading Salesforce scenario questions</h2>
<ul><li><strong>Find the deciding word</strong> before reading the options: <em>real-time</em>, <em>multi-step</em>, <em>scheduled</em>, <em>file</em>, <em>transactional</em>, <em>commercial</em>, <em>without code</em>, <em>most efficient</em>, <em>recommended</em>.</li>
<li><strong>"Choose 2 / Choose 3"</strong>: all-or-nothing. Each option should independently be true <em>and</em> answer the question. Check the count before moving on.</li>
<li><strong>"Best", "most efficient", "recommended"</strong>: several options may work. Pick the native, least-custom, least-manual one (configuration beats code; a built-in activity beats a script).</li>
<li><strong>Eliminate the impossible first</strong>: features that don't exist, the wrong studio for the job, or anything that ignores consent.</li>
<li>Watch for <strong>Account Engagement (Pardot) vocabulary</strong> used as distractors: prospects, engagement studio, scoring/grading, Pardot forms. Those belong to a different product.</li></ul></div>
<div class="card"><h2 style="margin-top:0">Keyword → answer reflexes</h2><table><tbody>
<tr><td>"Real-time", "when the customer does X", "multi-step", "cross-channel"</td><td>Journey Builder</td></tr>
<tr><td>"Nightly", "every morning", "when a file lands on the FTP", "import then segment"</td><td>Automation Studio</td></tr>
<tr><td>"Password reset", "order confirmation", "receipt"</td><td>Transactional send classification / Transactional Send journey / triggered send</td></tr>
<tr><td>"Opt out of newsletters but keep promotions"</td><td>Publication lists + subscription center</td></tr>
<tr><td>"Never email competitors / known complainers"</td><td>Auto-suppression list</td></tr>
<tr><td>"Exclude this group from this one send"</td><td>Exclusion list (or exclusion script)</td></tr>
<tr><td>"Large volume, relational, fast import"</td><td>Data extension</td></tr>
<tr><td>"Upsert" / "update existing, add new"</td><td>Add and Update import, which needs a primary key</td></tr>
<tr><td>"Replace yesterday's data entirely"</td><td>Overwrite (import or SQL)</td></tr>
<tr><td>"Same email, different content by segment"</td><td>Dynamic content block (rules + default)</td></tr>
<tr><td>"Which of 4 paths works best"</td><td>Path Optimizer</td></tr>
<tr><td>"Followed up only if they clicked"</td><td>Engagement split</td></tr></tbody></table></div>
<div class="card"><h2 style="margin-top:0">Logistics</h2>
<ul><li>Online proctored: one monitor, clear desk, no phone in reach, government ID ready, run the system check early. Testing center: arrive 15–30 minutes early.</li>
<li>No notes and no hard-copy or online references are allowed.</li>
<li>If a question looks like the new exam (Agentforce, MCE+, SMS build steps), it may be one of the unscored items. Make your best guess and move on.</li>
<li>Results appear right after you submit. If it doesn't go your way, the retake fee is $100. Note your weak domains on scratch paper immediately while they're fresh.</li></ul></div>`
};
