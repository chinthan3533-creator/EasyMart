import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const router = express.Router();

const getUserCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate("items.product");

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
    cart = await cart.populate("items.product");
  }

  return cart;
};

router.get("/", protect, async (req, res, next) => {
  try {
    const cart = await getUserCart(req.user._id);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    const cart = await Cart.findOne({ user: req.user._id });
    const existingCart = cart || new Cart({ user: req.user._id, items: [] });
    const existingItem = existingCart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      existingCart.items.push({ product: productId, quantity });
    }

    await existingCart.save();
    const populatedCart = await getUserCart(req.user._id);
    res.status(201).json(populatedCart);
  } catch (error) {
    next(error);
  }
});

router.put("/:productId", protect, async (req, res, next) => {
  try {
    const { quantity } = req.body;

    if (Number(quantity) < 1) {
      res.status(400);
      throw new Error("Quantity must be at least 1");
    }

    const cart = await Cart.findOne({ user: req.user._id });
    const item = cart?.items.find(
      (cartItem) => cartItem.product.toString() === req.params.productId
    );

    if (!item) {
      res.status(404);
      throw new Error("Cart item not found");
    }

    item.quantity = Number(quantity);
    await cart.save();
    const populatedCart = await getUserCart(req.user._id);
    res.json(populatedCart);
  } catch (error) {
    next(error);
  }
});

router.delete("/:productId", protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );

    await cart.save();
    const populatedCart = await getUserCart(req.user._id);
    res.json(populatedCart);
  } catch (error) {
    next(error);
  }
});

export default router;
