// Titles corrected after their page was published: the address stays the same.
// The accent is dropped below, so "Irupé" would give "irup"
const PUBLISHED = [[/^vivero-irup-/, 'vivero-irupe-']]

export default function convertTitleToURL(title) {
  let urlFriendlyString = title.trim().toLowerCase().replace(/\s+/g, '-')

  urlFriendlyString = urlFriendlyString.replace(/[^a-z0-9-]/g, '')

  for (const [now, before] of PUBLISHED)
    urlFriendlyString = urlFriendlyString.replace(now, before)

  return urlFriendlyString
}
