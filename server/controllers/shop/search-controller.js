const Product = require("../../models/Product");

const searchProducts = async (req, res) => {
  try {
    const { keyword } = req.params;
    const { page = 1, limit = 12 } = req.query;
    const currentPage = Math.max(Number(page) || 1, 1);
    const pageLimit = Math.max(Number(limit) || 12, 1);
    const skip = (currentPage - 1) * pageLimit;

    if (!keyword || typeof keyword !== "string") {
      return res.status(400).json({
        succes: false,
        message: "Keyword is required and must be in string format",
      });
    }

    const regEx = new RegExp(keyword, "i");

    const createSearchQuery = {
      $or: [
        { title: regEx },
        { description: regEx },
        { category: regEx },
        { brand: regEx },
      ],
    };

    const totalProducts = await Product.countDocuments(createSearchQuery);
    const searchResults = await Product.find(createSearchQuery)
      .skip(skip)
      .limit(pageLimit);

    res.status(200).json({
      success: true,
      data: searchResults,
      pagination: {
        page: currentPage,
        limit: pageLimit,
        totalProducts,
        totalPages: Math.ceil(totalProducts / pageLimit) || 1,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

module.exports = { searchProducts };
