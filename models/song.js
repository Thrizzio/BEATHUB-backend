const mongoose = require('mongoose')

const songSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    duration:{
        type: Number,
        required: true
    },
    streams:{
        type: Number,
        default: 0,
        required: true
    },
    artist:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'artist'
    },
    album:[{type:mongoose.Schema.Types.ObjectId,ref:'album'}]
},{timestamps:true})

module.exports = mongoose.model('song',songSchema)