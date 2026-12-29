const Item = require("../models/Item");

const getDashboardStats = async (req, res) => {
  try {
    const [totalReports, totalLostItems, totalFoundItems, totalOpenReports, totalReturnedItems] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ reportType: "Lost" }),
        Item.countDocuments({ reportType: "Found" }),
        Item.countDocuments({ status: "Open" }),
        Item.countDocuments({ status: "Returned" })
      ]);

    res.status(200).json({
      success: true,
      data: {
        totalReports,
        totalLostItems,
        totalFoundItems,
        totalOpenReports,
        totalReturnedItems
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboardStats };
