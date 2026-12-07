import Image from "next/image";
import LensToggle from "@/components/LensToggle";
import Project, { type ProjectData } from "@/components/Project";
import projects from "@/content/projects.json";

const RESUME = "/Rhey_Christian_Benzon_CV.pdf";
const LINKEDIN = "https://www.linkedin.com/in/rhey-christian-benzon-a28726279";
const EMAIL = "rheychristian26@gmail.com";
const GITHUB = "https://github.com/Agii26";

const issue = [
  ["about", "Editor’s letter", "About"],
  ["work", "Cover Stories", "Projects"],
  ["process", "Build / Verify", "How I work"],
  ["skills", "Skills Index", "Skills"],
  ["experience", "Credits", "Experience"],
  ["contact", "Next Issue", "Contact"],
];

const skills = [
  { group: "Languages", items: [["Python", "core"], ["JavaScript / TypeScript", "core"], ["PHP", "working"], ["SQL", "working"], ["Java", "foundation"]] },
  { group: "Frameworks", items: [["Django", "core"], ["React", "core"], ["Laravel", "working"], ["Next.js", "working"], ["React Native", "working"]] },
  { group: "Databases", items: [["PostgreSQL", "core"], ["MySQL", "working"]] },
  { group: "Tools", items: [["Git and GitHub", "core"], ["REST APIs", "working"], ["Stripe", "working"], ["Prisma", "working"], ["Redis", "beginner"], ["Cloudinary", "beginner"], ["AWS", "exposure"]] },
  { group: "Software quality", items: [["Manual and functional testing", "working"], ["Test case design", "working"], ["Bug reporting", "working"], ["Input validation checks", "working"]] },
];

export default function Home() {
  const count = (projects as ProjectData[]).length;
  return (
    <div id="top">
      <a className="skip" href="#work">Skip to projects</a>
      <header>
        <div className="in bar">
          <a className="mark" href="#top">BNZN.dev</a>
          <nav aria-label="Primary">
            <a href="#top">Home</a><a href="#about">About</a><a href="#work">Projects</a>
            <a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
          </nav>
          <LensToggle />
          <a className="btn solid" href={RESUME} download>Resume</a>
        </div>
      </header>
      <main id="main">
        <div className="cover">
          <p className="c-mast" aria-hidden="true">BNZN</p>
          <div className="c-top">
            <p className="c-label k" aria-hidden="true">Portfolio<br />Dev + QA</p>
            <p className="c-tag k">Built to work. Checked against the requirements.</p>
            <div className="c-date">
              <p className="c-num"><span aria-hidden="true">20<br /><em>26</em></span><span className="sr">2026</span></p>
              <p className="c-grad k">Graduate · May</p>
            </div>
            <div className="c-count">
              <p className="c-num"><span aria-hidden="true">{String(count).padStart(2, "0")}</span><span className="sr">{count}</span></p>
              <p className="c-feat">Featured<br />projects</p>
              <p className="c-lens k">Two lenses · Build &amp; Verify</p>
            </div>
          </div>
          <figure className="c-photo">
            <Image src="/img/benzon-hero-bw.webp" alt="Rhey Christian Benzon in his graduation gown, black and white portrait" width={1120} height={1620} priority sizes="(max-width: 1200px) 78vw, 560px" />
            <span className="c-focus" aria-hidden="true" />
            <span className="c-note" aria-hidden="true">focus</span>
          </figure>
          <div className="c-band">
            <p className="c-words" aria-hidden="true"><span className="w-b">Build</span><span className="w-v">Verify</span></p>
            <span className="c-brush" aria-hidden="true" />
            <p className="c-role k">Junior Software Developer · Information Systems graduate</p>
            <p className="c-lines k">See the work.<br />Flip the lens.<br />Hire the <b>dev.</b></p>
            <p className="cta">
              <a className="btn solid" href="#work">View projects</a>
              <a className="btn light" href={RESUME} download>Resume ↓</a>
            </p>
          </div>
        </div>

        <div className="intro">
          <div className="in grid2">
            <div>
              <p className="k sec-k">In this issue</p>
              <ol className="toc">
                {issue.map(([id, title, label]) => (
                  <li key={id}><a href={`#${id}`}><span className="t">{title}</span><span className="k">{label}</span></a></li>
                ))}
              </ol>
            </div>
            <div>
              <p className="avail"><span className="dot" aria-hidden="true" />Open to junior developer and QA roles</p>
              <h1>I turn ideas into functional software.<span className="sub"> And make sure they work as intended.</span></h1>
              <p className="lead show-build">I&rsquo;m Rhey Christian Benzon, an Information Systems graduate who builds web applications, works with databases and tests software against the requirements.</p>
              <p className="lead show-verify">My testing is manual and spec-driven: I write down what the software should do, then check what it does against that. Automating the repeatable checks is next.</p>
              <p className="stack k">Python · Django · PHP · Laravel · React · JavaScript · MySQL · PostgreSQL · Software Testing</p>
            </div>
          </div>
        </div>

        <section id="about" aria-labelledby="a">
          <div className="in grid2">
            <div><p className="k sec-k">Editor&rsquo;s letter</p><h2 id="a">About <em>me</em></h2></div>
            <div className="prose">
              <p>I&rsquo;m a BS Information Systems graduate (May 2026) who likes building practical software and seeing how it improves a business process. I&rsquo;ve built full-stack web apps, designed relational databases and worked from real client requirements.</p>
              <p>During my internship at the Provincial Information Technology Office of Bulacan I worked on the farm-monitoring system P.A.T.H.S. as a frontend developer and QA tester, and ran the follow-ups and requirement interviews with our clients.</p>
              <p>I&rsquo;m looking for a team where I can contribute, learn from experienced developers and keep growing in development, QA and systems analysis.</p>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="w">
          <div className="in">
            <div className="sec-head">
              <div><p className="k sec-k">Projects</p><h2 id="w">Cover <em>Stories</em></h2></div>
              <p className="k sec-k">{String(count).padStart(2, "0")} projects</p>
            </div>
            <p className="sub2">Each project has a Build view and a Verify view. Use the toggle at the top to switch.</p>
            {(projects as ProjectData[]).map((p, i) => <Project key={p.slug} p={p} n={i + 1} />)}
          </div>
        </section>

        <section id="process" className="dark" aria-labelledby="h">
          <div className="in">
            <p className="k sec-k">Two lenses, one developer</p>
            <h2 id="h" className="sr">How I work</h2>
            <div className="two">
              <div className="col show-build-col"><h3>Build</h3><ul><li>Gather requirements with the client</li><li>Design the database</li><li>Build the frontend and backend</li><li>Integrate APIs and payments</li><li>Use Git branches and pull requests</li></ul></div>
              <div className="col show-verify-col"><h3>Verify</h3><ul><li>Test each feature against the requirements</li><li>Try valid and invalid input</li><li>Check create, read, update and delete flows</li><li>Write up bugs so they can be reproduced</li><li>Retest after fixes</li></ul></div>
            </div>
          </div>
        </section>

        <section id="skills" aria-labelledby="s">
          <div className="in">
            <p className="k sec-k">Skills Index</p>
            <h2 id="s">The <em>stack</em></h2>
            <p className="sub2">Core means daily use. Working means I&rsquo;ve shipped with it. Foundation, beginner and exposure mean I&rsquo;m still learning it.</p>
            <div className="skills">
              {skills.map((g) => (
                <div key={g.group}><h3>{g.group}</h3>
                  <ul>{g.items.map(([n, l]) => <li key={n}><span>{n}</span><span className={`lvl ${l}`}>{l}</span></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="e">
          <div className="in">
            <p className="k sec-k">Credits</p>
            <h2 id="e">Experience and <em>education</em></h2>
            <div className="job"><p className="meta">Jul–Dec 2025 · 500 hours</p>
              <h3>Intern, Provincial Information Technology Office of Bulacan</h3>
              <ul><li>Worked on P.A.T.H.S. in a four-person Agile team as frontend developer and QA tester.</li><li>Followed up with clients, set up meetings and interviewed stakeholders to gather requirements.</li><li>Used Git branches and pull requests, and gave a live demo to the office staff.</li></ul>
            </div>
            <div className="job"><p className="meta">2022–2026</p><h3>BS Information Systems, Bulacan Polytechnic College</h3></div>
            <div className="job"><p className="meta">2026</p><h3>NC III Java Programming, TESDA</h3></div>
          </div>
        </section>

        <section id="contact" className="dark" aria-labelledby="c">
          <div className="in">
            <p className="k sec-k">Next issue</p>
            <h2 id="c">Let&rsquo;s work <em>together.</em></h2>
            <p className="prose">Have a project, opportunity or collaboration in mind? I&rsquo;d be happy to connect.</p>
            <p className="cta">
              <a className="btn solid" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a className="btn light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn light" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn light" href={RESUME} download>Resume (PDF)</a>
            </p>
          </div>
        </section>
      </main>
      <footer className="dark">
        <div className="in foot">
          <span className="barcode" aria-hidden="true" />
          <span>Rhey Christian Benzon · Bulacan, Philippines</span><span>BNZN.dev</span>
        </div>
      </footer>
    </div>
  );
}
