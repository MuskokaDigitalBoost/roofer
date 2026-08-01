"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Roof replacement",
    copy: "A clear path from roof assessment to material selection, installation, cleanup and final walkthrough.",
    note: "Asphalt · Metal · Low-slope",
  },
  {
    number: "02",
    title: "Roof repair",
    copy: "A focused service page for leaks, missing shingles, flashing issues and other time-sensitive roof concerns.",
    note: "Leaks · Flashing · Shingles",
  },
  {
    number: "03",
    title: "Roof inspections",
    copy: "A calm, useful first step for homeowners who need to understand the condition of their roof before deciding.",
    note: "Condition · Photos · Options",
  },
];

const process = [
  {
    title: "Start with the roof",
    copy: "Ask a few useful questions, review the concern and arrange the right kind of assessment.",
  },
  {
    title: "Make the options clear",
    copy: "Present the scope, materials, timing and next steps in language a homeowner can understand.",
  },
  {
    title: "Keep the project visible",
    copy: "Set expectations for scheduling, progress updates, site protection and the final walkthrough.",
  },
];

const faqs = [
  {
    question: "How do I know if I need a repair or replacement?",
    answer:
      "A useful assessment compares the roof’s age, visible damage, leak history and remaining serviceability. The final recommendation should explain both the immediate fix and the longer-term option.",
  },
  {
    question: "What should a roofing estimate include?",
    answer:
      "The estimate can outline the agreed scope, material system, ventilation or flashing work, disposal, site protection, exclusions, schedule and payment terms. Actual inclusions should be tailored to the contractor.",
  },
  {
    question: "Can this page use my company’s real reviews and projects?",
    answer:
      "Yes. Approved project photography, review attribution, credentials, service areas and warranty language can replace this concept content once they are verified.",
  },
];

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <div className="concept-bar">
        <span>Roofing website concept</span>
        <span>Built for sales meetings · Not a live contractor site</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Northline Roofing concept home">
          <span className="brand-mark" aria-hidden="true">
            N
          </span>
          <span>
            <strong>Northline</strong>
            <small>Roofing concept</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#approach">Approach</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a className="button button-small" href="#contact">
          Request an estimate <span aria-hidden="true">↗</span>
        </a>

        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#process">Process</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Request an estimate</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Residential roofing · Concept page</p>
          <h1>
            A stronger roof.
            <span>A calmer homeowner.</span>
          </h1>
          <p className="hero-intro">
            An example of how a roofing company can turn urgency into trust—with
            clear services, a simple process and one obvious next step.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Plan a roof assessment <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#services">
              Explore the page <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-points" aria-label="Page highlights">
            <span>Clear homeowner journey</span>
            <span>Mobile-first quote path</span>
            <span>Built for real proof</span>
          </div>
        </div>

        <div className="hero-media">
          <Image
            src="/roof-hero.jpg"
            width={1800}
            height={1200}
            alt="Modern home with a clean white roofline against a blue sky"
            priority
            sizes="(max-width: 1120px) 100vw, 58vw"
          />
          <div className="image-caption">
            <span>Concept direction</span>
            <strong>Clean lines. Clear confidence.</strong>
          </div>
          <div className="roof-detail" aria-hidden="true">
            <span>01</span>
            <i />
            <span>Protection starts above</span>
          </div>
        </div>
      </section>

      <section className="trust-ribbon" aria-label="Concept page strengths">
        <p>Designed to help a roofing prospect picture the finished result.</p>
        <div>
          <span>Focused offer</span>
          <span>Human language</span>
          <span>Responsive layout</span>
          <span>Easy to customize</span>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Core services</p>
            <h2>Lead with the work homeowners are actually looking for.</h2>
          </div>
          <p>
            Each service earns its place by answering a distinct homeowner need.
            The final site can expand these into dedicated pages around the
            contractor’s real work.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="card-topline">
                <span>{service.number}</span>
                <span aria-hidden="true">↗</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <small>{service.note}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="approach-visual">
          <div className="material-sample material-one">
            <span>01</span>
            <strong>Scope</strong>
          </div>
          <div className="material-sample material-two">
            <span>02</span>
            <strong>Material</strong>
          </div>
          <div className="material-sample material-three">
            <span>03</span>
            <strong>Finish</strong>
          </div>
        </div>

        <div className="approach-copy">
          <p className="eyebrow">Build trust before the first call</p>
          <h2>Make the details homeowners worry about easy to see.</h2>
          <p className="approach-lead">
            A premium roofing website should feel organized before it says the
            company is organized. That means useful answers, real project proof
            and no friction around the next step.
          </p>
          <ul>
            <li>
              <span>01</span>
              <div>
                <strong>Explain the scope</strong>
                <p>Show what is inspected, quoted and included.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Show the work</strong>
                <p>Replace concept visuals with approved local projects.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Set expectations</strong>
                <p>Make scheduling, communication and cleanup visible.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section process" id="process">
        <div className="process-intro">
          <p className="eyebrow">A simple project path</p>
          <h2>Three steps from concern to confidence.</h2>
        </div>
        <div className="process-grid">
          {process.map((item, index) => (
            <article key={item.title}>
              <span className="process-number">0{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="faq-heading">
          <p className="eyebrow">Questions, answered</p>
          <h2>Turn uncertainty into the next right step.</h2>
          <p>
            These are example answers for a sales concept. Production copy would
            reflect the roofer’s actual process, pricing and policies.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question}>
              <summary>
                <span>0{index + 1}</span>
                {faq.question}
                <i aria-hidden="true">+</i>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">The conversion moment</p>
          <h2>Ready for a roof you don’t have to worry about?</h2>
          <p>
            The final version can connect this form to the contractor’s inbox,
            CRM or booking tool.
          </p>
          <div className="contact-note">
            <span aria-hidden="true">◆</span>
            <div>
              <strong>Concept form</strong>
              <small>No message will be sent from this demo.</small>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" placeholder="Your name" required />
          </label>
          <label>
            Email or phone
            <input
              name="contact"
              type="text"
              placeholder="How should we reach you?"
              required
            />
          </label>
          <label>
            What does the roof need?
            <select name="service" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Roof replacement</option>
              <option>Roof repair</option>
              <option>Roof inspection</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label className="form-wide">
            A few details
            <textarea
              name="details"
              placeholder="Tell us what you’ve noticed."
              rows={4}
            />
          </label>
          <button className="button form-wide" type="submit">
            {submitted ? "Demo request received ✓" : "Request an assessment ↗"}
          </button>
          <p className="form-wide form-disclaimer">
            Demo only. This form stores and sends no information.
          </p>
        </form>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            N
          </span>
          <span>
            <strong>Northline</strong>
            <small>Roofing concept</small>
          </span>
        </a>
        <p>
          A fictional roofing website concept created for sales presentations.
          Replace all content with verified client information before launch.
        </p>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
        <small className="photo-credit">
          Concept photo by Tim Schmidbauer on Unsplash
        </small>
      </footer>
    </main>
  );
}
