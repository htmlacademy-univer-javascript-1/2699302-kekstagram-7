const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('#picture-cancel');

// Шаблон комментария
const commentTemplate = document.createElement('li');
commentTemplate.classList.add('social__comment');
commentTemplate.innerHTML = `
  <img class="social__picture" src="" alt="" width="35" height="35">
  <p class="social__text"></p>
`;

// Создаёт DOM-элемент одного комментария
function createCommentElement(comment) {
  const element = commentTemplate.cloneNode(true);
  const img = element.querySelector('.social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  element.querySelector('.social__text').textContent = comment.message;
  return element;
}

export function openBigPicture(picture) {
  // 1. Заполняем данные
  bigPictureImg.src = picture.url;
  bigPictureImg.alt = picture.description;
  likesCount.textContent = picture.likes;
  commentsCount.textContent = picture.comments.length;
  socialCaption.textContent = picture.description;

  // 2. Очищаем старые комментарии и вставляем новые
  socialComments.innerHTML = '';
  const fragment = document.createDocumentFragment();
  picture.comments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });
  socialComments.appendChild(fragment);

  // 3. Прячем счётчик и кнопку «Загрузить ещё»
  commentCountBlock.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  // 4. Показываем окно
  bigPicture.classList.remove('hidden');

  // 5. Запрещаем скролл страницы
  document.body.classList.add('modal-open');
}

// Закрытие окна
export function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

// 1. По кнопке
cancelButton.addEventListener('click', () => {
  closeBigPicture();
});

// 2. По Esc
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !bigPicture.classList.contains('hidden')) {
    closeBigPicture();
  }
});
