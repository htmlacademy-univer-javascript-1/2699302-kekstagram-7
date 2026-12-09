import { sendFormData } from './api.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
});

// Показ и скрытие формы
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
}

uploadInput.addEventListener('change', () => {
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

// Проверяет, что хэштеги соответствуют правилам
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

// Добавляем валидатор для хэштегов
pristine.addValidator(
  hashtagsInput,
  validateHashtags,
  'Хэштеги должны начинаться с #, содержать только буквы и цифры, быть не длиннее 20 символов, не повторяться. Максимум 5 хэштегов.'
);

// Валидация комментария
function validateDescription(value) {
  return value.length <= 140;
}

pristine.addValidator(
  descriptionInput,
  validateDescription,
  'Комментарий не может быть длиннее 140 символов.'
);

// Показывает сообщение (успех или ошибку)
function showNotification(templateId, buttonSelector) {
  const template = document.querySelector(templateId).content.querySelector('.success, .error');
  const element = template.cloneNode(true);
  document.body.appendChild(element);

  // Используем function declaration вместо const, чтобы ESLint не ругался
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

// Обработчик отправки формы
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
      hideForm();                                       // закрыть и сбросить форму
      showNotification('#success', '.success__button'); // показать успех
    })
    .catch(() => {
      showNotification('#error', '.error__button');     // показать ошибку
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});
