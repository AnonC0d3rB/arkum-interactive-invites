import { config } from '../config.js';
import { assetSizes } from '../generated/asset-sizes.js';
import { photoSizes } from '../generated/photo-sizes.js';
import { esc, raw } from './dom.js';

export const assetUrl = (name) => `${config.assets}${name}.webp`;

/**
 * <img> for a supplied artwork asset. Intrinsic dimensions come from the
 * generated manifest so the browser can reserve space before decode.
 */
export function asset(name, { alt = '', cls = '', eager = false, attrs = '' } = {}) {
  const [w, h] = assetSizes[name] || [];
  return raw(
    `<img class="${esc(cls)}" src="${esc(assetUrl(name))}" alt="${esc(alt)}"` +
      (w ? ` width="${w}" height="${h}"` : '') +
      ` decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} draggable="false"` +
      (attrs ? ` ${attrs}` : '') +
      '>',
  );
}

/**
 * Responsive <img> for a photograph. `name` is either a processed photo (see
 * generated/photo-sizes.js) or a plain path. `sizes` says how wide it is shown.
 */
export function photo(name, { alt = '', cls = '', sizes = '100vw' } = {}) {
  const meta = photoSizes[name];
  const common = `class="${esc(cls)}" alt="${esc(alt)}" loading="lazy" decoding="async" draggable="false"`;
  if (!meta) return raw(`<img ${common} src="${esc(name)}">`);
  const file = (w) => `${config.photos}${name}-${w}.webp`;
  const mid = meta.widths[Math.floor((meta.widths.length - 1) / 2)];
  return raw(
    `<img ${common} src="${esc(file(mid))}" srcset="${esc(meta.widths.map((w) => `${file(w)} ${w}w`).join(', '))}"` +
      ` sizes="${esc(sizes)}" width="${mid}" height="${Math.round(mid / meta.ratio)}">`,
  );
}

/** Supplied line artwork re-inked in champagne, for use on black stationery. */
export function goldInk(name) {
  const [w, h] = assetSizes[name];
  return raw(`<span class="ink" style="-webkit-mask-image:url('${assetUrl(name)}');mask-image:url('${assetUrl(name)}');aspect-ratio:${w}/${h}"></span>`);
}
