const itemService = require('../services/itemService');

const create = async (req, res) => res.status(201).json(await itemService.createItem(req.body));
const list = async (req, res) => res.json(await itemService.getItems(req.query));
const details = async (req, res) => res.json(await itemService.getItem(req.params.id));
const update = async (req, res) => res.json(await itemService.updateItem(req.params.id, req.body));
const remove = async (req, res) => res.json(await itemService.deleteItem(req.params.id));

module.exports = { create, list, details, update, remove };