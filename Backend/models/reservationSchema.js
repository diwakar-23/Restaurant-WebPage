import mongoose from 'mongoose';
import validator from 'validator';

const reservationSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
        minlenghth: [3, 'first name must be at least 3 characters long'],
        maxlength: [30, 'first name must be at most 50 characters long'],
    },
    lastName:{
        type: String,
        required: true,
        minlenghth: [3, 'last name must be at least 3 characters long'],
        maxlength: [30, 'last name must be at most 50 characters long'],
    },
    email:{
        type: String,
        required: true,
        validator: [validator.isEmail, 'Please provide a valid email address'],
    },
    phone:{
         type: String,
        required: true,
        minlenghth: [10, 'phone number must be at least 10 characters long'],
        maxlength: [10, 'phone number must be at least 10 characters long'],

    }, 
    time:{
        type: String,
        required: true,
    },
    date:{
        type:String,
        required:true,
    },
})

export const Reservation = mongoose.model("Reservation",reservationSchema);
