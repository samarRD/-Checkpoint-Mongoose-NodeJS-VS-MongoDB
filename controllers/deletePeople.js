const Person = require("../models/Person");

// Supprimer une personne par ID
const removeById = async (personId) => {
  const removedPerson = await Person.findByIdAndDelete(personId);
  console.log("Person removed:", removedPerson);
};

// Supprimer plusieurs personnes nommées "Mary"
const removeManyPeople = async () => {
  const result = await Person.deleteMany({ name: "Mary" });
  console.log("Remove many result:", result);
};

module.exports = { removeById, removeManyPeople };
