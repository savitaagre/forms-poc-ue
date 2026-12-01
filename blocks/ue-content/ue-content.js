/*
 * UE Content Block
 * Shows the content of a page authored in Universal Editor (AEM) on another page,
 * e.g. a DA page that should always display the UE version of its content.
 * Usage in DA: a table named "ue-content" with one row holding the UE page path,
 * e.g. /ue/newcontent. All sections of that page are shown with their own layout.
 */

import { loadFragment, placeSections } from '../fragment/fragment.js';

export default async function decorate(block) {
  const link = block.querySelector('a');
  const path = link ? link.getAttribute('href') : block.textContent.trim();
  const content = await loadFragment(path);
  if (content) placeSections(block, content);
}
