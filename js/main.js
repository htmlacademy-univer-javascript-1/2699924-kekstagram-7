import { getPictures } from './data.js';
import { renderPictures } from './picture.js';
import { setupBigPicture } from './big-picture.js';
import './form.js';

const pictures = getPictures();

renderPictures(pictures);
setupBigPicture(pictures);
