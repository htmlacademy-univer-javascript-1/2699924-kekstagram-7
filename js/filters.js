import { debounce, getRandomInteger } from './util.js';

const RANDOM_PICTURES_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);

const getRandomPictures = (pictures) => {
  const remaining = pictures.slice();
  const result = [];

  while (remaining.length && result.length < RANDOM_PICTURES_COUNT) {
    const index = getRandomInteger(0, remaining.length - 1);
    const [picture] = remaining.splice(index, 1);
    result.push(picture);
  }

  return result;
};

const getFilteredPictures = (pictures, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPictures(pictures);
    case 'filter-discussed':
      return pictures.slice().sort((a, b) => b.comments.length - a.comments.length);
    default:
      return pictures;
  }
};

const setupFilters = (renderPictures) => {
  let pictures = [];
  const updatePictures = debounce((filterId) => {
    renderPictures(getFilteredPictures(pictures, filterId));
  }, RENDER_DELAY);

  const onFiltersClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_CLASS);
    updatePictures(button.id);
  };

  filters.addEventListener('click', onFiltersClick);

  return (loadedPictures) => {
    pictures = loadedPictures;
    renderPictures(pictures);
    filters.classList.remove('img-filters--inactive');
  };
};

export { setupFilters };
