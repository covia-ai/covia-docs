import React, {useState, type ReactNode} from 'react';
import Footer from '@theme-original/DocItem/Footer';
import type FooterType from '@theme/DocItem/Footer';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';

type Props = WrapperProps<typeof FooterType>;

// The build writes a Markdown copy of every page beside it (docusaurus-plugin-llms,
// generateMarkdownFiles). On Tau pages, offer it to people and their coding agents.
function markdownPath(pathname: string): string {
  return pathname.endsWith('/') ? `${pathname}index.md` : `${pathname}.md`;
}

function PageAsMarkdown(): ReactNode {
  const {pathname} = useLocation();
  const [status, setStatus] = useState<string>('');
  if (!pathname.startsWith('/tau')) {
    return null;
  }
  const href = markdownPath(pathname);
  const copy = async () => {
    try {
      const response = await fetch(href);
      if (!response.ok) throw new Error(String(response.status));
      await navigator.clipboard.writeText(await response.text());
      setStatus('Copied');
    } catch {
      setStatus('Could not copy: open the Markdown instead');
    }
  };
  return (
    <div className="tau-page-markdown">
      <button type="button" className="button button--sm button--secondary" onClick={copy}>
        Copy page as Markdown
      </button>
      <a className="button button--sm button--link" href={href}>
        View as Markdown
      </a>
      <a className="button button--sm button--link" href="/tau/llms.txt">
        llms.txt
      </a>
      <span className="tau-page-markdown__status" role="status">{status}</span>
    </div>
  );
}

export default function FooterWrapper(props: Props): ReactNode {
  return (
    <>
      <PageAsMarkdown />
      <Footer {...props} />
    </>
  );
}
