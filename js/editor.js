const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;
const ORIGINAL = 'none';
const EFFECTS = {
  none: { filter: '', min: 0, max: 100, step: 1, unit: '' },
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

const setupEditor = (form, image) => {
  const scaleField = form.querySelector('.scale__control--value');
  const smallerButton = form.querySelector('.scale__control--smaller');
  const biggerButton = form.querySelector('.scale__control--bigger');
  const effectsList = form.querySelector('.effects__list');
  const originalEffect = form.querySelector('#effect-none');
  const level = form.querySelector('.img-upload__effect-level');
  const valueField = level.querySelector('.effect-level__value');
  const slider = level.querySelector('.effect-level__slider');
  let effect = EFFECTS.none;

  const getScale = () => {
    const value = Number.parseInt(scaleField.value, 10);
    return Number.isNaN(value) ? SCALE_MAX : value;
  };

  const setScale = (value) => {
    const scale = Math.min(SCALE_MAX, Math.max(SCALE_MIN, value));
    scaleField.value = `${scale}%`;
    image.style.transform = `scale(${scale / SCALE_MAX})`;
  };

  const getSliderOptions = () => ({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max
  });

  const setEffect = (name) => {
    effect = EFFECTS[name];
    level.classList.toggle('hidden', name === ORIGINAL);
    slider.noUiSlider.updateOptions(getSliderOptions());
  };

  const onSliderUpdate = ([value]) => {
    valueField.value = value;
    image.style.filter = effect.filter ? `${effect.filter}(${value}${effect.unit})` : ORIGINAL;
  };

  const onEffectChange = (evt) => setEffect(evt.target.value);
  const onScaleChange = () => setScale(getScale());
  const onSmallerClick = () => setScale(getScale() - SCALE_STEP);
  const onBiggerClick = () => setScale(getScale() + SCALE_STEP);

  noUiSlider.create(slider, { ...getSliderOptions(), connect: 'lower' });
  slider.noUiSlider.on('update', onSliderUpdate);
  scaleField.addEventListener('change', onScaleChange);
  smallerButton.addEventListener('click', onSmallerClick);
  biggerButton.addEventListener('click', onBiggerClick);
  effectsList.addEventListener('change', onEffectChange);

  return () => {
    setScale(SCALE_MAX);
    originalEffect.checked = true;
    setEffect(ORIGINAL);
  };
};

export { setupEditor };
