import { useState } from "react";
import { NavLink } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="border-b border-slate-100 bg-white">
            <div className="relative mx-auto max-w-[1080px] px-7 max-[700px]:px-5">
                <div className="flex h-[74px] items-center justify-between">
                    <NavLink to="/" className="text-lg font-bold text-[#111a3a]">
                        Dodotskie
                    </NavLink>
                    <nav
                        id="main-navigation"
                        className={`flex items-center gap-10 text-base font-semibold text-[#111a3a] max-[700px]:absolute max-[700px]:left-5 max-[700px]:right-5 max-[700px]:top-[74px] max-[700px]:z-10 max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-0 max-[700px]:border-x max-[700px]:border-b max-[700px]:border-slate-100 max-[700px]:bg-white max-[700px]:py-2 max-[700px]:text-sm ${isMenuOpen ? "max-[700px]:flex" : "max-[700px]:hidden"}`}
                        aria-label="Main navigation"
                    >
                        <NavLink onClick={closeMenu} className="px-2 py-2 hover:text-[#426bdb] max-[700px]:px-4" to="/">Home</NavLink>
                        <NavLink onClick={closeMenu} className="px-2 py-2 hover:text-[#426bdb] max-[700px]:px-4" to="/about">About</NavLink>
                        <a onClick={closeMenu} className="px-2 py-2 hover:text-[#426bdb] max-[700px]:px-4" href="/#skills">Skills</a>
                        <a onClick={closeMenu} className="px-2 py-2 hover:text-[#426bdb] max-[700px]:px-4" href="/#projects">Work</a>
                        <NavLink onClick={closeMenu} className="px-2 py-2 hover:text-[#426bdb] max-[700px]:px-4" to="/contact">Contact</NavLink>
                    </nav>
                    <button
                        type="button"
                        className="hidden h-10 w-10 items-center justify-center rounded-md text-xl text-[#111a3a] hover:bg-slate-50 max-[700px]:inline-flex"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="main-navigation"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                    </button>
                </div>
            </div>
        </header>
    );
}