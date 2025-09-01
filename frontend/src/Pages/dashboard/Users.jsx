import { BiDotsVerticalRounded } from "react-icons/bi";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import moment from "moment";
import { updateRole } from "../../Redux/api/userSlice";
const Users = () => {
  const currentUser = useSelector((state) => state.currentUser.user);
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    fetch(`/api/users/`)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  };
  fetchUsers();
  useEffect(() => {
    fetchUsers();
  }, []);

  // console.log(users);
  // delete User
  const deleteUser = (id) => {
    fetch(`/api/users/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => {
        setUsers(users.filter((user) => user._id !== id));
      });
  };
  //updated role
  const updateUserRole = async ({ id, isAdmin, isActivated }) => {
    if (currentUser._id !== id) {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isAdmin, isActivated: isActivated }),
      });
      const data = await res.json();
      fetchUsers();
    } else {
      dispatch(updateRole({ id, isAdmin, isActivated }));
      fetchUsers();
    }
  };
  //updated status
  const updateStatus = ({ id, isAdmin, isActivated }) => {
    // const res = await fetch(`/api/users/${id}`, {
    //   method: "PUT",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ isAdmin, isActivated }),
    // });
    // const data = await res.json();
    dispatch(updateRole({ isAdmin, isActivated: isActivated }));
    fetchUsers();
  };
  if (users.length < 1) return <h1>loading</h1>;
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-600 hidden md:block">
        Manage Users
      </h2>

      <div className="space-y-4">
        {/* user item */}

        {/* user lists */}
        {users.map((user) => (
          <div
            key={user._id}
            className="p-4 border-r border-l border-blue-900 flex items-center gap-4 justify-between hover:bg-slate-50 transition-colors"
          >
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{user.fullname}</h3>
              <p className="text-slate-700">
                Registered On {moment(user.createdAt).format("DD-MM-YYYY")}
              </p>
            </div>
            {/* desktop action button */}
            <div className="hidden md:flex gap-2">
              <div className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                {user.isAdmin ? (
                  <button
                    onClick={() =>
                      updateUserRole({
                        id: user._id,
                        isAdmin: false,
                        isActivated: user.isActivated,
                      })
                    }
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                  >
                    Demote to User
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      updateUserRole({
                        id: user._id,
                        isAdmin: true,
                        isActivated: user.isActivated,
                      })
                    }
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                  >
                    Grant Admin
                  </button>
                )}
              </div>
              <div className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                {user.isActivated ? (
                  <button
                    onClick={() =>
                      updateStatus({
                        id: user._id,
                        isAdmin: user.isAdmin,
                        isActivated: false,
                      })
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Disable
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      updateStatus({
                        id: user._id,
                        isAdmin: user.isAdmin,
                        isActivated: true,
                      })
                    }
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                  >
                    Enable
                  </button>
                )}
              </div>
              <button
                onClick={() => deleteUser(user._id)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <FaRegTrashAlt size={20} className="text-red-900" />
              </button>
            </div>
            {/* mobile action buttons  */}
            <div className="relative md:hidden group">
              <button className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                <BiDotsVerticalRounded size={24} />
              </button>
              <div className="hidden group-hover:flex absolute top-8 right-0 flex-col gap-2 bg-white border-slate-200 rounded-lg shadow-lg p-2 w-32">
                {user.isAdmin ? (
                  <button
                    onClick={() =>
                      updateUserRole({
                        id: user._id,
                        isAdmin: false,
                        isActivated: user.isActivated,
                      })
                    }
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                  >
                    Demote to User
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      updateUserRole({
                        id: user._id,
                        isAdmin: true,
                        isActivated: user.isActivated,
                      })
                    }
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                  >
                    Grant Admin
                  </button>
                )}
                {user.isActivated ? (
                  <button
                    onClick={() =>
                      updateStatus({
                        id: user._id,
                        isAdmin: user.isAdmin,
                        isActivated: false,
                      })
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Disable
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      updateStatus({
                        id: user._id,
                        isAdmin: user.isAdmin,
                        isActivated: true,
                      })
                    }
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                  >
                    Enable
                  </button>
                )}
                <button
                  onClick={() => deleteUser(user._id)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md text-red-900"
                >
                  <FaRegTrashAlt />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
