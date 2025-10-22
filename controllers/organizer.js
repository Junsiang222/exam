/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/
const axios = require("axios");

const Organizer = require("../models/organizer");

const getOrganizers = async () => {
  const organizers = await Organizer.find();
  return organizers;
};

const getOrganizerById = async (id) => {
  return await Organizer.findById(id);
};
const AddNewOrganizer = async (name, bio, contact) => {
  // create new product
  const neworganizer = new Organizer({
    name,
    bio,
    contact,
  });
  // save into mongodb
  await neworganizer.save();
  return neworganizer;
};

const updateOrganizer = async (
  id,
  name,
  bio,
  contact,
) => {
  
    const updateOrganizer = await Organizer.findByIdAndUpdate(
    id,
    {
      name,
      bio,
      contact,
    },
    {
      new: true,
    }
  );
  return updateOrganizer;
};


const deleteOrganizer = async (id) => {
  return await Organizer.findByIdAndDelete(id);
};
module.exports = {
  getOrganizers,
  getOrganizerById,
  AddNewOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
