const Item = require('../models/Item');

const notFound = () => Object.assign(new Error('Item not found'), { status: 404 });

const createItem = (data) => Item.create(data);

const getItems = async ({ search = '', page = 1 }) => {
  const limit = 6;
  const current = Math.max(parseInt(page) || 1, 1);
  const safe = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const filter = { name: { $regex: safe, $options: 'i' } };

  const items = await Item.find(filter)
    .sort({ createdAt: -1 })
    .skip((current - 1) * limit)
    .limit(limit);
  const total = await Item.countDocuments(filter);

  return { items, page: current, pages: Math.ceil(total / limit) };
};

const getItem = async (id) => {
  const item = await Item.findById(id);
  if (!item) throw notFound();
  return item;
};

const updateItem = async (id, data) => {
  const item = await Item.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
  if (!item) throw notFound();
  return item;
};

const deleteItem = async (id) => {
  const item = await Item.findByIdAndDelete(id);
  if (!item) throw notFound();
  return { message: 'Item deleted' };
};

module.exports = { createItem, getItems, getItem, updateItem, deleteItem };