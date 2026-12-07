const mongoose = require('mongoose');

const postSchema =  new mongoose.Schema({
    image : String,
    caption : String,
})

// ("first name tells us the name of collection that is inside the database like halley -> notes", with store as postSchema)

const postModel = mongoose.model("post", postSchema)

module.exports = postModel;