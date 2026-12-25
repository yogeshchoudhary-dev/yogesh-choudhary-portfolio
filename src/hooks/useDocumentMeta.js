import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export function useDocumentMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title || siteConfig.seo.defaultTitle;
    const fullDesc = description || siteConfig.seo.defaultDescription;
    const canonicalUrl = `${siteConfig.siteUrl.replace(/\/$/, '')}${path}`;

    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', fullDesc);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', fullDesc);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', fullDesc);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
  }, [title, description, path]);
}
