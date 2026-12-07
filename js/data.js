const PHOTO_COUNT = 25;

const NAMES = [
  'Артём',
  'Мария',
  'Иван',
  'Анна',
  'Дмитрий',
  'Екатерина',
  'Алексей',
  'Ольга',
  'Максим',
  'София'
];

const MESSAGES = [
  'Великолепное фото!',
  'Очень красиво получилось!',
  'Классный кадр!',
  'Где сделано такое фото?',
  'Мне очень нравится!',
  'Просто невероятно!',
  'Отличный момент!',
  'Хочу туда же!'
];

const DESCRIPTIONS = [
  'Прекрасный день!',
  'Немного ярких моментов из жизни.',
  'Поймал отличный кадр.',
  'Настроение — лето!',
  'Воспоминания, которые хочется сохранить.'
];

const getRandomNumber = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomArrayElement = (elements) =>
  elements[getRandomNumber(0, elements.length - 1)];

const createComment = () => ({
  id: getRandomNumber(1, 100000),
  avatar: `img/avatar-${getRandomNumber(1, 6)}.svg`,
  name: getRandomArrayElement(NAMES),
  message: getRandomArrayElement(MESSAGES)
});
const getPictures = () => Array.from(
  { length: PHOTO_COUNT },
  (_, index) => {
    const commentsCount = getRandomNumber(10, 15);

    const comments = Array.from(
      { length: commentsCount },
      () => createComment()
    );

    return {
      url: `photos/${index + 1}.jpg`,
      description: getRandomArrayElement(DESCRIPTIONS),
      likes: getRandomNumber(15, 200),
      comments
    };
  }
);

export { getPictures };
