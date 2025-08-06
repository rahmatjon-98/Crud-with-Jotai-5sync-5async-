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
  await fetch(`${api}/${id}`, { method: "DELETE" });
  let current = get(users).filter((e) => e.id != id);
  set(users, current);
});

//post
export let AddUser = atom(null, async (get, set, newUser) => {
  let res = await fetch(api, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(newUser),
  });
  
  let data = await res.json();
  let current = get(users);
  set(users, [...current, data]);
});

//put
export let EditUser = atom(null, async (get, set, newUser) => {
  await fetch(`${api}/${newUser.id}`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(newUser),
  });
  let current = get(users).map((e) => (e.id == newUser.id ? newUser : e));
  set(users, current);
});
