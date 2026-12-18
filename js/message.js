import { isEscapeKey } from './util.js';

const templates = {
  error: document.querySelector('#error'),
  success: document.querySelector('#success')
};

const showMessage = (type) => {
  const message = templates[type].content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;
  const controller = new AbortController();

  const closeMessage = () => {
    controller.abort();
    message.remove();
    previousFocus.focus();
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
      closeMessage();
    }
  };

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  };

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown, { capture: true, signal: controller.signal });
  document.body.append(message);
  button.focus();
};

export { showMessage };
