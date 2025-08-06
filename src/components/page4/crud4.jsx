import { useAtom, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { AddUser, DelUser, EditUser, getAtom, users } from "./store4";

const Crud4 = () => {
  let [data] = useAtom(users);
  let get = useSetAtom(getAtom);
  let addUser = useSetAtom(AddUser);
  let editUser = useSetAtom(EditUser);
  let delUser = useSetAtom(DelUser);

  useEffect(() => {
    get();
  }, []);

  let [addName, setaddName] = useState("");
  let [editName, seteditName] = useState("");
  let [user, setUser] = useState({});

  function openEditModal(e) {
    seteditName(e.name);
    setUser(e);
  }

  return (
    <div className="flex items-start justify-between">
      <div className="w-1/4 py-10 px-5 space-y-10">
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
      <article className="grid grid-cols-3 gap-5 p-10 w-3/4">
        {data.map((e, i) => (
          <div key={e.id} className="border p-5 space-x-2 space-y-2">
            <p>Name: {e.name}</p>
            <p>Id: {e.id}</p>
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

export default Crud4;
