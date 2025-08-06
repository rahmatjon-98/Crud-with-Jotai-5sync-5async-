import { useAtom, useSetAtom } from "jotai";
import React, { useEffect, useState } from "react";
import { AddUser, DeleteUser, EditUser, getAtom, users } from "./store3";

const Crud3 = () => {
  let [data] = useAtom(users);
  let get = useSetAtom(getAtom);

  let delUser = useSetAtom(DeleteUser);
  let addUser = useSetAtom(AddUser);
  let editUser = useSetAtom(EditUser);

  useEffect(() => {
    get();
  }, []);

  let [addName, setaddName] = useState("");

  let [editName, seteditName] = useState("");
  let [user, setuser] = useState({});

  function openEditModal(e) {
    seteditName(e.name);
    setuser(e);
  }

  return (
    <div className="p-5 space-y-5">
      <div>
        <input
          type="text"
          placeholder="Name add"
          value={addName}
          onChange={(e) => setaddName(e.target.value)}
        />
        <button
          className="bg-orange-500"
          onClick={() => addUser({ name: addName, id: Date.now().toString() })}
        >
          Save
        </button>
      </div>

      <div>
        <input
          type="text"
          placeholder="Name add"
          value={editName}
          onChange={(e) => seteditName(e.target.value)}
        />
        <button className="bg-orange-500" onClick={() => editUser({ name: editName, id: user.id })}>
          Save
        </button>
      </div>

      <article className="grid grid-cols-4 p-5 gap-5">
        {data.map((e) => (
          <div
            key={e.id}
            className="p-2.5 shadow shadow-blue-900 rounded space-x-2 space-y-2"
          >
            <p>{e.name}</p>
            <button className="bg-red-500" onClick={() => delUser(e.id)}>
              delete
            </button>
            <button className="bg-blue-500" onClick={() => openEditModal(e)}>
              edit
            </button>
          </div>
        ))}
      </article>
    </div>
  );
};

export default Crud3;
