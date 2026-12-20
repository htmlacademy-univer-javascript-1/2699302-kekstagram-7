const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const DEFAULT_SCALE = 100;
const SCALE_DIVIDER = 100;

const scaleInput = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;

function applyScale(value) {
  currentScale = value;
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / SCALE_DIVIDER})`;
}

export function resetScale() {
  applyScale(DEFAULT_SCALE);
}

function onSmallerButtonClick() {
  const newValue = Math.max(MIN_SCALE, currentScale - SCALE_STEP);
  applyScale(newValue);
}

function onBiggerButtonClick() {
  const newValue = Math.min(MAX_SCALE, currentScale + SCALE_STEP);
  applyScale(newValue);
}

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

applyScale(DEFAULT_SCALE);
