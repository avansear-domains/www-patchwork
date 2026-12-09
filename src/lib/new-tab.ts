// Every link inside a post opens in a new tab, whatever the post's HTML says.
export const newTabLinks = (html: string) =>
  html.replace(/<a\b([^>]*)>/gi, (_, attrs: string) =>
    `<a${attrs.replace(/\s(target|rel)\s*=\s*("[^"]*"|'[^']*'|\S+)/gi, "")} target="_blank" rel="noopener noreferrer">`);
