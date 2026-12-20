import { debounce } from './util.js';

const FILTER_DEFAULT = 'filter-default';
const FILTER_RANDOM = 'filter-random';
const FILTER_DISCUSSED = 'filter-discussed';
const RANDOM_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');

let currentFilter = FILTER_DEFAULT;
let sourcePhotos = [];
let renderCallback;

function shuffle(array) {
  const result = array.slice();

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function getFilteredPhotos(filter) {
  switch (filter) {
    case FILTER_RANDOM:
      return shuffle(sourcePhotos).slice(0, RANDOM_COUNT);

    case FILTER_DISCUSSED:
      return sourcePhotos
        .slice()
        .sort((a, b) => b.comments.length - a.comments.length);

    case FILTER_DEFAULT:
    default:
      return sourcePhotos.slice();
  }
}

function setActiveButton(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle(
      'img-filters__button--active',
      button.id === filter
    );
  });
}

function applyFilter(filter) {
  renderCallback(getFilteredPhotos(filter));
}

const debouncedApplyFilter = debounce(applyFilter, DEBOUNCE_DELAY);

function onFilterButtonClick(button) {
  if (button.id === currentFilter) {
    return;
  }

  currentFilter = button.id;
  setActiveButton(currentFilter);
  debouncedApplyFilter(currentFilter);
}

function onFiltersContainerClick(event) {
  const button = event.target.closest('.img-filters__button');

  if (!button) {
    return;
  }

  onFilterButtonClick(button);
}

export function initFilters(photos, onRender) {
  sourcePhotos = photos;
  renderCallback = onRender;

  filtersContainer.classList.remove('img-filters--inactive');

  filtersContainer.addEventListener('click', onFiltersContainerClick);
}
