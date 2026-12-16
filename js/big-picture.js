const bigPicture = document.querySelector('.big-picture');

const bigPictureImage = bigPicture.querySelector(
  '.big-picture__img img'
);

const socialAvatar = bigPicture.querySelector(
  '.social__header .social__picture'
);

const socialCaption = bigPicture.querySelector('.social__caption');

const likesCount = bigPicture.querySelector('.likes-count');

const commentsCount = bigPicture.querySelector('.comments-count');

const socialComments = bigPicture.querySelector('.social__comments');

const commentsCountBlock = bigPicture.querySelector(
  '.social__comment-count'
);

const commentsLoader = bigPicture.querySelector('.comments-loader');

const closeButton = bigPicture.querySelector('#picture-cancel');

const picturesContainer = document.querySelector('.pictures');

const COMMENTS_STEP = 5;

let currentPhoto = null;
let shownComments = 0;

// Создание комментария
const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  commentElement.appendChild(avatar);
  commentElement.appendChild(text);

  return commentElement;
};

// Отображение комментариев
const renderComments = () => {
  const comments = currentPhoto.comments;

  const nextComments = comments.slice(
    shownComments,
    shownComments + COMMENTS_STEP
  );

  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.appendChild(createComment(comment));
  });

  socialComments.appendChild(fragment);

  shownComments += nextComments.length;

  commentsCountBlock.textContent =
    `${shownComments} из ${comments.length} комментариев`;

  if (shownComments >= comments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

// Закрытие окна
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

// Открытие окна
const openBigPicture = (photo) => {
  currentPhoto = photo;
  shownComments = 0;

  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;

  socialCaption.textContent = photo.description;

  likesCount.textContent = photo.likes;
  commentsCount.textContent = photo.comments.length;

  socialAvatar.src = photo.comments.length ? photo.comments[0].avatar : 'img/avatar-1.svg';
  socialAvatar.alt = 'Аватар пользователя';

  socialComments.replaceChildren();

  commentsCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

// Подключение полноразмерного просмотра
export const setupBigPicture = (photos) => {

  picturesContainer.addEventListener('click', (evt) => {
    const pictureElement = evt.target.closest('.picture');

    if (!pictureElement) {
      return;
    }

    evt.preventDefault();

    const pictureElements = Array.from(
      picturesContainer.querySelectorAll('.picture')
    );

    const pictureIndex = pictureElements.indexOf(pictureElement);

    const photo = photos[pictureIndex];

    if (!photo) {
      return;
    }

    openBigPicture(photo);
  });

  // Загрузить ещё комментарии
  commentsLoader.addEventListener('click', () => {
    if (currentPhoto) {
      renderComments();
    }
  });

  // Закрытие по крестику
  closeButton.addEventListener('click', closeBigPicture);

  // Закрытие клавишей Escape
  document.addEventListener('keydown', (evt) => {
    if (
      evt.key === 'Escape' &&
      !bigPicture.classList.contains('hidden')
    ) {
      closeBigPicture();
    }
  });
};
