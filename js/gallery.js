import { openBigPicture } from './big-picture.js';

const template = document.querySelector('#picture').content.querySelector('.picture');
const container = document.querySelector('.pictures');
const ERROR_Z_INDEX = '1000';

export function clearPictures() {
  container.querySelectorAll('.picture').forEach((element) => element.remove());
}

export function renderPictures(pictures) {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    const pictureElement = template.cloneNode(true);

    const img = pictureElement.querySelector('.picture__img');
    img.src = picture.url;
    img.alt = picture.description;

    pictureElement.querySelector('.picture__likes').textContent = picture.likes;
    pictureElement.querySelector('.picture__comments').textContent = picture.comments.length;

    function onPictureClick(event) {
      event.preventDefault();
      openBigPicture(picture);
    }

    pictureElement.addEventListener('click', onPictureClick);

    fragment.appendChild(pictureElement);
  });

  container.appendChild(fragment);
}

export function showLoadError() {
  document.querySelectorAll('.data-error').forEach((el) => el.remove());

  const errorTemplate = document.createElement('div');
  errorTemplate.classList.add('data-error');
  errorTemplate.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  errorTemplate.style.position = 'fixed';
  errorTemplate.style.top = '0';
  errorTemplate.style.left = '0';
  errorTemplate.style.right = '0';
  errorTemplate.style.padding = '16px';
  errorTemplate.style.background = '#f00';
  errorTemplate.style.color = '#fff';
  errorTemplate.style.textAlign = 'center';
  errorTemplate.style.zIndex = ERROR_Z_INDEX;

  document.body.appendChild(errorTemplate);
}
