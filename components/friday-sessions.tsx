"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { howDoWeKnow } from "@/content/sessions/how-do-we-know";
import { topicAreas } from "@/content/topic-areas";
import type { FridaySession, LearningBlock } from "@/lib/session-types";

const MotionLab = dynamic(() => import("@/components/three-motion-lab"), {
  ssr: false,
  loading: () => <div className="visual-loading">Preparing the experiment</div>
});

type View = "overview" | "classroom" | "library";

function useSessionCompletion(sessionId: string) {
  const storageKey = `friday-session-${sessionId}`;

  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener("storage", onChange);
    window.addEventListener("friday-session-progress", onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener("friday-session-progress", onChange);
    };
  }, []);

  const getSnapshot = useCallback(
    () => window.localStorage.getItem(storageKey) === "complete",
    [storageKey],
  );
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export default function FridaySessions() {
  const [view, setView] = useState<View>("overview");
  const completed = useSessionCompletion(howDoWeKnow.id);

  const openView = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finishSession = () => {
    window.localStorage.setItem(`friday-session-${howDoWeKnow.id}`, "complete");
    window.dispatchEvent(new Event("friday-session-progress"));
  };

  return (
    <div className="learning-site">
      <SiteHeader view={view} openView={openView} />
      {view === "overview" && <Overview openView={openView} completed={completed} />}
      {view === "library" && <Library openView={openView} />}
      {view === "classroom" && <Classroom session={howDoWeKnow} completed={completed} finishSession={finishSession} openView={openView} />}
      <SiteFooter openView={openView} />
    </div>
  );
}

function SiteHeader({ view, openView }: { view: View; openView: (view: View) => void }) {
  return (
    <header className="site-header">
      <button className="site-brand" type="button" onClick={() => openView("overview")} aria-label="Friday Sessions home">
        <span className="brand-seal"><i /><i /><i /></span>
        <span className="brand-copy"><b>FRIDAY SESSIONS</b><small>THE LEARNING ROOM</small></span>
      </button>
      <nav className="site-navigation" aria-label="Main navigation">
        <button className={view === "overview" ? "nav-pill active" : "nav-pill"} type="button" onClick={() => openView("overview")}>Overview</button>
        <button className={view === "library" ? "nav-pill active" : "nav-pill"} type="button" onClick={() => openView("library")}>Session library</button>
        <button className="nav-pill" type="button" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>How it works</button>
      </nav>
      <button className="button button-primary header-action" type="button" onClick={() => openView("classroom")}>Open classroom</button>
    </header>
  );
}

function Overview({ openView, completed }: { openView: (view: View) => void; completed: boolean }) {
  return (
    <main className="page-wrap">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A WEEKLY LEARNING CLUB</div>
          <h1>Learn something <em>new.</em><br />Every Friday.</h1>
          <p className="hero-description">One hour together. A fresh idea to take away. Science is our starting point, but curiosity can take us anywhere.</p>
          <div className="hero-actions">
            <button className="button button-primary" type="button" onClick={() => openView("classroom")}>See this week&apos;s session</button>
            <button className="button button-quiet" type="button" onClick={() => openView("library")}>Explore the library</button>
          </div>
          <div className="hero-meta">
            <span>Live online sessions</span><i /> <span>Open to the curious</span><i /> <span>Usually 60 minutes</span>
          </div>
        </div>

        <div className="hero-illustration" aria-label="Field-note graphic about asking questions and examining evidence">
          <div className="illustration-topline"><span>FIELD NOTE / 001</span><span>THE HABIT OF CURIOSITY</span></div>
          <div className="field-art-main">
            <div className="field-question">WHY<span>?</span></div>
            <div className="field-art-side">
              <div className="field-art-measurement">01 / METHOD</div>
              <div className="field-art-rule" />
              <div className="field-art-copy">OBSERVE<br />MEASURE<br />EXPLAIN</div>
            </div>
          </div>
          <div className="illustration-caption">
            <span>START HERE</span><b>Start with a question.<br /><em>Leave with an idea.</em></b>
          </div>
          <div className="illustration-coordinate">A PRACTICE IN UNDERSTANDING</div>
        </div>
      </section>

      <section className="featured-session journal-panel">
        <div className="featured-copy">
          <div className="section-kicker"><span>UP FIRST</span><span className="kicker-divider" /> <span>SESSION {howDoWeKnow.number} / {howDoWeKnow.subject.toUpperCase()}</span></div>
          <h2>{howDoWeKnow.title}</h2>
          <p className="featured-subtitle">{howDoWeKnow.subtitle}</p>
          <p className="featured-description">{howDoWeKnow.summary}</p>
          <div className="session-tags">
            <span>{howDoWeKnow.durationMinutes} minutes</span><span>{howDoWeKnow.audienceLevel}</span><span>{howDoWeKnow.series}</span>
          </div>
          <div className="featured-actions">
            <button className="button button-primary" type="button" onClick={() => openView("classroom")}>{completed ? "Revisit the session" : "Enter the classroom"}</button>
            {completed && <span className="completion-note">Session completed</span>}
          </div>
        </div>
        <div className="measurement-art">
          <div className="measurement-art-top"><span>MEASUREMENT STUDY</span><span>001.01</span></div>
          <div className="measurement-value">1.20<span>m</span></div>
          <div className="measurement-rule"><div className="rule-line" />{Array.from({ length: 21 }, (_, index) => <i key={index} className={index % 5 === 0 ? "major" : ""} />)}</div>
          <div className="measurement-labels"><span>0</span><span>0.5</span><span>1.0</span><span>1.5 m</span></div>
          <div className="measurement-note"><span className="note-mark">A</span><span>Every measurement tells a story.<br /><b>Learn to read it.</b></span></div>
          <div className="measurement-art-bottom"><span>PHYSICS / FOUNDATIONS</span><span>OPEN SESSION</span></div>
        </div>
      </section>

      <section className="topic-section">
        <div className="section-heading-row">
          <div><div className="eyebrow">A WIDE FIELD OF VIEW</div><h2>Curiosity has <em>many directions.</em></h2></div>
          <p>Not everything needs to fit inside a single subject. Every Friday can begin somewhere different.</p>
        </div>
        <div className="topic-grid">
          {topicAreas.map((area, index) => (
            <article className={`topic-card tone-${area.tone}`} key={area.name}>
              <div className="topic-card-top"><span>0{index + 1}</span><span className="topic-mark">{area.tone === "space" ? "ORBIT" : area.tone === "technology" ? "SYSTEMS" : area.tone === "ideas" ? "REASON" : area.tone === "everyday" ? "LIFE" : "NATURE"}</span></div>
              <h3>{area.name}</h3>
              <p>{area.description}</p>
              <div className="topic-examples">{area.examples.map((example) => <span key={example}>{example}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section journal-panel" id="how-it-works">
        <div className="approach-intro">
          <div className="eyebrow">HOW FRIDAY SESSIONS WORK</div>
          <h2>Come curious.<br /><em>Leave knowing more.</em></h2>
          <p>The call is where we explore together. The learning room gives us a place to see the idea, try it, ask questions and return to it later.</p>
        </div>
        <div className="approach-steps">
          <div className="approach-step"><span>01</span><div><b>We begin with a question</b><p>A clear starting point, no assumed expertise and no question treated as silly.</p></div></div>
          <div className="approach-step"><span>02</span><div><b>We explore the idea</b><p>Explanations, examples, visual models and demonstrations chosen for the topic.</p></div></div>
          <div className="approach-step"><span>03</span><div><b>We try it ourselves</b><p>Small experiments, thought questions and activities that make the concept stick.</p></div></div>
          <div className="approach-step"><span>04</span><div><b>We keep the knowledge</b><p>Every session stays in the library, ready to revisit or share with someone else.</p></div></div>
        </div>
      </section>

      <section className="closing-section">
        <div><div className="eyebrow">ONE FRIDAY AT A TIME</div><h2>There is always<br />something worth <em>understanding.</em></h2></div>
        <button className="button button-primary" type="button" onClick={() => openView("classroom")}>Explore the first session</button>
      </section>
    </main>
  );
}

function Library({ openView }: { openView: (view: View) => void }) {
  const [selectedSubject, setSelectedSubject] = useState("All topics");
  const filters = ["All topics", "Science", "Astronomy", "Computing", "Reasoning", "Everyday life"];
  const visible = selectedSubject === "All topics" || selectedSubject === "Science";
  return (
    <main className="page-wrap library-page">
      <div className="library-heading">
        <div className="eyebrow">THE LEARNING ARCHIVE</div>
        <h1>Every session<br /><em>leaves something behind.</em></h1>
        <p>A growing record of ideas explored together. Sessions are designed to stand on their own, so you can start wherever your curiosity takes you.</p>
      </div>
      <div className="library-filter journal-panel">
        <span>EXPLORE BY SUBJECT</span>
        <div className="filter-pills">
          {filters.map((filter) => <button key={filter} type="button" className={selectedSubject === filter ? "filter-pill active" : "filter-pill"} onClick={() => setSelectedSubject(filter)}>{filter}</button>)}
        </div>
      </div>
      {visible ? (
        <article className="library-session journal-panel">
          <div className="library-session-art"><span>FRIDAY SESSION {howDoWeKnow.number}</span><b>1.20 <i>m</i></b><small>OBSERVATION / MEASUREMENT / EVIDENCE</small></div>
          <div className="library-session-copy">
            <div className="section-kicker"><span>{howDoWeKnow.subject.toUpperCase()}</span><span className="kicker-divider" /><span>FOUNDATIONS</span></div>
            <h2>{howDoWeKnow.title}</h2>
            <p>{howDoWeKnow.summary}</p>
            <div className="session-tags"><span>{howDoWeKnow.durationMinutes} minutes</span><span>Open to everyone</span><span>{howDoWeKnow.blocks.length} learning sections</span></div>
            <button className="button button-primary" type="button" onClick={() => openView("classroom")}>Open session</button>
          </div>
        </article>
      ) : (
        <div className="library-empty journal-panel">
          <span className="empty-index">MORE TOPICS WILL FIND THEIR FRIDAY</span>
          <h2>{selectedSubject} is part of the plan.</h2>
          <p>The archive grows as sessions are taught and published. We will add each class here after it has been prepared.</p>
          <button className="button button-soft" type="button" onClick={() => setSelectedSubject("All topics")}>Browse all sessions</button>
        </div>
      )}
      <div className="library-note"><span>THE ARCHIVE IS BUILT WEEK BY WEEK</span><p>Proposed topics are not shown as completed classes. The library records what has actually been taught.</p></div>
    </main>
  );
}

function Classroom({ session, completed, finishSession, openView }: { session: FridaySession; completed: boolean; finishSession: () => void; openView: (view: View) => void }) {
  const [activeBlock, setActiveBlock] = useState(session.blocks[0]?.id ?? "");
  const [done, setDone] = useState(completed);
  const jumpTo = (id: string) => {
    setActiveBlock(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const blockTitle = (block: LearningBlock) => block.title;

  return (
    <main className="classroom-page">
      <div className="classroom-topline">
        <button type="button" className="back-link" onClick={() => openView("overview")}>Friday Sessions</button>
        <span>SESSION {session.number} / {session.subject.toUpperCase()}</span>
      </div>
      <section className="classroom-intro">
        <div className="eyebrow">THE CLASSROOM / {session.subject.toUpperCase()}</div>
        <h1>{session.title}</h1>
        <p>{session.summary}</p>
        <div className="classroom-meta">
          <span>{session.durationMinutes} MINUTES</span><i /><span>{session.audienceLevel.toUpperCase()}</span><i /><span>{session.series?.toUpperCase()}</span>
        </div>
      </section>

      <div className="classroom-layout">
        <aside className="outline-panel journal-panel">
          <div className="panel-kicker">TODAY&apos;S SESSION</div>
          <div className="outline-count">{session.blocks.length.toString().padStart(2, "0")} <span>LEARNING BLOCKS</span></div>
          <nav aria-label="Session outline" className="outline-list">
            {session.blocks.map((block, index) => (
              <button key={block.id} type="button" className={activeBlock === block.id ? "outline-item active" : "outline-item"} onClick={() => jumpTo(block.id)}>
                <span>{String(index + 1).padStart(2, "0")}</span><b>{blockTitle(block)}</b>
              </button>
            ))}
          </nav>
          <div className="outline-footer"><span className={done ? "status-dot done" : "status-dot"} />{done ? "SESSION COMPLETED" : "LEARN AT YOUR OWN PACE"}</div>
        </aside>

        <article className="lesson-content">
          {session.blocks.map((block, index) => <LessonBlock block={block} key={block.id} index={index} />)}
          <div className="session-complete journal-panel">
            <div><div className="eyebrow">A LITTLE KNOWLEDGE TO KEEP</div><h2>{done ? "You have completed this session." : "What will you remember?"}</h2><p>Mark this session as complete when you feel ready. You can always return to the lesson and explore it again.</p></div>
            <button className="button button-primary" type="button" onClick={() => { finishSession(); setDone(true); }}>{done ? "Completed" : "Mark session complete"}</button>
          </div>
        </article>

        <aside className="classroom-aside">
          <div className="side-note journal-panel">
            <div className="eyebrow">WHAT YOU&apos;LL TAKE AWAY</div>
            <h3>By the end, you can:</h3>
            <ul>{session.learningOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
          </div>
          <div className="side-note materials-panel journal-panel">
            <div className="eyebrow">KEEP NEARBY</div>
            <h3>Session materials</h3>
            <ul>{session.materials.map((material) => <li key={material}>{material}</li>)}</ul>
          </div>
          <div className="facilitator-note journal-panel"><span>FROM THE FACILITATOR</span><p>Take your time with the questions. The point is not to finish first. It is to understand what is happening and why.</p></div>
        </aside>
      </div>
    </main>
  );
}

function LessonBlock({ block, index }: { block: LearningBlock; index: number }) {
  if (block.type === "opening-question") {
    return <section className="lesson-block opening-block" id={block.id}>
      <div className="block-index">START HERE / {String(index + 1).padStart(2, "0")}</div>
      <div className="question-card journal-panel"><div className="eyebrow">THE STARTING QUESTION</div><h2>{block.question}</h2>{block.context && <p>{block.context}</p>}</div>
    </section>;
  }

  if (block.type === "rich-text") {
    return <section className="lesson-block prose-block" id={block.id}>
      <div className="block-index">THE IDEA / {String(index + 1).padStart(2, "0")}</div>
      <h2>{block.title}</h2>
      {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {block.keyPoints && <div className="key-points"><span>KEEP IN MIND</span><ul>{block.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul></div>}
    </section>;
  }

  if (block.type === "concept-grid") {
    return <section className="lesson-block concept-block" id={block.id}>
      <div className="block-index">THREE IMPORTANT IDEAS / {String(index + 1).padStart(2, "0")}</div>
      <h2>{block.title}</h2>
      <div className="concept-grid">{block.items.map((item) => <div className="concept-card journal-panel" key={item.title}><span className="concept-symbol">{item.symbol}</span><h3>{item.title}</h3><p>{item.description}</p></div>)}</div>
    </section>;
  }

  if (block.type === "worked-example") {
    return <section className="lesson-block worked-block journal-panel" id={block.id}>
      <div className="block-index">WORKED EXAMPLE / {String(index + 1).padStart(2, "0")}</div>
      <h2>{block.title}</h2>
      <p className="worked-prompt">{block.prompt}</p>
      <div className="worked-steps">{block.steps.map((step, stepIndex) => <div className="worked-step" key={step.label}><span>{String(stepIndex + 1).padStart(2, "0")}</span><div><b>{step.label}</b><p>{step.explanation}</p></div></div>)}</div>
      <div className="worked-result"><span>RESULT</span><strong>{block.result}</strong></div>
    </section>;
  }

  if (block.type === "interactive") {
    return <section className="lesson-block interactive-block" id={block.id}>
      <div className="block-index">INTERACTIVE MODEL / {String(index + 1).padStart(2, "0")}</div>
      <h2>{block.title}</h2>
      <p>{block.description}</p>
      <div className="experiment-challenge journal-panel"><span>TRY THIS</span><p>{block.challenge}</p></div>
      {block.tool === "constant-motion" && <MotionLab />}
      <p className="visual-caption">The simulation is a simplified model. It assumes constant speed along a straight track.</p>
    </section>;
  }

  if (block.type === "knowledge-check") {
    return <section className="lesson-block check-block" id={block.id}>
      <div className="block-index">PAUSE AND RECALL / {String(index + 1).padStart(2, "0")}</div>
      <h2>{block.title}</h2>
      <KnowledgeCheck questions={block.questions} />
    </section>;
  }

  return <section className="lesson-block reflection-block journal-panel" id={block.id}>
    <div className="block-index">TAKE IT WITH YOU / {String(index + 1).padStart(2, "0")}</div>
    <h2>{block.title}</h2><p className="reflection-prompt">{block.prompt}</p>
    {block.followUp && <p>{block.followUp}</p>}
    <div className="reflection-footer">A QUESTION WORTH THINKING ABOUT</div>
  </section>;
}

function KnowledgeCheck({ questions }: { questions: Extract<LearningBlock, { type: "knowledge-check" }>["questions"] }) {
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const score = useMemo(() => answers.reduce<number>((total, answer, index) => total + (answer === questions[index].correctIndex ? 1 : 0), 0), [answers, questions]);

  return <div className="knowledge-check journal-panel">
    {questions.map((question, questionIndex) => (
      <div className="check-question" key={question.prompt}>
        <div className="check-number">QUESTION {String(questionIndex + 1).padStart(2, "0")}</div>
        <h3>{question.prompt}</h3>
        <div className="answer-list">
          {question.options.map((option, optionIndex) => {
            const selected = answers[questionIndex] === optionIndex;
            const correct = question.correctIndex === optionIndex;
            return <button key={option} type="button" className={`answer-option${selected ? " selected" : ""}${submitted && correct ? " correct" : ""}${submitted && selected && !correct ? " incorrect" : ""}`} disabled={submitted} onClick={() => setAnswers((current) => current.map((value, index) => index === questionIndex ? optionIndex : value))}>
              <span className="answer-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>
            </button>;
          })}
        </div>
        {submitted && <div className="answer-feedback"><b>{answers[questionIndex] === question.correctIndex ? "That's right." : "Let's revisit this one."}</b><p>{question.explanation}</p></div>}
      </div>
    ))}
    <div className="check-footer">
      {submitted ? <><div className="score-line"><strong>{score}/{questions.length}</strong><span>{score === questions.length ? "The ideas are landing." : "Review the explanations and try another time."}</span></div><button className="button button-soft" type="button" onClick={() => { setAnswers(questions.map(() => null)); setSubmitted(false); }}>Try again</button></> : <><span>{answers.filter((answer) => answer !== null).length} of {questions.length} answered</span><button className="button button-primary" type="button" disabled={answers.some((answer) => answer === null)} onClick={() => setSubmitted(true)}>Check my answers</button></>}
    </div>
  </div>;
}

function SiteFooter({ openView }: { openView: (view: View) => void }) {
  return <footer className="site-footer">
    <button className="footer-brand" type="button" onClick={() => openView("overview")}>FRIDAY SESSIONS <span>THE LEARNING ROOM</span></button>
    <p>One new idea. One Friday at a time.</p>
    <span className="footer-year">A COMMUNITY LEARNING PROJECT / 2027</span>
  </footer>;
}
