export const isEscapeKey = (evt) => evt.key === 'Escape';

export const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const debounce = (callback, delay) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};
