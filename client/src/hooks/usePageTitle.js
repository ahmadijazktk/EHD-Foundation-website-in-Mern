import { useEffect } from 'react';

const SITE = 'EHD Foundation';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} – Education, Health and Development`;
  }, [title]);
}
