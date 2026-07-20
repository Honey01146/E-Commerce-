import Cart from '../models/Cart.js';

//Add item to cart
export const addToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        let cart = await Cart.findOne({ userId });

        let item;

        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            });
        } else {
            item = cart.items.find(
                i => i.productId.toString() === productId.toString()
            );

            if (item) {
                item.quantity += 1;
            } else {
                cart.items.push({
                    productId,
                    quantity: 1
                });
            }
        }

        await cart.save();

        res.status(200).json({
            message: "Item added successfully",
            cart
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

//Remove item from cart
export const removeItem = async (req, res) => {
    try {
        const {userId, productId} = req.body;
        const cart = await Cart.findOne({userId});
        if(!cart){
            return res.status(400).json({message: 'Cart not found'});
        }
        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId.toString()
        );
        await cart.save();
        res.json({
            message: 'Item removed from cart',
            cart
        });
    } catch (error) {
        res.status(500).json({message: 'Server Error', error});
    }
}

//Update item in cart

export const updateQuantity = async (req, res) => {
    try {
        const {userId, productId, quantity} = req.body;

        const cart = await Cart.findOne({userId});
        if(!cart){
            return res.status(404).json({message: 'Cart not found'});
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId.toString()
        );
        if(!item){
            return res.status(404).json({message: 'Item not found in cart'});
        }

        item.quantity = quantity;

        await cart.save();
        res.json({
            message: 'Item quantity updated',
            cart
        })
    } catch (error) {
        res.status(500).json({message: 'Server error', error});
    }

}

//Get cart by user ID

export const getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        const cart = await Cart.findOne({ userId }).populate("items.productId");

        if (!cart) {
            return res.json({
                items: []
            });
        }

        res.json(cart);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error
        });
    }
};

