/* eslint-disable no-unused-vars */
const template = document.querySelector('#picture').content.querySelector('.picture');
const container = document.querySelector('.pictures');


export function renderPictures(pictures) {
  const fragment = document.createDocumentFragment();

  pictures.forEach((picture) => {
    const pictureElement = template.cloneNode(true);

    const img = pictureElement.querySelector('.picture__img');
    img.src = picture.url;
    img.alt = picture.description;

    pictureElement.querySelector('.picture__likes').textContent = picture.likes;
    pictureElement.querySelector('.picture__comments').textContent = picture.comments.length;

    fragment.appendChild(pictureElement);
  });

  container.appendChild(fragment);
}
