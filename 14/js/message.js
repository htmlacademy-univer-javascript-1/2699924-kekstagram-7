const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  function closeMessage() {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown, true);
    previousFocus.focus();
  }

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  });

  document.addEventListener('keydown', onMessageKeydown, true);
  document.body.append(message);
  button.focus();
};

export { showMessage };
