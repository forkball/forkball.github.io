import React, { forwardRef, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import PageBar from './PageBar';
import StuddedDivider from './StuddedDivider';

// the portrait's art size; the image file is this drawn at 3x
const SPRITE_WIDTH = 153;
const SPRITE_HEIGHT = 144;

// how much CSS zoom (used to size the device on bigger screens) applies here
const zoomOf = (element) => {
  if (typeof element.currentCSSZoom === 'number') return element.currentCSSZoom;
  let zoom = 1;
  for (let node = element; node; node = node.parentElement) {
    zoom *= parseFloat(getComputedStyle(node).zoom) || 1;
  }
  return zoom;
};

// how many lines the name takes up
const linesOf = (element) => {
  const style = getComputedStyle(element);
  const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
  return Math.round(element.getBoundingClientRect().height / (lineHeight * zoomOf(element)));
};

// most lines the name may wrap to, as "EROS / DI PEDE"
const MAX_NAME_LINES = 2;

// how the text beside the sprite fits: lines the name takes, and whether
// any line is cut off
const fitOf = (name) => ({
  nameLines: linesOf(name),
  cutOff: [...name.parentElement.children].some((line) => line.scrollWidth > line.clientWidth + 1),
});

// size the sprite so each art pixel covers a whole number of screen pixels.
// The stylesheet sets the size it aims for at each screen size; this picks
// the nearest size that scales evenly on this display's pixel density,
// stepping down a size if the name would wrap onto a third line or the
// lines beside it would be cut off
const useCrispSprite = (imageRef, nameRef) => {
  useLayoutEffect(() => {
    const image = imageRef.current;
    const name = nameRef.current;
    if (!image || !name) return undefined;
    let densityQuery;
    const update = () => {
      image.style.width = '';
      image.style.height = '';
      const target = parseFloat(getComputedStyle(image).getPropertyValue('--portrait-width'));
      if (!target) return;
      const density = window.devicePixelRatio || 1;
      // screen pixels per CSS pixel of the image
      const ratio = density * zoomOf(image);
      const setScale = (scale) => {
        image.style.width = `${(SPRITE_WIDTH * scale) / ratio}px`;
        image.style.height = `${(SPRITE_HEIGHT * scale) / ratio}px`;
      };
      // the text may not fit worse than it does at the stylesheet's size
      const before = fitOf(name);
      const isCrowded = () => {
        const fit = fitOf(name);
        return (
          fit.nameLines > Math.max(MAX_NAME_LINES, before.nameLines) ||
          (fit.cutOff && !before.cutOff)
        );
      };
      let scale = Math.max(1, Math.round((target * ratio) / SPRITE_WIDTH));
      setScale(scale);
      while (scale > 1 && isCrowded()) {
        scale -= 1;
        setScale(scale);
      }
      // too few screen pixels to show every art pixel without crowding the
      // text: keep the stylesheet's size
      if (isCrowded()) {
        image.style.width = '';
        image.style.height = '';
      }

      // zooming or moving to another screen changes the density
      if (densityQuery) densityQuery.removeEventListener('change', update);
      densityQuery = window.matchMedia(`(resolution: ${density}dppx)`);
      densityQuery.addEventListener('change', update);
    };
    update();
    // the pixel font changes the name's width once it loads
    if (document.fonts) document.fonts.ready.then(update);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('resize', update);
      if (densityQuery) densityQuery.removeEventListener('change', update);
    };
  }, [imageRef, nameRef]);
};

const BioPanel = forwardRef(({ image, more, goHome }, ref) => {
  const imageRef = useRef(null);
  const nameRef = useRef(null);
  useCrispSprite(imageRef, nameRef);
  return (
    <div
      ref={ref}
      className="handheld-screen__interface__content flex flex-col h-full w-full overflow-y-auto"
    >
      <span className="scroll-anchor" />
      {/* laid out like a Pokédex entry: sprite, then name, title and stats */}
      <div id="landing-panel" className="dex-entry">
        <div className="dex-entry__portrait">
          <img ref={imageRef} src={image} alt="me" />
        </div>
        <div className="dex-entry__info">
          {/* keep the surname together when the name wraps */}
          <p id="name" ref={nameRef}>
            EROS DI&nbsp;PEDE
          </p>
          <p>SOFTWARE ENGINEER</p>
          <p className="dex-entry__stat">
            <span>CO.</span>
            <span>SHOPIFY</span>
          </p>
          <p className="dex-entry__stat">
            <span>SINCE</span>
            <span>2024</span>
          </p>
        </div>
      </div>
      <StuddedDivider />
      <div className="handheld-screen__interface__content__body flex flex-col">
        <div className="handheld-screen__content__body flex flex-col text-left hyphens">
          <span className="scroll-anchor" />
          <p>Hey! </p>
          <p>
            I&apos;m Eros, and I like making physical and digital games, and websites like this one!
          </p>
          <span className="scroll-anchor mb-4" />
          <p>
            I earned a Bachelor of Computer Science from Carleton University (Ottawa, Canada) in
            2021.
          </p>
          <span className="scroll-anchor mb-4" />
          <p>I was previously at Else Labs (an IoT startup), doing fullstack development.</p>
          <span className="scroll-anchor mb-4" />
          <p>
            I&apos;ve been at Shopify since 2024, doing fullstack development on payment methods.
          </p>
          <span className="scroll-anchor mb-4" />
          <p>
            I also play guitar, and like comics, music, film, and of course, playing physical and
            digital games.
          </p>
          <span className="scroll-anchor mb-4" />
          <p>Feel free to connect through my social platforms!</p>
        </div>
      </div>
      <PageBar hints={[['B', 'BACK']]} blinkHints more={more} onHome={goHome} />
    </div>
  );
});

BioPanel.propTypes = {
  image: PropTypes.string.isRequired,
  more: PropTypes.bool,
  goHome: PropTypes.func,
};

BioPanel.defaultProps = {
  more: false,
  goHome: () => {},
};

export default BioPanel;
