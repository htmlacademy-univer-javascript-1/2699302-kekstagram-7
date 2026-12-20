import { getRandomInteger, getRandomElement } from './util.js';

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

const MIN_AVATAR_ID = 1;
const MAX_AVATAR_ID = 6;
const MIN_COMMENT_COUNT = 0;
const MAX_COMMENT_COUNT = 30;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const PHOTO_COUNT = 25;
const FIRST_PHOTO_ID = 1;

let commentId = 1;

function createComment() {
  return {
    id: commentId++,
    avatar: `img/avatar-${getRandomInteger(MIN_AVATAR_ID, MAX_AVATAR_ID)}.svg`,
    message: getRandomElement(COMMENT_MESSAGES),
    name: getRandomElement(COMMENT_NAMES),
  };
}

function createComments() {
  const count = getRandomInteger(MIN_COMMENT_COUNT, MAX_COMMENT_COUNT);
  const comments = [];

  for (let i = 0; i < count; i++) {
    comments.push(createComment());
  }

  return comments;
}

function createPhoto(id) {
  return {
    id,
    url: `photos/${id}.jpg`,
    description: getRandomElement(PHOTO_DESCRIPTIONS),
    likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
    comments: createComments(),
  };
}

export function createPhotos() {
  const photos = [];

  for (let i = FIRST_PHOTO_ID; i <= PHOTO_COUNT; i++) {
    photos.push(createPhoto(i));
  }

  return photos;
}
