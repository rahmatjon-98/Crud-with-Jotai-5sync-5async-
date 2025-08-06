import React, { useEffect, useState } from "react";
import { AddUser, DelUser, EditUser, getAtom, users } from "./store10";
import { useAtom, useSetAtom } from "jotai";

const Crud10 = () => {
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
    <div>
      <div className="flex items-center gap-10 p-5">
        <div className="space-x-5">
          <input
            type="text"
            placeholder="Add Name"
            value={addName}
            onChange={(e) => setaddName(e.target.value)}
          />
          <button
            className="bg-orange-500"
            onClick={() =>
              addUser({ name: addName, id: Date.now().toString() })
            }
          >
            Save
          </button>
        </div>

        <div className="space-x-5">
          <input
            type="text"
            placeholder="Edit Name"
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
      </div>

      <article className="grid grid-cols-5 gap-10 p-10 justify-center items-center">
        {data.map((e) => (
          <div
            key={e.id}
            className="p-2.5 rounded border shadow border-gray-300  space-y-2 space-x-2"
          >
            <p className="text-2xl">{e.name}</p>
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

export default Crud10;
