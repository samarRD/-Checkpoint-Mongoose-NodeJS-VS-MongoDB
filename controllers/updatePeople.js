const Person = require("../models/Person");

const findEditThenSave = async (personId) => {
  try {
    const person = await Person.findById(personId);
    if (!person) return console.log("Person not found");
    person.favoriteFoods.push("hamburger");
    const updatedPerson = await person.save();
    console.log("Updated person:", updatedPerson);
  } catch (err) {
    console.error(err);
  }
};

const findAndUpdate = async (personName) => {
  try {
    const updatedPerson = await Person.findOneAndUpdate(
      { name: personName },
      { age: 20 },
      { new: true },
    );
    console.log("Person updated:", updatedPerson);
  } catch (err) {
    console.error(err);
  }
};

module.exports = { findEditThenSave, findAndUpdate };
