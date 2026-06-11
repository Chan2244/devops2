var mongoose = requrie('mongoose');

var UserSchema = mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true},
    age: Number
},{
    collection: 'users'
}); //overrides default collction name auto created

module.exports = mongoose.model('User', UserSchema);