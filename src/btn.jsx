import React from "react";
import { useSetAtom } from "jotai";
import { DeleteUser, increament } from "./store";

const Btn = ({id}) => {
  let ins = useSetAtom(increament);
  let deleteUser = useSetAtom(DeleteUser);

  return (
    <div>
      <button onClick={() => deleteUser(id)}>btn delete</button>
    </div>
  );
};

export default Btn;
