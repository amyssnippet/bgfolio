import Image from "next/image";
import Link from "next/link";
import Card from "@/components/Card";
import Field from "@/components/Field";
import Title from "@/components/Title";
import { about, awards, competencies, guidedCount, guidedWinners, jobs, patents, phd, profile, publications, radio } from "@/data/resume";
import { topicColours, topicCount, topics } from "@/data/topics";
import { H, W, path } from "@/lib/signal";

export default function Home() {
  return (
    <>
      <header className="page-head home-head">
        <Field name="signal" />
        <div className="wrap">
          <Title lines={profile.name.split(" ")} />
          <div className="home-intro">
            <div className="portrait">
              <Image src="/portrait.png" alt="Portrait of Bhagyashree Gaikwad" width={122} height={125} priority unoptimized />
            </div>
            <div>
              <p className="lede">{profile.intro}</p>
              <p className="actions">
                <Link className="button" href="/research">
                  See my research
                </Link>
                <Link className="button ghost" href="/contact">
                  Contact me
                </Link>
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="about wrap" aria-label="About">
        <p className="statement">{about[0]}</p>
        <div className="about-rest">
          <p>{about[1]}</p>
          <p>{about[2]}</p>
        </div>
        <h2>Core competencies</h2>
        <ul className="chips">
          {competencies.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="bento wrap" aria-label="Explore my work">
        <Card className="bento-research">
          <h2>
            <Link href="/research">Research</Link>
          </h2>
          <svg className="bento-trace" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <path className="trace-before" d={path(0, 430, 430)} />
            <path className="trace-after" d={path(430, W, 430)} />
          </svg>
          <p className="bento-big">{phd.title}</p>
          <p className="soft">PhD, University of Mumbai, {phd.dates}</p>
        </Card>
        <Card className="bento-pubs">
          <h2>
            <Link href="/publications">Publications</Link>
          </h2>
          <p>{publications.length} papers across five topics.</p>
          <ul className="bento-topics">
            {topics.map((t) => (
              <li key={t} style={{ background: topicColours[t], flexGrow: topicCount(t) }}>
                {t}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="bento-patents">
          <h2>
            <Link href="/patents">Patents</Link>
          </h2>
          <ul className="bento-list">
            {patents.map((p) => (
              <li key={p.number}>
                {p.title}
                <span>{p.status}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="bento-teaching">
          <h2>
            <Link href="/teaching">Teaching</Link>
          </h2>
          <ul className="bento-list">
            {jobs.slice(0, 3).map((job) => (
              <li key={job.employer}>
                {job.employer}
                <span>{job.dates}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="bento-students">
          <h2>
            <Link href="/students">Students</Link>
          </h2>
          <p className="soft">{guidedCount} B.E. projects guided, including:</p>
          <ul className="bento-list">
            {guidedWinners.slice(0, 3).map((g) => (
              <li key={g.title}>
                {g.title}
                <span>{g.result}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="bento-background">
          <h2>
            <Link href="/background">Background</Link>
          </h2>
          <p className="call-sign">{radio.callSign}</p>
          <p className="soft">Amateur radio call sign. Also {awards.length} awards, education and training.</p>
        </Card>
      </section>
    </>
  );
}
