const Cart = require("../models/Cart");
const Product = require("../models/Product");


// Add product to cart
const addToCart = async (req, res) => {

    try {

        const { productId } = req.body;

        // Check product exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }


        // Find user's cart
        let cart = await Cart.findOne({
            user: req.user._id
        });


        // If cart doesn't exist create new cart
        if (!cart) {

            cart = new Cart({
                user: req.user._id,
                items: [
                    {
                        product: productId,
                        quantity: 1
                    }
                ]
            });

        } 
        
        else {

            // Check product already exists
            const itemIndex = cart.items.findIndex(
                item => item.product.toString() === productId
            );


            if (itemIndex > -1) {

                // Increase quantity
                cart.items[itemIndex].quantity += 1;

            } 
            else {

                // Add new product
                cart.items.push({
                    product: productId,
                    quantity: 1
                });

            }

        }


        await cart.save();


        res.status(200).json({
            message: "Product added to cart",
            cart
        });


    } catch(error) {

        res.status(500).json({
            message:error.message
        });

    }

};
// Get User Cart
const getCart = async (req, res) => {
    console.log("Get Cart called");
    console.log("User:", req.user);

    try {

        const cart = await Cart.findOne({
            user: req.user._id
        })
        .populate("items.product");


        if (!cart) {

            return res.status(404).json({
                message: "Cart is empty"
            });

        }


        let total = 0;


        cart.items.forEach(item => {

            total += item.product.price * item.quantity;

        });


        res.status(200).json({

            cart,
            total

        });


    } catch(error) {

        res.status(500).json({
            message:error.message
        });

    }

};
// Update Cart Quantity
const updateCartQuantity = async (req, res) => {
console.log("UPDATE CART CONTROLLER CALLED");
console.log("Product ID:", req.params.productId);
console.log("Body:", req.body);
    try {

        const { productId } = req.params;
        const { quantity } = req.body;

        // Validate quantity
        if (quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        // Find user's cart
        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        // Find product in cart
        const item = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        // Update quantity
        item.quantity = quantity;

        await cart.save();

        res.status(200).json({
            message: "Cart updated successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Remove Product From Cart

const removeFromCart = async (req, res) => {

    try {

        const { productId } = req.params;

        // Find user's cart
        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {

            return res.status(404).json({
                message: "Cart not found"
            });

        }

        // Check if product exists
        const itemExists = cart.items.some(
            item => item.product.toString() === productId
        );

        if (!itemExists) {

            return res.status(404).json({
                message: "Product not found in cart"
            });

        }

        // Remove the product
        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Product removed from cart successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Clear Cart

const clearCart = async (req, res) => {

    try {

        // Find user's cart
        const cart = await Cart.findOne({
            user: req.user._id
        });

        if (!cart) {

            return res.status(404).json({
                message: "Cart not found"
            });

        }

        // Remove all products
        cart.items = [];

        await cart.save();

        res.status(200).json({
            message: "Cart cleared successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    addToCart,
    getCart,
    updateCartQuantity,
    removeFromCart,
    clearCart
};