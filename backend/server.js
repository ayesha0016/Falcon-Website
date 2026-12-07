import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import { createClient } from '@supabase/supabase-js';
import JWT_SECRET from './config/jwt.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB limit
});

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// ================= AUTH ROUTES =================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password, role, agency_name, city } = req.body;
    const { data: existing } = await supabase.from('users').select('id').eq('email', email);
    if (existing?.length) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const userRole = ['buyer', 'dealer'].includes(role) ? role : 'buyer';

    const { data, error } = await supabase
      .from('users')
      .insert([{
        name,
        email,
        phone,
        password: hashed,
        role: userRole,
        agency_name: agency_name || null,
        city: city || 'Islamabad',
        is_verified: userRole === 'dealer'
      }])
      .select('id, name, email, phone, role, agency_name, city, is_verified')
      .single();

    if (error) throw error;
    const token = jwt.sign(data, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data: users, error } = await supabase.from('users').select('*').eq('email', email);
    if (error || !users?.length) return res.status(400).json({ message: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, users[0].password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });

    const { password: _, ...user } = users[0];
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= IMAGE UPLOAD ROUTE =================
app.post('/api/upload/property-image', authenticate, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please select an image file' });
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({ message: 'Only JPG, PNG, and WEBP images are allowed' });
    }

    const ext = req.file.originalname.split('.').pop() || 'jpg';
    const fileName = `dealer-${req.user.id}/${Date.now()}-${Math.round(Math.random() * 1e6)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('property-images')
      .upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data: publicUrlData } = supabase.storage
      .from('property-images')
      .getPublicUrl(fileName);

    res.status(201).json({
      url: publicUrlData.publicUrl,
      path: fileName,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= PUBLIC PROPERTIES & AGENTS =================
app.get('/api/properties', async (req, res) => {
  try {
    const { purpose, city, category, type, minPrice, maxPrice, beds, search, featured } = req.query;
    let query = supabase
      .from('properties')
      .select('*, users(name, agency_name, phone, is_verified)')
      .eq('status', 'approved')
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (purpose) query = query.eq('purpose', purpose);
    if (city) query = query.eq('city', city);
    if (category) query = query.eq('category', category);
    if (type) query = query.eq('property_type', type);
    if (minPrice) query = query.gte('price', Number(minPrice));
    if (maxPrice) query = query.lte('price', Number(maxPrice));
    if (beds) query = query.gte('bedrooms', Number(beds));
    if (featured) query = query.eq('is_featured', true);
    if (search) query = query.or(`title.ilike.%${search}%,location.ilike.%${search}%,city.ilike.%${search}%`);

    const { data, error } = await query;
    if (error) throw error;

    const formatted = data.map(({ users, ...p }) => ({
      ...p,
      dealer_name: users?.name,
      agency_name: users?.agency_name,
      dealer_phone: users?.phone,
      is_verified: users?.is_verified,
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/properties/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('properties')
      .select('*, users(name, agency_name, phone, email, is_verified)')
      .eq('id', req.params.id)
      .single();

    if (error || !data) return res.status(404).json({ message: 'Property not found' });
    const { users, ...p } = data;
    res.json({
      ...p,
      dealer_name: users?.name,
      agency_name: users?.agency_name,
      dealer_phone: users?.phone,
      dealer_email: users?.email,
      is_verified: users?.is_verified,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Track property view or phone/WhatsApp click
app.post('/api/properties/:id/track', async (req, res) => {
  try {
    const { type } = req.body; // 'view' or 'click'
    const { data: prop, error } = await supabase
      .from('properties')
      .select('views, clicks')
      .eq('id', req.params.id)
      .single();

    if (error || !prop) return res.status(404).json({ message: 'Property not found' });

    const updateField = type === 'click'
      ? { clicks: (prop.clicks || 0) + 1 }
      : { views: (prop.views || 0) + 1 };

    await supabase.from('properties').update(updateField).eq('id', req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/agents', async (req, res) => {
  try {
    let query = supabase
      .from('users')
      .select('id, name, agency_name, phone, email, city, is_verified, properties(id)')
      .eq('role', 'dealer');

    if (req.query.city) query = query.eq('city', req.query.city);
    const { data, error } = await query;
    if (error) throw error;

    const formatted = data
      .map(({ properties, ...u }) => ({ ...u, total_listings: properties?.length || 0 }))
      .sort((a, b) => b.total_listings - a.total_listings);
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ================= DEALER ROUTES =================
app.get('/api/dealer/properties', authenticate, async (req, res) => {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('dealer_id', req.user.id)
    .order('created_at', { ascending: false });
  if (error) return res.status(500).json({ message: error.message });
  res.json(data);
});

app.get('/api/dealer/analytics', authenticate, async (req, res) => {
  try {
    const { purpose = 'All', days = '30' } = req.query;

    const [{ data: properties, error: pErr }, { data: inquiries, error: iErr }] = await Promise.all([
      supabase.from('properties').select('*').eq('dealer_id', req.user.id),
      supabase.from('inquiries').select('*, properties(purpose)').eq('dealer_id', req.user.id)
    ]);

    if (pErr) throw pErr;
    if (iErr) throw iErr;

    const allProps = properties || [];
    const activeProps = allProps.filter((p) => p.status === 'approved');

    const listingStats = {
      active: activeProps.length,
      forSale: activeProps.filter((p) => p.purpose === 'Buy').length,
      forRent: activeProps.filter((p) => p.purpose === 'Rent').length,
      superHot: activeProps.filter((p) => p.listing_tier === 'super_hot').length,
      hot: activeProps.filter((p) => p.listing_tier === 'hot').length,
    };

    const filteredProps = purpose === 'All'
      ? allProps
      : allProps.filter((p) => p.purpose === purpose);

    const cutoff = days === 'all' ? null : new Date(Date.now() - Number(days) * 24 * 60 * 60 * 1000);
    const filteredInquiries = (inquiries || []).filter((inq) => {
      const matchPurpose = purpose === 'All' || inq.properties?.purpose === purpose;
      const matchDate = !cutoff || new Date(inq.created_at) >= cutoff;
      return matchPurpose && matchDate;
    });

    const views = filteredProps.reduce((sum, p) => sum + (p.views || 0), 0);
    const clicks = filteredProps.reduce((sum, p) => sum + (p.clicks || 0), 0);

    const calls = filteredInquiries.filter((i) => i.contact_method === 'call').length;
    const whatsapp = filteredInquiries.filter((i) => i.contact_method === 'whatsapp').length;
    const sms = filteredInquiries.filter((i) => i.contact_method === 'sms').length;
    const emails = filteredInquiries.filter((i) => !i.contact_method || i.contact_method === 'email').length;

    res.json({
      listingStats,
      analytics: {
        views,
        clicks,
        leads: filteredInquiries.length,
        calls,
        whatsapp,
        sms,
        emails,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Post Property with Free Limit & Boost Credits Check
app.post('/api/properties', authenticate, async (req, res) => {
  try {
    const {
      title, description, purpose, category, property_type,
      city, location, price, area_size, bedrooms, bathrooms,
      image_url, gallery_urls, listing_tier
    } = req.body;

    const { data: dealer } = await supabase
      .from('users')
      .select('id, role, plan_tier, listing_limit, hot_credits, super_hot_credits')
      .eq('id', req.user.id)
      .single();

    const { count: currentCount } = await supabase
      .from('properties')
      .select('*', { count: 'exact', head: true })
      .eq('dealer_id', req.user.id);

    const limit = dealer?.listing_limit ?? 3;
    if (dealer?.role !== 'admin' && limit !== -1 && (currentCount || 0) >= limit) {
      return res.status(403).json({
        message: `Your ${dealer?.plan_tier || 'free'} plan allows up to ${limit} listings. Upgrade your package to post more.`
      });
    }

    let validTier = ['standard', 'hot', 'super_hot'].includes(listing_tier) ? listing_tier : 'standard';

    if (validTier === 'hot' && dealer?.role !== 'admin') {
      if ((dealer?.hot_credits || 0) <= 0) validTier = 'standard';
      else {
        await supabase.from('users').update({ hot_credits: dealer.hot_credits - 1 }).eq('id', req.user.id);
      }
    }

    if (validTier === 'super_hot' && dealer?.role !== 'admin') {
      if ((dealer?.super_hot_credits || 0) <= 0) validTier = 'standard';
      else {
        await supabase.from('users').update({ super_hot_credits: dealer.super_hot_credits - 1 }).eq('id', req.user.id);
      }
    }

    const finalMainImage = image_url || (Array.isArray(gallery_urls) && gallery_urls[0]) || null;

    const { data, error } = await supabase
      .from('properties')
      .insert([{
        dealer_id: req.user.id,
        title,
        description,
        purpose,
        category,
        property_type,
        city,
        location,
        price: Number(price),
        area_size,
        bedrooms: Number(bedrooms) || 0,
        bathrooms: Number(bathrooms) || 0,
        image_url: finalMainImage,
        gallery_urls: Array.isArray(gallery_urls) ? gallery_urls : (finalMainImage ? [finalMainImage] : []),
        listing_tier: validTier,
        is_featured: validTier !== 'standard',
        status: 'approved'
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ id: data.id, image_url: data.image_url, message: 'Property published successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Dealer submits a paid boost request (Hot / Super Hot)
app.post('/api/dealer/boost-request', authenticate, async (req, res) => {
  try {
    const { property_id, requested_tier, payment_method, transaction_ref } = req.body;
    const tier = requested_tier === 'super_hot' ? 'super_hot' : 'hot';
    const amount_pkr = tier === 'super_hot' ? 5000 : 2000;

    const { data, error } = await supabase
      .from('boost_requests')
      .insert([{
        dealer_id: req.user.id,
        property_id: Number(property_id),
        requested_tier: tier,
        amount_pkr,
        payment_method: payment_method || 'Raast / JazzCash / Easypaisa',
        transaction_ref: transaction_ref || '',
        status: 'pending'
      }])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ request: data, message: 'Boost payment request submitted for admin approval' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/api/properties/:id', authenticate, async (req, res) => {
  let query = supabase.from('properties').delete().eq('id', req.params.id);
  if (req.user.role !== 'admin') query = query.eq('dealer_id', req.user.id);
  const { error } = await query;
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: 'Deleted' });
});

// ================= INQUIRIES & SAVED =================
app.post('/api/inquiries', async (req, res) => {
  const {
    property_id, buyer_id, dealer_id,
    sender_name, sender_phone, sender_email,
    message, contact_method
  } = req.body;

  const validMethod = ['call', 'whatsapp', 'sms', 'email'].includes(contact_method) ? contact_method : 'email';

  const { error } = await supabase.from('inquiries').insert([{
    property_id,
    buyer_id: buyer_id || null,
    dealer_id,
    sender_name,
    sender_phone,
    sender_email: sender_email || '',
    message,
    contact_method: validMethod
  }]);
  if (error) return res.status(500).json({ message: error.message });
  res.status(201).json({ message: 'Inquiry sent to dealer' });
});

app.get('/api/dealer/inquiries', authenticate, async (req, res) => {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*, properties(title, city)')
    .eq('dealer_id', req.user.id)
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ message: error.message });
  res.json(data.map(({ properties, ...i }) => ({
    ...i,
    property_title: properties?.title,
    property_city: properties?.city
  })));
});

app.patch('/api/inquiries/:id', authenticate, async (req, res) => {
  const { error } = await supabase.from('inquiries').update({ status: req.body.status }).eq('id', req.params.id);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: 'Status updated' });
});

app.get('/api/buyer/saved', authenticate, async (req, res) => {
  const { data, error } = await supabase
    .from('saved_properties')
    .select('properties(*, users(agency_name))')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });

  if (error) return res.status(500).json({ message: error.message });
  res.json(data.map(({ properties }) => ({
    ...properties,
    agency_name: properties?.users?.agency_name
  })));
});

app.post('/api/buyer/saved/:propertyId', authenticate, async (req, res) => {
  const { error } = await supabase
    .from('saved_properties')
    .upsert([{ user_id: req.user.id, property_id: Number(req.params.propertyId) }], { onConflict: 'user_id,property_id' });
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: 'Property saved' });
});

app.delete('/api/buyer/saved/:propertyId', authenticate, async (req, res) => {
  const { error } = await supabase
    .from('saved_properties')
    .delete()
    .eq('user_id', req.user.id)
    .eq('property_id', req.params.propertyId);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: 'Removed from saved' });
});

// ================= ADMIN ROUTES =================
app.get('/api/admin/overview', authenticate, requireAdmin, async (req, res) => {
  try {
    const [
      { data: users },
      { data: properties },
      { count: totalInquiries },
      { data: boostRequests }
    ] = await Promise.all([
      supabase
        .from('users')
        .select('id, name, email, phone, role, agency_name, city, is_verified, plan_tier, listing_limit, hot_credits, super_hot_credits, created_at')
        .order('created_at', { ascending: false }),
      supabase
        .from('properties')
        .select('*, users(name)')
        .order('created_at', { ascending: false }),
      supabase
        .from('inquiries')
        .select('*', { count: 'exact', head: true }),
      supabase
        .from('boost_requests')
        .select('*, users(name, agency_name), properties(title)')
        .order('created_at', { ascending: false })
    ]);

    const approvedBoosts = (boostRequests || []).filter((b) => b.status === 'approved');
    const estimatedRevenuePKR = approvedBoosts.reduce((sum, b) => sum + (b.amount_pkr || 0), 0);

    res.json({
      stats: {
        totalUsers: users?.length || 0,
        totalProperties: properties?.length || 0,
        totalInquiries: totalInquiries || 0,
        estimatedRevenuePKR,
      },
      users: users || [],
      properties: (properties || []).map(({ users: u, ...p }) => ({ ...p, dealer_name: u?.name })),
      boostRequests: (boostRequests || []).map(({ users: u, properties: pr, ...b }) => ({
        ...b,
        dealer_name: u?.agency_name || u?.name,
        property_title: pr?.title,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.patch('/api/admin/properties/:id/status', authenticate, requireAdmin, async (req, res) => {
  const updates = {};
  if (req.body.status) updates.status = req.body.status;
  if (req.body.listing_tier) {
    updates.listing_tier = req.body.listing_tier;
    updates.is_featured = req.body.listing_tier !== 'standard';
  }
  const { error } = await supabase.from('properties').update(updates).eq('id', req.params.id);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: 'Property updated' });
});

app.patch('/api/admin/users/:id/plan', authenticate, requireAdmin, async (req, res) => {
  const { plan_tier, listing_limit, hot_credits, super_hot_credits, is_verified } = req.body;
  const updates = {};
  if (plan_tier) updates.plan_tier = plan_tier;
  if (typeof listing_limit === 'number') updates.listing_limit = listing_limit;
  if (typeof hot_credits === 'number') updates.hot_credits = hot_credits;
  if (typeof super_hot_credits === 'number') updates.super_hot_credits = super_hot_credits;
  if (typeof is_verified === 'boolean') updates.is_verified = is_verified;

  const { error } = await supabase.from('users').update(updates).eq('id', req.params.id);
  if (error) return res.status(500).json({ message: error.message });
  res.json({ message: 'Dealer plan updated' });
});

app.patch('/api/admin/boost-requests/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body; // 'approved' | 'rejected'
    const { data: reqRow, error: fetchErr } = await supabase
      .from('boost_requests')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (fetchErr || !reqRow) return res.status(404).json({ message: 'Request not found' });

    const { error } = await supabase
      .from('boost_requests')
      .update({ status })
      .eq('id', req.params.id);
    if (error) throw error;

    if (status === 'approved' && reqRow.property_id) {
      await supabase
        .from('properties')
        .update({ listing_tier: reqRow.requested_tier, is_featured: true })
        .eq('id', reqRow.property_id);
    }

    res.json({ message: `Boost request ${status}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Falcon Consultants API (Supabase) running on port ${PORT}`));
}

export default app;
