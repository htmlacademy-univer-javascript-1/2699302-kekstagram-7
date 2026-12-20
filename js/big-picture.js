const COMMENTS_PORTION = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const shownCountElement = bigPicture.querySelector('.social__comment-shown-count');
const totalCountElement = bigPicture.querySelector('.social__comment-total-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('#picture-cancel');
const uploadOverlay = document.querySelector('.img-upload__overlay');

let currentComments = [];
let shownComments = 0;

const commentTemplate = document.createElement('li');
commentTemplate.classList.add('social__comment');
commentTemplate.innerHTML = `
  <img class="social__picture" src="" alt="" width="35" height="35">
  <p class="social__text"></p>
`;

function createCommentElement(comment) {
  const element = commentTemplate.cloneNode(true);
  const img = element.querySelector('.social__picture');

  img.src = comment.avatar;
  img.alt = comment.name;

  element.querySelector('.social__text').textContent = comment.message;

  return element;
}

function renderCommentsPortion() {
  const nextComments = currentComments.slice(
    shownComments,
    shownComments + COMMENTS_PORTION
  );

  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  socialComments.appendChild(fragment);

  shownComments += nextComments.length;
  shownCountElement.textContent = shownComments;

  if (shownComments >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
}

export function openBigPicture(picture) {
  bigPictureImg.src = picture.url;
  bigPictureImg.alt = picture.description;

  likesCount.textContent = picture.likes;
  commentsCount.textContent = picture.comments.length;

  totalCountElement.textContent = picture.comments.length;

  socialCaption.textContent = picture.description;

  socialComments.innerHTML = '';
  currentComments = picture.comments;
  shownComments = 0;

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderCommentsPortion();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

export function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function onCancelButtonClick(event) {
  event.preventDefault();
  closeBigPicture();
}

function onCommentsLoaderClick() {
  renderCommentsPortion();
}

function onDocumentKeydown(event) {
  if (event.key !== 'Escape') {
    return;
  }

  if (document.querySelector('.success, .error')) {
    return;
  }

  if (bigPicture.classList.contains('hidden')) {
    return;
  }

  if (uploadOverlay && !uploadOverlay.classList.contains('hidden')) {
    return;
  }

  closeBigPicture();
}

cancelButton.addEventListener('click', onCancelButtonClick);
commentsLoader.addEventListener('click', onCommentsLoaderClick);
document.addEventListener('keydown', onDocumentKeydown);
