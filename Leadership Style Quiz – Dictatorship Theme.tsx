import { useState } from "react";

const questions = [
  {
    q: "Your team is behind on a critical deadline. What do you do?",
    options: [
      "Issue direct orders and closely monitor every task",
      "Hold a team meeting to collectively decide the best plan",
      "Let team members handle it their own way",
      "Inspire the team with a vision of success and set new goals"
    ],
    correct: 0,
    style: ["Autocratic", "Democratic", "Laissez-faire", "Transformational"],
    explanation: "An autocratic (dictatorial) leader takes direct control in crisis situations, issuing clear orders and monitoring closely to ensure the deadline is met."
  },
  {
    q: "A major decision needs to be made quickly. How do you proceed?",
    options: [
      "Consult the team and vote on the best course of action",
      "Decide alone and inform the team afterward",
      "Leave it to whoever feels most confident",
      "Use the crisis to motivate a broader change in direction"
    ],
    correct: 1,
    style: ["Democratic", "Autocratic", "Laissez-faire", "Transformational"],
    explanation: "Autocratic leaders make decisions unilaterally and swiftly, then communicate the outcome — prioritizing speed and control over consensus."
  },
  {
    q: "How do you prefer to assign tasks to your team?",
    options: [
      "Give complete freedom — team members choose their own tasks",
      "Collaboratively decide who does what based on team input",
      "Assign tasks based on your vision for long-term growth",
      "Assign specific tasks to specific people and set strict expectations"
    ],
    correct: 3,
    style: ["Laissez-faire", "Democratic", "Transformational", "Autocratic"],
    explanation: "Dictatorial leaders assign tasks deliberately, with strict expectations and little room for deviation — ensuring maximum control over outcomes."
  },
  {
    q: "A team member disagrees with your decision. What do you do?",
    options: [
      "Welcome the feedback and reconsider your decision openly",
      "Acknowledge their view but proceed with your original decision",
      "Encourage open debate until the team reaches consensus",
      "Dismiss the disagreement and expect compliance"
    ],
    correct: 3,
    style: ["Democratic", "Transformational", "Democratic", "Autocratic"],
    explanation: "Autocratic leaders expect compliance and do not typically entertain challenges to their authority — they see dissent as a disruption."
  },
  {
    q: "What best describes your communication style as a leader?",
    options: [
      "Top-down: you issue instructions and expect them to be followed",
      "Open: you share information freely and welcome dialogue",
      "Minimal: you communicate only when necessary",
      "Visionary: you constantly share the big picture and inspire"
    ],
    correct: 0,
    style: ["Autocratic", "Democratic", "Laissez-faire", "Transformational"],
    explanation: "Dictatorial leaders use top-down communication — directives flow from the leader downward, with little expectation of two-way dialogue."
  },
  {
    q: "How do you handle poor performance from a team member?",
    options: [
      "Coach them patiently and involve peers in finding solutions",
      "Issue a direct warning and set non-negotiable standards",
      "Let them self-correct without much interference",
      "Reframe their role to align with a larger mission"
    ],
    correct: 1,
    style: ["Democratic", "Autocratic", "Laissez-faire", "Transformational"],
    explanation: "Autocratic leaders address underperformance firmly — setting clear, non-negotiable standards and enforcing consequences directly."
  },
  {
    q: "Which environment does dictatorship-style leadership work best in?",
    options: [
      "Creative agencies needing free expression",
      "Startups that thrive on collaboration",
      "Military, emergency response, or high-stakes crisis situations",
      "Research labs requiring independent thinking"
    ],
    correct: 2,
    style: ["Laissez-faire", "Democratic", "Autocratic", "Laissez-faire"],
    explanation: "Autocratic leadership is most effective in structured, high-stakes environments like the military or emergency response, where clarity and speed of command are critical."
  },
  {
    q: "What is a key weakness of dictatorial leadership?",
    options: [
      "Too much reliance on team consensus slows decisions",
      "Leaders lose control by delegating too much",
      "It can suppress creativity and reduce team morale over time",
      "It requires leaders to be too emotionally invested"
    ],
    correct: 2,
    style: ["Democratic", "Laissez-faire", "Autocratic", "Transformational"],
    explanation: "While effective in crises, dictatorial leadership often leads to low morale, reduced creativity, and high turnover — because team members feel undervalued and unheard."
  }
];

const styles = {
  Autocratic: { color: "#D4AF37", label: "Autocratic / Dictatorial", desc: "You lead with authority and control. You make decisions quickly, set clear expectations, and expect compliance. This style is powerful in crisis situations but can reduce team morale if overused.", icon: "⚡" },
  Democratic: { color: "#a0aec0", label: "Democratic", desc: "You value team input and shared decision-making. You build trust and engagement, though this can slow down decisions in urgent situations.", icon: "🗳️" },
  "Laissez-faire": { color: "#a0aec0", label: "Laissez-faire", desc: "You give your team maximum freedom and autonomy. Great for expert teams, but can lead to lack of direction if not balanced with guidance.", icon: "🌿" },
  Transformational: { color: "#a0aec0", label: "Transformational", desc: "You inspire through vision and motivation. You push people to exceed expectations, though it requires consistent energy and communication.", icon: "🚀" }
};

const BG = {
  page: "#0a0a0a",
  card: "#111111",
  cardBorder: "#2a2a2a",
  red: "#8B0000",
  gold: "#D4AF37",
  goldDim: "#a07c1e",
  text: "#e8e0d0",
  textDim: "#8a8070",
  correct: "#1a2e1a",
  correctBorder: "#3a6b3a",
  correctText: "#7ec87e",
  wrong: "#2e1a1a",
  wrongBorder: "#6b3a3a",
  wrongText: "#c87e7e",
  explain: "#1a1200",
  explainBorder: "#5a3e00",
};

const starSvg = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={BG.gold} xmlns="http://www.w3.org/2000/svg">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [styleCounts, setStyleCounts] = useState({ Autocratic: 0, Democratic: 0, "Laissez-faire": 0, Transformational: 0 });
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  const handleSelect = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.correct) setScore(s => s + 1);
    const style = q.style[q.correct];
    setStyleCounts(prev => ({ ...prev, [style]: prev[style] + 1 }));
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1); setSelected(null); setAnswered(false);
    } else setFinished(true);
  };

  const handleRestart = () => {
    setCurrent(0); setSelected(null); setAnswered(false);
    setScore(0); setStyleCounts({ Autocratic: 0, Democratic: 0, "Laissez-faire": 0, Transformational: 0 });
    setFinished(false);
  };

  const dominant = Object.entries(styleCounts).sort((a, b) => b[1] - a[1])[0][0];
  const pct = Math.round((score / questions.length) * 100);

  const pageStyle = {
    minHeight: "100vh",
    background: `radial-gradient(ellipse at top, #1a0000 0%, #0a0000 40%, #000000 100%)`,
    fontFamily: "'Georgia', serif",
    color: BG.text,
    padding: "0",
    margin: "0",
  };

  const headerStyle = {
    background: `linear-gradient(180deg, #1a0000 0%, #0d0000 100%)`,
    borderBottom: `3px solid ${BG.gold}`,
    padding: "18px 20px 14px",
    textAlign: "center",
    position: "relative",
  };

  const titleStyle = {
    fontSize: 26,
    fontWeight: 900,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: BG.gold,
    margin: 0,
    textShadow: `0 0 18px ${BG.gold}cc, 0 2px 6px #000`,
    lineHeight: 1.2,
  };

  const subtitleStyle = {
    fontSize: 11,
    letterSpacing: "0.35em",
    textTransform: "uppercase",
    color: BG.textDim,
    marginTop: 5,
    marginBottom: 0,
  };

  const redBarStyle = {
    height: 4,
    background: BG.red,
    width: "100%",
  };

  const bodyStyle = {
    maxWidth: 620,
    margin: "0 auto",
    padding: "24px 16px 40px",
  };

  if (finished) {
    const ds = styles[dominant];
    return (
      <div style={pageStyle}>
        <div style={headerStyle}>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 6 }}>
            {starSvg}{starSvg}{starSvg}
          </div>
          <h1 style={titleStyle}>Leadership Quiz</h1>
          <p style={subtitleStyle}>The Art of Absolute Authority</p>
        </div>
        <div style={redBarStyle} />
        <div style={bodyStyle}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", color: BG.gold, marginBottom: 6 }}>— Final Decree —</div>
            <div style={{ fontSize: 13, color: BG.textDim }}>Your results have been recorded</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            {[["Score", `${score}/${questions.length}`], ["Accuracy", `${pct}%`]].map(([label, val]) => (
              <div key={label} style={{ background: BG.card, border: `1px solid ${BG.cardBorder}`, borderTop: `3px solid ${BG.red}`, borderRadius: 6, padding: "14px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: BG.textDim, marginBottom: 6 }}>{label}</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: BG.gold, textShadow: `0 0 10px ${BG.gold}88` }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={{ background: "#120800", border: `1px solid ${BG.gold}66`, borderLeft: `4px solid ${BG.gold}`, borderRadius: 8, padding: "16px 18px", marginBottom: 20 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: BG.goldDim, marginBottom: 6 }}>Dominant Command Style</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: BG.gold, marginBottom: 8, textShadow: `0 0 10px ${BG.gold}66` }}>{ds.icon} {ds.label}</div>
            <div style={{ fontSize: 13, color: BG.text, lineHeight: 1.7, opacity: 0.9 }}>{ds.desc}</div>
          </div>

          <div style={{ background: BG.card, border: `1px solid ${BG.cardBorder}`, borderRadius: 8, padding: "14px 18px", marginBottom: 24 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: BG.textDim, marginBottom: 14 }}>Styles Encountered</div>
            {Object.entries(styleCounts).map(([name, count]) => {
              const w = Math.round((count / questions.length) * 100);
              return (
                <div key={name} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                    <span style={{ color: BG.text }}>{name}</span>
                    <span style={{ color: BG.textDim }}>{count}q</span>
                  </div>
                  <div style={{ background: "#1a1a1a", borderRadius: 3, height: 5, overflow: "hidden" }}>
                    <div style={{ width: `${w}%`, height: "100%", background: `linear-gradient(90deg, ${BG.red}, ${BG.gold})`, borderRadius: 3 }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center" }}>
            <button onClick={handleRestart} style={{ background: `linear-gradient(135deg, ${BG.red}, #5a0000)`, color: BG.gold, border: `1px solid ${BG.goldDim}`, borderRadius: 4, padding: "10px 28px", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", fontFamily: "Georgia, serif", fontWeight: 700 }}>
              ↺ Restart Regime
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 6 }}>
          {starSvg}{starSvg}{starSvg}
        </div>
        <h1 style={titleStyle}>Leadership Style Quiz</h1>
        <p style={subtitleStyle}>The Art of Absolute Authority</p>
      </div>
      <div style={redBarStyle} />

      <div style={bodyStyle}>
        {/* Progress */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: BG.textDim }}>Directive</span>
          <span style={{ fontSize: 13, color: BG.gold, fontWeight: 700 }}>{current + 1} / {questions.length}</span>
        </div>
        <div style={{ background: "#1a1a1a", borderRadius: 3, height: 5, marginBottom: 24, overflow: "hidden", border: `1px solid ${BG.cardBorder}` }}>
          <div style={{ width: `${(current / questions.length) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${BG.red}, ${BG.gold})`, borderRadius: 3, transition: "width 0.4s ease" }} />
        </div>

        {/* Question card */}
        <div style={{ background: BG.card, border: `1px solid ${BG.cardBorder}`, borderTop: `3px solid ${BG.red}`, borderRadius: 8, padding: "18px 20px", marginBottom: 16 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: BG.red, marginBottom: 10 }}>— Order #{current + 1} —</div>
          <p style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.6, margin: 0, color: BG.text, letterSpacing: "0.02em" }}>{q.q}</p>
        </div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 16 }}>
          {q.options.map((opt, i) => {
            let bg = "#0f0f0f", border = `1px solid ${BG.cardBorder}`, color = BG.text, glow = "none";
            if (answered) {
              if (i === q.correct) { bg = BG.correct; border = `1px solid ${BG.correctBorder}`; color = BG.correctText; glow = `0 0 8px ${BG.correctBorder}44`; }
              else if (i === selected) { bg = BG.wrong; border = `1px solid ${BG.wrongBorder}`; color = BG.wrongText; }
            }
            return (
              <div key={i} onClick={() => handleSelect(i)}
                style={{ background: bg, border, borderRadius: 6, padding: "11px 16px", cursor: answered ? "default" : "pointer", color, fontSize: 13, lineHeight: 1.6, display: "flex", alignItems: "flex-start", gap: 12, transition: "all 0.2s", boxShadow: glow, letterSpacing: "0.01em" }}>
                <span style={{ fontWeight: 900, minWidth: 22, color: answered && i === q.correct ? BG.correctText : BG.goldDim, fontSize: 12 }}>{["A", "B", "C", "D"][i]}.</span>
                <span style={{ flex: 1 }}>{opt}</span>
                {answered && i === q.correct && <span style={{ fontSize: 15, color: BG.correctText }}>✓</span>}
                {answered && i === selected && i !== q.correct && <span style={{ fontSize: 15, color: BG.wrongText }}>✗</span>}
              </div>
            );
          })}
        </div>

        {/* Explanation */}
        {answered && (
          <div style={{ background: BG.explain, border: `1px solid ${BG.explainBorder}`, borderLeft: `3px solid ${BG.gold}`, borderRadius: 6, padding: "12px 16px", marginBottom: 18 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: BG.gold, marginBottom: 5 }}>
              {selected === q.correct ? "✓ Command Acknowledged" : "✗ Re-education Required"} — {q.style[q.correct]}
            </div>
            <p style={{ fontSize: 13, color: "#c8b870", margin: 0, lineHeight: 1.7 }}>{q.explanation}</p>
          </div>
        )}

        {answered && (
          <div style={{ textAlign: "right" }}>
            <button onClick={handleNext} style={{ background: `linear-gradient(135deg, ${BG.red}, #5a0000)`, color: BG.gold, border: `1px solid ${BG.goldDim}`, borderRadius: 4, padding: "9px 22px", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", fontFamily: "Georgia, serif", fontWeight: 700 }}>
              {current + 1 < questions.length ? "Issue Next Order →" : "Declare Results →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}