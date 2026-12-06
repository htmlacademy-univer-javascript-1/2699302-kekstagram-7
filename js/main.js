import './form.js';
import { createPhotos } from './data.js';
import { renderPictures } from './gallery.js';

const pictures = createPhotos();
renderPictures(pictures);
