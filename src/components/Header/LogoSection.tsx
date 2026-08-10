import hlogo from "../../assets/Images/HelperImgs/h-logo.jpg";
import { useNavigate } from "react-router-dom";

const LogoSection: React.FC = () => {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate("/")}
            aria-label="Go to home"
            className="group flex items-center gap-3 cursor-pointer"
        >
            {/* logo with gradient ring */}
            <span className="relative shrink-0">
                <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-teal-400 via-violet-500 to-pink-500 opacity-70 blur-[3px] transition-opacity duration-300 group-hover:opacity-100" />
                <img
                    src={hlogo}
                    alt="Hemant Medhsia logo"
                    className="relative h-9 w-9 rounded-xl object-cover"
                />
            </span>

            {/* wordmark */}
            <span className="flex flex-col text-left leading-none">
                <span className="text-sm font-bold tracking-wide text-white">
                    Hemant Medhsia
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
                    Full-Stack · Gen-AI
                </span>
            </span>
        </button>
    );
};

export default LogoSection;
