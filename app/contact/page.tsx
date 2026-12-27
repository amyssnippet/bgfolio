import type { Metadata } from "next";
import CopyEmail from "@/components/CopyEmail";
import Field from "@/components/Field";
import Title from "@/components/Title";
import { profile } from "@/data/resume";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="page-head contact-page">
      <Field name="radar" />
      <div className="wrap">
        <Title lines={["Contact"]} />
        <p className="lede">Write to me about research, teaching or student projects.</p>
        <dl className="contact">
          {profile.emails.map((e) => (
            <div key={e.address}>
              <dt>{e.label}</dt>
              <dd>
                <a href={`mailto:${e.address}`}>{e.address}</a>
                <CopyEmail address={e.address} />
              </dd>
            </div>
          ))}
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
            </dd>
          </div>
          {profile.profiles.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd>
                <a href={p.href}>{profile.name}</a>
              </dd>
            </div>
          ))}
          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
