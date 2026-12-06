const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');

const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');

const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');

const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');

const closeButton = bigPicture.querySelector('.big-picture__cancel');

const renderComments = (comments) => {
  const fragment = document.createDocumentFragment();

  comments.forEach(({ avatar, name, message }) => {
    const commentElement = document.createElement('li');
    commentElement.classList.add('social__comment');

    const avatarElement = document.createElement('img');
    avatarElement.classList.add('social__picture');
    avatarElement.src = avatar;
    avatarElement.alt = name;
    avatarElement.width = 35;
    avatarElement.height = 35;

    const textElement = document.createElement('p');
    textElement.classList.add('social__text');
    textElement.textContent = message;

    commentElement.append(avatarElement, textElement);

    fragment.appendChild(commentElement);
  });

  socialComments.replaceChildren(fragment);
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');

  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const openBigPicture = (picture) => {
  bigPictureImage.src = picture.url;
  bigPictureImage.alt = picture.description;

  likesCount.textContent = picture.likes;
  commentsCount.textContent = picture.comments.length;

  socialCaption.textContent = picture.description;

  renderComments(picture.comments);

  socialCommentCount.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  bigPicture.classList.remove('hidden');

  document.body.classList.add('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  document.addEventListener('keydown', onDocumentKeydown);
};

const setupBigPicture = (pictures) => {
  const picturesContainer = document.querySelector('.pictures');

  picturesContainer.addEventListener('click', (evt) => {
    const pictureElement = evt.target.closest('.picture');

    if (!pictureElement) {
      return;
    }

    evt.preventDefault();

    const pictureIndex = Number(pictureElement.dataset.index);
    const picture = pictures[pictureIndex];

    if (picture) {
      openBigPicture(picture);
    }
  });

  closeButton.addEventListener('click', closeBigPicture);
};

export { setupBigPicture };
