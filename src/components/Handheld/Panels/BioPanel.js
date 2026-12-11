import React, { forwardRef, useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import PageBar from './PageBar';
import StuddedDivider from './StuddedDivider';

// the portrait's art width; the image file is it drawn at 3x
const SPRITE_WIDTH = 153;
// most lines the name may wrap to, as "EROS / DI PEDE"
const MAX_NAME_LINES = 2;

// how much CSS zoom (used to size the device on bigger screens) applies here
const zoomOf = (element) => {
  if (typeof element.currentCSSZoom === 'number') return element.currentCSSZoom;
  let zoom = 1;
  for (let node = element; node; node = node.parentElement) {
    zoom *= parseFloat(getComputedStyle(node).zoom) || 1;
  }
  return zoom;
};

// size the sprite so each art pixel covers a whole number of screen pixels:
// the nearest such size to the stylesheet's, rounding up for a bigger sprite
// but stepping down if that crowds the text beside it more than the
// stylesheet's size does
const useCrispSprite = () => {
  const imageRef = useRef(null);
  const nameRef = useRef(null);
  useLayoutEffect(() => {
    const image = imageRef.current;
    const name = nameRef.current;
    let density;
    let densityQuery;
    let closed = false;

    const sizeSprite = () => {
      // lay out at the stylesheet's size first, to read its size and fit
      image.style.width = '';
      const target = parseFloat(getComputedStyle(image).width);
      // screen pixels per CSS pixel of the image
      const zoom = zoomOf(image);
      const ratio = (window.devicePixelRatio || 1) * zoom;
      const lineHeight = parseFloat(getComputedStyle(name).lineHeight) * zoom;
      const fit = () => ({
        nameLines: Math.round(name.getBoundingClientRect().height / lineHeight),
        cutOff: [...name.parentElement.children].some(
          (line) => line.scrollWidth > line.clientWidth + 1,
        ),
      });
      const before = fit();
      const isCrowded = () => {
        const now = fit();
        return (
          now.nameLines > Math.max(MAX_NAME_LINES, before.nameLines) ||
          (now.cutOff && !before.cutOff)
        );
      };
      for (
        let scale = Math.max(1, Math.round((target * ratio) / SPRITE_WIDTH));
        scale >= 1;
        scale -= 1
      ) {
        image.style.width = `${(SPRITE_WIDTH * scale) / ratio}px`;
        if (!isCrowded()) return;
      }
      // too few screen pixels for any even size: keep the stylesheet's
      image.style.width = '';
    };

    const update = () => {
      sizeSprite();
      // zooming or moving to another screen changes the density
      if (window.devicePixelRatio === density) return;
      density = window.devicePixelRatio;
      if (densityQuery) densityQuery.removeEventListener('change', update);
      densityQuery = window.matchMedia(`(resolution: ${density}dppx)`);
      densityQuery.addEventListener('change', update);
    };

    update();
    // the pixel font changes the name's width once it loads
    document.fonts.ready.then(() => {
      if (!closed) sizeSprite();
    });
    window.addEventListener('resize', update);
    return () => {
      closed = true;
      window.removeEventListener('resize', update);
      densityQuery.removeEventListener('change', update);
    };
  }, []);
  return { imageRef, nameRef };
};

const BioPanel = forwardRef(({ image, more, goHome }, ref) => {
  const { imageRef, nameRef } = useCrispSprite();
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
