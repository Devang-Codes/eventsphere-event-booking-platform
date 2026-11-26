import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 5000);
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const TOKEN_SECRET = process.env.JWT_SECRET || 'local-development-secret-change-before-deploying';
app.use(cors({ origin: CLIENT_ORIGIN.split(',').map(x => x.trim()) }));
app.use(express.json({ limit: '1mb' }));

const dataFile = path.join(__dirname, 'data', 'store.json');
const seed = [
  {id:'ev-101',title:'Neon Fields Music Festival',category:'Music',type:'Festival',date:'2026-12-19',time:'5:30 PM',venue:'Mahalaxmi Racecourse',city:'Mumbai',price:1499,capacity:850,description:'A full evening of live electronic sets, immersive installations and independent artists under the open sky.',organizer:'Northstar Live',schedule:['5:30 PM · Gates open','6:30 PM · Opening artists','8:00 PM · Main stage','10:30 PM · Closing set'],image:'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=85',featured:true},
  {id:'ev-102',title:'Designing for Tomorrow',category:'Technology',type:'Conference',date:'2026-12-08',time:'9:00 AM',venue:'Jio World Convention Centre',city:'Mumbai',price:899,capacity:320,description:'A practical design conference on digital products, accessible systems and the next generation of creative tools.',organizer:'Studio Assembly',schedule:['9:00 AM · Registration','10:00 AM · Opening keynote','12:00 PM · Product sessions','3:00 PM · Design workshops'],image:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=85',featured:true},
  {id:'ev-103',title:'The Founders Room',category:'Business',type:'Workshop',date:'2026-12-13',time:'10:00 AM',venue:'WeWork BKC',city:'Mumbai',price:599,capacity:90,description:'An interactive workshop for early founders covering customer discovery, product validation and first sales.',organizer:'Build Circle',schedule:['10:00 AM · Welcome','10:30 AM · Customer discovery','12:00 PM · Working session','2:00 PM · Founder Q&A'],image:'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=1200&q=85',featured:true},
  {id:'ev-104',title:'Sunday Jazz Sessions',category:'Music',type:'Live show',date:'2026-12-21',time:'7:00 PM',venue:'The Quarter, Lower Parel',city:'Mumbai',price:749,capacity:140,description:'An intimate live jazz evening featuring a contemporary quartet, warm sound and a relaxed listening room.',organizer:'Blue Note Collective',schedule:['7:00 PM · Doors','7:45 PM · First set','9:00 PM · Second set'],image:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&q=85',featured:false},
  {id:'ev-105',title:'The Future of AI Summit',category:'Technology',type:'Seminar',date:'2027-01-10',time:'9:30 AM',venue:'NESCO, Goregaon',city:'Mumbai',price:1199,capacity:500,description:'A day of talks and demonstrations exploring applied AI, responsible deployment and emerging product patterns.',organizer:'Future Forum',schedule:['9:30 AM · Check in','10:30 AM · Keynote','1:00 PM · Applied AI tracks','4:00 PM · Panel discussion'],image:'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1200&q=85',featured:false},
  {id:'ev-106',title:'Monsoon Photo Walk',category:'Arts',type:'Community',date:'2027-01-17',time:'6:30 AM',venue:'Gateway of India',city:'Mumbai',price:299,capacity:35,description:'A guided photo walk through historic streets with practical prompts for composition, light and visual storytelling.',organizer:'Frame by Frame',schedule:['6:30 AM · Meet up','7:00 AM · Guided walk','9:00 AM · Photo review'],image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=85',featured:false}
];
function readDb() {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify({ events: seed, bookings: [] }, null, 2));
  const db = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  db.events ||= []; db.bookings ||= [];
  return db;
}
function writeDb(db) { fs.writeFileSync(dataFile, JSON.stringify(db, null, 2)); }
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest('base64url');
  return `${body}.${signature}`;
}
function verify(token) {
  if (!token || !token.includes('.')) return false;
  const [body, signature] = token.split('.');
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(body).digest();
  let actual; try { actual = Buffer.from(signature, 'base64url'); } catch { return false; }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return false;
  try { const payload = JSON.parse(Buffer.from(body, 'base64url').toString()); return payload.role === 'admin' && payload.exp > Date.now(); } catch { return false; }
}
function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!verify(token)) return res.status(401).json({ error: 'Administrator session expired. Sign in again.' });
  next();
}
const clean = value => typeof value === 'string' ? value.trim() : '';
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'EventSphere API' }));
app.get('/api/events', (req, res) => {
  const db = readDb(); let events = db.events.filter(e => e.status !== 'hidden');
  if (req.query.category) events = events.filter(e => e.category === req.query.category);
  if (req.query.type) events = events.filter(e => e.type === req.query.type);
  if (req.query.from) events = events.filter(e => e.date >= String(req.query.from));
  if (req.query.to) events = events.filter(e => e.date <= String(req.query.to));
  if (req.query.q) { const q = String(req.query.q).toLowerCase(); events = events.filter(e => `${e.title} ${e.venue} ${e.city}`.toLowerCase().includes(q)); }
  res.json(events.map(e => ({ ...e, remaining: Math.max(0, e.capacity - db.bookings.filter(b => b.eventId === e.id && b.status !== 'cancelled').reduce((n,b) => n+b.quantity, 0)) })));
});
app.get('/api/events/:id', (req, res) => {
  const event = readDb().events.find(e => e.id === req.params.id && e.status !== 'hidden');
  if (!event) return res.status(404).json({ error: 'Event not found.' });
  res.json(event);
});
app.post('/api/bookings', (req, res) => {
  const { eventId, quantity } = req.body || {};
  const name = clean(req.body?.name), email = clean(req.body?.email).toLowerCase(), phone = clean(req.body?.phone);
  if (!eventId || name.length < 2 || name.length > 100 || !/^\S+@\S+\.\S+$/.test(email) || email.length > 254 || phone.length < 8 || phone.length > 20 || !/^[+\d() .-]+$/.test(phone) || !Number.isInteger(quantity) || quantity < 1 || quantity > 8) {
    return res.status(400).json({ error: 'Enter a valid name, email, phone number and choose 1 to 8 tickets.' });
  }
  const db = readDb(); const event = db.events.find(e => e.id === eventId && e.status !== 'hidden');
  if (!event) return res.status(404).json({ error: 'This event is no longer available.' });
  if (event.date < new Date().toISOString().slice(0,10)) return res.status(409).json({ error: 'Bookings are closed for this event.' });
  const sold = db.bookings.filter(b => b.eventId === eventId && b.status !== 'cancelled').reduce((n,b) => n+b.quantity, 0);
  if (sold + quantity > event.capacity) return res.status(409).json({ error: 'There are not enough tickets remaining. Reduce the ticket quantity.' });
  const booking = { id: 'ES-' + crypto.randomBytes(4).toString('hex').toUpperCase(), eventId, name, email, phone, quantity, total: quantity * event.price, status: 'confirmed', createdAt: new Date().toISOString() };
  db.bookings.push(booking); writeDb(db);
  res.status(201).json({ ...booking, eventTitle: event.title, eventDate: event.date, venue: event.venue });
});
app.get('/api/bookings', (req, res) => {
  const email = clean(req.query.email).toLowerCase(), reference = clean(req.query.reference).toUpperCase();
  if (!/^\S+@\S+\.\S+$/.test(email) || !/^ES-[A-F0-9]{8}$/.test(reference)) return res.status(400).json({ error: 'Enter the booking email and the complete booking reference.' });
  const db = readDb(); const matches = db.bookings.filter(b => b.email === email && b.id === reference);
  if (!matches.length) return res.status(404).json({ error: 'No booking matched that email and reference. Check both details and try again.' });
  res.json(matches.map(b => ({ ...b, event: db.events.find(e => e.id === b.eventId) || null })));
});
app.post('/api/admin/login', (req, res) => {
  const email = clean(req.body?.email).toLowerCase(), password = String(req.body?.password || '');
  const expectedEmail = clean(process.env.ADMIN_EMAIL || 'admin@eventsphere.demo').toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD || 'ChangeThisDemoPassword';
  const supplied = Buffer.from(password), expected = Buffer.from(expectedPassword);
  if (email !== expectedEmail || supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected)) return res.status(401).json({ error: 'Email or password is incorrect.' });
  res.json({ token: sign({ role: 'admin', email, exp: Date.now() + 8 * 60 * 60 * 1000 }), email });
});
app.get('/api/admin/bookings', requireAdmin, (_req, res) => {
  const db = readDb(); res.json(db.bookings.map(b => ({ ...b, eventTitle: db.events.find(e => e.id === b.eventId)?.title || 'Removed event' })));
});
app.post('/api/admin/events', requireAdmin, (req, res) => {
  const input = req.body || {}; const title = clean(input.title), venue = clean(input.venue), date = clean(input.date);
  const price = Number(input.price), capacity = Number(input.capacity);
  if (title.length < 3 || !venue || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(price) || price < 0 || !Number.isInteger(capacity) || capacity < 1) return res.status(400).json({ error: 'Enter a title, venue, valid date, nonnegative price and positive ticket capacity.' });
  const db = readDb(); const event = { id: 'ev-' + crypto.randomBytes(4).toString('hex'), title, category: clean(input.category) || 'Community', type: clean(input.type) || 'Live show', date, time: clean(input.time) || '6:00 PM', venue, city: clean(input.city) || 'Mumbai', price, capacity, description: clean(input.description), organizer: clean(input.organizer) || 'EventSphere host', image: clean(input.image) || seed[0].image, featured: false, schedule: ['Event schedule will be announced by the organizer'] };
  db.events.push(event); writeDb(db); res.status(201).json(event);
});
app.delete('/api/admin/events/:id', requireAdmin, (req, res) => {
  const db = readDb(); const event = db.events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found.' });
  event.status = 'hidden'; writeDb(db); res.json({ ok: true });
});
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ error: 'Unexpected server error. Please try again.' }); });
app.listen(PORT, () => console.log(`EventSphere API running at http://localhost:${PORT}`));
