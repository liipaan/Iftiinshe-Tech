import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Input from "../../components/Input";
import { CgProfile } from "react-icons/cg";
import { IoMailOutline } from "react-icons/io5";
import { TbLockPassword } from "react-icons/tb";
import { update } from "../../Redux/api/userSlice";
const Profile = () => {
  const currentUser = useSelector((state) => state.currentUser);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
  });
  useEffect(() => {
    if (currentUser) {
      return setFormData({
        ...formData,
        fullname: currentUser.fullname,
        username: currentUser.username,
        email: currentUser.email,
        password: "",
      });
    }
    return;
  }, [currentUser]);

  const handleSubmit = async () => {
    e.preventDefault();
    // const res = await fetch(`/api/auth`, {
    //   method: "PUT",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify(formData),
    // });
    // const data = await res.json();
    dispatch(update({ id: currentUser._id, userInfo: formData }));
  };
  return (
    <div className="container max-w-xl mx-auto p-4  py-20">
      <h1 className="text-4xl font-bold italic text-center text-slate-700 mb-2">
        Your Profile
      </h1>
      <p className="text-xl text-center text-slate-600 mb-8">
        Manage Your Account Details.
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 text-slate-800 text-xl"
      >
        <Input
          label="Fullname"
          placeholder="Eg.Farxiyo"
          type="text"
          value={formData.fullname}
          icon={<CgProfile size={25} className="text-slate-600" />}
          onChange={(e) =>
            setFormData({ ...formData, fullname: e.target.value })
          }
        />
        <Input
          label="Username"
          placeholder="Eg.Farxiyo"
          type="text"
          value={formData.username}
          icon={<CgProfile size={25} className="text-slate-600" />}
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
        />
        <Input
          label="Email"
          placeholder="Eg.Farxiyo@gmail"
          type="email"
          value={formData.email}
          icon={<IoMailOutline size={25} className="text-slate-600" />}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <Input
          label="Password"
          placeholder="Eg.Update your password"
          type="password"
          value={formData.password}
          icon={<TbLockPassword size={25} className="text-slate-600" />}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <button
          type="submit"
          className="w-full px-4 py-2 text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-all"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Profile;
