/* Settings for assets/css/tailwind.css, shared by index.html, recruiter.html and astro-catalog.html.
   Rebuild after using a Tailwind class that has no effect yet (run from the site folder):
     npx tailwindcss@3.4.19 -o assets/css/tailwind.css --minify
   Classes used in the HTML files are found automatically. The safelist adds common ones
   that aren't used yet, so small edits usually work without a rebuild. */
const colors = ['bg', 'panel', 'line', 'alt', 'ink', 'mute', 'orange'];
const steps = '(0|1|2|3|4|5|6|8|10|12|16|20|24)';
module.exports = {
  content: ['./*.html'],
  safelist: [
    'flex', 'grid', 'block', 'inline', 'inline-block', 'inline-flex', 'hidden', 'relative', 'absolute', 'flex-wrap', 'flex-col', 'flex-row', 'flex-1', 'shrink-0',
    'italic', 'uppercase', 'normal-case', 'underline', 'whitespace-nowrap', 'break-words', 'mx-auto', 'ml-auto', 'mr-auto', 'w-full', 'h-full', 'w-auto', 'h-auto',
    'object-cover', 'object-contain', 'overflow-hidden', 'rounded', 'rounded-full', 'border-0', 'border-2', 'aspect-square', 'aspect-video',
    'md:flex', 'md:grid', 'md:block', 'md:hidden', 'md:flex-row', 'md:order-1', 'md:order-2', 'order-1', 'order-2',
    { pattern: new RegExp('^(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap)-' + steps + '$'), variants: ['md'] },
    { pattern: new RegExp('^space-(x|y)-' + steps + '$') },
    { pattern: /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)$/, variants: ['md'] },
    { pattern: /^text-(left|center|right)$/ },
    { pattern: /^font-(sans|mono|normal|medium|semibold|bold)$/ },
    { pattern: /^(leading|tracking)-(none|tight|snug|normal|relaxed|wide|wider|widest)$/ },
    { pattern: /^(grid-cols|col-span)-(1|2|3|4|5|6|7|8|9|10|11|12)$/, variants: ['md'] },
    { pattern: /^(items|justify|self)-(start|center|end|between|stretch)$/ },
    { pattern: /^max-w-(xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|none|full)$/ },
    { pattern: new RegExp('^(bg|text|border)-(' + colors.join('|') + ')$'), variants: ['hover'] },
  ],
  theme: { extend: {
    fontFamily: { sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'], mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'] },
    colors: Object.fromEntries(colors.map(k => [k, `rgb(var(--${k}) / <alpha-value>)`])),
  } },
};
