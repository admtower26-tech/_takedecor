import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppQuoteMessage,
  buildWhatsAppUrl,
  filterGalleryItems,
  formatDateBR,
  validateQuoteForm,
  type GalleryItem,
  type QuoteFormInput,
} from './quote';

test('validateQuoteForm returns errors for missing required fields', () => {
  const empty: QuoteFormInput = {
    clientName: '',
    eventType: '',
    eventDate: '',
    location: '',
    theme: '',
  };

  const result = validateQuoteForm(empty, '2026-12-14');
  assert.equal(result.valid, false);
  assert.ok(result.errors.eventType);
  assert.ok(result.errors.eventDate);
  assert.ok(result.errors.location);
  assert.ok(result.errors.theme);
});

test('validateQuoteForm rejects dates in the past', () => {
  const input: QuoteFormInput = {
    clientName: 'Mariana',
    eventType: 'Chá revelação',
    eventDate: '2026-12-01',
    location: 'Centro, Diadema - SP',
    theme: 'Bege, branco e dourado',
  };

  const result = validateQuoteForm(input, '2026-12-14');
  assert.equal(result.valid, false);
  assert.equal(result.errors.eventDate, 'Escolha uma data igual ou posterior a hoje.');
});

test('validateQuoteForm accepts complete valid quote request', () => {
  const input: QuoteFormInput = {
    clientName: 'Camila Souza',
    eventType: 'Festas infantis',
    eventDate: '2027-03-20',
    location: 'Parque Jabuticabeiras, Diadema - SP',
    theme: 'Bosque encantado em tons pastéis',
  };

  const result = validateQuoteForm(input, '2026-12-14');
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('formatDateBR formats ISO dates into DD/MM/YYYY', () => {
  assert.equal(formatDateBR('2027-05-15'), '15/05/2027');
});

test('buildWhatsAppQuoteMessage and buildWhatsAppUrl target (11) 94586-8278', () => {
  const input: QuoteFormInput = {
    clientName: 'Rafael',
    eventType: 'Chá revelação',
    eventDate: '2027-05-15',
    location: 'São Bernardo do Campo - SP',
    theme: 'Urso Baloeiro bege e dourado',
  };

  const message = buildWhatsAppQuoteMessage(input);
  assert.match(message, /Rafael/);
  assert.match(message, /Chá revelação/);
  assert.match(message, /15\/05\/2027/);
  assert.match(message, /São Bernardo do Campo - SP/);

  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/5511945868278?text='));
  assert.ok(decodeURIComponent(url).includes('Urso Baloeiro bege e dourado'));
});

test('filterGalleryItems returns all or category-specific items', () => {
  const sample: GalleryItem[] = [
    {
      id: '1',
      title: 'Festa 1',
      category: 'Aniversários',
      eventType: 'Decoração de aniversários',
      location: 'Diadema',
      palette: 'Bege e dourado',
      description: 'Desc',
      imageUrl: '/a.jpg',
      imageAlt: 'Alt',
    },
    {
      id: '2',
      title: 'Festa 2',
      category: 'Infantil',
      eventType: 'Festas infantis',
      location: 'Santo André',
      palette: 'Pastel',
      description: 'Desc',
      imageUrl: '/b.jpg',
      imageAlt: 'Alt',
    },
  ];

  assert.equal(filterGalleryItems(sample, 'Todos').length, 2);
  assert.equal(filterGalleryItems(sample, 'Infantil').length, 1);
  assert.equal(filterGalleryItems(sample, 'Infantil')[0].id, '2');
});
