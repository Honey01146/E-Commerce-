import Product from '../models/product.js';


//create a new product
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json({
            message: "Product created Successfully",
            product,
        });
    } catch (error) {
    console.error(error);

    res.status(500).json({
        message: "Server Error",
        error: error.message
    });
}
};

// get all product

export const getProducts = async (req, res) => {
    try {
        const {search, category} = req.query;

        let filter = {};
        if(search) {
            filter.title = {$regex: search, $options: 'i'}; //case sensitive
        }
        if(category){
            filter.category = category;
        }
        const products = await Product.find(filter).sort({createdAt: -1});
        res.json(products);
    } catch (error) {
    console.error(error);

    res.status(500).json({
        message: "Server Error",
        error: error.message
    });
}
};

// Updte a product

export const updateProduct = async (req, res) => {
    try {
        const updated =  await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );
        res.json({
            message: 'Product updated successfully',
            updated,
        })
    } catch (error) {
    console.error(error);

    res.status(500).json({
        message: "Server Error",
        error: error.message
    });
}
};

//Delete a product
export const deleteProduct =  async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({message: 'Product deleted successfully'});
    } catch (error) {
    console.error(error);

    res.status(500).json({
        message: "Server Error",
        error: error.message
    });
}
}