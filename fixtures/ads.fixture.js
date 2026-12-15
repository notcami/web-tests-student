import { randomUUID } from 'node:crypto';
import { test as base, expect } from './auth.fixture.js';
import { adPath, createAd, deleteAd, photo } from '../helpers/advertisements.js';

function adData() {
  return {
    title: `Настольная лампа ${randomUUID().slice(0, 12)}`,
    description: 'Белая лампа с регулируемой высотой. Лампочка в комплекте.',
    price: 1234,
    quantity: 2,
  };
}

export const test = base.extend({
  ads: async ({ request, auth }, use) => {
    const ids = new Set();
    function register(ad) {
      if (!ad.id) throw new Error('В ответе на создание объявления нет ID');
      ids.add(ad.id);
      return ad;
    }

    await use({
      register,
      async create() {
        const data = adData();
        const { id } = register(await createAd(request, auth.token, data));
        return { id, ...data };
      },
    });

    const results = await Promise.allSettled([...ids].map(id => deleteAd(request, auth, id)));
    for (const result of results) {
      if (result.status === 'rejected') throw result.reason;
    }
  },

  publication: async ({ authedPage, ads }, use) => {
    const publication = { data: { ...adData(), photo }, requests: [] };
    const responses = [];
    authedPage.on('request', req => {
      if (req.method() !== 'POST' || new URL(req.url()).pathname !== adPath) return;
      publication.requests.push(req.url());
      responses.push(req.response().then(async response => {
        if (response?.ok()) publication.id = ads.register(await response.json()).id;
      }));
    });

    await use(publication);
    await Promise.all(responses);
  },
});

export { expect };
