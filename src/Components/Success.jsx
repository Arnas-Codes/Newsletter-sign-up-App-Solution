import React from "react";
import desktopIcon from "../assets/icon-success.svg";
import { useLocation, useNavigate } from "react-router-dom";

const Success = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const email = state?.email;

  React.useEffect(() => {
    if (!email) {
      navigate("/");
    }
  }, [email, navigate]);

  return (
    <div
      className="animate-fade-in flex-col px-6 py-4
     justify-between min-[900px]:justify-normal min-[900px]:gap-10 min-[900px]:rounded-4xl min-[900px]:p-16 flex h-screen min-[900px]:bg-white min-[900px]:h-auto  min-[900px]:w-lg "
    >


      <div className="flex flex-col gap-4 mt-52 min-[900px]:mt-0">
        <img
          className="w-[4rem]"
          src={desktopIcon}
          alt="Success illustration"
        />

        <h1 className="text-3xl font-extrabold text-blue-800 min-[900px]:text-5xl">
          Thanks for subscribing!
        </h1>

        <p className="text-blue-700 font-semibold text-md">
          A confirmation email has been sent to
          <span className="font-extrabold"> {email}</span>. Please open it and
          click the button inside to confirm your subscription.
        </p>
      </div>


      <button
        onClick={() => navigate("/")}
        className="w-full bg-blue-800 text-white cursor-pointer
           font-bold py-4 px-4 rounded-lg transition-all duration-300
            hover:bg-gradient-to-r hover:from-[#ff5478] hover:to-[#ff6257]
             hover:shadow-xl hover:shadow-[#ff6257]/30"
      >
        Dismiss Message
      </button>
      
    </div>
  );
};

export default Success;
