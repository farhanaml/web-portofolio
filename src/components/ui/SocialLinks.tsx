interface SocialLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface SocialLinksProps {
  links: SocialLink[];
}

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="flex gap-4">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="hover:opacity-75 transition-opacity"
        >
          {link.icon ?? link.label}
        </a>
      ))}
    </div>
  );
}
