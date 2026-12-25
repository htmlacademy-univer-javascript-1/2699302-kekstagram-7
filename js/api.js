const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram/';
const DATA_URL = `${BASE_URL}data`;

function request(url, method, body = null) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open(method, url);
    xhr.responseType = 'json';
    xhr.timeout = 10000;

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(xhr.response);
      } else {
        reject(new Error(`Ошибка запроса: ${xhr.status}`));
      }
    });

    xhr.addEventListener('error', () => {
      reject(new Error('Ошибка соединения с сервером'));
    });

    xhr.addEventListener('timeout', () => {
      reject(new Error('Превышено время ожидания ответа'));
    });

    xhr.send(body);
  });
}

export function fetchPhotos() {
  return request(DATA_URL, 'GET');
}

export function sendFormData(formData) {
  return request(BASE_URL, 'POST', formData);
}
