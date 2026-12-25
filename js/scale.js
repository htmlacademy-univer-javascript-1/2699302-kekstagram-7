const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const DEFAULT_SCALE = 100;
const SCALE_DIVIDER = 100;

const scaleInput = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

function getCurrentScale() {
  return Number.parseInt(scaleInput.value, 10);
}

function applyScale(value) {
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / SCALE_DIVIDER})`;
}

function changeScale(step) {
  const newValue = getCurrentScale() + step;
  const limitedValue = Math.min(MAX_SCALE, Math.max(MIN_SCALE, newValue));

  applyScale(limitedValue);
}

function onSmallerButtonClick() {
  changeScale(-SCALE_STEP);
}

function onBiggerButtonClick() {
  changeScale(SCALE_STEP);
}

export function resetScale() {
  applyScale(DEFAULT_SCALE);
}

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

resetScale();
