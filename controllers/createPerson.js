const Person = require("../models/Person");

const createAndSavePerson = async () => {
  try {
    const person = new Person({
      name: "John",
      age: 25,
      favoriteFoods: ["pizza", "pasta"],
    });
    const savedPerson = await person.save();
    console.log("Person saved:", savedPerson);
  } catch (err) {
    console.error(err);
  }
};

module.exports = createAndSavePerson;
