import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import {
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkedAlt,
} from "react-icons/fa";

const Contacts = () => {
  return (
    <div>
      <NavBar />
      <div className="p-6 mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* lift image */}
        <div className="w-full hidden md:block md:w-1/2">
          <img
            src="contact-image.png"
            className="w-full h-[400px] rounded"
            alt=""
          />
        </div>
        {/* Right side  contact-info */}
        <div className="w-full md:w-1/2 grid gap-4">
          <h2 className="text-3xl font-semibold text-slate-700 mb-4">
            Get In Touch
          </h2>
          <div className="flex items-center p-4 bg-white shadow-md rounded border border-slate-200">
            <FaPhone className="text-slate-600 text-xl mr-4" />
            <div className="">
              <p className="font-semibold">Phone</p>
              <p>+252907301415</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-white shadow-md rounded border border-slate-200">
            <FaEnvelope className="text-slate-600 text-xl mr-4" />
            <div className="">
              <p className="font-semibold">Email</p>
              <p>maxamedliibaan394@gmail.com</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-white shadow-md rounded border border-slate-200">
            <FaWhatsapp className="text-slate-600 text-xl mr-4" />
            <div className="">
              <p className="font-semibold">WhatsApp</p>
              <p>+252907301415</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-white shadow-md rounded border border-slate-200">
            <FaMapMarkedAlt className="text-slate-600 text-xl mr-4" />
            <div className="">
              <p className="font-semibold">Address</p>
              <p>2346 Main Street, Galkacyo Somalia</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contacts;
