import { useEffect } from 'react';
import { seoConfig } from '../../config';

export function Meta(): null {
  useEffect(() => {
    document.title = seoConfig.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', seoConfig.description);
    }
  }, []);

  return null;
}

