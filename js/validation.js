const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const setupValidation = (uploadForm, hashtagsField, commentField) => {
  const pristine = new Pristine(uploadForm, {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'has-danger',
    successClass: 'has-success',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'pristine-error-text'
  });

  pristine.addValidator(
    commentField,
    (value) => value.length <= MAX_COMMENT_LENGTH,
    `Комментарий не должен быть длиннее ${MAX_COMMENT_LENGTH} символов.`
  );

  const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

  const areHashtagsValid = (value) => {
    const hashtags = getHashtags(value);

    return hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag));
  };

  const isHashtagsCountValid = (value) => getHashtags(value).length <= MAX_HASHTAGS;

  const areHashtagsUnique = (value) => {
    const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());

    return new Set(hashtags).size === hashtags.length;
  };

  pristine.addValidator(
    hashtagsField,
    areHashtagsValid,
    'Хэш-тег должен начинаться с # и содержать только буквы и цифры. Максимум 20 символов.'
  );

  pristine.addValidator(
    hashtagsField,
    isHashtagsCountValid,
    'Нельзя указать больше пяти хэш-тегов.'
  );

  pristine.addValidator(
    hashtagsField,
    areHashtagsUnique,
    'Один и тот же хэш-тег нельзя указывать дважды.'
  );

  return pristine;
};

export { setupValidation };
