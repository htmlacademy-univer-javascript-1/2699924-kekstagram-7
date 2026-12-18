import { openBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');

const pictureTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const setupGallery = (pictures) => {
  const picturesById = new Map(pictures.map((picture) => [String(picture.id), picture]));

  const onPicturesClick = (evt) => {
    const link = evt.target.closest('.picture');
    if (link) {
      evt.preventDefault();
      openBigPicture(picturesById.get(link.dataset.id));
    }
  };

  picturesContainer.addEventListener('click', onPicturesClick);
};

const renderPictures = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach(({ id, url, description, likes, comments }) => {
    const pictureElement = pictureTemplate.cloneNode(true);

    const image = pictureElement.querySelector('.picture__img');
    const likesCount = pictureElement.querySelector('.picture__likes');
    const commentsCount = pictureElement.querySelector('.picture__comments');

    pictureElement.dataset.id = id;

    image.src = url;
    image.alt = description;

    likesCount.textContent = likes;
    commentsCount.textContent = comments.length;

    fragment.append(pictureElement);
  });

  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  picturesContainer.append(fragment);
};

export { renderPictures, setupGallery };
