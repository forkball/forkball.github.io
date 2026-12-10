import React, { forwardRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import PageBar from './PageBar';
import PixelIcon from './PixelIcon';
import { APPS } from '../../../constants';

// 12x12 pixel-art icons, one string per row, '#' for a filled pixel
export const ICONS = {
  ABOUT: [
    '...######...',
    '..########..',
    '..#......#..',
    '..#.#..#.#..',
    '..#......#..',
    '..#..##..#..',
    '...#....#...',
    '....####....',
    '..########..',
    '.##########.',
    '############',
    '############',
  ],
  SKILLS: [
    '............',
    '............',
    '.......#....',
    '...#...##...',
    '..#...#..#..',
    '.#....#...#.',
    '#....#.....#',
    '.#...#....#.',
    '..#.#....#..',
    '...##...#...',
    '............',
    '............',
  ],
  // a folder
  PROJECTS: [
    '............',
    '.####.......',
    '#....#......',
    '#.....#####.',
    '############',
    '#..........#',
    '#..........#',
    '#..........#',
    '#..........#',
    '#..........#',
    '############',
    '............',
  ],
  // three sliders
  SETTINGS: [
    '...##.......',
    '...##.......',
    '############',
    '...##.......',
    '........##..',
    '........##..',
    '############',
    '........##..',
    '.....##.....',
    '.....##.....',
    '############',
    '.....##.....',
  ],
  SOCIALS: [
    '............',
    '.##########.',
    '#..........#',
    '#.#......#.#',
    '#..#....#..#',
    '#...#..#...#',
    '#....##....#',
    '#..........#',
    '#..........#',
    '.##########.',
    '............',
    '............',
  ],
};

// home screen: a grid of apps, one per section, opened with A or a tap
const HomePanel = forwardRef(({ homeIndex, openApp, more }, ref) => {
  // short screens can't show every row, so keep the selected app in view
  useEffect(() => {
    const panel = ref && ref.current;
    if (!panel) return;
    const selected = panel.querySelector('.app-tile--selected');
    if (selected) selected.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [homeIndex]);

  return (
    <div
      ref={ref}
      className="handheld-screen__interface__content panel-home flex flex-col h-full w-full overflow-y-auto"
    >
      <ol className="panel-home__grid">
        {APPS.map(({ label, section }, index) => (
          <li key={label}>
            <button
              type="button"
              className={`app-tile${homeIndex === index ? ' app-tile--selected' : ''}`}
              onClick={() => openApp(section)}
            >
              <span className="app-tile__frame">
                <span className="app-tile__face">
                  <PixelIcon className="app-tile__icon" rows={ICONS[label]} />
                </span>
              </span>
              <span className="app-tile__label">{label}</span>
            </button>
          </li>
        ))}
      </ol>
      <PageBar hints={[['A', 'SELECT']]} blinkHints more={more} />
    </div>
  );
});

HomePanel.propTypes = {
  homeIndex: PropTypes.number,
  openApp: PropTypes.func,
  more: PropTypes.bool,
};

HomePanel.defaultProps = {
  homeIndex: 0,
  openApp: () => {},
  more: false,
};

export default HomePanel;
