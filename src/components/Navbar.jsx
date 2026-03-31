import { Link } from "react-router-dom";

const Navbar = () => {

    const items = [
        { to: "/", label: "MAIN" },
        { to: "/gallery", label: "GALLERY" },
        { to: "/projects", label: "PROJECTS" },
        { to: "/certification", label: "CERTIFICATIONS" },
        { to: "/contact", label: "CONTACT" },
    ]

    return (
        <>
            <nav className="flex space-x-15 justify-around items-center bg-slate-300 w-100 h-24">
                <div className="flex  w-1/6 bg-gray-500 ">logo</div>
                <ul className="flex bg-green space-x-10 w-2/4 bg-gray-200">
                    {items.map((item, index) => (
                        <Link key={index} to={item.to}>{item.label}</Link>
                    ))}
                </ul>

            </nav>
        </>
    )
}

export default Navbar;




