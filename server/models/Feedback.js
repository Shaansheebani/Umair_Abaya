const mongoose = require("mongoose")
const feedbackSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Registration',
        // required: true                         
    },
    author: {
        type: String,
        ref: 'Registration',
        // required: true,
        // maxlength: 100                         
    },


    text: {
        type: String,
        // required: true,
        // minlength: 10,                         
        // maxlength: 1000                       
    },
    rating: {
        type: Number,
        // required: true,
        // min: 1,                                
        // max: 5                                 
    },
    feedbackVisibility: {
        type: String,
        enum: ['visible', 'hidden'], // enum values
        default: 'visible' // default value
    }


    // 3. ADDITIONAL INFO
    // product: {
    //     type: mongoose.Schema.Types.ObjectId,  
    //     ref: 'Product',                        
    //     required: false                        
    // },
    // category: {
    //     type: String,                          // Feedback category
    //     enum: ['product', 'service', 'website', 'delivery', 'general'],
    //     default: 'general'                     
    // }

});

module.exports = mongoose.model('Feedback', feedbackSchema);