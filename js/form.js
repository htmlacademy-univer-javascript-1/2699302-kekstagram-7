import { sendFormData } from './api.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { debounce } from './util.js';


const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_DESCRIPTION_LENGTH = 140;
const VALIDATION_DELAY = 300;
const NOTIFICATION_Z_INDEX = '10000';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const bigPicture = document.querySelector('.big-picture');

let activeNotificationCleanup = null;
let previewUrl = null;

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

function setEffectPreviews(src) {
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = src ? `url(${src})` : '';
  });
}

function hideForm() {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();

  resetScale();
  resetEffects();

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImage.src = DEFAULT_PREVIEW_SRC;
  previewImage.style.filter = '';
  setEffectPreviews(null);
  uploadInput.value = '';
}

function loadPreview(file) {
  previewImage.style.filter = '';

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  if (!file) {
    previewImage.src = DEFAULT_PREVIEW_SRC;
    setEffectPreviews(null);
    return;
  }

  previewUrl = URL.createObjectURL(file);

  previewImage.src = previewUrl;
  setEffectPreviews(previewUrl);
}

function validateHashtagCount(value) {
  if (value.trim() === '') {
    return true;
  }

  return value.trim().split(/\s+/).length <= MAX_HASHTAGS;
}

function validateHashtagFormat(value) {
  if (value.trim() === '') {
    return true;
  }

  const tags = value.trim().split(/\s+/);

  return tags.every((tag) =>
    tag.startsWith('#') &&
    tag.length > 1 &&
    tag.length <= MAX_HASHTAG_LENGTH &&
    /^#[a-zA-Zа-яА-ЯёЁ0-9]+$/.test(tag)
  );
}

function validateHashtagUnique(value) {
  if (value.trim() === '') {
    return true;
  }

  const tags = value.trim().split(/\s+/).map((tag) => tag.toLowerCase());

  return new Set(tags).size === tags.length;
}

function validateDescription(value) {
  return value.length <= MAX_DESCRIPTION_LENGTH;
}

pristine.addValidator(
  hashtagsInput,
  validateHashtagCount,
  'Нельзя указать больше пяти хэш-тегов.'
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagFormat,
  'Хэш-тег должен начинаться с #, содержать только буквы и цифры и быть не длиннее 20 символов.'
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagUnique,
  'Хэш-теги не должны повторяться.'
);

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Комментарий не может быть длиннее 140 символов.'
);

function showNotification(templateId, buttonSelector) {
  if (activeNotificationCleanup) {
    activeNotificationCleanup();
    activeNotificationCleanup = null;
  }

  document.querySelectorAll('.success, .error').forEach((notification) => {
    notification.remove();
  });

  const templateNode = document.querySelector(templateId);

  if (!templateNode) {
    return;
  }

  const template = templateNode.content.querySelector('.success, .error');

  if (!template) {
    return;
  }

  const element = template.cloneNode(true);

  element.style.zIndex = NOTIFICATION_Z_INDEX;

  document.body.appendChild(element);

  const innerElement = element.querySelector('.success__inner, .error__inner');

  function closeNotification() {
    element.remove();
    document.removeEventListener('keydown', onNotificationKeydown);
    document.removeEventListener('click', onNotificationClick);
    activeNotificationCleanup = null;
  }

  function onNotificationKeydown(event) {
    if (event.key === 'Escape') {
      closeNotification();
    }
  }

  function onNotificationClick(event) {
    if (innerElement && !innerElement.contains(event.target)) {
      closeNotification();
    }
  }

  activeNotificationCleanup = closeNotification;

  const button = element.querySelector(buttonSelector);

  if (button) {
    button.addEventListener('click', closeNotification);
  }

  document.addEventListener('click', onNotificationClick);
  document.addEventListener('keydown', onNotificationKeydown);
}

function onUploadInputChange() {
  const [file] = uploadInput.files;

  pristine.reset();
  resetScale();
  resetEffects();
  loadPreview(file);
  showForm();
}

function onCancelButtonClick(event) {
  event.preventDefault();
  hideForm();
}

function onDocumentKeydown(event) {
  if (event.key !== 'Escape' || uploadOverlay.classList.contains('hidden')) {
    return;
  }

  if (document.querySelector('.success, .error')) {
    return;
  }

  if (bigPicture && !bigPicture.classList.contains('hidden')) {
    return;
  }

  if (
    document.activeElement === hashtagsInput ||
    document.activeElement === descriptionInput
  ) {
    return;
  }

  hideForm();
}

function onFormSubmit(event) {
  event.preventDefault();

  if (submitButton.disabled) {
    return;
  }

  if (uploadInput.files.length > 0) {
    uploadInput.removeAttribute('required');
  }

  if (!pristine.validate()) {
    return;
  }

  const formData = new FormData(uploadForm);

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
}

function onHashtagsInput() {
  pristine.validate(hashtagsInput);
}

function onDescriptionInput() {
  pristine.validate(descriptionInput);
}

const debouncedValidateHashtags = debounce(onHashtagsInput, VALIDATION_DELAY);

uploadInput.addEventListener('change', onUploadInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
document.addEventListener('keydown', onDocumentKeydown);
uploadForm.addEventListener('submit', onFormSubmit);
hashtagsInput.addEventListener('input', debouncedValidateHashtags);
descriptionInput.addEventListener('input', onDescriptionInput);
