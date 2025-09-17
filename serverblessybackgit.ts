
import express, { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import { Schema, model } from 'mongoose';

// Config
dotenv.config();
const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer for file uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage }).array('images', 5);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/blessy')
  .then(() => console.log('DB connected'))
  .catch(err => console.error('DB error:', err));

// Models
const userSchema = new Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  name: String,
  phone: String,
  language: { type: String, enum: ['en', 'am'], default: 'en' },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
});
const User = model('User', userSchema);

const productSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  size: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String, required: true },
  images: [{ type: String }],
  color: { type: String, required: true },
  condition: { type: String, enum: ['New', 'Excellent', 'Good', 'Fair'], required: true },
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});
productSchema.index({ name: 'text', description: 'text', category: 'text' });
const Product = model('Product', productSchema);

const cartSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, quantity: { type: Number, default: 1 } }],
  updatedAt: { type: Date, default: Date.now },
});
const Cart = model('Cart', cartSchema);

const subscriptionSchema = new Schema({
  email: { type: String, unique: true, required: true },
  createdAt: { type: Date, default: Date.now },
});
const Subscription = model('Subscription', subscriptionSchema);

// Translations
const translations = {
  en: {
    heroTitle: 'Elevate Your Style with Luxury Rentals',
    heroText: 'Discover our exclusive collection of designer clothing and accessories for your special occasions.',
    explore: 'Explore Collection',
  },
  am: {
    heroTitle: 'የእጅ ልብስ ኪራይ አገልግሎት',
    heroText: 'ለተለያዩ ልዩ ክስተቶችዎ የዲዛይነር እጅ ልብሶችን እና መለጠፊያዎችን ያግኙ።',
    explore: 'አሁን ይጎብኙ',
  },
};
const getTranslated = (lang: string, key: string) => translations[lang]?.[key] || translations['en'][key];

// Middleware
interface AuthRequest extends Request { user?: any }
const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = await User.findById((decoded as any)._id);
    if (!req.user) return res.status(401).json({ error: 'Invalid token' });
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const adminOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  next();
};

// Routes - Auth
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name, phone, language } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, name, phone, language });
    await user.save();
    const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({ user: { _id: user._id, email, name, role: user.role, language }, token });
  } catch (err) {
    res.status(400).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ user: { _id: user._id, email, name: user.name, role: user.role, language: user.language }, token });
  } catch (err) {
    res.status(400).json({ error: 'Login failed' });
  }
});

// Routes - Products
app.get('/api/products', async (req: Request, res: Response) => {
  try {
    const { q, category, color, location, minPrice, maxPrice, sort } = req.query;
    const query: any = { status: 'approved' };
    if (q) query.$text = { $search: q as string };
    if (category) query.category = category;
    if (color) query.color = color;
    if (location) query.location = { $regex: location as string, $options: 'i' };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortObj: any = {};
    if (sort === 'price_asc') sortObj.price = 1;
    else if (sort === 'price_desc') sortObj.price = -1;
    else if (sort === 'newest') sortObj.createdAt = -1;
    else if (sort === 'views') sortObj.views = -1;

    const products = await Product.find(query).sort(sortObj);
    const lang = req.query.lang || 'en';
    const translatedProducts = products.map(p => ({
      ...p.toJSON(),
      name: getTranslated(lang as string, p.name) || p.name,
      description: getTranslated(lang as string, p.description) || p.description,
    }));
    res.json({ products: translatedProducts, total: products.length });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/products/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id).populate('owner', 'name email');
    if (!product) return res.status(404).json({ error: 'Product not found' });
    product.views += 1;
    await product.save();
    const lang = req.query.lang || 'en';
    res.json({
      product: {
        ...product.toJSON(),
        name: getTranslated(lang as string, product.name) || product.name,
        description: getTranslated(lang as string, product.description) || product.description,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/products', auth, upload, async (req: AuthRequest, res: Response) => {
  try {
    const { name, category, price, size, location, description, color, condition } = req.body;
    if (!name || !category || !price || !size || !location || !description || !color || !condition) {
      return res.status(400).json({ error: 'All fields required' });
    }
    const images = (req.files as Express.Multer.File[])?.map(file => `/uploads/${file.filename}`) || [];
    const product = new Product({
      name, category, price: Number(price), size, location, description, color, condition,
      images, owner: req.user._id,
    });
    await product.save();
    // TODO: Email admin for review
    res.status(201).json({ product });
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

app.patch('/api/products/:id/approve', auth, adminOnly, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    product.status = status;
    await product.save();
    // TODO: Email owner about approval/rejection
    res.json({ product });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.patch('/api/products/:id', auth, async (req: AuthRequest, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    Object.assign(product, req.body);
    await product.save();
    res.json({ product });
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

app.delete('/api/products/:id', auth, async (req: AuthRequest, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (product.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    await product.deleteOne();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Routes - Cart
app.get('/api/cart', auth, async (req: AuthRequest, res: Response) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    res.json({ cart: cart || { items: [] } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/cart/add', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { productId, quantity = 1 } = req.body;
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }
    const itemIndex = cart.items.findIndex(i => i.product.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += Number(quantity);
    } else {
      cart.items.push({ product: productId, quantity: Number(quantity) });
    }
    cart.updatedAt = new Date();
    await cart.save();
    res.json({ cart });
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

app.post('/api/cart/remove', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });
    cart.items = cart.items.filter(i => i.product.toString() !== productId);
    cart.updatedAt = new Date();
    await cart.save();
    res.json({ cart });
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// Routes - Subscription
app.post('/api/subscribe', async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email required' });
    const subscription = new Subscription({ email });
    await subscription.save();
    // TODO: Send confirmation email
    res.status(201).json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Subscription failed' });
  }
});

// Seed Data
const seedProducts = [
  {
    name: 'Gold Sequined Gown', category: 'Evening Gown', price: 1350, size: 'M', location: 'Addis Ababa',
    description: 'Stunning gold sequined evening gown with open back design',
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?...'],
    color: 'gold', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'Black Velvet Dress', category: 'Evening Gown', price: 1125, size: 'S', location: 'Bahir Dar',
    description: 'Elegant black velvet evening dress with lace details',
    images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?...'],
    color: 'black', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'Red Silk Gown', category: 'Evening Gown', price: 1450, size: 'M', location: 'Dire Dawa',
    description: 'Bold red silk gown with flowing skirt and delicate straps',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?...'],
    color: 'red', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'Silver Embroidered Dress', category: 'Evening Gown', price: 1550, size: 'L', location: 'Hawassa',
    description: 'Exquisite silver embroidered gown with intricate details',
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?...'],
    color: 'silver', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'Classic Black Tuxedo', category: 'Designer Suit', price: 1275, size: 'L', location: 'Addis Ababa',
    description: 'Timeless black tuxedo with satin lapels for formal events',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?...'],
    color: 'black', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'Navy Blue Suit', category: 'Designer Suit', price: 1200, size: 'M', location: 'Jimma',
    description: 'Elegant navy blue suit perfect for business and weddings',
    images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?...'],
    color: 'navy', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'Gray Checkered Suit', category: 'Designer Suit', price: 1350, size: 'M', location: 'Addis Ababa',
    description: 'Modern gray checkered suit with contemporary cut',
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?...'],
    color: 'gray', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
  {
    name: 'White Summer Suit', category: 'Designer Suit', price: 1425, size: 'L', location: 'Bahir Dar',
    description: 'Lightweight white suit perfect for summer weddings',
    images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?...'],
    color: 'white', condition: 'Excellent', owner: 'seed', status: 'approved',
  },
];

// Seed Route (for testing)
app.get('/api/seed', async (req: Request, res: Response) => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(seedProducts.map(p => ({ ...p, owner: new mongoose.Types.ObjectId() })));
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Seed failed' });
  }
});

// Error Handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

// Start Server
app.listen(5000, () => console.log('Server on port 5000'));