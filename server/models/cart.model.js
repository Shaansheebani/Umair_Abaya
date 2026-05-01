const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    products: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product",
            required: true
        },
        quantity: {
            type: Number,
            default: 1,
            min: 1
        },
        size: {
            type: String,
            required: true
        }
    }]
}, {
    timestamps: true,
    versionKey: false,
});

const cart = mongoose.model('Cart', cartSchema);

module.exports = cart;