import React, { useEffect, useState } from "react";
import { useAtom, useSetAtom } from "jotai";
import { AddUser, DeleteUser, EditUser, getAtom, users } from "./store2";

const Crud2 = () => {
  let [data] = useAtom(users);
  let get = useSetAtom(getAtom);
  let delUser = useSetAtom(DeleteUser);

  useEffect(() => {
    get();
  }, []);

  let [addName, setaddName] = useState("");
  let addUser = useSetAtom(AddUser);

  let [editName, seteditName] = useState("");
  let [user, setuser] = useState(null);
  let editUser = useSetAtom(EditUser);

  function openEditModal(e) {
    seteditName(e.name);
    setuser(e);
  }
  return (
    <div className="p-5 space-y-5">
      <div className="space-x-5">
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

      <div className="space-x-5">
        <input
          type="text"
          placeholder="Name edit"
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

      <article className="flex flex-wrap items-start gap-5 p-10">
        {data.map((e) => (
          <div
            key={e.id}
            className="w-2/10 p-2.5 shadow shadow-amber-900 rounded flex flex-col justify-between gap-5"
          >
            <h1>{e.name}</h1>

            <div>
              <button className="bg-red-500" onClick={() => delUser(e.id)}>
                delete
              </button>
              <button className="bg-blue-500" onClick={() => openEditModal(e)}>
                edit
              </button>
            </div>
          </div>
        ))}
      </article>
    </div>
  );
};

export default Crud2;
