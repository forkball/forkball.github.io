import React from 'react';
import PropTypes from 'prop-types';

// draws pixel art given as one string per row, '#' for a filled pixel,
// in the current text colour
function PixelIcon({ rows, className }) {
  const size = rows.length;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
    >
      {rows.map((row, y) =>
        row.split('').map((pixel, x) =>
          pixel === '#' ? (
            // eslint-disable-next-line react/no-array-index-key
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
          ) : null,
        ),
      )}
    </svg>
  );
}

PixelIcon.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.string).isRequired,
  className: PropTypes.string,
};

PixelIcon.defaultProps = {
  className: undefined,
};

export default PixelIcon;
