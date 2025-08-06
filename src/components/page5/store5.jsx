import axios from "axios";
import { atom } from "jotai";
let api = "http://localhost:3000/data";

export let users = atom([]);

export let getAtom = atom(null, async (getAtom, set) => {
  let { data } = await axios.get(api);
  set(users, data);
});

export let DelUser = atom(null, async (get, set, id) => {
  await axios.delete(`${api}/${id}`);
  let current = get(users).filter((e) => e.id != id);
  set(users, current);
});

export let AddUser = atom(null, async (get, set, newUser) => {
  let { data } = await axios.post(api, newUser);
  let current = get(users);
  set(users, [...current, data]);
});

export let EditUser = atom(null, async (get, set, newUser) => {
  let { data } = await axios.put(`${api}/${newUser.id}`, newUser);
  let current = get(users).map((e) => (e.id == newUser.id ? newUser : e));
  set(users, current);
});
