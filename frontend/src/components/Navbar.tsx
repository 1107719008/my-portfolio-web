import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 top-0 start-0 glass border-b-0">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-slate-800 tracking-tight">
                        Portfolio<span className="text-blue-500">.</span>
                    </span>
                </Link>
                <div className="hidden w-full md:block md:w-auto" id="navbar-default">
                    <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
                        <li>
                            <Link href="#about" className="block py-2 px-3 text-slate-600 hover:text-blue-500 md:p-0 transition-colors">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link href="#projects" className="block py-2 px-3 text-slate-600 hover:text-blue-500 md:p-0 transition-colors">
                                Projects
                            </Link>
                        </li>
                        <li>
                            <Link href="#contact" className="block py-2 px-3 text-slate-600 hover:text-blue-500 md:p-0 transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
