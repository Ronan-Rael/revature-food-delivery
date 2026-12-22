// Mock of the Spring Boot API. See README.md in this folder. Security here is pretend.
const { copyFileSync } = require('node:fs');
const { join } = require('node:path');
const jsonServer = require('json-server');

// Work on a copy so API writes never change the seed data.
const dbFile = join(__dirname, 'db.local.json');
copyFileSync(join(__dirname, 'db.json'), dbFile);

const router = jsonServer.router(dbFile);
const db = router.db;
const data = db.getState();
data.cartItems = [];

const server = jsonServer.create();
server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

const publicUser = ({ password, ...user }) => user;
const nextId = (list) => Math.max(0, ...list.map((item) => item.id)) + 1;
const findDish = (id) => data.dishes.find((dish) => dish.id === id);
const isQuantity = (value) => Number.isInteger(value) && value > 0;
const fail = (res, status, message) => res.status(status).json({ message });

function requireUser(req, res, next) {
  const match = /^Bearer mock-token-(\d+)$/.exec(req.get('Authorization') ?? '');
  req.user = match && data.users.find((user) => user.id === Number(match[1]));
  return req.user ? next() : fail(res, 401, 'Missing or invalid token');
}

const cartItemsOf = (user) => data.cartItems.filter((item) => item.userId === user.id);

function cartOf(user) {
  const items = cartItemsOf(user).map(({ id, dishId, quantity }) => ({ id, dishId, quantity }));
  const total = items.reduce((sum, item) => sum + findDish(item.dishId).price * item.quantity, 0);
  return { items, total: Math.round(total * 100) / 100 };
}

// Authentication
server.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = data.users.find((u) => u.username === username && u.password === password);
  if (!user) return fail(res, 401, 'Wrong username or password');
  res.json({ token: `mock-token-${user.id}`, user: publicUser(user) });
});

server.get('/api/auth/me', requireUser, (req, res) => res.json(publicUser(req.user)));

// Cart
server.get('/api/cart', requireUser, (req, res) => res.json(cartOf(req.user)));

server.post('/api/cart/items', requireUser, (req, res) => {
  const { dishId, quantity } = req.body;
  const dish = findDish(dishId);
  if (!dish || !isQuantity(quantity)) return fail(res, 400, 'Invalid dishId or quantity');

  const items = cartItemsOf(req.user);
  if (items.some((item) => findDish(item.dishId).restaurantId !== dish.restaurantId)) {
    return fail(res, 409, 'The cart can only hold dishes from one restaurant');
  }

  const existing = items.find((item) => item.dishId === dishId);
  if (existing) existing.quantity += quantity;
  else data.cartItems.push({ id: nextId(data.cartItems), userId: req.user.id, dishId, quantity });
  db.write();
  res.status(201).json(cartOf(req.user));
});

const findCartItem = (req) =>
  cartItemsOf(req.user).find((item) => item.id === Number(req.params.id));

server.put('/api/cart/items/:id', requireUser, (req, res) => {
  const item = findCartItem(req);
  if (!item) return fail(res, 404, 'Cart item not found');
  if (!isQuantity(req.body.quantity)) return fail(res, 400, 'Invalid quantity');
  item.quantity = req.body.quantity;
  db.write();
  res.json(cartOf(req.user));
});

server.delete('/api/cart/items/:id', requireUser, (req, res) => {
  const item = findCartItem(req);
  if (!item) return fail(res, 404, 'Cart item not found');
  data.cartItems.splice(data.cartItems.indexOf(item), 1);
  db.write();
  res.json(cartOf(req.user));
});

// Orders
server.post('/api/orders', requireUser, (req, res) => {
  const { paymentMethod, cardNumber, phone = req.user.phone } = req.body;
  const { items, total } = cartOf(req.user);
  if (!items.length) return fail(res, 400, 'The cart is empty');
  if (!['CASH', 'CARD'].includes(paymentMethod)) return fail(res, 400, 'Invalid paymentMethod');
  if (paymentMethod === 'CARD' && !cardNumber) return fail(res, 400, 'cardNumber is required');

  const order = {
    id: nextId(data.orders),
    userId: req.user.id,
    restaurantId: findDish(items[0].dishId).restaurantId,
    items: items.map(({ dishId, quantity }) => ({ dishId, quantity })),
    total,
    phone,
    paymentMethod,
    ...(paymentMethod === 'CARD' && { cardNumber }),
    status: 'PLACED',
    createdAt: new Date().toISOString(),
  };
  data.orders.push(order);
  data.cartItems = data.cartItems.filter((item) => item.userId !== req.user.id);
  db.write();
  res.status(201).json(order);
});

// Restaurants and dishes: json-server answers these, using the API's filter names.
const filterNames = { minRating: 'rating_gte', minPrice: 'price_gte', maxPrice: 'price_lte' };

server.get(
  [
    '/api/restaurants',
    '/api/restaurants/:id',
    '/api/restaurants/:id/dishes',
    '/api/dishes',
    '/api/dishes/:id',
  ],
  (req, res, next) => {
    for (const [name, value] of Object.entries(req.query)) {
      // An empty filter means "no filter".
      if (value !== '' && filterNames[name]) req.query[filterNames[name]] = value;
      if (value === '' || filterNames[name]) delete req.query[name];
    }
    req.url = req.url.replace(/^\/api/, '');
    router(req, res, next);
  },
);

// Anything else does not exist in the API.
server.use((req, res) => fail(res, 404, 'Not found'));

server.listen(3000, 'localhost', () => console.log('Mock API on http://localhost:3000/api'));
