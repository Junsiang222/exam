/*
    instruction: setup the event schema according to the following requirements:
    - title: (String, required)
    - organizer: (ObjectId, ref: 'Organizer', required)
    - date: (Date, required)
    - location: (String, required)
    - category: (String)
    - description: (String)
    //"68f85e042eddb94ebbc64b9e"
*/
const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const eventSchema = new Schema({
  title: { 
    type: String, 
    required: true 
  },
  organizer:  { 
    type: Schema.Types.ObjectId, 
    ref: "Organizer", 
    required: true 
  },
  date: { 
    type: Date 
  },
  location: { 
    type: String,
    required:true
  },
  category: { 
    type: String 
  },
  description: { 
    type: String 
  },
});

const Event = model("Event", eventSchema);

module.exports = Event;