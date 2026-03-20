import { AiFillStar } from "react-icons/ai";

const ShinyStarButton = ({ showShiny, onToggle, width="", height="" }) => {
    return (
        <AiFillStar
            onClick={onToggle}
            className={`w-${width} h-${height} cursor-pointer transition-all duration-300 ${showShiny
                    ? "text-yellow-300 scale-125"
                    : "text-gray-400 hover:text-yellow-300"
                }`}
        />
    );
};

export default ShinyStarButton;