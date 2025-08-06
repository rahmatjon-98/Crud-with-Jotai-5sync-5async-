import { atom } from "jotai";
let api = "http://localhost:3000/data";

export let users = atom([]);

export let getAtom = atom(null, async (get, set) => {
  let response = await fetch(api);
  let data = await response.json();
  set(users, data);
});

export let DeleteUser = atom(null, async (get, set, id) => {
  let current = get(users).filter((e) => e.id != id);
  await fetch(`${api}/${id}`, { method: "DELETE" });
  set(users, current);
});

export let AddUser = atom(null, async (get, set, newUser) => {
  let response = await fetch(api, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(newUser),
  });
  let data = await response.json();
  let current = get(users);
  set(users, [...current, data]);
});

export let EditUser = atom(null, async (get, set, newUser) => {
  await fetch(`${api}/${newUser.id}`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(newUser),
  });
  let current = get(users.map((e) => (e.id === newUser.id ? newUser : e)));
  set(users, current);
});
