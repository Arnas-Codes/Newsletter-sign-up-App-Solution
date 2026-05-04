import React from "react";
import desktop from "../assets/illustration-sign-up-mobile.svg";
import { useNavigate } from "react-router-dom";
import iconlist from "../assets/icon-list.svg";
import mobile from "../assets/illustration-sign-up-desktop.svg";

const Form = () => {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError(true);
    } else {
      setError(false);
      navigate("/success", { state: { email } });
      setEmail("");
    }
  };
  return (
    <div className="animate-fade-in flex flex-col md:max-w-4xl min-[900px]:flex-row md:bg-white min-[900px]:p-4 min-[900px]:rounded-4xl justify-center gap-10 ">

      <img
        className="w-4xl min-[900px]:hidden"
        src={desktop}
        alt="Sign up illustration"
      />

      <main className="flex flex-col px-6">

        <h1 className="text-4xl font-extrabold text-blue-800 min-[900px]:mt-20 min-[900px]:text-5xl">
          Stay updated!
        </h1>


        <p className="font-semibold text-blue-700 text-md mt-6">
          Join 60,000+ product managers receiving monthly updates on:
        </p>

        <ul className=" font-semibold text-blue-700">
          <li className="flex items-start gap-2 mb-2 mt-6">
            <span>
              <img src={iconlist} alt="Checkmark icon" />
            </span>
            Product discovery and building what matters
          </li>
          <li className="flex items-start gap-2 mb-2">
            <span>
              <img src={iconlist} alt="Checkmark icon" />
            </span>
            Measuring to ensure updates are a success
          </li>
          <li className="flex items-start gap-2">
            <span>
              <img src={iconlist} alt="Checkmark icon" />
            </span>
            And much more!
          </li>
        </ul>


        <div className="flex flex-col gap-2 mt-8">
          <label
            htmlFor="Email address"
            className="font-extrabold text-xs text-blue-700 flex justify-between "
          >
            Email address
            {error && (
              <span className="text-primary-red"> Valid email required</span>
            )}
          </label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg py-4 px-6 focus:outline-none focus:ring-2 focus:ring-black"
            type="email"
            id="Email address"
            placeholder="email@company.com"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="bg-blue-800 text-white cursor-pointer font-bold py-4 mt-4
          px-4 rounded-lg transition-all duration-300 hover:bg-gradient-to-r
           hover:from-[#ff5478] hover:to-[#ff6257] hover:shadow-xl hover:shadow-[#ff6257]/30"
        >
          Subscribe to monthly newsletter
        </button>
        
      </main>

      <img className="hidden min-[900px]:block " src={mobile} alt="" />

    </div>
  );
};

export default Form;
