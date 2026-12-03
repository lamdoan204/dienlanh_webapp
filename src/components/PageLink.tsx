import type { ComponentPropsWithoutRef } from 'react';
import type { ActiveTab } from '../types';
import { PAGE_PATHS } from '../routes';

type PageLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick'> & {
  tab: ActiveTab;
  navigate: (tab: ActiveTab) => void;
};

export function PageLink({ tab, navigate, ...props }: PageLinkProps) {
  return (
    <a
      {...props}
      href={PAGE_PATHS[tab]}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
            event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(tab);
      }}
    />
  );
}
