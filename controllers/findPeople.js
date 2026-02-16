const Person = require("../models/Person");

const findPeopleByName = async (personName) => {
  try {
    const people = await Person.find({ name: personName });
    console.log("People found:", people);
  } catch (err) {
    console.error(err);
  }
};

const findOneByFood = async (food) => {
  try {
    const person = await Person.findOne({ favoriteFoods: food });
    console.log("Person found by food:", person);
  } catch (err) {
    console.error(err);
  }
};

const findPersonById = async (personId) => {
  try {
    const person = await Person.findById(personId);
    console.log("Person found by ID:", person);
  } catch (err) {
    console.error(err);
  }
};

module.exports = { findPeopleByName, findOneByFood, findPersonById };
