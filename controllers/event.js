/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/
const axios = require("axios");

const Event = require("../models/event");

const getEvents = async (category,page = 1, itemsPerPage = 10) => {
    let filter = {};
  if (category) {
    filter.category = category;
  }
  const events = await Event.find(filter).populate("organizer").limit(itemsPerPage)
    .skip((page - 1) * itemsPerPage);
  return events;
};

const getEventById = async (id) => {
  return await Event.findById(id).populate("organizer");
};
const addEvents = async (
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  // create new product
  const newevent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });
  // save into mongodb
  await newevent.save();
  return newevent;
};

const updateEvent = async (
  id,
  title,
  organizer,
  date,
  location,
  category,
  description
) => {
  const updateEvent = await Event.findByIdAndUpdate(
    id,
    {
      title,
      organizer,
      date,
      location,
      category,
      description,
    },
    {
      new: true,
    }
  );
  return updateEvent;
};

const deleteEvent = async (id) => {
  return await Event.findByIdAndDelete(id);
};

module.exports = {
  getEvents,
  getEventById,
  addEvents,
  updateEvent,
  deleteEvent,
};
