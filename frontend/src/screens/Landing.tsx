import { useNavigate } from "react-router-dom";
import { AxiosAPI} from "../apis/axios";


export const Landing = () => {
    const navigate = useNavigate();

    const axiosAPI = AxiosAPI.getInstance();

    async function handleGoogleLogin() {
      window.location.href = "http://localhost:3000/auth/google";

      };
    

  return (<div className="bg-slate-50 min-h-screen flex items-center">
  <div className="max-w-6xl mx-auto px-6 py-12">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      
      {/* Chessboard Image */}
      <div className="flex justify-center">
        <img
          src="/chessboard.jpeg"
          alt="Chessboard"
          className="w-full max-w-md rounded-xl shadow-lg border border-slate-200"
        />
      </div>

      {/* Content Section */}
      <div className="text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800">
          Welcome to Chess
        </h1>

        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          Play chess online with friends or challenge random opponents and
          sharpen your strategy.
        </p>

        <div className="mt-6">
          <button onClick={handleGoogleLogin} className="inline-flex items-center justify-center rounded-lg bg-green-600 px-6 py-3 text-base font-semibold shadow-md transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2">
            Login with google
          </button>
        </div>
        <div className="mt-6">
          <button onClick={() => navigate("/game")} className="inline-flex items-center justify-center rounded-lg bg-green-600 px-6 py-3 text-base font-semibold shadow-md transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2">
            Login with github
          </button>
        </div>
      </div>

    </div>
  </div>
</div>
  )
}

