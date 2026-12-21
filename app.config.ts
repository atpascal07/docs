export default defineAppConfig({
  docus: {
    locale: 'de',
  },
  // Hide Docus-generated GitHub navigation and per-page edit/report links.
  github: null,
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'zinc',
    },
    pageCard: {
      slots: {
        root: 'rounded-2xl overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-lg',
        spotlight: 'rounded-[inherit]',
        container: 'p-5 sm:p-6',
      },
    },
    card: {
      slots: {
        root: 'rounded-2xl overflow-hidden',
      },
    },
    button: {
      slots: {
        base: 'rounded-xl',
      },
    },
    badge: {
      slots: {
        base: 'rounded-full',
      },
    },
    contentNavigation: {
      variant: 'pill',
      highlight: true,
      highlightColor: 'primary',
      slots: {
        list: 'flex flex-col gap-1',
        listWithChildren: 'ms-3 border-s border-default ps-2',
        itemWithChildren: 'flex flex-col gap-1 mb-3',
        trigger: 'font-bold text-highlighted',
        link: 'group relative w-full rounded-xl px-3 py-2 before:inset-y-0.5 before:inset-x-0 before:rounded-xl flex items-center gap-2.5 text-sm transition-colors',
        linkLeadingIcon: 'shrink-0 size-5',
        linkTitle: 'truncate',
      },
    },
  },
})
