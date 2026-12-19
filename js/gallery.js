/* eslint-disable no-unused-vars */

import { openBigPicture } from './big-picture.js';

const template = document.querySelector('#picture').content.querySelector('.picture');
const container = document.querySelector('.pictures');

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

    pictureElement.addEventListener('click', (event) => {
      event.preventDefault();
      openBigPicture(picture);
    });

    fragment.appendChild(pictureElement);
  });

  container.appendChild(fragment);
}

export function showLoadError() {
  const errorTemplate = document.createElement('div');
  errorTemplate.classList.add('data-error');
  errorTemplate.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  errorTemplate.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:16px;background:#f00;color:#fff;text-align:center;z-index:1000;';
  document.body.appendChild(errorTemplate);
}
