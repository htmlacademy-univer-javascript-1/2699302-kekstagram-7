import './form.js';
import './scale.js';
import './effects.js';
import { fetchPhotos } from './api.js';
import { renderPictures, clearPictures, showLoadError } from './gallery.js';
import { initFilters } from './filters.js';

fetchPhotos()
  .then((pictures) => {
    renderPictures(pictures);

    initFilters(pictures, (filteredPhotos) => {
      clearPictures();
      renderPictures(filteredPhotos);
    });
  })
  .catch(() => {
    showLoadError();
  });
