const picturesContainer = document.querySelector('.pictures');

const pictureTemplate = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const renderPictures = (pictures) => {
  const fragment = document.createDocumentFragment();

  pictures.forEach(({ url, description, likes, comments }, index) => {
    const pictureElement = pictureTemplate.cloneNode(true);

    const image = pictureElement.querySelector('.picture__img');
    const likesCount = pictureElement.querySelector('.picture__likes');
    const commentsCount = pictureElement.querySelector('.picture__comments');

    pictureElement.dataset.index = index;

    image.src = url;
    image.alt = description;

    likesCount.textContent = likes;
    commentsCount.textContent = comments.length;

    fragment.appendChild(pictureElement);
  });

  picturesContainer.appendChild(fragment);
};

export { renderPictures };
