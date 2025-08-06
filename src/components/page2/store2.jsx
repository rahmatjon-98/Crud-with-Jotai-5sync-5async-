import axios from "axios";
import { atom } from "jotai";
let api = "http://localhost:3000/data";

export let users = atom([]);

//get
export let getAtom = atom(null, async (get, set) => {
  let { data } = await axios.get(api);
  set(users, data);
});

//delete
export let DeleteUser = atom(null, async (get, set, id) => {
  await axios.delete(`${api}/${id}`);
  let current = get(users).filter((e) => e.id !== id);
  set(users, current);
});

//post
export let AddUser = atom(null, async (get, set, newUser) => {
  let { data } = await axios.post(api, newUser);
  let current = get(users);
  set(users, [...current, data]);
});

//put
export let EditUser = atom(null, async (get, set, newUser) => {
  await axios.put(`${api}/${newUser.id}`, newUser);
  let current = get(users).map((e) => (e.id === newUser.id ? newUser : e));
  set(users, current);
});
