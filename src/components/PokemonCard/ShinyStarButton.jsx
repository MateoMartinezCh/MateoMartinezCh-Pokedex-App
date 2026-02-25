import { AiFillStar } from "react-icons/ai";

const ShinyStarButton = ({ showShiny, onToggle, className = "" }) => {
    return (
        <AiFillStar
            onClick={onToggle}
            className={`w-6 h-6 cursor-pointer transition-all duration-300 ${className} ${showShiny
                    ? "text-yellow-400 scale-125"
                    : "text-gray-400 hover:text-yellow-400"
                }`}
        />
    );
};

export default ShinyStarButton;