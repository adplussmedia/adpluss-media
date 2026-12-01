import { useEffect } from 'react';

export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | AdPluss Media` : 'AdPluss Media | Digital Marketing & Creative Agency';
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
  }, [title, description]);
}
