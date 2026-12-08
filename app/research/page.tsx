import React from "react";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import { PublicationList } from "@/components/PublicationList";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Research: Hybrid Physics-ML Forecasting & Remote Sensing",
  description:
    "Ahmed Ibrahim Asl's research: hybrid physics-ML forecasting, remote-sensing segmentation and change detection, and edge deployment of ML models. Publications, manuscripts under review, and research CV.",
  pathname: "/research/"
});

const interests = [
  {
    title: "Hybrid physics-ML forecasting",
    body: "When a physics prior and the data disagree, a hybrid model can quietly learn the wrong correction. I work on training-only diagnostics that detect this before any test data is used, on real wind-farm SCADA data."
  },
  {
    title: "Remote sensing",
    body: "Semantic segmentation of aerial images of Egypt, and semantic change detection evaluated under controlled degradation of bitemporal images."
  },
  {
    title: "ML on edge hardware",
    body: "An embedded-systems background (ESP32, Jetson, Raspberry Pi, OTA pipelines) for taking models from a notebook onto devices in the field."
  }
];

const underReview = [
  {
    title:
      "Diagnosing Physics-Data Mismatch in Hybrid Learning Through Correction Capacity: A Training-Only Framework for Wind Power Forecasting",
    authors: "A.I. Asl, B.M. El-Den",
    note: "First author. Manuscript under review, Q1 journal."
  },
  {
    title:
      "Semantic Change Detection in Remote Sensing with Zero-Gated Reliability-Guided Fusion: A Controlled Evaluation on Clean and Degraded Bitemporal Images",
    authors: "B.M. El-Den, A.I. Asl",
    note: "Co-author. Manuscript under review, Springer."
  }
];

export default function ResearchPage() {
  return (
    <div className="asl-page research-page">
      <section className="page-intro shell asl-page-intro">
        <p className="eyebrow">Research / open to remote RA roles</p>
        <h1>Research</h1>
        <p className="page-lede">
          Machine-learning research on hybrid physics-ML forecasting and remote sensing,
          with an embedded-systems background for deploying models on edge hardware.
          I am open to remote research assistant roles.
        </p>
        <div className="research-links">
          <a className="btn-primary" href={profile.researchCv} target="_blank" rel="noreferrer">
            Research CV (PDF) ↗
          </a>
          <a className="btn-secondary" href={profile.scholar} target="_blank" rel="noreferrer">
            Google Scholar ↗
          </a>
          <a className="btn-secondary" href={profile.orcid} target="_blank" rel="noreferrer">
            ORCID 0009-0001-4557-3641 ↗
          </a>
          <a className="btn-secondary" href="https://github.com/eng-asl" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <h2>Research interests</h2>
          </div>
        </div>
        <div className="research-interest-grid">
          {interests.map((item) => (
            <article className="research-interest" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-ink research-record-section">
        <div className="shell research-feed">
          <div className="section-heading research-feed-heading">
            <div>
              <h2>Publications</h2>
              <p className="section-intro">
                Three peer-reviewed papers, as listed on my Google Scholar profile.
              </p>
            </div>
          </div>
          <PublicationList />
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <h2>Under peer review</h2>
          </div>
        </div>
        <div className="research-interest-grid research-review-grid">
          {underReview.map((item) => (
            <article className="research-interest" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.authors}</p>
              <p className="research-note">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <h2>Research software: hybrid-guard</h2>
            <p className="section-intro">
              An open-source Python package, still in development, that implements the
              diagnostics from two papers now under peer review. Documentation,
              notebooks and CI are public.
            </p>
          </div>
        </div>
        <div className="research-links">
          <Link className="btn-secondary" href="/hybrid-guard/">Open hybrid-guard</Link>
          <a className="text-link" href="https://github.com/eng-asl/hybrid-guard" target="_blank" rel="noreferrer">
            Source on GitHub ↗
          </a>
        </div>
      </section>
    </div>
  );
}
