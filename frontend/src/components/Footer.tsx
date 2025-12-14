export default function Footer() {
    return (
        <footer className="glass m-4 rounded-lg shadow-sm">
            <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="self-center text-xl font-semibold whitespace-nowrap text-slate-800">Portfolio<span className="text-blue-500">.</span></span>
                    <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-slate-500 sm:mb-0">
                        <li>
                            <a href="#" className="hover:underline me-4 md:me-6">About</a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a>
                        </li>
                        <li>
                            <a href="#" className="hover:underline">Contact</a>
                        </li>
                    </ul>
                </div>
                <hr className="my-6 border-slate-200 sm:mx-auto lg:my-8" />
                <span className="block text-sm text-slate-400 sm:text-center">© 2025 <a href="/" className="hover:underline">Portfolio™</a>. All Rights Reserved.</span>
            </div>
        </footer>
    );
}
