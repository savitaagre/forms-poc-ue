/*
 * Fragment Block
 * Include content on a page as a fragment.
 * https://www.aem.live/developer/block-collection/fragment
 */

<<<<<<< HEAD
// eslint-disable-next-line import/no-cycle
=======
>>>>>>> f2560b1 (Initial commit)
import {
  decorateMain,
} from '../../scripts/scripts.js';

import {
  loadSections,
} from '../../scripts/aem.js';

/**
 * Loads a fragment.
 * @param {string} path The path to the fragment
 * @returns {HTMLElement} The root element of the fragment
 */
export async function loadFragment(path) {
<<<<<<< HEAD
  if (path && path.startsWith('/') && !path.startsWith('//')) {
=======
  if (path && path.startsWith('/')) {
>>>>>>> f2560b1 (Initial commit)
    // eslint-disable-next-line no-param-reassign
    path = path.replace(/(\.plain)?\.html/, '');
    const resp = await fetch(`${path}.plain.html`);
    if (resp.ok) {
      const main = document.createElement('main');
      main.innerHTML = await resp.text();

      // reset base path for media to fragment base
      const resetAttributeBase = (tag, attr) => {
        main.querySelectorAll(`${tag}[${attr}^="./media_"]`).forEach((elem) => {
          elem[attr] = new URL(elem.getAttribute(attr), new URL(path, window.location)).href;
        });
      };
      resetAttributeBase('img', 'src');
      resetAttributeBase('source', 'srcset');

      decorateMain(main);
      await loadSections(main);
      return main;
    }
  }
  return null;
}

<<<<<<< HEAD
export default async function decorate(block) {
  const link = block.querySelector('a');
  const path = link ? link.getAttribute('href') : block.textContent.trim();
  const fragment = await loadFragment(path);
<<<<<<< HEAD
<<<<<<< HEAD
  if (fragment) block.replaceChildren(...fragment.childNodes);
=======
  if (fragment) {
    const fragmentSection = fragment.querySelector(':scope .section');
    if (fragmentSection) {
      block.classList.add(...fragmentSection.classList);
      block.classList.remove('section');
      block.replaceChildren(...fragmentSection.childNodes);
    }
  }
>>>>>>> f2560b1 (Initial commit)
=======
  if (!fragment) return;
=======
/**
 * Puts the sections of a loaded page into the page that holds the block.
 * @param {HTMLElement} block The block that asked for the content
 * @param {HTMLElement} fragment The loaded page's main element (from loadFragment)
 */
export function placeSections(block, fragment) {
>>>>>>> a637570 (Add ue-content block to show a UE-authored page inside another page)
  const [first, ...rest] = fragment.querySelectorAll(':scope .section');
  if (!first) return;

  // a fragment that is the only content of its section, and has several sections of its
  // own, replaces that section, so each fragment section keeps its layout and style
  const host = block.closest('.section');
  const wrappers = host ? host.querySelectorAll(':scope > div') : [];
  const onlyContent = wrappers.length === 1 && wrappers[0].children.length === 1;
  if (rest.length && onlyContent) {
    host.replaceWith(first, ...rest);
    return;
  }

  block.classList.add(...first.classList);
  block.classList.remove('section');
  block.replaceChildren(...first.childNodes);
  // any further fragment sections follow the section that holds the block
  if (host) host.after(...rest);
>>>>>>> d94b2b4 (Fragment block: include every section of the loaded page)
}

export default async function decorate(block) {
  const link = block.querySelector('a');
  const path = link ? link.getAttribute('href') : block.textContent.trim();
  const fragment = await loadFragment(path);
  if (fragment) placeSections(block, fragment);
}
