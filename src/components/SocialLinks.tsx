import React from 'react';
import { FaGithub, FaKaggle, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';

const links = [
  { name: 'GitHub', href: profile.links.github, Icon: FaGithub },
  { name: 'LinkedIn', href: profile.links.linkedin, Icon: FaLinkedin },
  { name: 'Kaggle', href: profile.links.kaggle, Icon: FaKaggle },
];

const SocialLinks: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <ul className="flex items-center gap-5">
    {links.map(({ name, href, Icon }) => (
      <li key={name}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="-m-2 inline-flex p-2 text-muted transition-colors hover:text-accent"
        >
          <Icon size={size} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
