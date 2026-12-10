import React, { forwardRef } from 'react';
import PropTypes from 'prop-types';
import PageBar from './PageBar';
import PixelIcon from './PixelIcon';
import { ICONS as APP_ICONS } from './HomePanel';
import './Panels.scss';

// the address is only put together when tapped, so the full address never
// appears in the page or the bundle for scrapers to pick up
const openEmail = (event) => {
  event.preventDefault();
  window.location.href = `mailto:${['erosdipede', 'gmail.com'].join('@')}`;
};

// 12x12 pixel-art marks for each site, one string per row
const ICONS = {
  // the cat, cut out of a circle
  GITHUB: [
    '...######...',
    '.##########.',
    '.#.######.#.',
    '##........##',
    '#..........#',
    '#..........#',
    '##........##',
    '###......###',
    '#.##....####',
    '##.....#####',
    '.###...####.',
    '...##..##...',
  ],
  // 'in' cut out of a rounded square
  LINKEDIN: [
    '.##########.',
    '############',
    '###.########',
    '############',
    '###.##...###',
    '###.##.##.##',
    '###.##.##.##',
    '###.##.##.##',
    '###.##.##.##',
    '############',
    '############',
    '.##########.',
  ],
  // a butterfly
  BLUESKY: [
    '............',
    '##........##',
    '###......###',
    '####....####',
    '#####..#####',
    '############',
    '.##########.',
    '..###..###..',
    '.####..####.',
    '.####..####.',
    '..##....##..',
    '............',
  ],
  // a bird, facing right
  TWITTER: [
    '........##..',
    '.......#####',
    '#.....####..',
    '##....####..',
    '.##..#####..',
    '.#########..',
    '..#######...',
    '...#####....',
    '....###.....',
    '.#####......',
    '..##........',
    '............',
  ],
  EMAIL: APP_ICONS.SOCIALS,
};

// the sites, in the order the D-pad moves through them; the email link has
// no href of its own, see openEmail
const LINKS = [
  { name: 'GITHUB', href: 'https://github.com/forkball' },
  { name: 'LINKEDIN', href: 'https://www.linkedin.com/in/erosdipede/' },
  { name: 'BLUESKY', href: 'https://bsky.app/profile/forkball.ca' },
  { name: 'TWITTER', href: 'https://twitter.com/forkball_vg' },
  { name: 'EMAIL', href: 'mailto:', onClick: openEmail },
];

// a stack of title blocks, each one a link: the site's mark and name
const SocialPanel = forwardRef(({ socialPanelIndex, goHome }, ref) => {
  return (
    <div
      ref={ref}
      className="handheld-screen__interface__content panel-social flex flex-col h-full w-full overflow-y-auto"
    >
      <div className="handheld-screen__interface__content__body flex flex-col text-left flex-1 mt-4">
        <ul className="social-links">
          {LINKS.map(({ name, href, onClick }, index) => (
            <li key={name}>
              <a
                className={`social-link${
                  socialPanelIndex === index ? ' social-link--selected' : ''
                }`}
                href={href}
                onClick={onClick}
                target="_blank"
                rel="noreferrer"
              >
                <PixelIcon className="social-link__icon" rows={ICONS[name]} />
                {name}/
              </a>
            </li>
          ))}
        </ul>
      </div>
      <PageBar
        hints={[
          ['A', 'SELECT'],
          ['B', 'BACK'],
        ]}
        blinkHints
        onHome={goHome}
      />
    </div>
  );
});

SocialPanel.propTypes = {
  socialPanelIndex: PropTypes.number,
  goHome: PropTypes.func,
};

SocialPanel.defaultProps = {
  socialPanelIndex: 0,
  goHome: () => {},
};

export default SocialPanel;
