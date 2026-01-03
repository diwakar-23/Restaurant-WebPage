// import ErrorHandler from '../error/error.js';

import { Reservation} from "../models/reservationSchema.js";

export const SendReservation = async (req,res) =>{ // middleware function to handle reservation requests
    const { firstName, lastName, email, phone, time, date} = req.body;

    if(!firstName|| !lastName || !email || !phone || !time || !date){
        return res.json(
            {
                status:false,
                message:"invalid parameters"
            }
        );
    }

    try {
         const data = await Reservation.create({ firstName, lastName, email, phone, time, date });

        res.status(200).json({
            success:true,
            message: "Reservation created successfully",
            data

        })
    } catch (error) {
        console.log(error);
        res.status(500).end("Something went wrong on server");
        
    }

};

