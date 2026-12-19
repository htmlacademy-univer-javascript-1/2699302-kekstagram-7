const EFFECTS = {
  none: {
    className: 'effects__preview--none',
    min: 0,
    max: 100,
    step: 1,
    unit: '',
    apply: () => '',
  },
  chrome: {
    className: 'effects__preview--chrome',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
    apply: (value) => `grayscale(${value})`,
  },
  sepia: {
    className: 'effects__preview--sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
    apply: (value) => `sepia(${value})`,
  },
  marvin: {
    className: 'effects__preview--marvin',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
    apply: (value) => `invert(${value}%)`,
  },
  phobos: {
    className: 'effects__preview--phobos',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
    apply: (value) => `blur(${value}px)`,
  },
  heat: {
    className: 'effects__preview--heat',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
    apply: (value) => `brightness(${value})`,
  },
};

const DEFAULT_EFFECT = 'none';

const effectRadios = document.querySelectorAll('.effects__radio');
const previewImage = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelInput = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');

let currentEffect = DEFAULT_EFFECT;
let slider = null;

function createSlider() {
  if (slider) {
    return;
  }
  noUiSlider.create(sliderElement, {
    start: [100],
    connect: 'lower',
    range: { min: 0, max: 100 },
    step: 1,
    format: {
      to: (value) => Number(value),
      from: (value) => Number(value),
    },
  });
  slider = sliderElement.noUiSlider;

  slider.on('update', (values) => {
    const value = Number(values[0]);
    const config = EFFECTS[currentEffect];
    effectLevelInput.value = value;
    if (currentEffect === 'none') {
      previewImage.style.filter = '';
    } else {
      previewImage.style.filter = config.apply(value);
    }
  });
}

function applyEffect(effectName) {
  currentEffect = effectName;
  const config = EFFECTS[effectName];

  Object.values(EFFECTS).forEach((effect) => {
    previewImage.classList.remove(effect.className);
  });
  previewImage.classList.add(config.className);

  if (effectName === 'none') {
    effectLevelContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelInput.value = '';
    return;
  }
  effectLevelContainer.classList.remove('hidden');

  createSlider();
  slider.updateOptions({
    range: { min: config.min, max: config.max },
    step: config.step,
    start: config.max,
  });
}

effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    if (radio.checked) {
      applyEffect(radio.value);
    }
  });
});

export function resetEffects() {
  const defaultRadio = document.querySelector('#effect-none');
  if (defaultRadio) {
    defaultRadio.checked = true;
  }
  applyEffect(DEFAULT_EFFECT);
}

applyEffect(DEFAULT_EFFECT);
