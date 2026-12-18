import { getPictures } from './api.js';
import { renderPictures, setupGallery } from './picture.js';
import { setupFilters } from './filters.js';
import './form.js';

const showPictures = setupFilters(renderPictures);

const loadPictures = async () => {
  try {
    const pictures = await getPictures();
    setupGallery(pictures);
    showPictures(pictures);
  } catch (error) {
    const errorTemplate = document.querySelector('#data-error');
    errorTemplate.after(errorTemplate.content.cloneNode(true));
  }
};

loadPictures();
