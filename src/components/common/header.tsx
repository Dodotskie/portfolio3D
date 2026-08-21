import { NavLink } from "react-router";

export function Header() {
    return (
        <header className="border-b border-slate-100 bg-white">
            <div className="mx-auto max-w-[1080px] px-7 max-[700px]:px-5">
                <div className="flex h-[74px] items-center justify-between">
                    <NavLink to="/" className="text-lg font-bold text-[#111a3a]">
                        Dodotskie
                    </NavLink>
                    <nav
                        className="flex items-center gap-10 text-base font-semibold text-[#111a3a] max-[700px]:gap-4 max-[700px]:text-sm"
                        aria-label="Main navigation"
                    >
                        <NavLink className="hover:text-[#426bdb]" to="/">Home</NavLink>
                        <NavLink className="max-[700px]:hidden hover:text-[#426bdb]" to="/about">About</NavLink>
                        <a className="max-[700px]:hidden hover:text-[#426bdb]" href="/#skills">Skills</a>
                        <a className="max-[700px]:hidden hover:text-[#426bdb]" href="/#projects">Work</a>
                        <NavLink className="hover:text-[#426bdb]" to="/contact">Contact</NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
}