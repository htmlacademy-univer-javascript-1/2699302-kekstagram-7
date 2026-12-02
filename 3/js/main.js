// ===== Данные для генерации =====

const COMMENT_MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!',
];

const COMMENT_NAMES = [
  'Артём', 'Виктория', 'Иван', 'Мария', 'Олег',
  'Полина', 'Сергей', 'Анна', 'Дмитрий', 'Ксения',
];

const PHOTO_DESCRIPTIONS = [
  'Отличный вид на закат',
  'Любимый город ночью',
  'Прогулка в парке',
  'Вкусный завтрак',
  'Встреча с друзьями',
];

// ===== Вспомогательные функции =====

function getRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(array) {
  return array[getRandomInteger(0, array.length - 1)];
}

// ===== Генерация комментариев =====

let commentId = 1;

function createComment() {
  const messageParts = [getRandomElement(COMMENT_MESSAGES)];
  if (Math.random() > 0.5) {
    messageParts.push(getRandomElement(COMMENT_MESSAGES));
  }
  return {
    id: commentId++,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: messageParts.join(' '),
    name: getRandomElement(COMMENT_NAMES),
  };
}

function createComments() {
  const count = getRandomInteger(0, 30);
  const comments = [];
  for (let i = 0; i < count; i++) {
    comments.push(createComment());
  }
  return comments;
}

// ===== Генерация фотографий =====

function createPhoto(id) {
  return {
    id,
    url: `photos/${id}.jpg`,
    description: getRandomElement(PHOTO_DESCRIPTIONS),
    likes: getRandomInteger(15, 200),
    comments: createComments(),
  };
}

function createPhotos() {
  const photos = [];
  for (let i = 1; i <= 25; i++) {
    photos.push(createPhoto(i));
  }
  return photos;
}
