const Order = require("../models/Order");
const Cart = require("../models/Cart");

const placeOrder = async (req, res) => {

    try {

        // Find user's cart
        const cart = await Cart.findOne({
            user: req.user._id
        }).populate("items.product");

        if (!cart || cart.items.length === 0) {

            return res.status(400).json({
                message: "Cart is empty"
            });

        }

        // Prepare order items
        const orderItems = cart.items.map(item => ({
            product: item.product._id,
            quantity: item.quantity,
            price: item.product.price
        }));

        // Calculate total amount
        const totalAmount = orderItems.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

        // Create order
        const order = await Order.create({
            user: req.user._id,
            items: orderItems,
            totalAmount
        });

        // Clear cart
        cart.items = [];
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getMyOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.user._id
        })
        .populate("items.product")
        .sort({ createdAt: -1 });


        res.status(200).json({
            message: "Orders fetched successfully",
            orders
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const getOrderById = async (req, res) => {

    try {

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user._id
        })
        .populate("items.product");


        if (!order) {

            return res.status(404).json({
                message: "Order not found"
            });

        }


        res.status(200).json({
            message: "Order fetched successfully",
            order
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product")
            .sort({ createdAt: -1 });


        res.status(200).json({
            message: "All orders fetched successfully",
            orders
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const updateOrderStatus = async (req, res) => {
    console.log("UPDATE ORDER STATUS CALLED");
    console.log("Order ID:", req.params.id);
    console.log("User:", req.user);
    console.log("Body:", req.body);

    try {

        const { status } = req.body;

        const order = await Order.findById(req.params.id);


        if (!order) {

            return res.status(404).json({
                message: "Order not found"
            });

        }


        order.status = status;

        await order.save();


        res.status(200).json({

            message: "Order status updated successfully",

            order

        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
module.exports = {
    placeOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus
};