# Friday Sessions — Product and Classroom Architecture

## 1. Product definition

Friday Sessions is a small, facilitator-led learning community built around one new lesson or discussion each Friday. It is not a physics course, a school replacement, or a credential platform.

The subject can change from week to week:
- Natural sciences: physics, astronomy, biology, chemistry, earth science
- Computing and technology: programming, AI, cybersecurity, digital literacy
- Mathematics and reasoning: mathematical foundations, logic, statistics, critical thinking
- Humanities and society: history, philosophy, culture, economics and current ideas
- Practical knowledge and life skills: communication, media literacy, personal finance concepts, decision-making and everyday problem-solving

Science is the facilitator's strongest subject and should remain a natural centre of gravity, but the platform must not assume that every Friday is science.

The product promise is simple: at the end of a session, a learner should be able to explain at least one thing they did not confidently understand before.

## 2. Learning model

Use a flexible three-level hierarchy:

**Series → Friday Session → Learning Blocks**

- A **Series** is an optional collection of related sessions, such as Foundations of Physics or Exploring the Night Sky. A session can also stand alone.
- A **Friday Session** is the primary teaching unit. It has a subject, topic, audience level, learning outcomes, planned duration, facilitator notes, learner resources and a publish state.
- **Learning Blocks** are reusable components that make up the session. Blocks are selected to fit the topic rather than forcing every topic into the same lesson template.

Avoid calling every collection a course. A single session about black holes should not require learners to enrol in a 16-week astrophysics course.

### Suggested lesson rhythm

A 60-minute live session is a useful default, not a hard rule.

1. **Hook (3–5 min):** a surprising question, image, short demonstration or misconception.
2. **Orient (3–5 min):** what we are investigating, why it matters and what learners should be able to explain.
3. **Explore (10–15 min):** clear explanation, analogy, diagram, story or short media.
4. **Experience (10–15 min):** experiment, interactive model, simulation, demonstration or guided observation.
5. **Reason (10 min):** worked example, prediction, calculation, source comparison or group problem.
6. **Retrieve (5 min):** short knowledge check or learner explanation in their own words.
7. **Connect (5 min):** reflection, real-world connection and an optional after-class curiosity task.

The facilitator can change this rhythm. A discussion-led philosophy or life-skills session may use no 3D simulation at all.

## 3. What we learned from real learning environments

These are reference patterns, not templates to copy pixel for pixel.

### MIT OpenCourseWare

MIT course pages expose academic structure clearly: syllabus, calendar, lecture notes, video lectures, assignments and exams. Its Quantum Physics I page makes the resource types and course information easy to locate. Some MIT course syllabi describe an individual lecture as a combination of classroom video, lecture notes, conceptual clicker questions, textbook reading and related problems with solutions.

**Borrow:** a visible session outline, clear learning resources, strong worked examples, conceptual questions and optional deeper reading. Keep the content academically grounded without importing a university workload into a casual one-hour group session.

References:
- https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/
- https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/pages/syllabus/
- https://ocw.mit.edu/pages/get-started/

### edX

The edX learner experience separates the main courseware from course information, discussion, progress and the table of contents. Lessons are made of navigable units, and learners can review practice activities and progress independently.

**Borrow:** distinguish the actual classroom from the course overview, keep lesson navigation discoverable, make practice low-pressure, and provide a separate progress/history area. Our progress should encourage revisiting, not create grades or competition.

References:
- https://business-support.edx.org/hc/en-us/articles/14112926380311-Video-the-edX-Learning-Experience
- https://support.edx.org/hc/en-us/articles/360013426573-What-are-the-differences-between-audit-free-and-verified-paid-courses
- https://docs.openedx.org/en/latest/educators/how-tos/course_development/add_pages.html

### Harvard Online

Harvard Online describes modules composed of faculty videos, simulations, reflections and quizzes, with social learning and peer conversation as part of the experience.

**Borrow:** varied learning modes, reflection and discussion. A good class is not a long wall of text plus a quiz at the end.

References:
- https://harvardonline.harvard.edu/lxp-course-policies
- https://harvardonline.harvard.edu/faq

### Stanford Continuing Studies

Stanford's online teaching model describes scheduled live sessions where instructors present, use slides, invite questions and facilitate discussion. The course website can then hold announcements, readings, handouts, assignments and discussion threads.

**Borrow:** Friday's live call is the social centre of the experience; the website prepares learners before the call and gives them a useful place to revisit material afterwards.

Reference:
- https://continuingstudies.stanford.edu/policies/course-locations

### Open edX content architecture

Open edX structures a course as sections, subsections, units and components. That hierarchy is useful for understanding how a long course can be assembled from smaller lesson parts.

**Borrow:** reusable content blocks and a clear outline. Adapt the model to Series → Friday Session → Learning Blocks because our central unit is one flexible weekly session, not a semester course.

References:
- https://docs.openedx.org/en/latest/educators/references/course_content_development.html
- https://docs.openedx.org/en/latest/educators/how-tos/course_development/add_pages.html
- https://docs.openedx.org/en/latest/educators/concepts/accessibility/design_for_mobile.html

## 4. Product areas

### Learner-facing website

- **This Friday:** the next published session, its subject, date/time when confirmed, learning outcomes and preparation notes.
- **The classroom:** a focused session view with lesson navigation, content blocks, interactive activities and references.
- **Session library:** past sessions searchable and filterable by subject, tag, date and series.
- **My learning:** lightweight history, saved sessions and completion state. Do not require an account just to open a WhatsApp link.
- **About Friday Sessions:** explains the idea and how the weekly class works.

### Facilitator Studio

A separate, authenticated area for the facilitator. It is a small publishing system, not a second website.

- Create a session from scratch or duplicate a previous session.
- Choose a subject, topic, tags, audience level and expected duration.
- Add, remove, reorder and configure learning blocks.
- Attach images, diagrams, videos, PDFs and links.
- Select an interactive tool, such as a Three.js simulation, graph, timeline, map or code playground.
- Add facilitator-only notes, answers, timings and discussion prompts.
- Preview the learner experience on desktop and mobile.
- Save as draft, schedule, publish, unpublish or archive.
- Mark one published session as the homepage feature. Publishing a new session updates the learner-facing homepage automatically.

### Optional live classroom mode

A future presenter view can let the facilitator advance the active block during the WhatsApp call. Learners who open the matching session can follow the same activity. This should be an optional enhancement; the session must remain useful when viewed independently or when synchronization is unavailable.

## 5. Content block library

The authoring system should support a small, typed set of blocks. Do not build one bespoke page for every subject.

- **Rich explanation:** headings, paragraphs, lists, inline emphasis and formulas.
- **Key concept:** a concise definition, misconception or takeaway.
- **Worked example:** problem statement, progressive steps, final result and explanation.
- **Image or diagram:** caption, attribution and accessible description.
- **Video or audio:** player, transcript/captions and source.
- **Interactive model:** a registered activity such as a Three.js motion lab, planetary orbit model, wave interference visualizer or electric field model.
- **Guided experiment:** question, variables, prediction, procedure, observation and explanation.
- **Knowledge check:** single/multiple choice, numeric response, ordering or short answer with feedback.
- **Reflection:** open prompt to consider or discuss, with optional response capture.
- **Discussion prompt:** a question designed for the WhatsApp conversation or live call.
- **Resource list:** further reading, source material, tools and downloads.
- **Timeline or comparison:** structured historical or conceptual visual.
- **Code playground:** runnable or editable code, sandboxed and only enabled where appropriate.
- **Map or data visualization:** used when the topic genuinely benefits from spatial or quantitative views.

Every block should include a stable ID, a block type, a title or accessible label where appropriate, typed content and optional facilitator-only metadata. Blocks should be independently previewable and reorderable.

## 6. Topic adaptation

Use a subject configuration layer rather than separate products.

A session's subject configuration may control:
- accent token and optional illustration/visual motif
- metadata label and subject icon
- which interactive tools appear in the block picker
- recommended block presets
- related sessions and optional series
- references and resource suggestions

The layout, typography, navigation, accessibility and interaction patterns should remain consistent. A quantum physics session can use an indigo accent and probability visualizer; a history session can use a timeline; a personal finance session can use a budget calculator. Do not change the entire interface every week.

## 7. Content schema

A session should have the following core fields:

- id, slug, title, subtitle
- subject, tags, optional series_id
- summary and facilitator introduction
- learning_outcomes[]
- audience_level: open, beginner, intermediate or advanced
- duration_minutes
- scheduled_for (optional until confirmed)
- status: draft, scheduled, published or archived
- featured_image and theme_key
- blocks[]
- facilitator_notes (not visible to learners)
- resources[] with title, URL, source type, attribution and optional license
- created_at, updated_at, published_at

A block is stored as a typed JSON object. Unknown block types must fail safely with a visible unsupported-block fallback rather than breaking the whole session.

## 8. Platform and data architecture

Recommended direction:

- **Frontend:** Next.js App Router, React, TypeScript.
- **Interaction:** Three.js for true 3D; CSS/SVG/Canvas for simpler diagrams and graphs. Load heavy visualizations only when their block is reached.
- **Content and authentication:** Supabase Postgres and Supabase Auth for facilitator access. Use Supabase Storage for uploaded assets.
- **Live synchronization (later):** Supabase Realtime for the presenter pointer/current block.
- **Public delivery:** published session content is readable without login; only the facilitator can create or publish content.
- **Learner progress:** start with browser-local progress and saved sessions. Add optional learner accounts only if cross-device progress becomes important.
- **Deployment:** Vercel.

Keep content access behind a repository/service layer so the current static prototype can be used before Supabase is configured. The Studio should clearly show when it is working in local preview mode versus connected publishing mode. Never pretend a local browser save has published content to the live site.

### Suggested data entities

- `sessions`: primary session record and publication metadata.
- `series`: optional named collections.
- `session_assets`: uploaded asset metadata and attribution.
- `learner_progress`: optional session/block completion for identified learners; local-first initially.
- `live_room_state`: optional facilitator-controlled active block and presentation state.

Store block content in a validated JSONB array on the session initially. Normalize only when a real query or reuse requirement justifies it.

## 9. Accessibility, mobile and performance

Most learners will probably open a link from WhatsApp, often on a phone. Mobile is a first-class use case, not a compressed desktop afterthought.

- Keep labels short and specific.
- Use readable body text, clear contrast, keyboard navigation and visible focus.
- Respect reduced-motion preferences.
- Provide a non-3D explanation or diagram alongside every essential 3D activity.
- Lazy-load WebGL and provide a graceful fallback when WebGL is unsupported or the device is constrained.
- Do not put important learning content inside an unresponsive iframe.
- Include captions/transcripts for video and descriptive alt text for diagrams.
- Save progress without forcing account creation.

## 10. 2027 programme philosophy

The target is a year of accumulated curiosity and usable knowledge, not 52 compulsory modules. Plan a broad annual calendar, then allow standalone topics to be inserted naturally.

A sensible planning pattern is:
- publish one primary Friday session each week when feasible;
- keep occasional buffer, recap or open-discussion Fridays;
- use short optional follow-up challenges between calls;
- mix foundational science with astronomy, computing and broader practical topics;
- revisit major ideas from different angles so learners retain and connect them;
- keep a record of what was actually taught, not just what was planned.

The year-end success measure is not a certificate or test score. It is whether learners can confidently explain concepts, ask better questions, and connect ideas to real situations.

## 11. Build phases

1. **Foundation:** commit the existing prototype, define session/content types and establish the portfolio-derived design system.
2. **Learner experience:** build the responsive overview, session library, classroom template and reusable block renderer.
3. **Interactive toolkit:** keep the motion lab and add visualizations only where they improve understanding.
4. **Facilitator Studio:** secure sign-in, session editor, block composer, preview and publish workflow.
5. **Persistence:** connect Supabase and make published sessions update the learner website.
6. **Live mode:** optionally synchronize the active block during Friday calls.
7. **2027 operation:** prepare and publish sessions weekly; improve the platform from actual learner feedback.

