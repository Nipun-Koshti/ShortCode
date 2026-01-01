import moongose from "moongose"

const mappingSchema =  new moongose.Schema({

    longUrl:{
        type:String,
        required:true,
    },
    shortUrl:{
        type:String,
        required:true,
    },
    
    active:{
        type: Boolean,
        default: false,
    }

},{
    timestamp:true,
})

export const Mapping  = moongose.model("mapping", mappingSchema )