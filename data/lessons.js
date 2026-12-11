/* Lessons, ordered for study. d = exam domain id (0 = foundations). */
window.LESSONS = [
/* ------------------------------------------------------------------ */
{ id: 'd0', d: 0, title: 'Lesson 0: Marketing Cloud from zero', mins: 40,
  summary: 'The platform map and the vocabulary every exam question assumes: business units, studios and builders, subscribers vs contacts, lists vs data extensions, and how a send works end to end.',
  objectives: ['Name each Marketing Cloud app on the exam and what it is for.', 'Explain subscriber, contact, Subscriber Key and All Subscribers.', 'Describe the six stages of an email send in Marketing Cloud.', 'Translate Marketing Cloud terms into CRM and SQL concepts you already know.'],
  html: `
<h2>What Marketing Cloud Engagement is</h2>
<p><strong>Marketing Cloud Engagement</strong> (formerly "Salesforce Marketing Cloud" and, before that, ExactTarget) is Salesforce's B2C messaging platform for email, mobile, journeys, and advertising audiences. It runs on its <em>own</em> platform, separate from Sales Cloud and Service Cloud (the "core" CRM). The two connect through <strong>Marketing Cloud Connect</strong>, which syncs CRM objects such as Leads, Contacts, and Campaigns into Marketing Cloud and lets journeys create or update CRM records.</p>
<div class="callout trap"><strong>Don't confuse the products</strong><em>Marketing Cloud Account Engagement</em> (formerly Pardot) is a different B2B product with prospects, scoring and grading, and Engagement Studio. If an answer option uses Pardot vocabulary, it's almost always a distractor on this exam.</div>

<h2>Account structure: Enterprise and Business Units</h2>
<ul>
<li>Most companies have an <strong>Enterprise 2.0</strong> account: one parent (the <em>Enterprise</em> business unit) with <strong>child Business Units (BUs)</strong>, for example one per brand or region.</li>
<li>Each BU has its own sends, content, and data. To share across BUs you use <strong>Shared Content</strong> folders in Content Builder and <strong>Shared Data Extensions</strong>.</li>
<li>Access is controlled by <strong>users, roles, and permissions</strong>, set per BU. Example: a Content Creator can build emails but can't send.</li>
</ul>

<h2>The apps on this exam</h2>
<div class="table-wrap"><table><thead><tr><th>App</th><th>Plain-English job</th><th>Exam domains</th></tr></thead><tbody>
<tr><td><strong>Email Studio</strong></td><td>The email "home base": subscribers and lists, data extensions, sends, A/B tests, triggered sends, tracking, admin settings (send classifications, sender and delivery profiles, profile and subscription centers).</td><td>All</td></tr>
<tr><td><strong>Content Builder</strong></td><td>The library for everything you put <em>in</em> an email: emails, templates, content blocks, images, code snippets. Also where you preview, test, and launch a send.</td><td>Content &amp; Delivery</td></tr>
<tr><td><strong>Contact Builder</strong></td><td>The data model: link data extensions to the contact (Data Designer and attribute groups), view All Contacts, import, delete contacts.</td><td>Subscribers &amp; Data</td></tr>
<tr><td><strong>Automation Studio</strong></td><td>Batch, scheduled, multi-step <em>data and send</em> processes: imports, SQL queries, filters, extracts, file transfers, sends.</td><td>Automation</td></tr>
<tr><td><strong>Journey Builder</strong></td><td>Individualized customer paths that react to each person's data and behavior over time, across channels.</td><td>Automation</td></tr>
<tr><td><strong>CloudPages</strong></td><td>Landing pages and forms. <em>Smart Capture</em> forms write submissions to a data extension and can start a journey.</td><td>Best Practices, Automation</td></tr>
<tr><td><strong>Analytics Builder</strong></td><td>Reports and Intelligence Reports (formerly Datorama Reports).</td><td>Insights</td></tr>
<tr><td><strong>Einstein</strong></td><td>AI features: Send Time Optimization, Engagement Frequency, Engagement Scoring, Messaging Insights, Content Selection, Copy Insights, Recommendations.</td><td>Insights, Automation</td></tr>
</tbody></table></div>
<p class="small muted">Mobile Studio (SMS, push) exists, but its build steps belong to the refreshed exam, not this one.</p>

<h2>People: subscribers, contacts, and the key that ties them together</h2>
<ul>
<li>A <strong>subscriber</strong> is someone who can receive email from you. Every subscriber you've ever sent to lives on the <strong>All Subscribers</strong> list, the master record of their <em>email status</em>.</li>
<li>A <strong>contact</strong> is the person across <em>all</em> channels (email, SMS, push). Contacts live in Contact Builder.</li>
<li>The <strong>Subscriber Key</strong> (email) and <strong>Contact Key</strong> (cross-channel) are the same value: the unique ID for a person. Best practice: use a stable ID from your CRM (like the Salesforce Contact ID), <em>not</em> the email address. Email addresses change, and one email can legitimately belong to two people (a shared family inbox).</li>
<li><strong>Subscriber status</strong> on All Subscribers: <em>Active</em>, <em>Bounced</em>, <em>Held</em> (too many bounces, not sent to), or <em>Unsubscribed</em> (master opt-out from commercial email).</li>
</ul>

<h2>Data: lists vs data extensions</h2>
<p>Marketing Cloud stores audience data two ways:</p>
<ul>
<li><strong>Lists</strong>: a simple subscriber model with fixed "profile attributes" (FirstName, City…). Easy to use, built-in subscription management. Good for small, simple programs.</li>
<li><strong>Data extensions (DEs)</strong>: tables. Any columns you want, data types, primary keys, relationships. Faster, more scalable, and flexible. Most real accounts send from DEs.</li>
</ul>
<p>A DE you can send to is a <strong>sendable data extension</strong>: one of its fields is mapped to Subscriber Key (the <em>send relationship</em>), so Marketing Cloud can check each row against All Subscribers before sending.</p>

<h2>Coming from CRM and SQL? A translation table</h2>
<div class="table-wrap"><table><thead><tr><th>Marketing Cloud</th><th>You already know it as…</th></tr></thead><tbody>
<tr><td>Data extension</td><td>A database table</td></tr>
<tr><td>Primary key</td><td>Primary key: unique row ID, required for updates and upserts</td></tr>
<tr><td>SQL Query activity</td><td><code>SELECT … INTO</code> a target table, with append/update/overwrite behavior</td></tr>
<tr><td>Data Filter / filtered DE</td><td>A saved <code>WHERE</code> clause built with drag-and-drop</td></tr>
<tr><td>Data views (<code>_Sent</code>, <code>_Open</code>, <code>_Click</code>, <code>_Bounce</code>…)</td><td>Read-only system log tables of tracking events (~6 months), queryable with SQL</td></tr>
<tr><td>Attribute groups (Data Designer)</td><td>An ERD: tables joined to the person on Contact Key</td></tr>
<tr><td>Send classification</td><td>A reusable "send settings" bundle: who it's from, which IP/footer, commercial or transactional</td></tr>
</tbody></table></div>

<h2>How an email send works, end to end</h2>
<ol>
<li><strong>Get data in</strong>: import a file, sync from Sales Cloud, capture from a CloudPages form, or receive an API call.</li>
<li><strong>Segment</strong>: filters, SQL queries, groups, random samples.</li>
<li><strong>Create content</strong> in Content Builder: template, blocks, personalization, dynamic content.</li>
<li><strong>Configure the send</strong>: audience and exclusions, send classification (sender profile + delivery profile + commercial/transactional), schedule.</li>
<li><strong>Test</strong>: preview as real subscribers, test sends, Content Detective, validation, inbox previews, approvals.</li>
<li><strong>Send and track</strong>: delivery, opens, clicks, bounces, unsubscribes, then analyze and optimize.</li>
</ol>
<p>Every exam domain maps to one or more of these stages. Data (stages 1–2) underpins everything, which is why it's 26% of the exam.</p>

<h2>How the exam phrases things</h2>
<ul>
<li>Questions are short business scenarios: "Northern Trail Outfitters wants to… What should the marketer do?" Usually one option is the native, simplest feature, and the others are real features used for the wrong job.</li>
<li>Many questions say <strong>Choose 2</strong> or <strong>Choose 3</strong>. You must get all of them right.</li>
<li>The exam is aligned to the <strong>Summer '23</strong> release. Assume the features described in this course.</li>
</ul>
<div class="callout tip"><strong>Study move</strong>Open the <a href="#/flashcards">flashcards</a>, choose <em>All</em>, and flip through the first 15. If a term feels fuzzy, it's explained again in the domain lessons.</div>`
},
/* ------------------------------------------------------------------ */
{ id: 'd1', d: 1, title: 'Lesson 1: Email Marketing Best Practices', mins: 35,
  summary: 'Consent and law (CAN-SPAM, CASL, GDPR), what drives deliverability and how Marketing Cloud supports it, design rules for effective email, and acquisition and retention programs.',
  objectives: ['Apply opt-in, CAN-SPAM, and privacy requirements to a scenario.', 'Identify the elements that affect deliverability, and the Marketing Cloud features that address each.', 'Evaluate email design choices for mobile and accessibility.', 'Recommend acquisition and retention tactics.'],
  html: `
<h2>1. Permission comes first</h2>
<ul>
<li><strong>Opt-in types</strong>: <em>single opt-in</em> (they sign up and are added), <em>double (confirmed) opt-in</em> (they must click a confirmation email before being added). Double opt-in produces cleaner lists, fewer spam traps and typos, and better engagement.</li>
<li><strong>Express consent</strong> means they actively said yes. <strong>Implied consent</strong> comes from an existing business relationship, and some laws limit it (Canada's CASL time-limits implied consent).</li>
<li><strong>Never buy, rent, or scrape lists.</strong> Purchased lists contain spam traps and people who never agreed, which destroys sender reputation. On the exam, "purchase a list" is never the right answer.</li>
</ul>
<h3>CAN-SPAM (US): rules for <em>commercial</em> email</h3>
<ul>
<li>No false or misleading header information (From, To, routing).</li>
<li>No deceptive subject lines.</li>
<li>Identify the message as an ad (for commercial content).</li>
<li>Include a valid <strong>physical postal address</strong>.</li>
<li>Give a clear way to <strong>opt out</strong>, and honor it within <strong>10 business days</strong>. Marketing Cloud processes unsubscribes immediately.</li>
<li>You're responsible even if a vendor sends on your behalf.</li>
</ul>
<p><strong>Transactional or relationship messages</strong> (receipts, password resets, account notices) are exempt from most of these rules, but still can't use misleading header info. In Marketing Cloud this is set by the <strong>send classification</strong>: Commercial or Transactional.</p>
<h3>Other laws at exam depth</h3>
<ul>
<li><strong>CASL</strong> (Canada): requires consent (express, or implied within limits), sender identification, and an unsubscribe mechanism.</li>
<li><strong>GDPR</strong> (EU): needs a lawful basis such as consent that is freely given, specific, informed, and unambiguous. Individuals have rights like erasure ("right to be forgotten"), handled in Marketing Cloud with <strong>Contact Delete</strong>.</li>
<li><strong>CCPA</strong> (California): rights to know, delete, and opt out of the sale of personal data.</li>
</ul>
<h3>How Marketing Cloud enforces compliance</h3>
<ul>
<li>Commercial emails must contain an opt-out link (<code>%%profile_center_url%%</code>, <code>%%subscription_center_url%%</code>, or <code>%%unsub_center_url%%</code>) and the sender's physical address (<code>%%Member_Busname%%</code>, <code>%%Member_Addr%%</code>, etc.). <strong>Validation</strong> blocks the send if they're missing.</li>
<li><strong>Profile Center</strong>: subscribers update their details or unsubscribe from everything. <strong>Subscription Center</strong>: subscribers choose individual lists or publication lists (newsletter yes, promotions no).</li>
</ul>

<h2>2. Deliverability: getting to the inbox</h2>
<p>Delivered (not bounced) isn't the same as reaching the <em>inbox</em>. Mailbox providers like Gmail, Yahoo, and Microsoft decide inbox vs spam folder mainly on <strong>sender reputation</strong>, which is built from the factors below.</p>
<div class="table-wrap"><table><thead><tr><th>Factor</th><th>What hurts it</th><th>Marketing Cloud help</th></tr></thead><tbody>
<tr><td>Authentication</td><td>No SPF/DKIM/DMARC; sending from a domain you don't control</td><td><strong>Sender Authentication Package (SAP)</strong> with a <strong>private domain</strong> authenticated for you</td></tr>
<tr><td>IP reputation</td><td>Sudden volume spikes from a new IP; sharing an IP with poor senders</td><td><strong>Dedicated IP</strong> (part of SAP) plus <strong>IP warming</strong>: ramp volume gradually, most-engaged subscribers first</td></tr>
<tr><td>List quality</td><td>Hard bounces, spam traps, old addresses</td><td>Bounce management (Bounced → <strong>Held</strong>), <strong>auto-suppression lists</strong>, double opt-in</td></tr>
<tr><td>Complaints</td><td>People clicking "This is spam" because they forgot or never agreed</td><td>Clear opt-in, recognizable From name, easy unsubscribe, preference center, feedback loops processed into unsubscribes</td></tr>
<tr><td>Engagement</td><td>Sending repeatedly to people who never open or click</td><td>Segmentation, re-engagement and sunset programs, <strong>Einstein Engagement Frequency</strong></td></tr>
<tr><td>Content</td><td>Image-only emails, spammy phrases, broken HTML, link shorteners, huge files</td><td><strong>Content Detective</strong>, validation, Inbox Preview</td></tr>
<tr><td>Replies</td><td>Unmonitored reply address; unsubscribe requests sent by reply get ignored</td><td><strong>Reply Mail Management (RMM)</strong>: processes replies, auto-unsubscribes "remove me" replies, forwards the rest</td></tr>
</tbody></table></div>
<p><strong>SAP = private domain + dedicated IP + Reply Mail Management + account branding</strong> (your domain on tracking links and images). Memorize those four parts.</p>
<h3>Bounces</h3>
<ul>
<li><strong>Hard bounce</strong>: permanent (unknown user, bad domain). <strong>Soft bounce</strong>: temporary (mailbox full, server down), retried for up to 72 hours. <strong>Block bounce</strong>: refused by the receiving server, often for reputation or content. <strong>Technical bounce</strong>: other errors.</li>
<li>One bounce sets status to <strong>Bounced</strong> (still sendable). After <strong>3 bounces with at least 15 days between the first and the third</strong>, status becomes <strong>Held</strong> and Marketing Cloud stops sending. An admin can set a held subscriber back to Active, for example after they confirm a corrected address.</li>
</ul>

<h2>3. Designing effective email</h2>
<ul>
<li><strong>From name</strong>: one people recognize. It's a top driver of opens and of avoiding complaints.</li>
<li><strong>Subject line</strong>: short and specific (roughly 30–50 characters shows fully on mobile), honest (CAN-SPAM), no ALL CAPS or "FREE!!!". <strong>Preheader</strong>: the preview text after the subject; use it to extend the subject line.</li>
<li><strong>Mobile-first layout</strong>: single column, about 600–640 px wide, body text 14–16 px, buttons at least 44 px tall, key message and call to action near the top.</li>
<li><strong>Images</strong>: many clients block images by default, so never send an image-only email. Use live text for key messages and <strong>alt text</strong> on every image. Keep a healthy text-to-image balance.</li>
<li><strong>Accessibility</strong>: readable contrast, real text (not text in images), descriptive link text, a logical reading order.</li>
<li><strong>Size</strong>: Gmail clips messages over about 102 KB, which can hide the footer and unsubscribe link.</li>
<li>Include a <strong>text version</strong>, a <strong>view-as-web-page</strong> link (<code>%%view_email_url%%</code>), and personalization that adds relevance.</li>
<li><strong>Test before every send</strong>: previews with real data, test sends, Content Detective, inbox previews.</li>
</ul>

<h2>4. Programs that work</h2>
<ul>
<li><strong>Welcome series</strong>: send immediately after signup, while engagement is highest. Set expectations (content and frequency) and ask for preferences.</li>
<li><strong>Lifecycle and triggered messages</strong>: abandoned cart or browse, post-purchase, birthday or anniversary, renewal reminders. Driven by behavior and data, so they're highly relevant.</li>
<li><strong>Segmentation and personalization</strong>: different content for different people (dynamic content, AMPscript).</li>
<li><strong>Frequency management</strong>: too many emails drives unsubscribes and complaints, too few leaves value on the table.</li>
<li><strong>Testing</strong>: A/B test subject lines, content, send times, and from names, one variable at a time.</li>
<li><strong>Re-engagement then sunset</strong>: try to win back inactive subscribers. If they still don't engage, stop mailing them (a sunset policy) to protect reputation.</li>
</ul>
<h3>Acquisition (growing the list the right way)</h3>
<ul>
<li>Signup forms on the website and checkout (CloudPages <strong>Smart Capture</strong> forms write directly to a DE and can start a welcome journey), point of sale, events, social lead ads, mobile keywords.</li>
<li>Offer a clear value exchange (exclusive offers, content), state what they'll get and how often, and use double opt-in for list quality.</li>
<li>Ask only for the data you need at signup, and progressively profile later.</li>
</ul>
<h3>Retention (keeping subscribers)</h3>
<ul>
<li><strong>Preference / subscription center</strong>: let people choose topics and frequency, offering "less" rather than "all or nothing". This turns would-be unsubscribes into retained subscribers.</li>
<li>Consistent value, relevant segmentation, appropriate frequency, re-engagement campaigns.</li>
</ul>
<div class="callout trap"><strong>Exam traps</strong><ul>
<li>"Increase volume to a new dedicated IP immediately" is wrong. You warm it up gradually.</li>
<li>Transactional ≠ "anything important." Promotional content inside an order confirmation can make it commercial.</li>
<li>Delivered ≠ inboxed. A good delivery rate with falling opens points to spam-folder placement.</li>
<li>Unsubscribes must be honored for commercial email even if the subscriber is in the target DE.</li>
<li>Held subscribers aren't unsubscribed. They're undeliverable, and even transactional sends skip them.</li>
</ul></div>`
},
/* ------------------------------------------------------------------ */
{ id: 'd4', d: 4, title: 'Lesson 2: Subscriber & Data Management', mins: 60,
  summary: 'The 26% domain. Lists vs data extensions, sendable DEs, primary keys and retention, Contact Builder, imports, segmentation tools, and the subscriber-preference rules behind "why didn\'t they get the email?"',
  objectives: ['Design a data extension (fields, primary key, sendable, retention) for a requirement.', 'Choose the right import method and import type.', 'Pick the right segmentation tool: filters, groups, SQL, random samples, measures.', 'Troubleshoot send discrepancies caused by statuses, publication lists, and suppressions.'],
  html: `
<h2>1. The subscriber model</h2>
<ul>
<li><strong>Subscriber Key</strong> uniquely identifies a subscriber. Best practice is a stable CRM ID, not the email address. Using a key lets one email address belong to more than one subscriber, and lets a subscriber change email without losing history.</li>
<li><strong>All Subscribers</strong>: the master list of every subscriber in the account or BU and their status. An <em>Unsubscribed</em> status here is a <strong>master unsubscribe</strong>: no commercial email from any list or DE.</li>
<li><strong>Contacts</strong> (Contact Builder) are the cross-channel version. Contact Key = Subscriber Key.</li>
</ul>

<h2>2. Lists</h2>
<ul>
<li><strong>Standard lists</strong>: subscribers plus <em>profile attributes</em> (account-wide fields). Each list keeps its own subscription status, so someone can unsubscribe from one list and stay on others.</li>
<li><strong>Publication lists</strong>: manage opt-in/opt-out by <em>type of communication</em> (Newsletter, Promotions, Events). You pick a publication list when you send to a DE, and anyone unsubscribed from that publication list is skipped. Unsubscribing from one publication list doesn't affect the others or the master status.</li>
<li><strong>Suppression lists</strong> and <strong>auto-suppression lists</strong>: addresses you must not send to (more below).</li>
<li><strong>Groups</strong>: subsets of a list, made by a data filter (filtered group) or random sampling (random group).</li>
<li>When to use lists: fewer than about <strong>500,000 subscribers</strong>, simple data, and you want built-in subscription handling with little setup.</li>
</ul>

<h2>3. Data extensions in depth</h2>
<ul>
<li><strong>Fields and data types</strong>: Text, Number, Decimal, Date, Boolean, EmailAddress, Phone, Locale. Each field can be <em>nullable</em> (optional) and have a default value.</li>
<li><strong>Primary key</strong>: one or more fields that uniquely identify a row. It's required to <em>update</em> rows (Update Only and Add and Update imports, the SQL Update action, Update Contact in Journey Builder) and it prevents duplicate rows.</li>
<li><strong>Sendable</strong>: tick <em>Is Sendable</em> and set the <strong>send relationship</strong>, mapping a DE field (for example SubscriberKey) to <em>Subscriber Key</em> on All Subscribers. You also need an EmailAddress field for email. Without this, you can't send to the DE.</li>
<li><strong>Testable</strong>: allows the DE to be used as a test audience and for subscriber previews.</li>
<li><strong>Data retention policy</strong>: automatically delete individual records, all records, or all records <em>and</em> the DE, after a period (days, weeks, months, years) or on a date. Optionally <em>reset the period on import</em>. Use it to keep data fresh and the account fast.</li>
<li><strong>Templates</strong>: start a DE from a template, for example <em>TriggeredSendDataExtension</em> for triggered sends.</li>
<li><strong>Shared data extensions</strong>: live in the Enterprise and are usable by permitted child BUs.</li>
<li><strong>Synchronized data extensions</strong>: read-only copies of Sales or Service Cloud objects created by Marketing Cloud Connect in Contact Builder. They refresh on a schedule.</li>
<li><strong>Filtered DE</strong>: the output of a data filter applied to a source DE. Refresh it manually or with a <em>Filter</em> activity in Automation Studio.</li>
<li><strong>Random DE</strong>: a random sample of a DE by count or percentage. Use it for test cells and control groups.</li>
<li><strong>Data views</strong> (<code>_Sent</code>, <code>_Open</code>, <code>_Click</code>, <code>_Bounce</code>, <code>_Unsubscribe</code>, <code>_Complaint</code>, <code>_Job</code>, <code>_Subscribers</code>…): system tables with about 6 months of data. You can only read them with SQL in a Query activity.</li>
</ul>
<div class="callout"><strong>Lists vs DEs at a glance</strong><table><tbody>
<tr><td>Volume</td><td>Lists: smaller (&lt; ~500K) · DEs: millions, faster imports</td></tr>
<tr><td>Structure</td><td>Lists: profile attributes for everyone · DEs: any columns, per-table</td></tr>
<tr><td>Relationships</td><td>Lists: none · DEs: relational via Contact Builder</td></tr>
<tr><td>Subscription mgmt</td><td>Lists: built in per list · DEs: All Subscribers status + publication list chosen at send</td></tr>
<tr><td>Segmentation</td><td>Lists: groups · DEs: filtered DEs, SQL, random DEs</td></tr></tbody></table></div>

<h2>4. Contact Builder</h2>
<ul>
<li><strong>Data Designer</strong>: build <strong>attribute groups</strong> by linking DEs to the contact on Contact Key, and to each other (one-to-one, one-to-many). This tells Marketing Cloud how a person's data relates, for example Contact → Orders → Order Items.</li>
<li>Why it matters: Journey Builder decision splits and Update Contact activities use this related "Contact Data". If a DE isn't linked, journeys can't use it for that contact.</li>
<li><strong>Populations</strong>: defined subsets of contacts (used less often).</li>
<li><strong>All Contacts</strong>: see every contact and their channels.</li>
<li><strong>Contact Delete</strong> (GDPR erasure): removes the contact and their data from sendable DEs across the enterprise, after a configurable <em>suppression period</em> during which they're suppressed from sends. It's irreversible and wipes tracking history. To just stop emailing someone, unsubscribe them instead.</li>
<li>Imports can also run from Contact Builder.</li>
</ul>

<h2>5. Getting data in: imports</h2>
<ul>
<li><strong>Sources</strong>: upload a file from your computer (import wizard in Email Studio or Contact Builder), or place it on the <strong>Enhanced FTP</strong> and run an <strong>Import File</strong> activity in Automation Studio. That activity can be started automatically by a <strong>File Drop</strong>.</li>
<li><strong>Files</strong>: delimited text (comma, tab, pipe, other). Zipped or encrypted files must go through a <strong>File Transfer</strong> activity first.</li>
<li><strong>Mapping</strong>: map columns by header name, by column order, or manually. Set the date format and delimiter. Get a notification email on completion.</li>
</ul>
<div class="table-wrap"><table><thead><tr><th>Import type</th><th>What it does</th><th>Needs</th></tr></thead><tbody>
<tr><td><strong>Add Only</strong></td><td>Adds new rows; leaves existing rows untouched</td><td>—</td></tr>
<tr><td><strong>Update Only</strong></td><td>Updates existing rows; ignores new ones</td><td>Primary key</td></tr>
<tr><td><strong>Add and Update</strong></td><td>Upsert: updates matches, adds the rest</td><td>Primary key</td></tr>
<tr><td><strong>Overwrite</strong></td><td>Deletes all existing rows, then loads the file</td><td>DEs only</td></tr></tbody></table></div>
<p>Common import errors: wrong data type (text in a Number or Date field), duplicate primary key values in the file, empty values in non-nullable fields, invalid email addresses.</p>
<p>Other ways in: Marketing Cloud Connect synchronized DEs, CloudPages Smart Capture forms, the API, and SQL queries that build new DEs from existing ones.</p>

<h2>6. Segmentation tools</h2>
<div class="table-wrap"><table><thead><tr><th>Tool</th><th>Use when</th></tr></thead><tbody>
<tr><td><strong>Data Filter</strong> (drag-and-drop)</td><td>Simple attribute-based criteria, no code. On a list it creates a <em>filtered group</em>; on a DE it creates a <em>filtered DE</em>.</td></tr>
<tr><td><strong>Filter activity</strong></td><td>Refresh a filtered DE on a schedule (Automation Studio).</td></tr>
<tr><td><strong>Measures</strong></td><td>Reusable tracking-behavior criteria (for example "opened at least 1 email in last 30 days") to use inside filters, without SQL.</td></tr>
<tr><td><strong>SQL Query activity</strong></td><td>Complex logic: joins across DEs, aggregates, data views (engagement history). Target DE + action: Append, Update, or Overwrite.</td></tr>
<tr><td><strong>Random DE / random group</strong></td><td>Hold-out or control groups and test cells.</td></tr>
<tr><td><strong>Einstein Engagement Scoring</strong></td><td>Segment by predicted engagement or persona (and split journeys on it).</td></tr>
<tr><td><strong>Audience Builder</strong></td><td>A separately licensed segmentation tool on Contact Builder data. Know the name only.</td></tr></tbody></table></div>

<h2>7. Preferences, suppression, and send discrepancies</h2>
<p>This objective is about answering "why did the send count differ from the DE count?" or "why did this person (not) get the email?"</p>
<div class="table-wrap"><table><thead><tr><th>Mechanism</th><th>Scope</th><th>Effect</th></tr></thead><tbody>
<tr><td>Master unsubscribe (All Subscribers = Unsubscribed)</td><td>Account/BU</td><td>No <em>commercial</em> sends from any list or DE. Transactional still sends.</td></tr>
<tr><td>List unsubscribe</td><td>That list</td><td>Skipped when sending to that list only.</td></tr>
<tr><td>Publication list unsubscribe</td><td>That publication</td><td>Skipped when that publication list is used for the send.</td></tr>
<tr><td>Held</td><td>Account/BU</td><td>Never sent, commercial or transactional, until reactivated.</td></tr>
<tr><td><strong>Auto-suppression list</strong></td><td>Applied automatically to sends in the account, a BU, or specific send classifications</td><td>Addresses never sent to: competitors, past complainers, previous-provider unsubscribes. Fields are informational only.</td></tr>
<tr><td><strong>Exclusion list</strong> (suppression list, DE, or group chosen in the send)</td><td>That send only</td><td>Removes those subscribers from this send.</td></tr>
<tr><td><strong>Exclusion script</strong></td><td>That send</td><td>AMPscript expression evaluated per subscriber; if it's true, they're skipped.</td></tr>
<tr><td>Duplicates</td><td>That send</td><td>A Subscriber Key is sent only once per send.</td></tr>
</tbody></table></div>
<div class="callout tip"><strong>Troubleshooting checklist</strong><ol>
<li>Is the subscriber Unsubscribed or Held on All Subscribers?</li>
<li>Was a publication list used, and are they opted out of it?</li>
<li>Are they on an auto-suppression list, or in an exclusion list or script for this send?</li>
<li>Does the row have a valid email address, and does the Subscriber Key match the person you expect?</li>
<li>Is the send classification Commercial (honors unsubscribes) or Transactional?</li>
<li>Were they a duplicate of another row with the same Subscriber Key?</li></ol></div>
<div class="callout trap"><strong>Exam traps</strong><ul>
<li>A filtered DE does <em>not</em> update itself. Refresh it with a Filter activity.</li>
<li>Overwrite exists for DEs, not lists.</li>
<li>"Update existing rows" needs a primary key. No primary key means Add Only.</li>
<li>Deleting a contact is not the way to stop emailing them. Unsubscribe them.</li>
<li>Unsubscribing from a publication list ≠ master unsubscribe.</li>
<li>Data views can't be opened in the UI; you query them with SQL.</li>
</ul></div>`
},
/* ------------------------------------------------------------------ */
{ id: 'd2', d: 2, title: 'Lesson 3: Content Creation & Delivery', mins: 60,
  summary: 'Content Builder (emails, templates, blocks, folders), personalization strings, dynamic content and AMPscript basics, pre-send testing tools, send classifications and send settings, A/B tests, and triggered/transactional sends.',
  objectives: ['Recommend the right tool to prepare and test an email.', 'Build personalized and dynamic emails.', 'Configure send settings (classification, profiles, throttling, scheduling, A/B tests).', 'Organize and reuse content across teams and business units.'],
  html: `
<h2>1. Content Builder: the content library</h2>
<ul>
<li>Stores <strong>emails, templates, content blocks, images, documents, and code snippets</strong> in <strong>folders</strong>, with search and tags. In Enterprise 2.0, <strong>Shared Content</strong> folders share assets across business units.</li>
<li><strong>Email types</strong>: <em>template-based</em> (drag-and-drop on a template), <em>HTML paste</em> (your own code), <em>text-only</em>.</li>
<li><strong>Templates</strong>: build from a basic layout, an existing template, or pasted HTML. Templates can <strong>lock</strong> areas so brand elements (header, footer, legal) can't be changed, while leaving editable areas for content creators.</li>
<li><strong>Content blocks</strong>: Text, Image, Button, HTML, Free Form, Layout, Image Carousel, Social Follow/Share, <strong>Dynamic Content</strong>, <strong>A/B Test</strong>, <strong>Einstein Content Selection</strong>, <strong>Interactive Email Form</strong>, Code Snippet, Reference Content.</li>
<li><strong>Reusability</strong>: save a block to the library so many emails can use it. Reference content and code snippets keep shared pieces in one place.</li>
<li><strong>Einstein Content Tagging</strong> auto-tags images so you can find them.</li>
</ul>

<h2>2. Personalization</h2>
<h3>Personalization strings</h3>
<ul>
<li><code>%%FirstName%%</code>: any profile attribute or sendable-DE field, by its exact name.</li>
<li>System strings: <code>%%emailaddr%%</code>, <code>%%_subscriberkey%%</code>, <code>%%view_email_url%%</code> (web version), <code>%%ftaf_url%%</code> (forward to a friend), <code>%%profile_center_url%%</code>, <code>%%subscription_center_url%%</code>, <code>%%unsub_center_url%%</code>, <code>%%Member_Busname%%</code>, <code>%%Member_Addr%%</code>, <code>%%Member_City%%</code>, <code>%%Member_State%%</code>, <code>%%Member_PostalCode%%</code>, <code>%%Member_Country%%</code>.</li>
<li>If the field is empty, the string renders blank. Use AMPscript or a default value to avoid "Hi ,".</li>
</ul>
<h3>Dynamic content</h3>
<ul>
<li>A <strong>Dynamic Content block</strong> holds several versions of content with <strong>rules</strong> based on subscriber data (for example Tier = Gold). Rules are evaluated <em>in order</em>. The first match wins, and the <strong>default content</strong> shows when nothing matches.</li>
<li>Use it when the <em>same email</em> should show different images, offers, or text to different segments, with no code.</li>
<li><strong>Enhanced Dynamic Content</strong> pulls content from a lookup DE (for example store images and addresses by region) for many variations without building every rule by hand.</li>
</ul>
<h3>AMPscript at exam depth</h3>
<pre><code>%%[
SET @tier = AttributeValue("Tier")
IF @tier == "Gold" THEN
  SET @offer = "20% off"
ELSEIF @tier == "Silver" THEN
  SET @offer = "10% off"
ELSE
  SET @offer = "Free shipping"
ENDIF
]%%
Hi %%FirstName%%, your offer: %%=v(@offer)=%%</code></pre>
<ul>
<li><code>%%[ … ]%%</code> is a code block. <code>%%= … =%%</code> outputs inline. <code>v()</code> outputs a variable.</li>
<li><code>Lookup("DE","ReturnField","MatchField",value)</code> and <code>LookupRows</code> pull data from other DEs at send time.</li>
<li>Recognize the other languages too: <strong>SSJS</strong> (server-side JavaScript, mostly CloudPages and scripts) and <strong>GTL</strong> (Guide Template Language, handlebars-style <code>{{ }}</code> for JSON data). Exam questions stop at recognition.</li>
</ul>

<h2>3. Preparing an email for sending: which tool?</h2>
<div class="table-wrap"><table><thead><tr><th>Need</th><th>Tool</th></tr></thead><tbody>
<tr><td>See exactly what a specific subscriber will get (personalization, dynamic content)</td><td><strong>Preview</strong> with a subscriber or DE row (Preview and Test)</td></tr>
<tr><td>Get the real email in real inboxes</td><td><strong>Test send</strong> to individuals or a test list/DE</td></tr>
<tr><td>Find words and phrases likely to trigger spam filters</td><td><strong>Content Detective</strong></td></tr>
<tr><td>Check required elements (opt-out link, physical address) and broken personalization</td><td><strong>Validation</strong> (runs automatically before a send)</td></tr>
<tr><td>See rendering across many email clients and devices</td><td><strong>Inbox Preview</strong></td></tr>
<tr><td>Require sign-off before anything is sent</td><td><strong>Approvals</strong> (an approval workflow for emails and sends)</td></tr>
</tbody></table></div>

<h2>4. Send settings</h2>
<h3>Send classification</h3>
<p>A reusable package that every send uses:</p>
<ul>
<li><strong>Sender Profile</strong>: From name and From email address. Can be dynamic with AMPscript, for example the account rep's name. This is also where reply handling (Reply Mail Management) applies.</li>
<li><strong>Delivery Profile</strong>: the IP address the email goes out on, the <strong>header and footer</strong> content, and the domain.</li>
<li><strong>CAN-SPAM classification</strong>: <strong>Commercial</strong> honors unsubscribes and requires the opt-out link and address. <strong>Transactional</strong> sends even to unsubscribed subscribers (never to held ones), for receipts, password resets, and other non-promotional messages.</li>
</ul>
<p>Use different send classifications for different brands, or for transactional vs marketing traffic, for example transactional mail on its own IP.</p>
<h3>Sending options</h3>
<ul>
<li><strong>Audience</strong>: lists, groups, or DEs, plus <strong>exclusions</strong>. With a DE, choose the <strong>publication list</strong> used to honor opt-outs.</li>
<li><strong>Schedule</strong>: send now or at a date and time.</li>
<li><strong>Send throttling</strong>: limit how many emails go out per hour within a window, for example so the call center isn't flooded.</li>
<li><strong>Send logging</strong>: records chosen send-time data (like which offer someone got) to a send log DE for later analysis.</li>
<li><strong>Tracking</strong>: on by default (opens, clicks).</li>
</ul>
<h3>A/B testing in Email Studio</h3>
<ul>
<li>Test <strong>one</strong> of: subject line, emails (two different emails), content area (A/B Test block), from name, send time, or preheader.</li>
<li>Send A and B to a test portion (a percentage or count). After a set period, the winner (by <strong>open rate</strong>, <strong>click-through rate</strong>, or <strong>most clicks on a specific link</strong>) goes to the rest, automatically or when you choose.</li>
<li>Journey Builder equivalent: <strong>Path Optimizer</strong> (up to 10 paths).</li>
</ul>
<h3>Triggered and transactional sends</h3>
<ul>
<li><strong>Triggered sends</strong> (Email Studio → Interactions): an API call sends one email immediately to one person, for example a password reset. After changing the email you must <strong>pause, publish changes, and restart</strong> the triggered send definition.</li>
<li><strong>Transactional Send journeys</strong> (Journey Builder, via the Transactional Messaging API): the newer, recommended way to send high-priority, real-time transactional email with tracking in Journey Builder.</li>
<li><strong>Single Send journeys</strong>: a quick one-message send built in Journey Builder.</li>
</ul>

<h2>5. Interactive and AI content</h2>
<ul>
<li><strong>Interactive Email Form</strong> block: recipients submit a form (rating, survey) inside the email in supported clients. Others get a fallback. Responses land in a data extension.</li>
<li><strong>Einstein Content Selection</strong>: picks the best asset (image or offer) for each subscriber <em>at open time</em> from a pool, based on their engagement and attributes.</li>
<li><strong>Einstein Recommendations</strong>: personalized product or content recommendations in email.</li>
</ul>

<h2>6. Organizing and managing content</h2>
<ul>
<li>Folder structure by campaign, brand, or type. Consistent naming conventions. Tags for search.</li>
<li>Templates with locked areas enforce brand consistency across many creators.</li>
<li>Shared Content folders share assets across BUs. Folder permissions control who can edit.</li>
<li>Reusable blocks and code snippets mean one change updates every place they're referenced.</li>
</ul>
<div class="callout trap"><strong>Exam traps</strong><ul>
<li>Content Detective checks spam <em>words</em>. It doesn't check rendering (Inbox Preview) or required links (Validation).</li>
<li>"Show different images to different segments in one email" = Dynamic Content, not separate emails.</li>
<li>Transactional classification doesn't remove CAN-SPAM's ban on misleading headers, and doesn't allow promotional content.</li>
<li>Changing a triggered send's email needs pause → publish → start.</li>
<li>The Delivery Profile controls the header and footer and the IP. The Sender Profile controls From name and email.</li>
</ul></div>`
},
/* ------------------------------------------------------------------ */
{ id: 'd3', d: 3, title: 'Lesson 4: Marketing Automation', mins: 60,
  summary: 'The 26% domain. When to use Automation Studio vs Journey Builder vs a simple send, Automation Studio starting sources and activities, Journey Builder entry sources, settings, activities, splits, goals and exit criteria, and troubleshooting.',
  objectives: ['Recommend the right automation solution for a scenario.', 'Design an Automation Studio workflow (starting source, steps, activities).', 'Design a Journey Builder journey (entry, settings, activities, splits, goals, exits).', 'Diagnose common automation and journey problems.'],
  html: `
<h2>1. Choosing the solution</h2>
<div class="table-wrap"><table><thead><tr><th></th><th>Automation Studio</th><th>Journey Builder</th></tr></thead><tbody>
<tr><td>Thinks in</td><td>Batches of data and tasks</td><td>Individual contacts moving along a path</td></tr>
<tr><td>Triggered by</td><td>A schedule or a file landing on the FTP</td><td>Entry events: DE schedule, API event, Salesforce record change, form submission</td></tr>
<tr><td>Best for</td><td>Imports, SQL, segmentation, extracts, file transfers, scheduled batch sends</td><td>Multi-step, real-time, personalized, cross-channel lifecycle programs with waits and branches</td></tr>
<tr><td>Reacts to behavior</td><td>No (unless you build queries for it)</td><td>Yes: engagement splits, decision splits, goals, exit criteria</td></tr>
<tr><td>Typical example</td><td>Every night at 2 AM import CRM file, rebuild segments, send daily digest</td><td>Welcome series: email 1, wait 3 days, branch on click, SMS for non-openers</td></tr></tbody></table></div>
<p>They work together: an automation often <strong>prepares the data and then feeds a journey</strong>, through a DE entry source scheduled by the automation or a Journey Builder entry-event activity.</p>
<p>Simple one-off batch email: an Email Studio / Content Builder send or a Single Send journey. Real-time one-to-one transactional email: a Transactional Send journey or a triggered send.</p>

<h2>2. Automation Studio</h2>
<h3>Anatomy</h3>
<ul>
<li><strong>Starting source</strong>: <strong>Schedule</strong> (once, hourly, daily, weekly, monthly, with time zone and end) or <strong>File Drop</strong> (runs when a file matching a name pattern arrives in an Enhanced FTP folder). Any automation can also be <strong>Run Once</strong> manually, which is useful for testing.</li>
<li><strong>Steps</strong> run in order. <strong>Activities in the same step run in parallel</strong>, so put dependent activities in later steps.</li>
<li>Configure <strong>notifications</strong> to email someone on errors or completion. Automations are <em>active</em> or <em>paused</em>.</li>
</ul>
<h3>Activities</h3>
<div class="table-wrap"><table><thead><tr><th>Activity</th><th>Does</th></tr></thead><tbody>
<tr><td><strong>Import File</strong></td><td>Loads a file from the FTP into a DE or list (Add, Update, Add and Update, Overwrite)</td></tr>
<tr><td><strong>SQL Query</strong></td><td>Runs a SELECT into a target DE: Append, Update (needs PK), Overwrite. Can read data views. Times out after 30 minutes.</td></tr>
<tr><td><strong>Filter</strong></td><td>Applies a saved filter definition to refresh a filtered DE or group</td></tr>
<tr><td><strong>Data Extract</strong></td><td>Creates a file: DE extract, tracking extract, convert or zip files</td></tr>
<tr><td><strong>File Transfer</strong></td><td>Moves files between Marketing Cloud's secure file location and the FTP; unzips and decrypts incoming files</td></tr>
<tr><td><strong>Send Email</strong></td><td>Sends an email (user-initiated send) to lists or DEs</td></tr>
<tr><td><strong>Script</strong></td><td>Runs server-side JavaScript</td></tr>
<tr><td><strong>Verification</strong></td><td>Checks a DE's row count against a rule (for example zero rows or over 1M) and stops the automation and/or sends a notification</td></tr>
<tr><td><strong>Wait</strong></td><td>Pauses between steps</td></tr>
<tr><td><strong>Refresh Group</strong></td><td>Refreshes a list-based filtered group</td></tr>
<tr><td><strong>Journey Builder entry event / Fire Event</strong></td><td>Injects records into a journey</td></tr></tbody></table></div>
<h3>Patterns to recognize</h3>
<ol>
<li><strong>Daily CRM file</strong>: File Drop → File Transfer (unzip/decrypt) → Import File → SQL Query (segment) → Verification → Send Email (or a journey picks up the DE).</li>
<li><strong>Nightly re-segmentation</strong>: Schedule → SQL Query activities (step 1, in parallel) → Filter → Journey entry.</li>
<li><strong>Engagement export to the data warehouse</strong>: Schedule → SQL on <code>_Open</code> / <code>_Click</code> → Data Extract → File Transfer to the FTP.</li>
</ol>
<h3>Troubleshooting automations</h3>
<ul>
<li>A step depends on another activity's output but sits in the <em>same</em> step: they race. Move it to a later step.</li>
<li>Import fails: data type mismatch, duplicate primary keys, file name doesn't match the File Drop pattern, file still zipped.</li>
<li>SQL fails: syntax error, target DE missing fields, data too long for a field, timeout.</li>
<li>An empty file sent an empty email, or the wrong audience: add a <strong>Verification</strong> activity.</li>
</ul>

<h2>3. Journey Builder</h2>
<h3>Journey types</h3>
<ul>
<li><strong>Multi-Step Journey</strong>: the full canvas with entry, activities, waits, and splits.</li>
<li><strong>Single Send Journey</strong>: one email, SMS, or push to an audience, quickly.</li>
<li><strong>Transactional Send Journey</strong>: API-triggered, immediate transactional email.</li>
</ul>
<h3>Entry sources (one per journey)</h3>
<ul>
<li><strong>Data Extension</strong>: contacts in a DE enter on a schedule (run once, recurring, or when an automation runs). You can choose to evaluate only new records. Filters can narrow who enters.</li>
<li><strong>API Event</strong>: your website or app calls the API when something happens (cart abandoned, account created).</li>
<li><strong>Salesforce Data</strong>: a Sales or Service Cloud record is created or updated (via Marketing Cloud Connect), for example a Case is closed or a Lead is created.</li>
<li><strong>CloudPages</strong>: a Smart Capture form submission.</li>
<li><strong>Audience</strong> and <strong>Events</strong> (custom events, Google Analytics 360) also exist.</li>
</ul>
<h3>Journey settings</h3>
<ul>
<li><strong>Contact entry mode</strong>: <em>No re-entry</em> (once ever), <em>Re-entry anytime</em> (can be in the journey multiple times at once), <em>Re-entry only after exiting</em> (one active instance at a time).</li>
<li><strong>Default email address</strong> attribute used for sends. <strong>Contact evaluation</strong> controls how DE entries are re-evaluated.</li>
<li><strong>Goal</strong>: the success condition (for example "Purchased = true"), with a target. Optionally <strong>exit contacts when they meet the goal</strong>. Goal performance shows in analytics.</li>
<li><strong>Exit criteria</strong>: a condition that removes contacts (for example they bought already, or they unsubscribed). Contacts are checked against it after each wait activity.</li>
</ul>
<h3>Activities</h3>
<div class="table-wrap"><table><thead><tr><th>Category</th><th>Activities</th></tr></thead><tbody>
<tr><td>Messages</td><td>Email, SMS, push, in-app, and others</td></tr>
<tr><td>Flow control: waits</td><td><strong>Wait by Duration</strong> (3 days), <strong>Wait Until Date</strong> (Dec 20), <strong>Wait by Attribute</strong> (2 days before RenewalDate), <strong>Wait Until Event</strong> (until an API event or the timeout)</td></tr>
<tr><td>Flow control: splits</td><td><strong>Decision Split</strong> (by attribute or contact data, evaluated top-down, with a remainder path), <strong>Engagement Split</strong> (opened / clicked / bounced a previous email, placed after that email with a wait between), <strong>Random Split</strong> (by %), <strong>Path Optimizer</strong> (test up to 10 paths and pick a winner by open rate, click rate, or lowest unsubscribe rate, or manually; optional holdback), <strong>Join</strong> (merge paths)</td></tr>
<tr><td>Einstein</td><td><strong>Einstein STO</strong> (place right before the message), <strong>Einstein Scoring Split</strong> (persona or likelihood), <strong>Engagement Frequency Split</strong> (Saturated / On Target / Undersaturated)</td></tr>
<tr><td>Customer updates</td><td><strong>Update Contact</strong>: write a value to a DE (for example JourneyStatus = "Completed welcome")</td></tr>
<tr><td>Sales &amp; Service Cloud</td><td>Create or update objects: Lead, Contact, Task, Case, Campaign Member, Convert Lead</td></tr></tbody></table></div>
<h3>Building, testing, changing</h3>
<ul>
<li><strong>Validate</strong> (configuration errors) → <strong>Test</strong> (run test contacts through to check paths and messages) → <strong>Activate</strong>.</li>
<li>An active journey can't be edited directly. Create a <strong>new version</strong>. Contacts already in a version finish on it, and new contacts enter the new one.</li>
<li><strong>Stop</strong> ends the version and ejects everyone. <strong>Pause</strong> holds contacts in place temporarily so you can fix something.</li>
<li><strong>Journey analytics</strong>: entries, sends, opens, clicks, unsubscribes per message, and goal performance.</li>
</ul>
<h3>Patterns to recognize</h3>
<ul>
<li><strong>Welcome</strong>: Smart Capture or DE entry → email 1 → wait 2 days → engagement split (clicked?) → yes: product email, no: reminder → goal: first purchase.</li>
<li><strong>Abandoned cart</strong>: API Event entry → wait 1 hour → decision split (purchased?) → email with cart contents → exit criteria: order placed. Re-entry anytime, so they can abandon again.</li>
<li><strong>Birthday</strong>: recurring daily DE entry filtered to today's birthdays, or Wait by Attribute on BirthDate.</li>
<li><strong>Win-back</strong>: DE of contacts inactive for 90 days → offer → engagement split → non-engagers flagged with Update Contact for the sunset policy.</li>
<li><strong>Service follow-up</strong>: Salesforce Data entry when a Case closes → survey email → create Task for the rep if the score is low.</li>
</ul>
<h3>Troubleshooting journeys</h3>
<ul>
<li><strong>Contact didn't enter</strong>: journey not active, entry filter excluded them, re-entry setting blocked them, DE entry set to "new records only," or the entry schedule hasn't run.</li>
<li><strong>Entered but no email</strong>: unsubscribed (commercial), held, on an auto-suppression or exclusion list, no or invalid email address, or exited via exit criteria or goal.</li>
<li><strong>Wrong branch</strong>: decision split criteria order (top-down), attribute not linked in Data Designer, data not updated when the split evaluated.</li>
<li><strong>Engagement split always "no"</strong>: no wait between the email and the split, so they had no time to open.</li>
</ul>
<div class="callout trap"><strong>Exam traps</strong><ul>
<li>One entry source per journey. To combine sources, consolidate into one DE first (Automation Studio).</li>
<li>Engagement split = behavior on a <em>previous email</em>. Decision split = <em>data</em>.</li>
<li>Path Optimizer ≠ Random Split. Path Optimizer picks a winner, and Random Split just divides traffic.</li>
<li>Activities in the same Automation Studio step run simultaneously.</li>
<li>Goal ≠ exit criteria. A goal measures success, and exit criteria pull people out.</li>
<li>Editing a running journey means a new version.</li>
</ul></div>`
},
/* ------------------------------------------------------------------ */
{ id: 'd5', d: 5, title: 'Lesson 5: Insights & Analytics', mins: 40,
  summary: 'What each email metric means and how it is calculated, where to find tracking (Email Studio, Journey analytics, Reports, Intelligence Reports, data views), a repeatable analysis method, ad hoc vs scheduled reporting, and which Einstein product answers which question.',
  objectives: ['Define and calculate the core email metrics.', 'Diagnose campaign problems from the metrics.', 'Choose between ad hoc and automated reporting tools.', 'Recommend the right Einstein product for an analysis need.'],
  html: `
<h2>1. The metrics</h2>
<div class="table-wrap"><table><thead><tr><th>Metric</th><th>Meaning</th><th>Formula</th></tr></thead><tbody>
<tr><td>Sends</td><td>Emails Marketing Cloud attempted to send</td><td>—</td></tr>
<tr><td>Delivered / delivery rate</td><td>Accepted by the receiving server (not necessarily the inbox)</td><td>(Sends − Bounces) ÷ Sends</td></tr>
<tr><td>Bounce rate</td><td>Rejected: hard, soft, block, technical</td><td>Bounces ÷ Sends</td></tr>
<tr><td>Open rate</td><td>Unique openers (image pixel loaded)</td><td>Unique opens ÷ Delivered</td></tr>
<tr><td>Click-through rate (CTR)</td><td>Unique clickers</td><td>Unique clicks ÷ Delivered</td></tr>
<tr><td>Click-to-open rate (CTOR)</td><td>How compelling the <em>content</em> was for people who opened</td><td>Unique clicks ÷ Unique opens</td></tr>
<tr><td>Unsubscribe rate</td><td>Opt-outs from this send</td><td>Unsubscribes ÷ Delivered</td></tr>
<tr><td>Complaint rate</td><td>"This is spam" reports (through feedback loops)</td><td>Complaints ÷ Delivered</td></tr>
<tr><td>Conversions</td><td>Desired action after the click (purchase, signup)</td><td>Conversions ÷ Delivered (or ÷ clicks)</td></tr>
<tr><td>Forwards</td><td>Forward-to-a-friend uses</td><td>—</td></tr></tbody></table></div>
<ul>
<li><strong>Unique</strong> counts each person once. <strong>Total</strong> counts every open or click (one person opening 5 times = 5 total).</li>
<li><strong>Apple Mail Privacy Protection</strong> pre-loads images, which inflates opens. Use clicks, conversions, and CTOR to judge performance and test winners.</li>
</ul>

<h2>2. Where the data lives</h2>
<div class="table-wrap"><table><thead><tr><th>Tool</th><th>Use it for</th></tr></thead><tbody>
<tr><td><strong>Email Studio Tracking</strong></td><td>Per-send results: overview, opens, clicks by link (which links worked), bounces by type, unsubscribes, forwards</td></tr>
<tr><td><strong>Journey analytics</strong></td><td>Journey-level and message-level performance, goal attainment, contacts in each path</td></tr>
<tr><td><strong>Reports</strong> (Analytics Builder)</td><td>Standard reports (account send summaries, email performance over time or by domain, journey message performance, subscriber engagement). Run on demand <em>or schedule</em> delivery by email or FTP.</td></tr>
<tr><td><strong>Intelligence Reports for Engagement</strong> (formerly Datorama Reports)</td><td>Dashboards plus <strong>ad hoc pivot-table exploration</strong> across emails, journeys, and channels. Save, share, and schedule reports. About 2 years of data.</td></tr>
<tr><td><strong>Data views + SQL</strong></td><td>Custom analysis of raw tracking (about 6 months): for example everyone who clicked but didn't buy</td></tr>
<tr><td><strong>Tracking extract</strong> (Data Extract activity)</td><td>Export raw tracking files to the FTP for a data warehouse or BI tool</td></tr></tbody></table></div>
<p><strong>Ad hoc vs automated</strong>: ad hoc means open Tracking, run a report, or pivot in Intelligence Reports now. Automated means schedule a report delivery, schedule an Intelligence Report, or run a scheduled automation (SQL → Data Extract → File Transfer).</p>

<h2>3. A repeatable way to analyze a campaign</h2>
<ol>
<li><strong>Define the goal and KPI</strong> before sending: clicks for content, conversions for sales, goal completion for a journey.</li>
<li><strong>Check delivery</strong>: bounce rate and type, especially by domain. A block bounce spike at one ISP points to a reputation problem.</li>
<li><strong>Check attention</strong>: open rate, which reflects from name, subject line, preheader, send time, and inbox placement.</li>
<li><strong>Check content</strong>: CTR, CTOR, and clicks by link. Which offers and CTAs worked?</li>
<li><strong>Check outcome</strong>: conversions, journey goal attainment.</li>
<li><strong>Check health</strong>: unsubscribes and complaints, which reflect relevance, frequency, and consent.</li>
<li><strong>Compare</strong>: segments, A/B variants, Path Optimizer paths, previous sends.</li>
<li><strong>Act and report</strong>: change one thing, retest, and share results (scheduled reports).</li>
</ol>
<div class="table-wrap"><table><thead><tr><th>Symptom</th><th>Likely cause</th><th>Try</th></tr></thead><tbody>
<tr><td>High bounces, mostly hard</td><td>Old or purchased or typo'd data</td><td>List hygiene, double opt-in, check the data source</td></tr>
<tr><td>Block bounces at one domain</td><td>Reputation with that provider</td><td>Check authentication and complaints, slow volume, send to engaged contacts</td></tr>
<tr><td>Normal delivery, sudden open drop</td><td>Spam-folder placement or a weak subject line</td><td>Deliverability review, subject and preheader tests</td></tr>
<tr><td>Good opens, poor clicks (low CTOR)</td><td>Content or CTA not compelling, or not relevant</td><td>Content and CTA tests, dynamic content, clearer offer</td></tr>
<tr><td>High unsubscribes</td><td>Too frequent or irrelevant</td><td>Preference center, Einstein Engagement Frequency, segmentation</td></tr>
<tr><td>Complaints rising</td><td>Consent or recognition problems</td><td>Recognizable From name, check acquisition sources, easier unsubscribe</td></tr></tbody></table></div>

<h2>4. Einstein for analysis and optimization</h2>
<div class="table-wrap"><table><thead><tr><th>Question</th><th>Einstein product</th></tr></thead><tbody>
<tr><td>"Alert me when a send or journey performs unusually, and say why"</td><td><strong>Einstein Messaging Insights</strong>: anomaly detection on email sends and journeys, with likely contributing factors</td></tr>
<tr><td>"Who is likely to open, click, stay subscribed? What's our audience mix?"</td><td><strong>Einstein Engagement Scoring</strong>: per-contact likelihood scores; personas <em>Loyalists</em> (high open, high click), <em>Window Shoppers</em> (high open, low click), <em>Selective Subscribers</em> (low open, high click), <em>Winbacks / Dormant</em> (low both); dashboard plus the Einstein_MC_Predictive_Scores DE; Scoring Split in journeys</td></tr>
<tr><td>"Are we emailing people too much or too little?"</td><td><strong>Einstein Engagement Frequency</strong>: Saturated / On Target / Undersaturated; dashboard plus Frequency Split</td></tr>
<tr><td>"When should each person get the email?"</td><td><strong>Einstein Send Time Optimization</strong>: 90 days of engagement data; best hour in the next 24 hours or the next week; place the STO activity before the message</td></tr>
<tr><td>"What subject-line language drives engagement?"</td><td><strong>Einstein Copy Insights</strong>: analyzes subject lines from about 90 days of sends</td></tr>
<tr><td>"Which image or offer works best for each person?"</td><td><strong>Einstein Content Selection</strong> (at open time) and <strong>Einstein Recommendations</strong> (products)</td></tr></tbody></table></div>
<div class="callout trap"><strong>Exam traps</strong><ul>
<li>CTR uses <em>delivered</em> in the denominator. CTOR uses <em>unique opens</em>.</li>
<li>Delivered ≠ inbox. Low opens with fine delivery suggests the spam folder.</li>
<li>Data views keep about 6 months. Intelligence Reports reach further back.</li>
<li>Messaging Insights <em>monitors and alerts</em>. Engagement Scoring <em>predicts per person</em>. Don't swap them.</li>
<li>Apple Mail Privacy Protection makes opens unreliable for picking test winners. Prefer clicks.</li>
</ul></div>`
}
];
