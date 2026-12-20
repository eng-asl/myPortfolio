import React from "react";
import Link from "next/link";
import { ProfilePortrait } from "@/components/ProfilePortrait";
import { PublicImage } from "@/components/PublicImage";
import { DeviceLayers } from "@/components/model3d/DeviceLayers";
import { PostCard } from "@/components/PostCard";
import { profile, projects, workingMethod } from "@/data/portfolio";
import { workCategories } from "@/data/work-categories";
import { engineeringTools } from "@/data/tools";
import { calculators } from "@/data/calculators";
import { CalculatorThumbnail } from "@/components/tools/CalculatorThumbnail";
import { getAllPosts } from "@/lib/content";
import { getSecurityNotesAsPostSummaries } from "@/data/notes/security";
import { getElectronicsNotesAsPostSummaries } from "@/data/notes/electronics";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/types";
import { JsonLd } from "@/components/JsonLd";
import { createHomePageJsonLd } from "@/lib/seo";

// English project/tool/note copy is technical prose (component names, protocols,
// measured outcomes) that stays in English per the site's translation policy even
// on the Arabic page; dir="auto" keeps that text reading LTR inside the RTL layout
// instead of being mirrored.
const TECH_DIR = "auto";

// Shown on the home page next to the six workbenches
const homeCalculators = ["resistor-color-code-calculator", "voltage-divider-calculator"];

export function HomePageView({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const isAr = locale === "ar";
  const prefix = isAr ? "/ar" : "";
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const featuredTools = [
    ...engineeringTools,
    ...calculators.filter((tool) => homeCalculators.includes(tool.slug)).map((tool) => ({ id: tool.slug, title: tool.title, description: tool.summary, href: `/tools/${tool.slug}`, coverImage: undefined }))
  ].slice(0, 8);
  // Electronics notes are pinned first; the rest follow newest first.
  const byNewest = (a: { updatedAt?: string; publishedAt: string }, b: { updatedAt?: string; publishedAt: string }) =>
    Date.parse(b.updatedAt || b.publishedAt) - Date.parse(a.updatedAt || a.publishedAt);
  const notes = [
    ...getElectronicsNotesAsPostSummaries().sort(byNewest),
    ...[...getSecurityNotesAsPostSummaries(), ...getAllPosts()].sort(byNewest)
  ].slice(0, 3);

  return (
    <div className={`home-page${isAr ? " asl-arabic-page" : ""}`}>
      <JsonLd data={createHomePageJsonLd(locale)} />
      <section className="home-hero shell">
        <div className="home-hero-copy">
          <p className="eyebrow">
            <span>001</span> {isAr ? dictionary.home.role : profile.role} / {dictionary.home.roleSuffix}
          </p>
          <div className="home-mobile-identity">
            <PublicImage
              src={profile.portrait}
              alt={profile.name}
              sizes="(max-width: 560px) 112px, 84px"
              loading="eager"
              fetchPriority="high"
            />
            <div className="home-mobile-identity-copy">
              <strong>{isAr ? "أحمد إبراهيم عسل" : profile.name}</strong>
              <small>{isAr ? dictionary.home.role : profile.role}</small>
              <span className="home-mobile-capabilities">{dictionary.home.capabilities}</span>
            </div>
          </div>
          <div className="home-title-stack">
            {!isAr && (
              <p className="home-title-ar home-title-ar-desktop" lang="ar" dir="rtl">
                فكّك المشكلة
              </p>
            )}
            <h1 lang={isAr ? "ar" : undefined} dir={isAr ? "rtl" : undefined}>
              <span className="home-copy-desktop">
                {dictionary.home.heroDesktopMain}
                <b>{dictionary.home.heroDesktopAccent}</b>
              </span>
              <span className="home-copy-mobile home-mobile-headline">
                <span className="home-mobile-title-line">{dictionary.home.heroMobileLine1}</span>
                <b className="home-mobile-title-line">{dictionary.home.heroMobileLine2}</b>
              </span>
            </h1>
          </div>
          <p className="home-intro">
            {isAr ? (
              <>
                <span className="home-copy-desktop">
                  أنا {profile.name}. بحوّل متطلبات المنتجات المعقدة إلى دوائر إلكترونية وفيرموير وتطبيقات متصلة مختبرة عمليًا ضمن مسار مسؤول واحد.
                </span>
                <span className="home-copy-mobile">بحوّل الفيرموير والإلكترونيات المتصلة لنماذج أولية شغالة فعليًا.</span>
              </>
            ) : (
              <>
                <span className="home-copy-desktop">
                  End-to-end smart hardware prototyping from PCB and firmware to connected mobile
                  and web software, built as one accountable system.
                </span>
                <span className="home-copy-mobile">I turn firmware and connected electronics into working prototypes.</span>
              </>
            )}
          </p>
          <p className="home-research-line">
            {isAr ? (
              <>متاح أيضًا لوظائف مساعد باحث عن بُعد في الذكاء الاصطناعي على الأنظمة المدمجة والموثوقية. <Link href="/research/">الأبحاث ←</Link></>
            ) : (
              <>Also open to remote research assistant roles in embedded AI and reliability. <Link href="/research/">Research →</Link></>
            )}
          </p>
          <div className="home-actions">
            <Link className="btn-primary home-action-primary" href={`${prefix}/work/`}>
              {dictionary.actions.viewProjects}
            </Link>
            <Link className="btn-secondary home-action-tools" href={`${prefix}/tools/`}>
              {dictionary.actions.exploreTools}
            </Link>
          </div>
          <nav className="home-quick-access" aria-label={isAr ? "روابط تقييم سريعة" : "Quick evaluation links"}>
            <a href={profile.cv} target="_blank" rel="noreferrer">
              {isAr ? "السيرة الذاتية (CV) ↗" : "CV (PDF) ↗"}
            </a>
            <a href={profile.researchCv} target="_blank" rel="noreferrer">
              {isAr ? "السيرة البحثية ↗" : "Research CV ↗"}
            </a>
            <Link href="/research/">
              {isAr ? "الأبحاث والمؤلفات" : "Research & Papers"}
            </Link>
            <Link href={`${prefix}/notes/`}>
              {isAr ? "الملاحظات الهندسية" : "Field Notes"}
            </Link>
            <a href={profile.scholar} target="_blank" rel="noreferrer">
              Google Scholar ↗
            </a>
          </nav>
          {!isAr && (
            <p className="home-title-ar home-title-ar-mobile" lang="ar" dir="rtl">
              فكّك المشكلة. وابني الحل.
            </p>
          )}
        </div>
        <aside className="home-portrait" aria-label="Ahmed Ibrahim Asl profile">
          <div className="portrait-instrument">
            <ProfilePortrait context="home" />
            <div className="portrait-id">
              <span>Ahmed Ibrahim Asl</span>
              <strong>101</strong>
              <span lang="ar" dir="rtl">أحمد إبراهيم عسل</span>
            </div>
          </div>
          <div className="portrait-status">
            <span>{isAr ? dictionary.home.role : profile.role}</span>
            <span>AGENT 101</span>
          </div>
        </aside>
      </section>

      <DeviceLayers locale={locale} />

      <section className="home-section shell">
        <header className="home-section-head">
          <div>
            <p className="eyebrow"><span>002</span> {dictionary.home.evidenceEyebrow}</p>
            <h2>{dictionary.home.evidenceHeading}</h2>
          </div>
          <p>{dictionary.home.evidenceSub}</p>
        </header>
        <div className="project-ledger">
          {featuredProjects.map((project, index) => (
            <Link
              className={`project-entry project-entry-${index + 1}`}
              href={`/work/${workCategories.find((group) => group.categories.includes(project.category))?.id}/${project.slug}/`}
              key={project.slug}
            >
              <PublicImage src={project.image} alt="" sizesPreset="home-project" />
              <span className="project-index">0{index + 1}</span>
              <div className="project-copy" dir={isAr ? "ltr" : undefined} lang={isAr ? "en" : undefined}>
                <p>{project.category} / {project.year}</p>
                <h3>{project.title}</h3>
                <span>{project.outcome}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link className="text-link" href={`${prefix}/work/`}>{dictionary.home.readProjectLog}</Link>
      </section>

      <section className="home-section shell home-workbench">
        <header className="home-section-head">
          <div>
            <p className="eyebrow"><span>003</span> {dictionary.home.workbenchEyebrow}</p>
            <h2>{dictionary.home.workbenchHeading}</h2>
          </div>
          <p>{dictionary.home.workbenchSub}</p>
        </header>
        <div className="tool-ledger">
          {featuredTools.map((tool) => (
            <Link className="tool-entry" href={tool.href} key={tool.id}>
              <div className="tool-cover" aria-hidden="true">
                {tool.coverImage ? <PublicImage src={tool.coverImage} alt="" original /> : <CalculatorThumbnail visualKey={tool.id} title={tool.title} />}
              </div>
              <div className="tool-copy" dir={isAr ? "ltr" : undefined} lang={isAr ? "en" : undefined}>
                <h3>{tool.title}</h3>
                <span>{tool.description}</span>
              </div>
            </Link>
          ))}
        </div>
        <Link className="text-link" href={`${prefix}/tools/`}>{dictionary.home.openWorkbench}</Link>
      </section>

      <section className="home-section shell home-brain">
        <header className="home-section-head">
          <div>
            <p className="eyebrow"><span>004</span> {dictionary.home.brainEyebrow}</p>
            <h2>{dictionary.home.brainHeading}</h2>
          </div>
          <p>{dictionary.home.brainSub}</p>
        </header>
        <div className="notes-list" dir={isAr ? "ltr" : undefined} lang={isAr ? "en" : undefined}>
            {notes.map((note, index) => {
              const noteHref = note.href ? `${note.href.replace(/\/?$/, "/")}` : `/notes/${note.slug}/`;
              return <PostCard key={note.slug} post={{ ...note, href: noteHref }} index={index} />;
            })}
        </div>
        <Link className="text-link" href={`${prefix}/notes/`}>{dictionary.home.browseNotes}</Link>
      </section>

      <section className="home-method shell">
        <p className="eyebrow"><span>005</span> {dictionary.home.methodEyebrow}</p>
        <div className="method-grid">
          {workingMethod.map((item) => (
            <div key={item.step}>
              <span>{item.step}</span>
              <h3>{item[isAr ? "ar" : "en"].label}</h3>
              <p>{item[isAr ? "ar" : "en"].description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
