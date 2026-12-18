import { isEscapeKey } from './util.js';

const COMMENTS_STEP = 5;
const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const socialCaption = bigPicture.querySelector('.social__caption');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const shownCommentsCount = bigPicture.querySelector('.social__comment-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('#picture-cancel');
const commentTemplate = socialComments.querySelector('.social__comment');

let comments = [];
let shownComments = 0;
let modalController;

const createComment = ({ avatar, name, message }) => {
  const item = commentTemplate.cloneNode(true);
  const image = item.querySelector('.social__picture');
  image.src = avatar;
  image.alt = name;
  item.querySelector('.social__text').textContent = message;
  return item;
};

const renderComments = () => {
  const batch = comments.slice(shownComments, shownComments + COMMENTS_STEP);
  socialComments.append(...batch.map(createComment));
  shownComments += batch.length;
  shownCommentsCount.textContent = shownComments;
  commentsLoader.classList.toggle('hidden', shownComments >= comments.length);
};

const closeBigPicture = () => {
  modalController.abort();
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    closeBigPicture();
  }
};

const onCloseButtonClick = () => closeBigPicture();
const onCommentsLoaderClick = () => renderComments();

const openBigPicture = (photo) => {
  comments = photo.comments;
  shownComments = 0;
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  socialCaption.textContent = photo.description;
  likesCount.textContent = photo.likes;
  commentsCount.textContent = comments.length;
  socialComments.replaceChildren();
  renderComments();
  bigPicture.scrollTop = 0;
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  modalController = new AbortController();
  const options = { signal: modalController.signal };
  closeButton.addEventListener('click', onCloseButtonClick, options);
  commentsLoader.addEventListener('click', onCommentsLoaderClick, options);
  document.addEventListener('keydown', onDocumentKeydown, options);
};

export { openBigPicture };
