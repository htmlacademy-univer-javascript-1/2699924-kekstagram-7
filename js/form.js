import { sendPicture } from './api.js';
import { showMessage } from './message.js';
import { setupEditor } from './editor.js';
import { setupValidation } from './validation.js';
import { isEscapeKey } from './util.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const fileError = uploadForm.querySelector('.img-upload__file-error');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const hashtagsField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const defaultPreview = previewImage.src;
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const resetImageSettings = setupEditor(uploadForm, previewImage);
const pristine = setupValidation(uploadForm, hashtagsField, commentField);

let previewUrl;
let uploadController;

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && evt.target !== hashtagsField && evt.target !== commentField) {
    uploadForm.reset();
  }
};

const openUploadForm = () => {
  document.addEventListener('keydown', onDocumentKeydown);
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onFormReset = () => {
  document.removeEventListener('keydown', onDocumentKeydown);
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

const onUploadInputChange = () => {
  const [file] = uploadInput.files;
  if (!file) {
    return;
  }

  fileError.classList.add('hidden');
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }
  const image = new Image();
  const url = URL.createObjectURL(file);
  previewUrl = url;

  image.addEventListener('load', () => {
    if (previewUrl === url) {
      previewImage.src = url;
      openUploadForm();
    }
  });
  image.addEventListener('error', () => {
    if (previewUrl === url) {
      uploadForm.reset();
      fileError.classList.remove('hidden');
    }
  });
  image.src = url;
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  pristine.reset();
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

uploadInput.addEventListener('change', onUploadInputChange);

uploadForm.addEventListener('reset', onFormReset);

uploadForm.addEventListener('submit', onFormSubmit);
resetImageSettings();
