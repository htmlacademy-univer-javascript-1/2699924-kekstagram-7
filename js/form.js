const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');

const pristine = new window.Pristine(
  uploadForm,
  {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'has-danger',
    successClass: 'has-success',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'pristine-error-text'
  }
);

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const isHashtagsValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => /^#[\p{L}\p{N}]{1,19}$/u.test(hashtag));
};

const isHashtagsCountValid = (value) => getHashtags(value).length <= 5;

const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());

  return new Set(hashtags).size === hashtags.length;
};

pristine.addValidator(
  hashtagsField,
  isHashtagsValid,
  'Хэш-тег должен начинаться с # и содержать только буквы и цифры. Максимум 20 символов.'
);

pristine.addValidator(
  hashtagsField,
  isHashtagsCountValid,
  'Нельзя указать больше пяти хэш-тегов.'
);

pristine.addValidator(
  hashtagsField,
  isHashtagsUnique,
  'Один и тот же хэш-тег нельзя указывать дважды.'
);

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const closeUploadForm = () => {
  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const onUploadInputChange = () => {
  if (uploadInput.files.length > 0) {
    openUploadForm();
  }
};

const onFormSubmit = (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
};

const onDocumentKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !uploadOverlay.classList.contains('hidden')
  ) {
    closeUploadForm();
  }
};

const stopEscapePropagation = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

uploadInput.addEventListener('change', onUploadInputChange);
cancelButton.addEventListener('click', closeUploadForm);
uploadForm.addEventListener('submit', onFormSubmit);
document.addEventListener('keydown', onDocumentKeydown);

hashtagsField.addEventListener('keydown', stopEscapePropagation);
commentField.addEventListener('keydown', stopEscapePropagation);
