import { getPictures } from './api.js';
import { renderPictures } from './picture.js';
import { setupBigPicture } from './big-picture.js';
import './form.js';

const loadPictures = async () => {
  try {
    const pictures = await getPictures();
    renderPictures(pictures);
    setupBigPicture(pictures);
  } catch (error) {
    document.querySelector('.pictures-error').classList.remove('hidden');
  }
};

loadPictures();
