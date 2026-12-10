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

// a site's name, with its pixel mark in front
function SocialHeading({ name }) {
  return (
    <h2 className="social-heading">
      <PixelIcon className="social-heading__icon" rows={ICONS[name]} />
      {name}/
    </h2>
  );
}

SocialHeading.propTypes = {
  name: PropTypes.oneOf(Object.keys(ICONS)).isRequired,
};

const SocialPanel = forwardRef(({ socialPanelIndex, goHome }, ref) => {
  return (
    <div
      ref={ref}
      className="handheld-screen__interface__content panel-social flex flex-col h-full w-full overflow-y-auto"
    >
      <div className="handheld-screen__interface__content__body flex flex-col text-left flex-1 mt-4">
        <div className="flex flex-col flex-1 gap-3">
          <div>
            <SocialHeading name="GITHUB" />
            <a
              className={`${socialPanelIndex === 0 && 'selected'} `}
              href="https://github.com/forkball"
              target="_blank"
              rel="noreferrer"
            >
              FORKBALL
            </a>
          </div>
          <div>
            <SocialHeading name="LINKEDIN" />
            <a
              className={`${socialPanelIndex === 1 && 'selected'} `}
              href="https://www.linkedin.com/in/erosdipede/"
              target="_blank"
              rel="noreferrer"
            >
              EROS DI PEDE
            </a>
          </div>
          <div>
            <SocialHeading name="BLUESKY" />
            <a
              className={`${socialPanelIndex === 2 && 'selected'} `}
              href="https://bsky.app/profile/forkball.ca"
              target="_blank"
              rel="noreferrer"
            >
              FORKBALL
            </a>
          </div>
          <div>
            <SocialHeading name="TWITTER" />
            <a
              className={`${socialPanelIndex === 3 && 'selected'} `}
              href="https://twitter.com/forkball_vg"
              target="_blank"
              rel="noreferrer"
            >
              FORKBALL_VG
            </a>
          </div>
          <div>
            <SocialHeading name="EMAIL" />
            <a
              id="cheeky-email"
              className={`${socialPanelIndex === 4 && 'selected'} `}
              href="mailto:"
              onClick={openEmail}
            >
              EROSDIPEDE [AT] GMAIL [DOT] COM
            </a>
          </div>
        </div>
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
