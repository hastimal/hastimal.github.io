export function highlightAuthor(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(
    /(Hastimal Jangid|Jangid, Hastimal)/g,
    '<strong class="author-self">$1</strong>'
  );
}
