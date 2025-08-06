import { useAtom, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { AddUser, DelUser, EditUser, getAtom, users } from "./store8";

const Crud1 = () => {
  let [data, setData] = useAtom(users);
  let get = useSetAtom(getAtom);
  let deleteUser = useSetAtom(DelUser);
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
        <button className="bg-violet-500" onClick={() => setaddModal(true)}>
          add +
        </button>
      </div>

      {addModal && (
        <div className="p-5 flex gap-5">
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
      )}

      {editModal && (
        <div className="p-5 flex gap-5">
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
      )}

      <article className="flex flex-wrap  gap-10 p-5">
        {data.map((e) => {
          return (
            <div
              key={e.id}
              className="w-3/10 rounded bg-white shadow shadow-green-800 p-2.5 space-x-2 space-y-2"
            >
              <h1>{e.name}</h1>
              <button className="bg-red-500" onClick={() => deleteUser(e.id)}>
                Delete
              </button>

              <button className="bg-blue-500" onClick={() => openModal(e)}>
                edit
              </button>
            </div>
          );
        })}
      </article>
    </div>
  );
};

export default Crud1;
