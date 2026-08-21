import { FaFacebookMessenger } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export function Footer() {
    return (
        <footer className="bg-[#0e1737] px-7 py-8 text-white">
            <div className="mx-auto flex max-w-[1080px] flex-col items-center gap-5 text-center">
                <p className="text-2xl font-bold">Dodotskie</p>
                <div className="flex items-center gap-6">
                    <a
                        className="transition hover:text-[#4c74f5]"
                        href="https://m.me/lesterlaguitao123"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open Messenger"
                    >
                        <FaFacebookMessenger size={18} />
                    </a>
                    <a
                        className="transition hover:text-[#4c74f5]"
                        href="https://mail.google.com/mail/u/0/#inbox"
                        aria-label="Send an email with Gmail"
                    >
                        <SiGmail size={18} />
                    </a>
                </div>
                <p className="text-xs">© {new Date().getFullYear()} All rights reserved</p>
            </div>
        </footer>
    );
}