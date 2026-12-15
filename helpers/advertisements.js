import { createReadStream } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const photo = fileURLToPath(new URL('../assets/test-photo.png', import.meta.url));
export const adPath = '/api/v1/advertisement';

export async function createAd(request, token, data) {
  const response = await request.post(adPath, {
    headers: { Authorization: `Bearer ${token}` },
    multipart: { ...data, photos: createReadStream(photo) },
    failOnStatusCode: true,
  });
  return response.json();
}

export async function deleteAd(request, { user, token }, id) {
  const options = {
    headers: { Authorization: `Bearer ${token}` },
    params: { id },
    failOnStatusCode: true,
  };
  const response = await request.get(adPath, options);
  const ad = await response.json();
  if (!user.id || ad.id !== id || ad.user_id !== user.id) {
    throw new Error(`Не удалось подтвердить владельца объявления ${id}. Удаление отменено.`);
  }
  await request.delete(adPath, options);
}
