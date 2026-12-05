// Cuts text at the last whole word within the limit and adds an ellipsis
export function truncateText(text: string, limit: number) {
  if (text.length <= limit) return text
  const limited = text.substring(0, limit)
  return limited.substring(0, limited.lastIndexOf(" ")) + "..."
}
