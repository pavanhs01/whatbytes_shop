import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BRANDS,
  filterProducts,
  getProduct,
  MAX_PRICE,
  parseBrandsParam,
  parsePriceParam,
  parseSortParam,
  products,
  sortProducts,
} from '../lib/products.js';

test('catalogue has 30 products, each with a unique id and a primary product photo', () => {
  assert.equal(products.length, 30);
  const ids = products.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of products) assert.match(p.image, /^https:\/\/.+/);
  for (const p of products) {
    assert.ok(p.images.length >= 1, `${p.title} should have a product photo`);
    assert.equal(p.images[0], p.image, `${p.title} detail gallery should start with its listing photo`);
    assert.equal(new Set(p.images).size, p.images.length, `${p.title} should not repeat carousel photos`);
    assert.ok(Array.isArray(p.colors), `${p.title} should have a color-options array`);
  }
  assert.ok(getProduct('7').images.length > 1, 'the cotton T-shirt should have same-product gallery photos');
  assert.match(getProduct('15').image, /6345903_sd\.jpg/, 'the Sonic speaker should use the Insignia Sonic product photo');
  assert.ok(getProduct('16').images.every((image) => image.includes('media.s-bol.com/6pR9408ng3kn/')), 'the laptop stand gallery must not mix in other stands');
  assert.deepEqual(getProduct('1').colors.map((color) => color.name), ['Breathe Red', 'Breathe Blue']);
  assert.equal(getProduct('1').colors[1].images.length, 5, 'the blue running-shoe variant should retain its angle carousel');
  for (const id of ['15', '16', '17', '28', '9', '10', '19', '21', '24', '22', '30', '29']) {
    assert.deepEqual(getProduct(id).colors, [], `${getProduct(id).title} should not expose color options`);
  }
  assert.ok(getProduct('17').images.length > 1, 'the mouse should retain a single-color carousel');
  assert.ok(getProduct('28').images.length > 1, 'the keyboard should retain a single-color carousel');
});

test('every product has a valid price, rating, brand and description', () => {
  for (const p of products) {
    assert.ok(p.price > 0 && p.price <= MAX_PRICE, `${p.title} price ${p.price}`);
    assert.ok(p.rating >= 0 && p.rating <= 5, `${p.title} rating ${p.rating}`);
    assert.ok(p.brand && p.description.length > 20, `${p.title} needs brand and description`);
  }
});

test('each category has exactly 10 products', () => {
  for (const category of ['electronics', 'clothing', 'home']) {
    assert.equal(filterProducts(products, { category }).length, 10, category);
  }
});

test('brands list is unique and sorted', () => {
  assert.equal(new Set(BRANDS).size, BRANDS.length);
  assert.deepEqual([...BRANDS].sort(), BRANDS);
  assert.ok(BRANDS.length >= 5);
});

test('getProduct finds products by id and returns undefined for unknown ids', () => {
  assert.match(getProduct('1').title, /Running Shoes/);
  assert.equal(getProduct(999), undefined);
});

test('parsePriceParam uses the full range when the param is missing or malformed', () => {
  assert.deepEqual(parsePriceParam(undefined), { min: 0, max: MAX_PRICE });
  assert.deepEqual(parsePriceParam('abc'), { min: 0, max: MAX_PRICE });
  assert.deepEqual(parsePriceParam('10-'), { min: 0, max: MAX_PRICE });
});

test('parsePriceParam parses valid ranges, clamps them and swaps reversed bounds', () => {
  assert.deepEqual(parsePriceParam('0-500'), { min: 0, max: 500 });
  assert.deepEqual(parsePriceParam('100-5000'), { min: 100, max: MAX_PRICE });
  assert.deepEqual(parsePriceParam('400-100'), { min: 100, max: 400 });
});

test('parseBrandsParam keeps only known brands and handles empty input', () => {
  assert.deepEqual(parseBrandsParam(undefined), []);
  assert.deepEqual(parseBrandsParam(''), []);
  assert.deepEqual(parseBrandsParam('Sonic,NotABrand'), ['Sonic']);
  assert.deepEqual(parseBrandsParam('Vertex,Sonic').sort(), ['Sonic', 'Vertex']);
});

test('filterProducts filters by category and returns nothing for an unknown category', () => {
  assert.equal(filterProducts(products, { category: 'all' }).length, 30);
  assert.equal(filterProducts(products, { category: 'unknown' }).length, 0);
});

test('filterProducts filters by brand, and an empty brand list means all brands', () => {
  assert.equal(filterProducts(products, { brands: [] }).length, 30);
  const sonic = filterProducts(products, { brands: ['Sonic'] });
  assert.ok(sonic.length > 0 && sonic.every((p) => p.brand === 'Sonic'));
  const two = filterProducts(products, { brands: ['Sonic', 'Vertex'] });
  assert.ok(two.every((p) => ['Sonic', 'Vertex'].includes(p.brand)));
});

test('filterProducts applies an inclusive price range', () => {
  const cheap = filterProducts(products, { min: 0, max: 100 });
  assert.ok(cheap.every((p) => p.price <= 100));
  assert.equal(cheap.length, products.filter((p) => p.price <= 100).length);
});

test('search is case-insensitive, ignores whitespace and matches category and brand names', () => {
  assert.match(filterProducts(products, { q: 'CAMERA' })[0].title, /Camera/);
  assert.equal(filterProducts(products, { q: '  shoes  ' })[0].id, '1');
  assert.ok(filterProducts(products, { q: 'home' }).every((p) => p.category === 'home'));
  assert.ok(filterProducts(products, { q: 'Trailblaze' }).every((p) => p.brand === 'Trailblaze'));
});

test('filterProducts returns an empty list when nothing matches', () => {
  assert.equal(filterProducts(products, { q: 'zzz-no-match' }).length, 0);
});

test('filters combine: search, category, brand and price together', () => {
  const result = filterProducts(products, { q: 'a', category: 'electronics', brands: ['Sonic', 'Vertex'], min: 0, max: 300 });
  for (const p of result) {
    assert.equal(p.category, 'electronics');
    assert.ok(['Sonic', 'Vertex'].includes(p.brand));
    assert.ok(p.price <= 300);
  }
});

test('parseSortParam accepts known options and falls back to featured', () => {
  assert.equal(parseSortParam('price-asc'), 'price-asc');
  assert.equal(parseSortParam('bogus'), 'featured');
  assert.equal(parseSortParam(undefined), 'featured');
});

test('sortProducts orders by price in both directions without mutating the input', () => {
  const original = [...products];
  const asc = sortProducts(products, 'price-asc');
  const desc = sortProducts(products, 'price-desc');
  const prices = products.map((p) => p.price);
  assert.equal(asc[0].price, Math.min(...prices));
  assert.equal(desc[0].price, Math.max(...prices));
  for (let i = 1; i < asc.length; i++) assert.ok(asc[i - 1].price <= asc[i].price);
  assert.deepEqual(products, original);
});

test('sortProducts "rating-desc" puts the highest rated first', () => {
  const sorted = sortProducts(products, 'rating-desc');
  for (let i = 1; i < sorted.length; i++) assert.ok(sorted[i - 1].rating >= sorted[i].rating);
  assert.equal(sorted[0].rating, Math.max(...products.map((p) => p.rating)));
});
