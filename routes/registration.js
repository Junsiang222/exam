/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/
const express = require("express");
const router = express.Router();

const {
  getRegistrationsByEvent,
  createRegistration,
} = require("../controllers/registration");

router.get("/", async (req, res) => {
  try {
    const registration = await getRegistrationsByEvent();
    res.status(200).send(registration);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;
    const registrationDate = req.body.registrationDate;

    // check error - make sure all the fields are not empty
    if (!event || !name || !email || !phone) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const registration = await createRegistration(
      event,
      name,
      email,
      phone,
      registrationDate,
    );
    res.status(200).send(registration);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

module.exports = router;
