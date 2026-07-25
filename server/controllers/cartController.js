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

module.exports = {
    addToCart,
    getCart 
};