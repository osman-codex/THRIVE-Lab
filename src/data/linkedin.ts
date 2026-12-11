/**
 * LinkedIn posts from the Lab Director shown in the "Updates from Our
 * Director" subsection of the News & Events page.
 *
 * LinkedIn does not offer a public feed or RSS endpoint for personal
 * profiles, so posts are added here by an administrator. To publish a post:
 *
 * 1. Copy the URL of the public post (the address shown when you open the
 *    post, e.g. https://www.linkedin.com/posts/... ).
 * 2. Add an entry below with a short summary and the date.
 * 3. Optionally add an image that belongs to the lab (do not download or
 *    re-host images that are not yours) and, when LinkedIn's "Embed this
 *    post" option is available for the public post, the embed URL it
 *    provides (https://www.linkedin.com/embed/feed/update/urn:li:...).
 *
 * Only publicly visible posts should be listed, and only the official
 * LinkedIn embed is used; the site never scrapes or republishes whole posts.
 */

export interface DirectorLinkedInPost {
  id: string;
  /** Human-readable date, e.g. "October 2026". */
  date: string;
  /** ISO date (YYYY-MM-DD); used for sorting, never rendered raw. */
  dateISO: string;
  /** Short preview of the post, written by the lab. */
  summary: string;
  /** Link to the original public LinkedIn post. */
  url: string;
  /** Optional image belonging to the lab, shown as the post preview. */
  imageUrl?: string;
  /** Optional official LinkedIn embed URL for the public post. */
  embedUrl?: string;
}

/** The Director's LinkedIn profile, linked from the subsection. */
export const directorLinkedInProfile =
  'https://www.linkedin.com/in/gloria-aidoo-frimpong-phd-mph-ma-b2a42460/';

export const directorLinkedInPosts: DirectorLinkedInPost[] = [];

/** Director posts sorted newest first. */
export function getDirectorLinkedInPosts(): DirectorLinkedInPost[] {
  return [...directorLinkedInPosts].sort((a, b) =>
    b.dateISO.localeCompare(a.dateISO),
  );
}
