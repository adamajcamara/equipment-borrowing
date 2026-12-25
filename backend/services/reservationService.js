const Reservation = require('../models/Reservation');
const Item = require('../models/Item');

const fail = (message, status = 400) => Object.assign(new Error(message), { status });
const today = () => new Date(new Date().setUTCHours(0, 0, 0, 0));

// Stops double bookings
const checkAvailable = async (itemId, startDate, endDate, ignoreId) => {
  const item = await Item.findById(itemId);
  if (!item) throw fail('Item not found', 404);
  if (item.condition !== 'good') throw fail('This item is not available');

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (isNaN(start) || isNaN(end)) throw fail('Valid dates are required');
  if (start < today()) throw fail('Start date cannot be in the past');
  if (end < start) throw fail('End date cannot be before start date');

  const clash = await Reservation.findOne({
    _id: { $ne: ignoreId },
    item: itemId,
    $or: [
      { status: { $in: ['pending', 'approved'] }, startDate: { $lte: end }, endDate: { $gte: start } },
      { status: 'approved', endDate: { $lt: today() } }, // overdue, not yet returned
    ],
  });
  if (clash) throw fail('This item is already booked or not yet returned');
};

const findAllowed = async (id, user) => {
  const reservation = await Reservation.findById(id);
  if (!reservation) throw fail('Reservation not found', 404);
  if (user.role !== 'admin' && String(reservation.user) !== user.id) throw fail('Not allowed', 403);
  return reservation;
};

const createReservation = async ({ itemId, startDate, endDate } = {}, user) => {
  await checkAvailable(itemId, startDate, endDate);
  return Reservation.create({ user: user.id, item: itemId, startDate, endDate });
};

const getReservations = async ({ status, page = 1 }, user) => {
  const filter = user.role === 'admin' ? {} : { user: user.id };
  if (status) filter.status = String(status);
  const limit = 6;
  const current = Math.max(parseInt(page) || 1, 1);

  const found = await Reservation.find(filter)
    .populate('user', 'name email')
    .populate('item', 'name serialNumber')
    .sort({ createdAt: -1 })
    .skip((current - 1) * limit)
    .limit(limit);
  const total = await Reservation.countDocuments(filter);

  const reservations = found.map((r) => ({
    ...r.toObject(),
    overdue: r.status === 'approved' && r.endDate < today(),
  }));
  return { reservations, page: current, pages: Math.ceil(total / limit) };
};

const getReservation = async (id, user) => {
  const reservation = await findAllowed(id, user);
  return reservation.populate([
    { path: 'user', select: 'name email' },
    { path: 'item', select: 'name serialNumber' },
  ]);
};

const updateReservation = async (id, { startDate, endDate, status } = {}, user) => {
  const r = await findAllowed(id, user);

  if (status) {
    const next = user.role === 'admin'
      ? { pending: ['approved', 'rejected', 'cancelled'], approved: ['returned'] }
      : { pending: ['cancelled'] };
    if (!next[r.status]?.includes(status)) throw fail('That status change is not allowed');
    if (status === 'approved') await checkAvailable(r.item, r.startDate, r.endDate, r._id);
    r.status = status;
  } else {
    if (r.status !== 'pending') throw fail('Only pending requests can be edited');
    const start = startDate || r.startDate;
    const end = endDate || r.endDate;
    await checkAvailable(r.item, start, end, r._id);
    r.startDate = start;
    r.endDate = end;
  }
  return r.save();
};

const deleteReservation = async (id, user) => {
  const r = await findAllowed(id, user);
  if (r.status === 'approved') throw fail('Return the item before deleting this record');
  if (user.role !== 'admin' && r.status === 'returned') throw fail('Only an admin can delete this');
  await r.deleteOne();
  return { message: 'Reservation deleted' };
};

module.exports = { createReservation, getReservations, getReservation, updateReservation, deleteReservation };