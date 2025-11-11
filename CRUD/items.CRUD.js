const itemsSchema = require("../Mongoose/items.Mongoose");


const createItem = async (req, res) => {
  try {
    const newItem = new itemsSchema(req.body);
    const saved = await newItem.save();
    res.status(201).json({ message: "Item created successfully", data: saved });
  } catch (error) {
    res.status(500).json({ message: "Error creating item", error });
  }
};


const getAllItems = async (req, res) => {
  try {
    const items = await itemsSchema.find();
    if (items.length === 0){
      return res.status(200).json({ message: "No items found" });
    }
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching items", error });
  }
};

const getItemById = async (req, res) => {
  try {
    const item = await itemsSchema.findById(req.params.id);
    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: "Error fetching item", error });
  }
};


const updateItem = async (req, res) => {
  try {
    const updated = await itemsSchema.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!updated) {
        return res.status(404).json({ message: "Item not found" });}
    res.status(200).json({ message: "Item updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ message: "Error updating item", error });
  }
};


const deleteItem = async (req, res) => {
  try {
    const deleted = await itemsSchema.findByIdAndDelete(req.params.id);
    if (!deleted) {
        return res.status(404).json({ message: "Item not found" });
    }
    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting item", error });
  }
};


const addVendor = async (req, res) => {
  try {
    const item = await itemsSchema.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.vendors.push(req.body);
    const saved = await item.save();
    res.status(200).json({ message: "Vendor added successfully", data: saved });
  } catch (error) {
    res.status(500).json({ message: "Error adding vendor", error });
  }
};


const updateVendor = async (req, res) => {
  try {
    const item = await itemsSchema.findById(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    const vendor = item.vendors.id(req.params.vendorId);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    vendor.vendorsName = req.body.vendorsName ?? vendor.vendorsName;
    vendor.price = req.body.price ?? vendor.price;

    await item.save();
    res.status(200).json({ message: "Vendor updated successfully", data: item });
  } catch (error) {
    res.status(500).json({ message: "Error updating vendor", error });
  }
};


const deleteVendor = async (req, res) => {
  try {
    const item = await itemsSchema.findById(req.params.itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    const vendor = item.vendors.id(req.params.vendorId);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    vendor.remove();
    await item.save();

    res.status(200).json({ message: "Vendor deleted successfully", data: item });
  } catch (error) {
    res.status(500).json({ message: "Error deleting vendor", error });
  }
};

module.exports = {
  createItem,getAllItems, getItemById,updateItem,deleteItem,addVendor,updateVendor,deleteVendor
};
