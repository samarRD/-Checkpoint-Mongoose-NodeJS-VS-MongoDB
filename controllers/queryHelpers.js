const Person = require("../models/Person");

const queryChain = async () => {
  try {
    const results = await Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 })
      .limit(2)
      .select("-age");
    console.log("Query chain results:", results);
  } catch (err) {
    console.error(err);
  }
};

module.exports = queryChain;
