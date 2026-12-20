const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';
const DATA_URL = `${BASE_URL}/data`;

export async function fetchPhotos() {
  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error(`Ошибка загрузки данных: ${response.status}`);
  }

  return response.json();
}

export async function sendFormData(formData) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Ошибка отправки: ${response.status}`);
  }

  return response.json();
}
