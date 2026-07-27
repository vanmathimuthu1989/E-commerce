import Product from "../models/Product.js";
import Order from "../models/Order.js";


export const getDashboardStats = async (req, res) => {

  try {

    const totalProducts = await Product.countDocuments();


    const totalOrders = await Order.countDocuments();


    const pendingOrders = await Order.countDocuments({
      status: "Pending"
    });


    const deliveredOrders = await Order.countDocuments({
      status: "Delivered"
    });


    const revenue = await Order.aggregate([
      {
        $match: {
          status: "Delivered"
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$totalAmount"
          }
        }
      }
    ]);


    res.json({

      totalProducts,

      totalOrders,

      pendingOrders,

      deliveredOrders,

      totalRevenue:
        revenue.length > 0
          ? revenue[0].totalRevenue
          : 0

    });


  } catch(error) {

    res.status(500).json({
      message: error.message
    });

  }

};