const Person = require("../models/Person");

const arrayOfPeople = [
  { name: "Mary", age: 30, favoriteFoods: ["burritos", "salad"] },
  { name: "Ahmed", age: 22, favoriteFoods: ["couscous"] },
  { name: "Sarah", age: 28, favoriteFoods: ["burritos", "pizza"] },
];

const createManyPeople = async () => {
  try {
    const people = await Person.create(arrayOfPeople);
    console.log("People created:", people);
  } catch (err) {
    console.error(err);
  }
};

module.exports = createManyPeople;
