import Image from "next/image";
import { projects } from "@/data/projects";

const EMAIL = "sameer.fidai09@gmail.com";
const GITHUB = "https://github.com/sameerfidai";
const LINKEDIN = "https://www.linkedin.com/in/sameerfidai/";

const seniorResults = [
  ["Support agent", "Support chats handled in its domain", "100%"],
  ["", "Live-agent transfers", "50% fewer"],
  ["Visual diagnostics", "Share of troubleshooting sessions served", "50%"],
  ["", "On-device classification accuracy", "90%"],
  ["Production evals", "Agent errors", "50% fewer"],
];

const engineerResults = [
  ["High-traffic APIs", "Response time", "90% faster"],
  ["Service calls", "Cross-service failures", "30% fewer"],
];

const skills = [
  ["Languages", "Python, Java, C++, JavaScript, TypeScript, SQL"],
  [
    "Frameworks and libraries",
    "LangGraph, TensorFlow, FastAPI, Flask, Spring Boot, Next.js, React, Angular",
  ],
  ["Databases", "PostgreSQL, MySQL, Oracle, MongoDB, Redis"],
  [
    "Tools and platforms",
    "AWS, Azure, Docker, Kubernetes, Git, CI/CD, Node.js, MCP, Arize",
  ],
];

function ResultsTable({
  number,
  caption,
  rows,
}: {
  number: number;
  caption: string;
  rows: string[][];
}) {
  return (
    <div>
      <p className="tcap">
        <b>Table {number}:</b> {caption}
      </p>
      <table className="booktabs">
        <thead>
          <tr>
            <th>System</th>
            <th>Measure</th>
            <th className="num">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([system, measure, result]) => (
            <tr key={measure + result} className={system ? "group" : undefined}>
              <td>{system}</td>
              <td>{measure}</td>
              <td className="num">{result}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Home() {
  let figure = 0;

  return (
    <main className="paper">
      <header>
        <h1 className="title">Sameer Fidai</h1>
        <p className="author">
          <span>Senior Software Engineer, AT&amp;T ·</span>{" "}
          <span>AI agents, retrieval, and evals in production</span>
        </p>
        <p className="affiliation">
          M.S. Computer Science (Machine Learning), Georgia Institute of
          Technology
        </p>
        <nav className="contact" aria-label="Contact">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
      </header>

      <section className="abstract" aria-labelledby="abstract">
        <h2 id="abstract">Abstract</h2>
        <p>
          I build AI agents that run in production. At AT&amp;T I work on a
          multi-agent customer support system: the agents themselves, the
          retrieval that grounds their answers, and the evals that keep them
          reliable on live traffic. Before that I built backend services and
          APIs. I am completing an M.S. in computer science (machine learning)
          at Georgia Tech.
        </p>
      </section>

      <section className="section" id="experience">
        <h2>
          <span className="secno">1</span>Experience
        </h2>

        <div className="row">
          <div>
            <h3>
              <span className="secno">1.1</span>Senior Software Engineer,
              AT&amp;T
            </h3>
            <p className="meta">December 2025 to present · Alpharetta, GA</p>
            <ul className="items">
              <li>
                Built an AI agent in a multi-agent customer support system using Python and LangGraph,
                implementing intent classification, API tool calling, and
                multi-turn conversation state.
              </li>
              <li>
                Built a two-stage RAG framework combining BM25 retrieval with
                LLM re-ranking based on conversation context over an
                internal knowledge base, adopted across all agents in the
                system.
              </li>
              <li>
                Led development of an AI-powered visual diagnostics system
                combining on-device TensorFlow
                classification with an LLM vision pipeline to deliver image-based
                troubleshooting guidance.
              </li>
              <li>
                Built continuous production evals in Arize for the agent
                and the visual diagnostics system, combining
                LLM-as-a-judge scoring of live conversations with human
                review.
              </li>
              <li>
                Designed Java and Spring Boot microservices on Kubernetes
                serving web, mobile, and chatbot clients, recognized with the AT&amp;T
                Connection Award.
              </li>
            </ul>
            <h3>
              <span className="secno">1.2</span>Software Engineer, AT&amp;T
            </h3>
            <p className="meta">July 2024 to December 2025 · Atlanta, GA</p>
            <ul className="items">
              <li>
                Reduced response times for high-traffic APIs
                through N+1 query optimization, composite database indexes,
                and Redis caching.
              </li>
              <li>
                Reduced cross-service failures by implementing circuit
                breakers and retry logic to limit cascading failures during
                downstream outages.
              </li>
              <li>
                Developed Java and Spring Boot microservices with automated CI/CD pipelines, integration
                testing, and production monitoring.
              </li>
            </ul>
            <h3>
              <span className="secno">1.3</span>Software Engineer Intern,
              AT&amp;T
            </h3>
            <p className="meta">Summer 2023</p>
            <p>Microservices in Java and Spring Boot on Azure.</p>
          </div>
          <div className="floats">
            <ResultsTable
              number={1}
              caption="Production results as senior software engineer."
              rows={seniorResults}
            />
            <ResultsTable
              number={2}
              caption="Reliability and performance results as software engineer."
              rows={engineerResults}
            />
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <h2>
          <span className="secno">2</span>Selected Project
        </h2>
        <p className="lede">
          My most recent side project, built and deployed end to end.
        </p>
        {projects.map((project) => (
          <div className="row" key={project.name}>
            <div className="prose">
              <h3>
                {project.name}
              </h3>
              <p className="meta">{project.tech.join(", ")}</p>
              {project.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {project.link && (
                <p>
                  Live at{" "}
                  <a
                    href={project.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.link.label}
                  </a>
                  .
                </p>
              )}
            </div>
            {project.image && project.link && (
              <figure className="figure">
                <a
                  className="shot"
                  href={project.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={project.image.src}
                    alt={`Screenshot of ${project.name}`}
                    width={1040}
                    height={650}
                    sizes="(min-width: 1024px) 520px, 100vw"
                  />
                </a>
                <figcaption>
                  <b>Figure {++figure}:</b> {project.image.caption}
                </figcaption>
              </figure>
            )}
          </div>
        ))}
      </section>

      <section className="section" id="skills">
        <h2>
          <span className="secno">3</span>Technical Skills
        </h2>
        <div className="row row-full">
          <div>
            <p className="tcap">
              <b>Table 3:</b> Languages, frameworks, and platforms used in the
              work above.
            </p>
            <table className="booktabs skills">
              <tbody>
                {skills.map(([group, list]) => (
                  <tr key={group}>
                    <th scope="row">
                      {group}
                    </th>
                    <td>{list}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <h2>
          <span className="secno">4</span>Education
        </h2>
        <div className="row">
          <div>
            <h3>
              <span className="secno">4.1</span>Georgia Institute of Technology
            </h3>
            <p className="meta">August 2025 to May 2027 (expected) · Atlanta, GA</p>
            <p>
              M.S. in Computer Science, specialization in Machine Learning.
            </p>
          </div>
          <div>
            <h3>
              <span className="secno">4.2</span>The University of Georgia
            </h3>
            <p className="meta">August 2020 to May 2024 · Athens, GA</p>
            <p>B.S. in Computer Science. Major GPA 3.9 / 4.0.</p>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <h2>
          <span className="secno">5</span>Contact
        </h2>
        <div className="row row-full">
          <div className="prose lede">
            <p>
              Email is the best way to reach me:{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. I am also on{" "}
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>{" "}
              and{" "}
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              .
            </p>
            <p>
              Outside of work: soccer, basketball, and video games.
            </p>
          </div>
        </div>
      </section>

      <p className="stamp">sameerfidai.com</p>
    </main>
  );
}
