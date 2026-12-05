const PHOTO_COUNT = 25;

const getRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getPictures = () => Array.from({ length: PHOTO_COUNT }, (_, index) => ({
  url: `photos/${index + 1}.jpg`,
  description: 'Фотография пользователя',
  likes: getRandomNumber(15, 200),
  comments: getRandomNumber(0, 200)
}));

export { getPictures };
