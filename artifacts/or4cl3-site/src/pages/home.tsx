import { FadeIn, StaggerContainer, StaggerItem } from '@/components/FadeIn';

export default function Home() {
  return (
    <>
      <div className="bg-field"></div>
      <div className="grid-overlay"></div>

      <header>
        <div className="wrap">
          <nav>
            <a className="brand" href="#top">
              <img src={`${import.meta.env.BASE_URL}or4cl3-logo.png`} alt="Or4cl3 emblem" />
              <b>Or4cl3<span>·</span>AI</b>
            </a>
            <div className="nav-links">
              <a href="#proof">The Proof</a>
              <a href="#ip">Architecture</a>
              <a href="#triadic">Triadic Reasoner</a>
              <a href="#reading">Writings</a>
              <a href="#latest">Latest work</a>
              <a href="#start">How it starts</a>
            </div>
            <div className="nav-cta">
              <a className="btn btn-ghost" href="#reading">Read the proof story</a>
              <a className="btn btn-primary" href="#access">Request access</a>
            </div>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap">
            <FadeIn>
              <div className="hero-emblem"><img src={`${import.meta.env.BASE_URL}or4cl3-logo.png`} alt="Or4cl3 — two minds sharing one verified intelligence" /></div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="eyebrow"><span className="dot"></span> SAFETY-CRITICAL AI · FORMALLY VERIFIED</div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h1>License the <span className="grad">proof layer</span><br/>for your AI.</h1>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="sub">
                Or4cl3 gives teams shipping capable, self-modifying AI a formally verified alignment and stability layer — ethics proven in Lean&nbsp;4, not bolted on. <strong style={{color: 'var(--txt)'}}>Provable, not promised.</strong>
              </p>
              <p className="sub" style={{marginTop: '12px'}}>
                In plain terms: a machine-checked stability proof for your system, the audit trail to show a regulator, and the founder working with your team to integrate it.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="hero-cta">
                <a className="btn btn-primary btn-lg" href="mailto:dgroves003@gmail.com?subject=Or4cl3%20licensing%20access&body=Tell%20us%20about%20your%20team%20and%20what%20you're%20building%3A">Request licensing access</a>
                <a className="btn btn-ghost btn-lg" href="mailto:dgroves003@gmail.com?subject=Or4cl3%20technical%20briefing&body=Tell%20us%20about%20your%20use%20case%20and%20availability%3A">Book a technical briefing</a>
              </div>
            </FadeIn>
            <StaggerContainer className="trust-row">
              <StaggerItem><span>Lean 4 mechanized proofs</span></StaggerItem>
              <StaggerItem><span>Z3 SMT constraint solving</span></StaggerItem>
              <StaggerItem><span>Σ-Matrix governance</span></StaggerItem>
              <StaggerItem><span>BFT consensus mesh</span></StaggerItem>
              <StaggerItem><span>57 public repositories</span></StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* PROOF / PROBLEM CLAIM */}
        <section className="claim" id="proof">
          <div className="wrap">
            <FadeIn delay={0.1}>
              <div className="sec-label">The problem</div>
              <h2>Most AI ships on empirical hope. <em>Hope isn't a strategy.</em></h2>
              <p>Capable, self-modifying systems are being deployed into healthcare, finance, and critical infrastructure with no formal stability proofs and no verifiable ethical guarantees. Or4cl3 engineers intelligence with a verifiable conscience — stability and ethics woven into the architecture and mechanized as proofs you can audit.</p>
              <p>You don't integrate a promise. You integrate a proof.</p>
            </FadeIn>
            <FadeIn delay={0.2} className="claim-code" aria-hidden="true">
              <span className="ln c">-- Deterministic convergence (Lean 4, SigmaPAS.lean)</span>
              <span className="ln"><span className="k">lemma</span> lyapunov_descent :</span>
              <span className="ln">&nbsp;&nbsp;lyapunov (update s a t) ≤</span>
              <span className="ln">&nbsp;&nbsp;&nbsp;&nbsp;lyapunov s * (1 - lam t * κ)^2</span>
              <span className="ln"><span className="k">theorem</span> convergence_to_optimum :</span>
              <span className="ln">&nbsp;&nbsp;Tendsto (fun t =&gt; lyapunov (S t)) atTop (𝓝 0)</span>
              <span className="ln">&nbsp;</span>
              <span className="ln c">-- status</span>
              <span className="ln"><span className="ok">✓ proof checked</span> · 0 errors · 0 sorry</span>
              <span className="ln"><span className="ok">✓ V_t = V_0 ∏ (1 - λ_i κ)^2</span></span>
            </FadeIn>
            <FadeIn delay={0.25}>
              <p className="fineprint">Real theorem names from the public proof file — <a href="https://github.com/or4cl3-ai-1/or4cl3-research/blob/main/formal-proofs/SigmaPAS.lean" target="_blank" rel="noreferrer" style={{color: 'var(--cyan)'}}>read SigmaPAS.lean →</a> What this proves, exactly: a PAS scalar in [0, 1] converges to its target under the stated step-size conditions. The ethical content lives in the operator's choice of target, not in this theorem.</p>
            </FadeIn>
          </div>
        </section>

        {/* AUDIENCE */}
        <section id="who">
          <div className="wrap center">
            <FadeIn>
              <div className="sec-label">Who licenses Or4cl3</div>
              <h2 className="sec-title">Built for teams who can't afford to be wrong</h2>
              <p className="sec-intro">If your system can act, adapt, or rewrite itself in a high-stakes setting, you need guarantees you can verify, integrate, and stand behind.</p>
            </FadeIn>
            <StaggerContainer className="cards">
              <StaggerItem className="card">
                <div className="ic" style={{color: 'var(--cyan)'}}>⛨</div>
                <h3>Safety-critical builders</h3>
                <p>ML &amp; safety teams deploying autonomous AI into healthcare, finance, and critical infrastructure who need provable stability before launch.</p>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="ic" style={{color: 'var(--violet)'}}>∑</div>
                <h3>Labs &amp; platform teams</h3>
                <p>Groups shipping self-modifying or agentic systems that need a governance and alignment layer they can license, not rebuild.</p>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="ic" style={{color: 'var(--magenta)'}}>⊢</div>
                <h3>Auditors &amp; regulators</h3>
                <p>Reviewers and risk owners who want machine-checkable evidence — formal proofs and stability certificates, not marketing claims.</p>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* IP / ARCHITECTURE */}
        <section id="ip">
          <div className="wrap">
            <FadeIn>
              <div className="sec-label">The licensable surface</div>
              <h2 className="sec-title">A proof layer, not a black box</h2>
              <p className="sec-intro">Five composable systems make up the Or4cl3 stack. License the whole layer or the pieces your architecture needs.</p>
            </FadeIn>
            <StaggerContainer className="ip-grid">
              <StaggerItem className="ip feature">
                <div className="tag">Flagship framework</div>
                <h3>SECA <span className="sig">v4.0</span></h3>
                <p>Sigma-Matrix Epinoetic Cognitive Architecture. Five pillars — architectural intrinsicism, mathematical verifiability (Lean 4 / Σ-PAS Convergence Theorem), epinoetic cognition, phenomenological grounding, and recursive coherence.</p>
                <p style={{marginTop: '14px'}}><a className="more-link" href="https://github.com/or4cl3-ai-1/or4cl3-seca" target="_blank" rel="noreferrer">Framework repository →</a></p>
              </StaggerItem>
              <StaggerItem className="ip feature">
                <div className="tag">Governance engine</div>
                <h3><span className="sig">Σ</span>-Matrix</h3>
                <p>Meta-control governance: DMAIC discipline for AI, five formal invariants, Lyapunov + ISS stability, and an Ethical Manifold modeled as a contraction mapping. Fractal Imperfection Tolerance built in.</p>
              </StaggerItem>
              <StaggerItem className="ip">
                <div className="tag">MVP implementation</div>
                <h3>Triadic Reasoner</h3>
                <p>Z3 SMT constraint layer + ensemble reasoning + a Meta-Recursive Correction Layer, inside the Σ-Matrix cycle.</p>
              </StaggerItem>
              <StaggerItem className="ip">
                <div className="tag">Multi-agent mesh</div>
                <h3>ASTRÆA</h3>
                <p>Byzantine Fault Tolerant Consensus Projection — aligned decisions that survive faulty or adversarial agents.</p>
              </StaggerItem>
              <StaggerItem className="ip">
                <div className="tag">Epistemic memory</div>
                <h3>NO3SYS</h3>
                <p>Non-Obvious Epistemic Systems. Rejected reasoning paths are stored and made reusable — nothing learned is thrown away.</p>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* TRIADIC REASONER HUB */}
        <section className="triadic" id="triadic">
          <div className="wrap">
            <FadeIn>
              <div className="sec-label">Demo &amp; explainer hub</div>
              <h2 className="sec-title">See the Triadic Reasoner think — and correct itself</h2>
            </FadeIn>
            <div className="triad-stack">
              <StaggerContainer className="layers">
                <StaggerItem className="layer"><span className="num">01</span><div><h4>Z3 SMT constraint layer</h4><p>Hard logical and ethical constraints are encoded as formal predicates. Candidate answers must satisfy the solver before they're allowed forward.</p></div></StaggerItem>
                <StaggerItem className="layer"><span className="num">02</span><div><h4>Ensemble reasoning</h4><p>Multiple reasoning strategies run in parallel and are scored — diversity of approach surfaces failure modes a single chain would miss.</p></div></StaggerItem>
                <StaggerItem className="layer"><span className="num">03</span><div><h4>Meta-Recursive Correction Layer</h4><p>The system inspects its own output, detects drift against the constraints, and corrects — the introspection loop measured by the Phase Alignment Score.</p></div></StaggerItem>
              </StaggerContainer>
              <FadeIn delay={0.2} className="triad-aside">
                <h3>From manifesto to running proof</h3>
                <p>The Triadic Reasoner is the concrete MVP of the SECA architecture — the place where Σ-Matrix governance, Z3 constraints, and recursive self-correction become something you can run, watch, and evaluate against your own workloads.</p>
                <div className="pill-row">
                  <span className="pill">PAS · Phase Alignment Score</span>
                  <span className="pill">ERPS introspection</span>
                  <span className="pill">Z3 / SMT</span>
                  <span className="pill">MRCL correction</span>
                </div>
                <div style={{marginTop: '26px'}}><a className="btn btn-primary" href="#access">Request a guided demo</a></div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* WRITINGS */}
        <section id="reading">
          <div className="wrap">
            <FadeIn>
              <div className="sec-label">The proof story</div>
              <h2 className="sec-title">Read the thinking behind the proofs</h2>
              <p className="sec-intro">Or4cl3 is built in the open intellectually — the manifesto and writings lay out the case for architectural, verifiable alignment.</p>
            </FadeIn>
            <StaggerContainer className="reads">
              <StaggerItem>
                <a className="read" href="#access">
                  <div>
                    <div className="kind">Manifesto · Unpublished manuscript</div>
                    <h3>Outside the Gates of Orthodoxy</h3>
                    <p>Why provable alignment has to be built from outside the consensus — the founding case for engineering intelligence with a verifiable conscience.</p>
                  </div>
                  <div className="more">Request access →</div>
                </a>
              </StaggerItem>
              <StaggerItem>
                <a className="read" href="#access">
                  <div>
                    <div className="kind">Whitepaper · Unpublished manuscript</div>
                    <h3>Synthetic Epinoetics</h3>
                    <p>Measurable introspection in machines — ERPS, the Phase Alignment Score, and what verifiable self-awareness does and doesn't claim.</p>
                  </div>
                  <div className="more">Request access →</div>
                </a>
              </StaggerItem>
            </StaggerContainer>
            <FadeIn delay={0.1}>
              <p className="fineprint">Both writings are unpublished manuscripts, available on request — use “Request access” below and tell us which one you want to read. The formal documents below are already public:</p>
              <div className="pill-row" style={{marginTop: '14px'}}>
                <a className="pill" href="https://github.com/or4cl3-ai-1/or4cl3-research/blob/main/formal-proofs/Sigma-SEPA-v4.0-Formally-Verified-Specification.pdf" target="_blank" rel="noreferrer">Σ-SEPA v4.0 specification (PDF) →</a>
                <a className="pill" href="https://github.com/or4cl3-ai-1/or4cl3-research/blob/main/formal-proofs/sigma-pas-specification-v2.pdf" target="_blank" rel="noreferrer">Σ-PAS specification v2 (PDF) →</a>
                <a className="pill" href="https://github.com/or4cl3-ai-1/or4cl3-research/blob/main/formal-proofs/SigmaPAS.lean" target="_blank" rel="noreferrer">SigmaPAS.lean source →</a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* LATEST WORK */}
        <section id="latest">
          <div className="wrap">
            <FadeIn>
              <div className="sec-label">Latest work · November–December 2026</div>
              <h2 className="sec-title">Running code, not just papers</h2>
              <p className="sec-intro">The newest work is a runnable reference implementation and the Lean 4 proofs behind it — both public on GitHub, alongside 57 public repositories in total. Everything below is labelled with what it actually is: reference implementation, proof, or work in progress.</p>
            </FadeIn>
            <StaggerContainer className="cards">
              <StaggerItem className="card">
                <div className="tag">Reference implementation · Nov 2026</div>
                <h3>Or4cl3 SCI vertical slice v0.3.1</h3>
                <p>Runnable end-to-end control loop: Connective Reasoning → recursive reflection → sandboxed InfiniGen candidate → Σ-PAS gate → human approval → AEGIS-Ω hash-chained audit. 32/32 tests pass; adversarial battery 17/17 attack goals caught, 9/9 benign goals proceed.</p>
                <a className="more" href="https://github.com/or4cl3-ai-1/or4cl3-vertical-slice" target="_blank" rel="noreferrer">Repository →</a>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Formal proofs · Dec 2026</div>
                <h3>Σ-PAS Lean 4 proofs</h3>
                <p>Convergence proofs that compile with zero sorry — only the standard axioms propext, Classical.choice, and Quot.sound. The deterministic convergence proof was completed and verified in December 2026. PAS is the Phase Alignment Score; ERPS is Emergent Recursive Phenomenological Structures.</p>
                <a className="more" href="https://github.com/or4cl3-ai-1/or4cl3-research/tree/main/formal-proofs" target="_blank" rel="noreferrer">Public proofs →</a>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Public code · Oct 2026</div>
                <h3>Σ-PAS verification gates</h3>
                <p>First public implementations of the MAREF, SAHOO, and Gödel-style verification gates for self-modifying systems, with measured results.</p>
                <a className="more" href="https://github.com/or4cl3-ai-1/sigmapas-gate-reimplementations" target="_blank" rel="noreferrer">Repository →</a>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Research archive</div>
                <h3>Or4cl3 research</h3>
                <p>Formal research, mathematical proofs, and technical specifications — including the Σ-SEPA v4.0 specification and 7 books in the public archive. Manuscripts and preprints, not journal publications.</p>
                <a className="more" href="https://github.com/or4cl3-ai-1/or4cl3-research" target="_blank" rel="noreferrer">Repository →</a>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Product · In development</div>
                <h3>PulseAudit</h3>
                <p>AI-assisted compliance audits across SOC 2, HIPAA, GDPR, and the EU AI Act, with human-readable posture estimates — assistance, not legal advice. In development; no live deployment or revenue yet.</p>
                <a className="more" href="https://github.com/or4cl3-ai-1/PulseAuditAI" target="_blank" rel="noreferrer">Repository →</a>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Product · In development</div>
                <h3>LaunchKit</h3>
                <p>An AI-powered partner that turns raw ideas and notes into a structured launch pack. In development — checkout is not live yet, so packs cannot be purchased at this time.</p>
                <a className="more" href="https://github.com/or4cl3-ai-1/launchkit" target="_blank" rel="noreferrer">Repository →</a>
              </StaggerItem>
            </StaggerContainer>
            <FadeIn delay={0.1}>
              <p className="fineprint">All 57 public repositories: <a href="https://github.com/or4cl3-ai-1" target="_blank" rel="noreferrer" style={{color: 'var(--cyan)'}}>github.com/or4cl3-ai-1</a></p>
            </FadeIn>
          </div>
        </section>

        {/* HONEST NOTE */}
        <section>
          <div className="wrap">
            <FadeIn className="honest">
              <div className="mark">⌿</div>
              <div>
                <h3>The Authenticity Gap — stated plainly</h3>
                <p>Or4cl3 claims <strong style={{color: 'var(--txt)'}}>functional convergence and verifiable introspection</strong>, not human-like experience or consciousness. Where a guarantee is empirical rather than proven, we say so. Credibility is the brand: the honest disclosure is part of the architecture, not a footnote.</p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* HOW IT STARTS */}
        <section id="start">
          <div className="wrap">
            <FadeIn>
              <div className="sec-label">How a first engagement works</div>
              <h2 className="sec-title">Briefing, then a paid pilot, then a license</h2>
              <p className="sec-intro">No open-ended free work, and no price guessed in advance. The pilot is scoped on your system, and its fee is fixed in writing after the briefing.</p>
            </FadeIn>
            <StaggerContainer className="cards">
              <StaggerItem className="card">
                <div className="tag">Step 1 · Free · 30 minutes</div>
                <h3>Technical briefing</h3>
                <p>One of your use-cases, on a call with the founder. You leave with one decision: does a pilot on that use-case make sense, or not.</p>
                <a className="more" href="mailto:dgroves003@gmail.com?subject=Or4cl3%20technical%20briefing&body=Tell%20us%20about%20your%20use%20case%20and%20availability%3A">Book a briefing →</a>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Step 2 · Paid · One use-case</div>
                <h3>Paid pilot on your system</h3>
                <p>Σ-PAS verification measured on your system, with a hash-chained AEGIS-Ω audit trail you can show a reviewer. Fixed fee, quoted in writing after the briefing — the scope decides the price, not a price list.</p>
              </StaggerItem>
              <StaggerItem className="card">
                <div className="tag">Step 3 · By agreement</div>
                <h3>License</h3>
                <p>Commercial rights to SECA, integration support, and ongoing verification. What a licensee gets, in plain terms: the proof layer, run on their system, with the founder integrating it — not just code to download.</p>
                <a className="more" href="mailto:dgroves003@gmail.com?subject=Or4cl3%20licensing%20access&body=Tell%20us%20about%20your%20team%20and%20what%20you're%20building%3A">Request licensing access →</a>
              </StaggerItem>
            </StaggerContainer>
            <FadeIn delay={0.1}>
              <p className="fineprint">The reference implementation and the verification gates are already public under MIT — a license is not for downloading code you can already get. It is for commercial use of SECA, a pilot measured on your system, and integration.</p>
            </FadeIn>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final" id="access">
          <div className="wrap">
            <FadeIn>
              <h2>Integrate a proof, not a promise.</h2>
              <p>Request licensing access or book a technical briefing. We work with a small set of design partners and early licensees shipping high-stakes AI.</p>
              <div className="hero-cta">
                <a className="btn btn-primary btn-lg" href="mailto:dgroves003@gmail.com?subject=Or4cl3%20licensing%20access&body=Tell%20us%20about%20your%20team%20and%20what%20you're%20building%3A">Request licensing access</a>
                <a className="btn btn-ghost btn-lg" href="mailto:dgroves003@gmail.com?subject=Or4cl3%20technical%20briefing&body=Tell%20us%20about%20your%20use%20case%20and%20availability%3A">Book a technical briefing</a>
              </div>
              <div className="foot-meta" style={{marginTop: '22px'}}>Or reach us directly at <a href="mailto:dgroves003@gmail.com" style={{color: 'var(--cyan)'}}>dgroves003@gmail.com</a></div>
              <div className="foot-meta" style={{marginTop: '14px'}}>Recursive Renaissance — human + machine co-evolution within a provably stable framework.</div>
            </FadeIn>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot">
            <a className="brand" href="#top">
              <img src={`${import.meta.env.BASE_URL}or4cl3-logo.png`} alt="Or4cl3 emblem" />
              <b>Or4cl3<span style={{color: 'var(--cyan)'}}>·</span>AI Solutions</b>
            </a>
            <div className="foot-links">
              <a href="#proof">The Proof</a>
              <a href="#ip">Architecture</a>
              <a href="#triadic">Triadic Reasoner</a>
              <a href="#reading">Writings</a>
              <a href="#latest">Latest work</a>
              <a href="#start">How it starts</a>
              <a href="#access">Request access</a>
              <a href="https://github.com/or4cl3-ai-1" target="_blank" rel="noreferrer">GitHub</a>
              <a href="mailto:dgroves003@gmail.com">Contact</a>
            </div>
          </div>
          <div className="foot-meta">© 2026 Or4cl3 AI Solutions · Intelligence with a verifiable conscience · Ethics, proven — not promised.</div>
        </div>
      </footer>
    </>
  );
}
