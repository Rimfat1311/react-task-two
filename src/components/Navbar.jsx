import { Link } from "react-router-dom";

const Navbar = () => {
    return(
        <>
        <nav className="px-28 flex justify-between items-center bg-slate-300 w-1440px h-[102px]">
            <div>logo</div>
            <ul className="flex  space-x-12 text-balance ">
                <li><Link to="/"><hr/>MAIN<hr/></Link></li>
                <li><Link to="/gallery">GALLERY</Link></li>
                <li><Link to="/projects">PROJECTS</Link></li>
                <li><Link to="/certifications">CERTIFICATIONS</Link></li>
                <li><Link to="/contact">CONTACT</Link></li>

            </ul>
        </nav>
        </>
    )
}

export default Navbar;




