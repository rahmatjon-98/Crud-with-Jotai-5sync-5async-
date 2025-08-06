import { useAtom, useSetAtom } from "jotai";
import React, { useEffect, useState } from "react";
import { AddUser, DelUser, EditUser, getAtom, users } from "./store5";

const Crud5 = () => {
  let [data] = useAtom(users);
  let get = useSetAtom(getAtom);
  let delUser = useSetAtom(DelUser);
  let addUser = useSetAtom(AddUser);
  let editUser = useSetAtom(EditUser);

  useEffect(() => {
    get();
  }, []);

  let [addName, setaddName] = useState("");
  let [editName, seteditName] = useState("");
  let [user, setUser] = useState("");

  function openEditModal(e) {
    seteditName(e.name);
    setUser(e);
  }

  return (
    <div className="p-5 space-y-5">
      <div>
        <input
          type="text"
          placeholder="addName"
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
          placeholder="addName"
          value={editName}
          onChange={(e) => seteditName(e.target.value)}
        />
        <button
          className="bg-orange-500"
          onClick={() => editUser({ name: editName, id: user.id })}
        >
          Save
        </button>
      </div>

      <div className="grid grid-cols-5 gap-5 p-10 ">
        {data.map((e) => (
          <div
            key={e.id}
            className="border-2 border-blue-400 p-2.5 rounded space-x-2 space-y-2"
          >
            <p>
              <b>name:</b> {e.name}
            </p>
            <p>
              <b>id:</b> {e.id}
            </p>

            <button className="bg-red-500" onClick={() => delUser(e.id)}>
              delete
            </button>
            <button className="bg-blue-500" onClick={() => openEditModal(e)}>
              edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Crud5;
