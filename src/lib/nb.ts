// Typografia polska: krótkie słowa (w, z, i, a, o, u, do, na, od, po, ze, we, za, że…) i liczby
// nie zostają same na końcu linii. Spacja po nich zamienia się na twardą spację.
const NBSP = ' ';
const one = '[aiouwzAIOUWZ]';
const two = '[Dd]o|[Nn]a|[Oo]d|[Pp]o|[Zz]e|[Ww]e|[Zz]a|[Żż]e|[Bb]y|[Kk]u|\\d+(?:[,.–-]\\d+)*';
// nie łączy w łańcuch („po 10 na stronę” dalej może się złamać), wiąże tylko ze zwykłym słowem
const re = new RegExp(`(^|[\\s>(„"/])(${one}|${two})[ \\t\\n]+(?!(?:${two})[\\s\u00A0])(?=[^\\s<])`, 'g');
export const nb = (s: string): string => (s ? s.replace(re, `$1$2${NBSP}`).replace(re, `$1$2${NBSP}`) : s);

// Dla całego HTML: zmienia tylko tekst, pomija znaczniki, <script>, <style> i <textarea>.
export const nbHtml = (html: string): string =>
  html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<textarea[\s\S]*?<\/textarea>|<[^>]+>)/i)
    .map((part, i) => (i % 2 ? part : nb(part))).join('');
