import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = mongoose.Schema({
  name: {type: String,required: true},
  email: {type: String,required: true,unique: true},
  password: {type: String,required: true,},
  myList:[
    {
      movieId: { type: Number, required: true},
      title: { type: String, required: true },
      image: { type: String },
      overview: {type: String},
      _id: false
    }
  ]
},
{
  timestamps: true
});

userSchema.pre('save',async function () {
  if(!this.isModified('password')){
    return;
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password,salt);
})

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword,this.password);
}

const User = mongoose.model('User',userSchema);

export default User;