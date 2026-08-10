import { ImGithub, ImLinkedin2 } from "react-icons/im";
import { IoLogoInstagram } from "react-icons/io5";
import { CiMenuFries } from "react-icons/ci";
import { useMusic } from "../../context/MusicContext";

const SocialIcons: React.FC = () => {
    const { toggleMenu } = useMusic();

    return (
        <>
            <div className="relative flex font-thin items-center justify-center space-x-4">
                <a aria-label="GitHub" href="https://github.com/hemantmedhsia" target="_blank" rel="noopener noreferrer" className="hidden md:block cursor-pointer text-gray-300 transition-all duration-300 hover:text-teal-300 hover:-translate-y-0.5"><ImGithub size={22} /></a>
                <a aria-label="LinkedIn" href="https://www.linkedin.com/in/hemantmedhsia/" target="_blank" rel="noopener noreferrer" className="hidden md:block cursor-pointer text-gray-300 transition-all duration-300 hover:text-teal-300 hover:-translate-y-0.5"><ImLinkedin2 size={22} /></a>
                <a aria-label="Instagram" href="https://www.instagram.com/hemant_____g/" target="_blank" rel="noopener noreferrer" className="hidden md:block cursor-pointer text-gray-300 transition-all duration-300 hover:text-teal-300 hover:-translate-y-0.5"><IoLogoInstagram size={22} /></a>
                <button aria-label="Open menu" onClick={toggleMenu} className="block cursor-pointer text-gray-200 transition-transform duration-300 hover:text-teal-300 hover:scale-110 active:scale-95"><CiMenuFries size={32} /></button>
            </div>
        </>
    )
}

export default SocialIcons;