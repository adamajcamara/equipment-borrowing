const service = require('../services/reservationService');

const create = async (req, res) => res.status(201).json(await service.createReservation(req.body, req.user));
const list = async (req, res) => res.json(await service.getReservations(req.query, req.user));
const details = async (req, res) => res.json(await service.getReservation(req.params.id, req.user));
const update = async (req, res) => res.json(await service.updateReservation(req.params.id, req.body, req.user));
const remove = async (req, res) => res.json(await service.deleteReservation(req.params.id, req.user));

module.exports = { create, list, details, update, remove };