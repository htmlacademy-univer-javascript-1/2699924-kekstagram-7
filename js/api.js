const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, options) => {
  const response = await fetch(`${BASE_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }

  return response;
};

const getPictures = async () => {
  const response = await request('/data');
  return response.json();
};

const sendPicture = (data, signal) => request('', {
  method: 'POST',
  body: data,
  signal
});

export { getPictures, sendPicture };
