require("./config/db"); // Connexion MongoDB

const createAndSavePerson = require("./controllers/createPerson");
const createManyPeople = require("./controllers/createManyPeople");
const {
  findPeopleByName,
  findOneByFood,
  findPersonById,
} = require("./controllers/findPeople");
const {
  findEditThenSave,
  findAndUpdate,
} = require("./controllers/updatePeople");
const { removeById, removeManyPeople } = require("./controllers/deletePeople");
const queryChain = require("./controllers/queryHelpers");

const runCheckpoint = async () => {
  await createAndSavePerson();
  await createManyPeople();

  await findPeopleByName("Mary");
  await findOneByFood("burritos");

  // Remplace par un ID réel pour tester
  await findPersonById("6991d9284c81fd2949f47569");
  await findEditThenSave("6991d9284c81fd2949f47569");

  await findAndUpdate("Ahmed");
  await removeById("6991d9284c81fd2949f47569");
  await removeManyPeople();
  await queryChain();
};

runCheckpoint();
