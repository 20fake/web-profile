import React from "react";
import { HashLink as Link } from "react-router-hash-link";
import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = ({ isDarkMode, onToggleTheme }) => {

    const resume = "https://drive.google.com/file/d/15Cy01wMETv5EMunPVMNvQYdapAiabaxL/view?usp=sharing"

    return (
        <div>
            <nav className="fixed top-0 z-20 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg dark:border-gray-700 dark:bg-gray-900/80">
                <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <div>
                        <a href="/" className="font-sans font-medium text-gray-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400">
                            fathurstudio
                        </a>
                    </div>
                    <div className="flex items-center gap-3 md:order-1">
                        <ul className="flex items-center gap-2 font-medium md:gap-6">
                            <li>
                                <Link to="#home" smooth>
                                    <span className="rounded px-1 py-2 text-sm text-gray-700 hover:text-blue-700 dark:text-gray-200 dark:hover:text-blue-400 md:text-base">Home</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="#about" smooth>
                                    <span className="rounded px-1 py-2 text-sm text-gray-700 hover:text-blue-700 dark:text-gray-200 dark:hover:text-blue-400 md:text-base">About</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="#projects" smooth>
                                    <span className="rounded px-1 py-2 text-sm text-gray-700 hover:text-blue-700 dark:text-gray-200 dark:hover:text-blue-400 md:text-base">Projects</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="#contact" smooth>
                                    <span className="rounded px-1 py-2 text-sm text-gray-700 hover:text-blue-700 dark:text-gray-200 dark:hover:text-blue-400 md:text-base">Contact</span>
                                </Link>
                            </li>
                        </ul>
                        <button
                            type="button"
                            onClick={onToggleTheme}
                            aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
                            title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
                            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200 dark:hover:bg-gray-800"
                        >
                            {isDarkMode ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
                        </button>
                        <Link to={resume} target="_blank" rel="noreferrer" className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Resume</Link>
                    </div>
                </div>
            </nav>

        </div>
    )
}

export default Navbar;