export function highlightAuthor(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(
    /Hastimal Jangid/g,
    '<strong class="author-self">Hastimal Jangid</strong>'
  );
}
