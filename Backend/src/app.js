const express = require('express');
const multer = require('multer');
const uploadFile = require("./services/storage.service.js")
const postModel = require("./models/post.model.js")
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

//  as we are sending data in the form of form-data not raw so we will use multer instead of  express.json() middleware
const upload = multer({ storage : multer.memoryStorage()})


// What are we doing
//  we created an API, in which image and caption will come


app.post('/create-post', upload.single("image"), async (req, res) => {

    // console.log(req.body);
    // console.log(req.file);
    
    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
        image : result.url,
        caption : req.body.caption
    })
    

    return res.status(201).json({
        message : "Post created Successfully",
        post
    })
})
// buffer is the actual file data and that is to be uploaded in the imagekit

app.get("/posts", async(req, res) => {

    const posts = await postModel.find()

    return res.status(200).json({
        message : "posts fetched successfully",
        posts
    })

})




module.exports = app;