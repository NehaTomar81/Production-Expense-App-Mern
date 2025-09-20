const mongoose = require('mongoose')
const { applyTimestamps } = require('./userModel')
const transectionSchema = new mongoose.Schema({

    userid: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: [true, 'amount is reqired']
    },
    type: {
        type: String,
        required: [true, 'type is required']
    },
    category: {
        type: String,
        requires: [true, 'cat is required']
    },
    reference: {
        type: String,
    },
    description: {
        type: String,
        required: [true, 'desc is required']
    },
    date: {
        type: Date,
        required: [true, 'date is required']
    }
}, { timestamp: true })

const transectionModel = mongoose.model('transections', transectionSchema)
module.exports = transectionModel
