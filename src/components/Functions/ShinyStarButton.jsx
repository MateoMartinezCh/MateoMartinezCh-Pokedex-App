import { AiFillStar } from "react-icons/ai";

const ShinyStarButton = ({ showShiny, onToggle, width="", height="" }) => {
    return (
        <AiFillStar
            onClick={onToggle}
            className={`w-${width} h-${height} cursor-pointer transition-all duration-300 ${showShiny
                    ? "text-yellow-400 scale-125"
                    : "text-gray-400 hover:text-yellow-400"
                }`}
        />
    );
};

export default ShinyStarButton;