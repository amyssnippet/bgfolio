"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { publications, type Topic } from "@/data/resume";
import { topicColours, topicCount, topics } from "@/data/topics";

function Authors({ names }: { names: string }) {
  return names
    .split(/(B(?:hagyashree|\.)(?: A\.)? Gaikwad)/)
    .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

export default function Publications() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const shown = publications.filter((p) => !topic || p.topic === topic);

  return (
    <>
      <div className="spectrum" role="group" aria-label="Filter publications by topic">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={topic === t}
            data-dim={topic !== null && topic !== t}
            style={{ "--band": topicColours[t], flexGrow: topicCount(t) } as React.CSSProperties}
            onClick={() => setTopic(topic === t ? null : t)}
          >
            <strong>{topicCount(t)}</strong>
            <span>{t}</span>
          </button>
        ))}
      </div>
      <p className="spectrum-note" aria-live="polite">
        {topic ? `Showing ${shown.length} on ${topic.toLowerCase()}.` : `Showing all ${shown.length}. Pick a band to filter.`}{" "}
        {topic && (
          <button type="button" onClick={() => setTopic(null)}>
            Show all
          </button>
        )}
      </p>
      <ol className="pubs">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.li
              key={p.title}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ "--band": topicColours[p.topic] } as React.CSSProperties}
            >
              <span className="year">{p.year}</span>
              <div>
                <h2>{p.doi ? <a href={`https://doi.org/${p.doi}`}>{p.title}</a> : p.title}</h2>
                <p>
                  <Authors names={p.authors} />
                </p>
                <p className="soft">
                  <cite>{p.venue}</cite>. {p.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </>
  );
}
