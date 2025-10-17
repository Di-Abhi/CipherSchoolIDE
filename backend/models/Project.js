const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProjectSchema = new Schema({
    projectId:{
        type: String,
        required:true,
        unique:true
    },
    name:{
        type:String,
        default:"untitled"
    },
    files:{
        tpe: Schema.Types.Mixed,
        default:{}
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    updatedAt:{
        type:Date,
        default:Date.now
    },
});

module.exports = mongoose.model('Project', ProjectSchema);