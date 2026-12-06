import { rfCalculatorSlugs } from "../../data/rf-calculators.js";
import type { Locale } from "./types";

const localizedRoots = ["/", "/about/", "/contact/", "/work/", "/tools/", "/notes/"];
// Only routes with a real page under app/ar; anything else would link to a 404.
const localizedNested = [/^\/tools\/category\/[^/]+\/$/, /^\/tools\/(satellite|rf)\/[^/]+\/$/];
const legacyRfSlugs = new Set<string>(rfCalculatorSlugs);

function normalize(pathname: string) {
  const clean = `/${pathname}`.replace(/\/{2,}/g, "/");
  return clean.endsWith("/") ? clean : `${clean}/`;
}

function resolveCanonicalEnglishToolPath(englishPath: string) {
  const match = englishPath.match(/^\/tools\/satellite\/([^/]+)\/$/);
  if (match && legacyRfSlugs.has(match[1])) {
    return `/tools/rf/${match[1]}/`;
  }
  return englishPath;
}

export function toLocalePath(pathname: string, locale: Locale) {
  const normalized = normalize(pathname);
  const rawEnglishPath = normalized.startsWith("/ar/") ? normalize(normalized.slice(3)) : normalized;
  const englishPath = resolveCanonicalEnglishToolPath(rawEnglishPath);
  if (locale === "en") return englishPath;
  const translated = localizedRoots.includes(englishPath) || localizedNested.some((pattern) => pattern.test(englishPath));
  if (translated) return englishPath === "/" ? "/ar/" : `/ar${englishPath}`;
  if (englishPath.startsWith("/notes/")) return "/ar/notes/";
  if (englishPath.startsWith("/work/")) return "/ar/work/";
  if (englishPath.startsWith("/tools/")) return "/ar/tools/";
  return "/ar/";
}

export function toLocalizedToolPath(pathname: string, locale: Locale) {
  const normalized = normalize(pathname);
  const canonicalEnglish = resolveCanonicalEnglishToolPath(
    normalized.startsWith("/ar/") ? normalize(normalized.slice(3)) : normalized
  );
  if (locale === "en") return canonicalEnglish;
  if (/^\/tools\/(satellite|rf)\/[^/]+\/$/.test(canonicalEnglish)) return `/ar${canonicalEnglish}`;
  return canonicalEnglish;
}
