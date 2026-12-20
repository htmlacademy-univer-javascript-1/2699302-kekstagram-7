const EFFECTS = {
  none: {
    min: 0,
    max: 100,
    step: 1,
    apply: () => '',
  },
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    apply: (value) => `grayscale(${value})`,
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    apply: (value) => `sepia(${value})`,
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    apply: (value) => `invert(${value}%)`,
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    apply: (value) => `blur(${value}px)`,
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    apply: (value) => `brightness(${value})`,
  },
};

const DEFAULT_EFFECT = 'none';
const DECIMAL_PLACES = 1;

const effectRadios = document.querySelectorAll('.effects__radio');
const previewImage = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelInput = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const defaultRadio = document.querySelector('#effect-none');

let currentEffect = DEFAULT_EFFECT;
let slider = null;

function roundValue(value, step) {
  const decimals = step < 1 ? DECIMAL_PLACES : 0;
  return Number(value.toFixed(decimals));
}

function applyFilterValue(value) {
  const config = EFFECTS[currentEffect];
  const rounded = roundValue(value, config.step);

  effectLevelInput.value = rounded;
  previewImage.style.filter = config.apply(rounded);
}

function createSlider(config) {
  if (slider) {
    slider.destroy();
    slider = null;
  }

  noUiSlider.create(sliderElement, {
    start: [config.max],
    connect: 'lower',
    range: { min: config.min, max: config.max },
    step: config.step,
    format: {
      to: (value) => Number(value),
      from: (value) => Number(value),
    },
  });

  slider = sliderElement.noUiSlider;

  slider.on('update', (values) => {
    applyFilterValue(Number(values[0]));
  });
}

function applyEffect(effectName) {
  currentEffect = effectName;
  const config = EFFECTS[effectName];

  if (effectName === DEFAULT_EFFECT) {
    effectLevelContainer.classList.add('hidden');
    effectLevelInput.value = '';

    if (slider) {
      slider.destroy();
      slider = null;
    }

    applyFilterValue(config.min);
    return;
  }

  effectLevelContainer.classList.remove('hidden');
  createSlider(config);
  applyFilterValue(config.max);
}

function onEffectRadioChange(radio) {
  if (radio.checked) {
    applyEffect(radio.value);
  }
}

function onEffectChange(event) {
  onEffectRadioChange(event.target);
}

effectRadios.forEach((radio) => {
  radio.addEventListener('change', onEffectChange);
});

export function resetEffects() {
  defaultRadio.checked = true;
  applyEffect(DEFAULT_EFFECT);
}

applyEffect(DEFAULT_EFFECT);
