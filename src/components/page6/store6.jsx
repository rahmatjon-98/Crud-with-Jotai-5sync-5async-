import { atom } from "jotai";

export let users = atom([
  {
    name: "`12345678",
    id: "1",
  },
  {
    name: "Ali2",
    id: "2",
  },
  {
    name: "Ali3",
    id: "3",
  },
  {
    name: "Ali4 ",
    id: "4",
  },
  {
    id: "1752571120112",
    name: "qsdawedcfqawefa",
  },
  {
    id: "1752571136889",
    name: "asdcasd",
  },
  {
    id: "1752571139050",
    name: "asdcasdca",
  },
]);

export let getAtom = atom(null, (get, set) => {
  let current = get(users);
  set(users, current);
});

export let DelUser = atom(null, (get, set, id) => {
  let current = get(users).filter((e) => e.id != id);
  set(users, current);
});

export let AddUser = atom(null, async (get, set, newUser) => {
  let current = get(users);
  set(users, [...current, newUser]);
});

export let EditUser = atom(null, async (get, set, newUser) => {
  let current = get(users).map((e) => (e.id == newUser.id ? newUser : e));
  set(users, current);
});
