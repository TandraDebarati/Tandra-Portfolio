export type ContactMethod = {
  id: string;
  title: string;
  value: string;
  href: string;
  icon: 'mail' | 'github' | 'linkedin' | 'phone';
  external?: boolean;
  ariaLabel: string;
};

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    title: 'Email',
    value: 'tandrahcs@gmail.com',
    href: 'mailto:tandrahcs@gmail.com',
    icon: 'mail',
    ariaLabel: 'Email tandrahcs@gmail.com',
  },
  {
    id: 'github',
    title: 'GitHub',
    value: 'github.com/TandraDebarati',
    href: 'https://github.com/TandraDebarati',
    icon: 'github',
    external: true,
    ariaLabel: 'Open GitHub profile in new tab',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    value: 'linkedin.com/in/tandra-debarati-shome-851476185',
    href: 'https://www.linkedin.com/in/tandra-debarati-shome-851476185',
    icon: 'linkedin',
    external: true,
    ariaLabel: 'Open LinkedIn profile in new tab',
  },
];

export type SocialLink = {
  id: string;
  href: string;
  label: string;
  icon: 'mail' | 'github' | 'linkedin' | 'phone';
  external?: boolean;
};

export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    href: 'mailto:tandrahcs@gmail.com',
    label: 'Email',
    icon: 'mail',
  },
  {
    id: 'github',
    href: 'https://github.com/TandraDebarati',
    label: 'GitHub',
    icon: 'github',
    external: true,
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/in/tandra-debarati-shome-851476185',
    label: 'LinkedIn',
    icon: 'linkedin',
    external: true,
  },
];
