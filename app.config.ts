export default defineAppConfig({
  docus: {
    locale: 'de',
  },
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
  },
})
