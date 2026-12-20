import { sendFormData } from './api.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { debounce } from './util.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
});

function showForm() {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function hideForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();
  resetScale();
  resetEffects();

  previewImage.src = DEFAULT_PREVIEW_SRC;
}

function loadPreview(file) {
  if (!file) {
    previewImage.src = DEFAULT_PREVIEW_SRC;
    return;
  }

  const reader = new FileReader();

  reader.addEventListener('load', () => {
    previewImage.src = reader.result;
  });

  reader.addEventListener('error', () => {
    previewImage.src = DEFAULT_PREVIEW_SRC;
  });

  reader.readAsDataURL(file);
}

uploadInput.addEventListener('change', () => {
  const [file] = uploadInput.files;
  loadPreview(file);
  showForm();
});

cancelButton.addEventListener('click', () => {
  hideForm();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !uploadOverlay.classList.contains('hidden')) {
    if (document.activeElement === hashtagsInput || document.activeElement === descriptionInput) {
      return;
    }
    hideForm();
  }
});

function validateHashtags(value) {
  if (value.trim() === '') {
    return true;
  }

  const hashtags = value.trim().split(/\s+/);

  if (hashtags.length > 5) {
    return false;
  }

  const lowerCaseTags = new Set();

  for (const tag of hashtags) {
    if (!tag.startsWith('#')) {
      return false;
    }

    if (tag === '#') {
      return false;
    }

    if (tag.length > 20) {
      return false;
    }

    if (!/^#[a-zA-Zа-яА-Я0-9]+$/.test(tag)) {
      return false;
    }

    const lowerTag = tag.toLowerCase();
    if (lowerCaseTags.has(lowerTag)) {
      return false;
    }
    lowerCaseTags.add(lowerTag);
  }

  return true;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Хэштеги должны начинаться с #, содержать только буквы и цифры, быть не длиннее 20 символов, не повторяться. Максимум 5 хэштегов.'
);

function validateDescription(value) {
  return value.length <= 140;
}

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Комментарий не может быть длиннее 140 символов.'
);

function showNotification(templateId, buttonSelector) {
  const template = document.querySelector(templateId).content.querySelector('.success, .error');
  const element = template.cloneNode(true);
  document.body.appendChild(element);

  function close() {
    element.remove();
    document.removeEventListener('keydown', onEsc);
  }

  function onEsc(event) {
    if (event.key === 'Escape') {
      close();
    }
  }

  element.querySelector(buttonSelector).addEventListener('click', close);

  element.addEventListener('click', (event) => {
    if (event.target === element) {
      close();
    }
  });

  document.addEventListener('keydown', onEsc);
}

uploadForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const isValid = pristine.validate();
  if (!isValid) {
    return;
  }

  const formData = new FormData(uploadForm);
  const submitButton = uploadForm.querySelector('.img-upload__submit');
  submitButton.disabled = true;

  sendFormData(formData)
    .then(() => {
      hideForm();
      showNotification('#success', '.success__button');
    })
    .catch(() => {
      showNotification('#error', '.error__button');
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});

const debouncedValidate = debounce(() => {
  pristine.validate();
}, 500);

hashtagsInput.addEventListener('input', debouncedValidate);
descriptionInput.addEventListener('input', debouncedValidate);
