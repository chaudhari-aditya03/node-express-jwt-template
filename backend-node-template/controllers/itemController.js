const Item = require('../models/Item');
const { apiResponse } = require('../utils/apiResponse');

exports.getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json(apiResponse(true, items, 'Items fetched'));
  } catch (err) {
    res.status(500).json(apiResponse(false, null, err.message));
  }
};

exports.createItem = async (req, res) => {
  try {
    const item = new Item({ ...req.body, createdBy: req.user._id });
    await item.save();
    res.json(apiResponse(true, item, 'Item created'));
  } catch (err) {
    res.status(500).json(apiResponse(false, null, err.message));
  }
};

exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json(apiResponse(false, null, 'Item not found'));
    res.json(apiResponse(true, item, 'Item updated'));
  } catch (err) {
    res.status(500).json(apiResponse(false, null, err.message));
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json(apiResponse(false, null, 'Item not found'));
    res.json(apiResponse(true, item, 'Item deleted'));
  } catch (err) {
    res.status(500).json(apiResponse(false, null, err.message));
  }
};
