/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
const axios = require("axios");

const Registration = require("../models/registration");

const getRegistrationsByEvent = async () => {
  const registrations = await Registration.find().populate("event");
  return registrations;
};

const createRegistration = async (event,name, email,phone,registrationDate ) => {
  // create new product
  const newregistration = new Registration({
    event,
    name,
    email,
    phone,
    registrationDate,
  });
  // save into mongodb
  await newregistration.save();
  return newregistration;
};

module.exports = {
  getRegistrationsByEvent,
  createRegistration,
};