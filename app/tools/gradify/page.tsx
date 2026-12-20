import Link from 'next/link';
import { gradifySections } from '@/data/gradify-sections';
import styles from '@/components/tools/gradify/GradifyWorkspace.module.css';
import { createPageMetadata } from '@/lib/seo';
import { ToolDirectAnswer, ToolSearchHook, ToolSearchSchema } from '@/components/tools/ToolSearchHook';
import { ToolHeader } from '@/components/tools/ToolHeader';
import { getToolSearchHook } from '@/data/tool-search-hooks';
import '@/components/tools/gradify/delta.generated.css';
import '@/components/tools/gradify/delta-theme.css';

const searchHook = getToolSearchHook('gradify')!;

export const metadata = createPageMetadata({
  title: searchHook.seoTitle,
  description: searchHook.metaDescription,
  pathname: '/tools/gradify/',
});

export default function GradifyPage() {
  return <div className={`${styles.workspace} tool-inset`}>
    <ToolHeader title="Gradify" summary="GPA, graduation plan and grading scales for university students. Choose a tool, then choose your university inside it." backHref="/tools/category/workbenches/" backLabel="Workbenches" />
    <ToolSearchSchema slug="gradify" />
    <div className={styles.sectionCards} data-tool-body>{gradifySections.map(section => <Link className={styles.sectionCard} href={`/tools/gradify/${section.slug}/`} key={section.slug}><span className={styles.eyebrow}>{section.label}</span><h2>{section.title}</h2><p>{section.detail}</p><span className={styles.sectionAction}>Open</span></Link>)}</div>
    <ToolDirectAnswer slug="gradify" />
    <ToolSearchHook slug="gradify" />
  </div>;
}
