import { getPictures } from './api.js';
import { renderPictures } from './picture.js';
import { setupBigPicture } from './big-picture.js';
import { setupFilters } from './filters.js';
import './form.js';

const loadPictures = async () => {
  try {
    const pictures = await getPictures();
    renderPictures(pictures);
    setupBigPicture(pictures);
    setupFilters(pictures, renderPictures);
  } catch (error) {
    document.querySelector('.pictures-error').classList.remove('hidden');
  }
};

loadPictures();
