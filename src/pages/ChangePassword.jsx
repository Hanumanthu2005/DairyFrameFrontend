import { useState } from "react";
import api from "../api/axios";

function ChangePassword() {
  const [data, setData] = useState({});

  const submit = async () => {
    await api.post("/changePassword", data);
    alert("Password changed");
  };

  return (
    <>
      <input placeholder="Old Password" type="password"
             onChange={e => setData({...data, oldPassword: e.target.value})} />
      <input placeholder="New Password" type="password"
             onChange={e => setData({...data, newPassword: e.target.value})} />
      <input placeholder="Confirm Password" type="password"
             onChange={e => setData({...data, confirmPassword: e.target.value})} />
      <button onClick={submit}>Change</button>
    </>
  );
}

export default ChangePassword;
