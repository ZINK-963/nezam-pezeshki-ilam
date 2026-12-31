import test from 'node:test';
import assert from 'node:assert/strict';
import Complaint from '../src/models/Complaint.js';
import AdvertisingRequest from '../src/models/AdvertisingRequest.js';
import BoardMember from '../src/models/BoardMember.js';
import OrganizationUnit from '../src/models/OrganizationUnit.js';
import OrganizationEvent from '../src/models/OrganizationEvent.js';
import { validateEvent } from '../src/routes/content.js';
import mongoose from 'mongoose';
import requireDatabase from '../src/middleware/requireDatabase.js';

test('complaint model requires private phone and public tracking fields', () => {
  assert.equal(Complaint.schema.path('ticketId').options.required, true);
  assert.equal(Complaint.schema.path('phoneHash').options.required, true);
  assert.equal(Complaint.schema.path('internalNotes').options.select, false);
});

test('advertising model has internal status workflow', () => {
  const statuses = AdvertisingRequest.schema.path('status').enumValues;
  assert.ok(statuses.includes('ثبت شده'));
  assert.ok(statuses.includes('رد شده'));
  assert.ok(statuses.includes('تکمیل شده'));
});

test('board and organization models support ordering and active state', () => {
  assert.equal(BoardMember.schema.path('active').options.default, true);
  assert.equal(BoardMember.schema.path('order').options.default, 0);
  assert.ok(OrganizationUnit.schema.path('slug').options.unique);
  assert.equal(OrganizationUnit.schema.path('active').options.default, true);
});

test('organization events require a title, valid date range, and secure registration URL', () => {
  const validEvent = {
    title: 'کارگاه آموزش حرفه‌ای',
    summary: 'کارگاه آموزشی برای اعضای جامعه پزشکی استان ایلام.',
    category: 'آموزشی',
    location: 'ایلام',
    startsAt: '2026-12-24T09:00:00.000Z',
    endsAt: '2026-12-24T11:00:00.000Z',
    registrationUrl: 'https://learn.irimc.org/',
    published: true,
  };
  assert.equal(OrganizationEvent.schema.path('startsAt').options.required, true);
  assert.equal(validateEvent(validEvent).error, undefined);
  assert.match(validateEvent({ ...validEvent, endsAt: '2026-12-23T09:00:00.000Z' }).error, /تاریخ معتبر/);
  assert.match(validateEvent({ ...validEvent, registrationUrl: 'http://example.org' }).error, /HTTPS/);
  assert.match(validateEvent({ ...validEvent, published: 'true' }).error, /وضعیت انتشار/);
});

test('database guard returns a clear service-unavailable response when disconnected', () => {
  const readyState = mongoose.connection.readyState;
  const response = {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
  let continued = false;

  try {
    mongoose.connection.readyState = 0;
    requireDatabase({}, response, () => { continued = true; });
  } finally {
    mongoose.connection.readyState = readyState;
  }

  assert.equal(response.statusCode, 503);
  assert.equal(response.body.message, 'سامانه در دسترس نیست؛ اتصال پایگاه داده برقرار نشده است.');
  assert.equal(continued, false);
});

test('database guard continues when connected', () => {
  const readyState = mongoose.connection.readyState;
  let continued = false;

  try {
    mongoose.connection.readyState = 1;
    requireDatabase({}, {}, () => { continued = true; });
  } finally {
    mongoose.connection.readyState = readyState;
  }

  assert.equal(continued, true);
});
