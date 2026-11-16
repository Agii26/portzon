import LensToggle from "@/components/LensToggle";
import Project, { type ProjectData } from "@/components/Project";
import projects from "@/content/projects.json";

const RESUME = "/Rhey_Christian_Benzon_CV.pdf";
const LINKEDIN = "https://www.linkedin.com/in/rhey-christian-benzon-a28726279";
const EMAIL = "rheychristian26@gmail.com";

const skills = [
  { group: "Languages", items: [["Python", "core"], ["JavaScript / TypeScript", "core"], ["PHP", "working"], ["SQL", "working"], ["Java", "foundation"]] },
  { group: "Frameworks", items: [["Django", "core"], ["React", "core"], ["Laravel", "working"], ["Next.js", "working"], ["React Native", "working"]] },
  { group: "Databases", items: [["PostgreSQL", "core"], ["MySQL", "working"]] },
  { group: "Tools", items: [["Git and GitHub", "core"], ["REST APIs", "working"], ["Stripe", "working"], ["Prisma", "working"], ["Redis", "beginner"], ["Cloudinary", "beginner"], ["AWS", "exposure"]] },
  { group: "Software quality", items: [["Manual and functional testing", "working"], ["Test case design", "working"], ["Bug reporting", "working"], ["Input validation checks", "working"]] },
];

export default function Home() {
  return (
    <div className="wrap" id="top">
      <a className="skip" href="#work">Skip to projects</a>
      <header>
        <a className="mark" href="#top">BNZN.dev</a>
        <nav aria-label="Primary">
          <a href="#top">Home</a><a href="#about">About</a><a href="#work">Projects</a>
          <a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </nav>
        <LensToggle />
        <a className="btn" href={RESUME} download>Resume</a>
      </header>
      <main id="main">
        <div className="hero">
          <p className="avail"><span className="dot" aria-hidden="true" />Open to junior developer and QA roles</p>
          <h1>I turn ideas into functional software.<span className="sub"> And make sure they work as intended.</span></h1>
          <p className="show-build">I&rsquo;m Rhey Christian Benzon, an Information Systems graduate who builds web applications, works with databases and tests software against the requirements.</p>
          <p className="show-verify">My testing is manual and spec-driven: I write down what the software should do, then check what it does against that. Automating the repeatable checks is next.</p>
          <p className="stack">Python · Django · PHP · Laravel · React · JavaScript · MySQL · PostgreSQL · Software Testing</p>
          <p className="cta">
            <a className="btn solid" href="#work">View projects</a>
            <a className="btn" href={RESUME} download>Download resume</a>
            <a className="btn ghost" href="https://github.com/Agii26" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </p>
        </div>

        <section id="about" aria-labelledby="a">
          <h2 id="a">About</h2>
          <div className="prose">
            <p>I&rsquo;m a BS Information Systems graduate (May 2026) who likes building practical software and seeing how it improves a business process. I&rsquo;ve built full-stack web apps, designed relational databases and worked from real client requirements.</p>
            <p>During my internship at the Provincial Information Technology Office of Bulacan I worked on the farm-monitoring system P.A.T.H.S. as a frontend developer and QA tester, and ran the follow-ups and requirement interviews with our clients.</p>
            <p>I&rsquo;m looking for a team where I can contribute, learn from experienced developers and keep growing in development, QA and systems analysis.</p>
          </div>
        </section>

        <section id="work" aria-labelledby="w">
          <h2 id="w">Projects</h2>
          <p className="sub2">Each project has a Build view and a Verify view. Use the toggle at the top to switch.</p>
          {(projects as ProjectData[]).map((p) => <Project key={p.slug} p={p} />)}
        </section>

        <section id="process" aria-labelledby="h">
          <h2 id="h">How I work</h2>
          <div className="two">
            <div className="col show-build-col"><h3>Build</h3><ul><li>Gather requirements with the client</li><li>Design the database</li><li>Build the frontend and backend</li><li>Integrate APIs and payments</li><li>Use Git branches and pull requests</li></ul></div>
            <div className="col show-verify-col"><h3>Verify</h3><ul><li>Test each feature against the requirements</li><li>Try valid and invalid input</li><li>Check create, read, update and delete flows</li><li>Write up bugs so they can be reproduced</li><li>Retest after fixes</li></ul></div>
          </div>
        </section>

        <section id="skills" aria-labelledby="s">
          <h2 id="s">Skills</h2>
          <p className="sub2">Core means daily use. Working means I&rsquo;ve shipped with it. Foundation, beginner and exposure mean I&rsquo;m still learning it.</p>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group}><h3>{g.group}</h3>
                <ul>{g.items.map(([n, l]) => <li key={n}><span>{n}</span><span className={`lvl ${l}`}>{l}</span></li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="e">
          <h2 id="e">Experience and education</h2>
          <div className="job"><p className="meta">Jul–Dec 2025 · 500 hours</p>
            <h3>Intern, Provincial Information Technology Office of Bulacan</h3>
            <ul><li>Worked on P.A.T.H.S. in a four-person Agile team as frontend developer and QA tester.</li><li>Followed up with clients, set up meetings and interviewed stakeholders to gather requirements.</li><li>Used Git branches and pull requests, and gave a live demo to the office staff.</li></ul>
          </div>
          <div className="job"><p className="meta">2022–2026</p><h3>BS Information Systems, Bulacan Polytechnic College</h3></div>
          <div className="job"><p className="meta">2026</p><h3>NC III Java Programming, TESDA</h3></div>
        </section>

        <section id="contact" aria-labelledby="c">
          <h2 id="c">Contact</h2>
          <p className="prose">Have a project, opportunity or collaboration in mind? I&rsquo;d be happy to connect.</p>
          <p className="cta">
            <a className="btn solid" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href="https://github.com/Agii26" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn" href={RESUME} download>Resume (PDF)</a>
          </p>
        </section>
      </main>
      <footer><span>Rhey Christian Benzon · Bulacan, Philippines</span><span>BNZN.dev</span></footer>
    </div>
  );
}
