"use client";

import { useMemo, useState } from "react";
import { site } from "@/data/site";
import { socials } from "@/data/socials";
import { Reveal } from "@/components/ui/Reveal";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/ui/icons";


/** Splits an address so the browser can only break it where a person would:
    after the local part, then before the top-level domain. Without this the
    row broke mid-word at "gmai|l.com" on a phone. */
function EmailText({ value }: { value: string }) {
  const [local, domain = ""] = value.split("@");
  const dot = domain.lastIndexOf(".");
  const host = dot > 0 ? domain.slice(0, dot) : domain;
  const tld = dot > 0 ? domain.slice(dot) : "";
  return (
    <>
      {local}
      <wbr />@{host}
      {tld && (
        <>
          <wbr />
          {tld}
        </>
      )}
    </>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailto = useMemo(() => {
    const subject = name ? `Portfolio enquiry — ${name}` : "Portfolio enquiry";
    const body = [message, "", name ? `— ${name}` : "", email].filter(Boolean).join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [name, email, message]);

  const canSend = message.trim().length > 0;

  return (
    <section className="section section--tint-2" id="contact">
      <div className="wrap">
        <div className="contact">
          <Reveal>
            <div>
              <span className="eyebrow">Contact</span>
              <h2 className="contact__title">
                Let’s build <em>something</em>
              </h2>
              <p className="contact__note">
                Open to AI/ML engineering internships and to interesting computer-vision
                problems. Email is the fastest way to reach me.
              </p>

              <div className="contact__rows">
                <a className="contact__row" href={`mailto:${site.email}`}>
                  <span>Email</span>
                  <span>
                    <EmailText value={site.email} /> <MailIcon />
                  </span>
                </a>
                <a className="contact__row" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  <span>Phone</span>
                  <span>
                    {site.phone} <PhoneIcon />
                  </span>
                </a>
                <div className="contact__row">
                  <span>Based in</span>
                  <span>
                    {site.location} <PinIcon />
                  </span>
                </div>
                {socials
                  .filter((social) => social.icon !== "mail" && social.icon !== "phone")
                  .map((social) => (
                    <a
                      className="contact__row"
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <span>{social.label}</span>
                      <span>{social.handle}</span>
                    </a>
                  ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              className="form"
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = mailto;
              }}
            >
              <div className="field">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Who is writing"
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Your email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">What is it about</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="A role, a project, a question"
                />
              </div>

              <div className="form__foot">
                <p className="form__hint">
                  This opens your own mail app with the message written out. Nothing is sent
                  from this page and nothing is stored.
                </p>
                <button type="submit" className="btn btn--primary" disabled={!canSend}>
                  Open in mail
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
