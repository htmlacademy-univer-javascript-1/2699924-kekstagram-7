const picturesContainer = document.querySelector('.pictures');

const pictureTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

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

    fragment.appendChild(pictureElement);
  });

  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());
  picturesContainer.appendChild(fragment);
};

export { renderPictures };
