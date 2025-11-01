import { program } from "commander";
// 1. Імпорт функцій з файла contacts.js
import { listContacts, getContactById, removeContact, addContact } from "./contacts.js";


program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "user id")
  .option("-n, --name <type>", "user name")
  .option("-e, --email <type>", "user email")
  .option("-p, --phone <type>", "user phone");

program.parse();

const options = program.opts();

// TODO: рефакторити
async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case "list":
      // Виклик listContacts і вивід результату
      const allContacts = await listContacts();
      console.table(allContacts);
      break;

    case "get":
      // Виклик getContactById, передача id і вивід результату
      const contactById = await getContactById(id);
      console.log(contactById);
      break;

    case "add":
      // Виклик addContact, передача name, email, phone і вивід результату
      const newContact = await addContact(name, email, phone);
      console.log(newContact);
      break;

    case "remove":
      // Виклик removeContact, передача id і вивід результату
      const removedContact = await removeContact(id);
      console.log(removedContact);
      break;

    default:
      console.warn("\x1B[31m Unknown action type!");
  }
}

invokeAction(options);