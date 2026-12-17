import { sendPicture } from './api.js';
import { showMessage } from './message.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const fileError = uploadForm.querySelector('.img-upload__file-error');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const hashtagsField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');

const scaleSmallerButton = uploadForm.querySelector('.scale__control--smaller');
const scaleBiggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleValueField = uploadForm.querySelector('.scale__control--value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const defaultPreview = previewImage.src;
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

const effectsList = uploadForm.querySelector('.effects__list');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelSlider = uploadForm.querySelector('.effect-level__slider');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');

const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const EFFECTS = {
  none: {
    filter: 'none',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
    unit: ''
  },
  chrome: {
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  sepia: {
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    start: 1,
    unit: ''
  },
  marvin: {
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    start: 100,
    unit: '%'
  },
  phobos: {
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    start: 3,
    unit: 'px'
  },
  heat: {
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    start: 3,
    unit: ''
  }
};

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'pristine-error-text'
});

// Хэштеги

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

// Масштаб изображения

let currentScale = SCALE_DEFAULT;

const updateScale = () => {
  scaleValueField.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / 100})`;
};

const onScaleSmallerClick = () => {
  if (currentScale > SCALE_MIN) {
    currentScale -= SCALE_STEP;
    updateScale();
  }
};

const onScaleBiggerClick = () => {
  if (currentScale < SCALE_MAX) {
    currentScale += SCALE_STEP;
    updateScale();
  }
};

// Эффекты изображения

const getSelectedEffect = () => {
  const selectedEffect = uploadForm.querySelector(
    '.effects__radio:checked'
  );

  return selectedEffect ? selectedEffect.value : 'none';
};

const applyEffect = (effectName, value) => {
  const effect = EFFECTS[effectName];

  if (effectName === 'none') {
    previewImage.style.filter = 'none';
    return;
  }

  previewImage.style.filter =
    `${effect.filter}(${value}${effect.unit})`;
};

const resetEffect = () => {
  const effect = EFFECTS.none;

  effectLevel.classList.add('hidden');
  effectLevelValue.value = effect.start;
  previewImage.style.filter = 'none';

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  });

  effectLevelSlider.noUiSlider.set(effect.start);
};

noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 100
  },
  start: 100,
  step: 1,
  connect: 'lower'
});

effectLevelSlider.noUiSlider.on('update', (values, handle) => {
  const value = Number(values[handle]);
  const selectedEffect = getSelectedEffect();

  effectLevelValue.value = value;

  applyEffect(selectedEffect, value);
});

const onEffectChange = (evt) => {
  const target = evt.target;

  if (!target.matches('.effects__radio')) {
    return;
  }

  const effectName = target.value;
  const effect = EFFECTS[effectName];

  if (effectName === 'none') {
    resetEffect();
    return;
  }

  effectLevel.classList.remove('hidden');

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step
  });

  effectLevelSlider.noUiSlider.set(effect.start);

  effectLevelValue.value = effect.start;
  applyEffect(effectName, effect.start);
};

// Сброс настроек редактора

const resetImageSettings = () => {
  currentScale = SCALE_DEFAULT;
  updateScale();

  uploadForm.querySelector('#effect-none').checked = true;

  resetEffect();
};

// Открытие и закрытие формы

let previewUrl;
let uploadController;

const openUploadForm = () => {
  resetImageSettings();
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onFormReset = () => {
  fileError.classList.add('hidden');
  if (uploadController) {
    uploadController.abort();
    uploadController = null;
    submitButton.disabled = false;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    previewImage.src = defaultPreview;
    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = '';
    });
  }

  pristine.reset();
  resetImageSettings();

  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const onUploadInputChange = async () => {
  const [file] = uploadInput.files;
  if (!file) {
    return;
  }

  fileError.classList.add('hidden');
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }
  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  try {
    await previewImage.decode();
  } catch (error) {
    if (uploadInput.files[0] === file) {
      uploadForm.reset();
      fileError.classList.remove('hidden');
    }
    return;
  }

  if (uploadInput.files[0] === file) {
    openUploadForm();
  }
};

// Отправка формы

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const controller = new AbortController();
  uploadController = controller;
  submitButton.disabled = true;

  try {
    await sendPicture(new FormData(uploadForm), controller.signal);
  } catch (error) {
    if (!controller.signal.aborted) {
      showMessage('error');
    }
    return;
  } finally {
    if (uploadController === controller) {
      uploadController = null;
      submitButton.disabled = false;
    }
  }

  if (!controller.signal.aborted) {
    uploadForm.reset();
    showMessage('success');
  }
};

// Закрытие по Escape

const onDocumentKeydown = (evt) => {
  if (
    evt.key === 'Escape' &&
    !uploadOverlay.classList.contains('hidden')
  ) {
    uploadForm.reset();
  }
};

const stopEscapePropagation = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

// Обработчики событий

uploadInput.addEventListener('change', onUploadInputChange);

uploadForm.addEventListener('reset', onFormReset);

uploadForm.addEventListener('submit', onFormSubmit);

document.addEventListener('keydown', onDocumentKeydown);

hashtagsField.addEventListener('keydown', stopEscapePropagation);
commentField.addEventListener('keydown', stopEscapePropagation);

scaleSmallerButton.addEventListener('click', onScaleSmallerClick);
scaleBiggerButton.addEventListener('click', onScaleBiggerClick);

effectsList.addEventListener('change', onEffectChange);

// Начальные настройки

scaleValueField.value = `${SCALE_DEFAULT}%`;
effectLevelValue.value = EFFECTS.none.start;
effectLevel.classList.add('hidden');
