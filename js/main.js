import './form.js';
import './scale.js';
import './effects.js';
import { fetchPhotos } from './api.js';
import { renderPictures, showLoadError } from './gallery.js';

// Загружаем данные и отрисовываем
fetchPhotos()
  .then((pictures) => {
    renderPictures(pictures);
  })
  .catch(() => {
    showLoadError();
  });
