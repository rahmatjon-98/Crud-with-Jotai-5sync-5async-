import { useAtom, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { AddUser, DeleteUser, EditUser, getAtom, users } from "./store1";

const Crud1 = () => {
  let [data, setData] = useAtom(users);
  let get = useSetAtom(getAtom);
  let deleteUser = useSetAtom(DeleteUser);
  let addUser = useSetAtom(AddUser);
  let editUser = useSetAtom(EditUser);

  useEffect(() => {
    get();
  }, []);

  let [addModal, setaddModal] = useState(false);
  let [addName, setaddName] = useState("");

  let [editModal, seteditModal] = useState(false);
  let [editName, seteditName] = useState("");
  let [user, setuser] = useState(null);

  function openModal(e) {
    seteditName(e.name);
    seteditModal(true);
    setuser(e);
  }

  return (
    <div>
      <div className="p-5">
        <button className="bg-violet-500" onClick={() => setaddModal(true)}>add +</button>
      </div>

      {addModal && (
        <div
          style={{ backdropFilter: "blur(6px)" }}
          className="bg-[rgba(255,255,255,0.3)] fixed flex inset-0 items-center justify-center"
        >
          <div className="p-5 flex gap-5 rounded-2xl shadow bg-white">
            <input
              type="text"
              placeholder="Name"
              value={addName}
              onChange={(e) => setaddName(e.target.value)}
            />
            <button
            className="bg-orange-500"
              onClick={() =>
                addUser({ name: addName, id: Date.now().toString() }, () =>
                  setaddModal(false)
                )
              }
            >
              save
            </button>
          </div>
        </div>
      )}

      {editModal && (
        <div
          style={{ backdropFilter: "blur(6px)" }}
          className="bg-[rgba(255,255,255,0.3)] fixed flex inset-0 items-center justify-center"
        >
          <div className="p-5 flex gap-5 rounded-2xl shadow bg-white">
            <input
              type="text"
              placeholder="Name"
              value={editName}
              onChange={(e) => seteditName(e.target.value)}
            />
            <button
            className="bg-orange-500"
              onClick={() =>
                editUser({ name: editName, id: user.id }, () =>
                  seteditModal(false)
                )
              }
            >
              save
            </button>
          </div>
        </div>
      )}

      <article className="flex flex-wrap  gap-10 p-5">
        {data.map((e) => {
          return (
            <div
              key={e.id}
              className="w-3/10 rounded bg-white shadow shadow-green-800 p-2.5 space-x-2 space-y-2"
            >
              <h1>{e.name}</h1>
              <button className="bg-red-500" onClick={() => deleteUser(e.id)}>Delete</button>
              <button className="bg-blue-500" onClick={() => openModal(e)}>edit</button>
            </div>
          );
        })}
      </article>
    </div>
  );
};

export default Crud1;
