const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    status: {
        type: String,
        enum: ['PENING', 'INPROGRESS', 'COMPLETED'],
        default: 'PENDING'
    },
    dueDate: {
        type: Date
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;