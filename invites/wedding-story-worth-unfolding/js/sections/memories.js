import { html } from '../lib/dom.js';
import { asset, photo } from '../lib/assets.js';
import { head } from './shared.js';

/**
 * The window positions of the four frames printed on the album artwork, as
 * percentages of the page (measured from the artwork).
 */
const SLOTS = {
  a: { left: 16.2, top: 15.3, width: 28.8, height: 36.2, rotate: 0 },
  b: { left: 48.0, top: 22.0, width: 28.7, height: 24.9, rotate: 8.5 },
  c: { left: 54.7, top: 52.4, width: 27.7, height: 33.8, rotate: 0 },
  d: { left: 16.2, top: 57.1, width: 34.8, height: 22.1, rotate: 0 },
};

const FRAME_SIZES = '(min-width: 900px) 170px, 34vw';

function slotContent(frame) {
  if (frame.photo) return photo(frame.photo, { alt: frame.alt, cls: 'slot__photo', sizes: FRAME_SIZES });
  return html`
    <div class="slot__paper">
      <span class="slot__note">${frame.note[0]}</span>
      ${frame.art ? asset(`sprite-${frame.art}-brown`, { cls: 'slot__sprite' }) : ''}
      <span class="slot__year">${frame.note[1]}</span>
    </div>`;
}

/** Chapter Eight: a lead portrait, the taped album page and one loose print. */
export function memoriesSheet(w) {
  const m = w.memories;
  return html`
  <article class="sheet sheet--ivory" data-theme="light">
    <section class="chapter memories" id="memories" data-nav="memories" aria-labelledby="memories-title">
      ${head({ eyebrow: m.eyebrow, title: m.title, id: 'memories-title' })}
      <p class="intro" data-reveal="up">${m.intro}</p>

      <div class="album-layout">
        <figure class="lead" data-reveal="lead">
          <div class="lead__window">
            <div class="lead__img" data-parallax="-0.06">
              ${photo(m.lead.photo, { alt: m.lead.alt, sizes: '(min-width: 900px) 420px, 80vw' })}
            </div>
          </div>
          <span class="lead__rule" aria-hidden="true"></span>
        </figure>

        <div class="album-stack">
          <div class="album-layer" data-parallax="-0.04">
            <div class="album" data-reveal="album">
              ${asset('album', { cls: 'album__page', alt: '' })}
              ${m.frames.map((f, i) => {
                const s = SLOTS[f.slot];
                return html`
                <div class="album__slot" style="--i:${i};left:${s.left}%;top:${s.top}%;width:${s.width}%;height:${s.height}%;--rot:${s.rotate}deg">
                  ${slotContent(f)}
                </div>`;
              })}
            </div>
          </div>
          <div class="print-layer" data-parallax="0.1">
            <figure class="print" data-reveal="print">
              <div class="print__window">${photo(m.print.photo, { alt: m.print.alt, sizes: '(min-width: 900px) 220px, 44vw' })}</div>
              <figcaption class="print__caption">${m.print.caption}</figcaption>
            </figure>
          </div>
          <span class="memories__twig" data-parallax="0.2" aria-hidden="true">${asset('sprite-twig-dark')}</span>
        </div>

        <ol class="captions">
          ${m.captions.map(
            (c, i) => html`
            <li class="caption caption--${i + 1}" data-reveal="up" style="--d:${i * 0.12}s">
              <span class="caption__index" aria-hidden="true">${c.index}.</span>
              <h3 class="caption__title">${c.title}</h3>
              <p class="caption__text">${c.text}</p>
            </li>`,
          )}
        </ol>
      </div>
    </section>
  </article>`;
}
