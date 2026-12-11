// Pure helpers shared by the WhatsApp handoff and the copy-brief action.
export function formatProjectBrief(brief) {
  return [
    '*NEW PROJECT ENQUIRY | MCL TECH*',
    '',
    'Hello MCL Tech! I would like to discuss a new project.',
    '',
    `*Name:* ${brief.name.trim()}`,
    `*Email:* ${brief.email.trim()}`,
    `*Project type:* ${brief.type.trim()}`,
    '',
    '*Project details:*',
    brief.details.trim(),
    '',
    'Thank you!',
  ].join('\n');
}

export function projectWhatsAppUrl(baseUrl, brief) {
  const url = new URL(baseUrl);
  url.searchParams.delete('text');
  const separator = url.search ? '&' : '?';
  url.hash = '';
  return `${url.href}${separator}text=${encodeURIComponent(formatProjectBrief(brief))}`;
}
