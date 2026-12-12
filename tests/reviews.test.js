import { test } from 'node:test';
import assert from 'node:assert/strict';
import { averageRating, reviewsByProduct, timeAgo } from '../lib/reviews.js';
import { products } from '../lib/products.js';

test('every product has its own reviews (at least three, none shared)', () => {
  for (const product of products) {
    const reviews = reviewsByProduct[product.id] ?? [];
    assert.ok(reviews.length >= 3, `${product.title} has ${reviews.length} reviews`);
  }
  const firstComments = products.map((p) => reviewsByProduct[p.id][0].comment);
  assert.equal(new Set(firstComments).size, firstComments.length, 'review text should differ between products');
});

test('each review has a name, a comment, a whole-number rating from 1 to 5, and a posting age', () => {
  for (const reviews of Object.values(reviewsByProduct)) {
    for (const review of reviews) {
      assert.ok(review.name.length > 0);
      assert.ok(review.comment.length > 10);
      assert.ok(Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5);
      assert.ok(Number.isInteger(review.daysAgo) && review.daysAgo >= 0);
    }
  }
});

test('timeAgo formats days, weeks, months and years the way shoppers expect', () => {
  assert.equal(timeAgo(0), 'Today');
  assert.equal(timeAgo(1), '1 day ago');
  assert.equal(timeAgo(3), '3 days ago');
  assert.equal(timeAgo(7), '1 week ago');
  assert.equal(timeAgo(14), '2 weeks ago');
  assert.equal(timeAgo(30), '1 month ago');
  assert.equal(timeAgo(60), '2 months ago');
  assert.equal(timeAgo(365), '1 year ago');
  assert.equal(timeAgo(800), '2 years ago');
});

test('averageRating rounds to the nearest half star and handles no reviews', () => {
  assert.equal(averageRating([]), 0);
  assert.equal(averageRating([{ rating: 5 }, { rating: 4 }, { rating: 4 }]), 4.5);
  assert.equal(averageRating([{ rating: 3 }, { rating: 4 }]), 3.5);
});

test('each product has a realistic overall rating and global rating count', () => {
  for (const product of products) {
    assert.ok(product.rating >= 4.0 && product.rating <= 5.0, product.title);
    assert.ok(product.totalRatings > 100, product.title);
  }
});
