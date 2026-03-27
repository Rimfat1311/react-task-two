// import React from "react";

// const Footer = () => {
//   return (
//     <>
//       <div className=" bg-gray-00 items-end w-1440px h-[417px]">
//         <div className="container flex flex-row bg-gray-600 w-full h-[70%]">
//           <div className="w-1/6">logo</div>
//           <ul className=" w-40">
//             <li>Information</li>
//             <li>Main</li>
//             <li>Gallery</li>
//             <li>Projects</li>
//             <li>Certifications</li>
//             <li>Contacts</li>
//           </ul>

//           <ul className="w-40">
//             <li>Contacts</li>
//             <li>1234 Sample Street <br /> Austin Texas 78704</li>
//             <li>512.333.2222</li>
//             <li>sampleemail@gmail.com</li>
//           </ul>

//           <div className="w-40">sadfklkilj</div>
//         </div>

//         <div className="flex justify-center items-center bg-gray-800 h-[88px] ">© 2021 All Rights Reserved</div>
//       </div>
//     </>
//   );
// };

// export default Footer;





// src/components/Footer.jsx
// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white py-10 mt-16">
//       <div className="container mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
//         {/* Logo and About */}
//         <div>
//           <h2 className="text-2xl font-bold mb-4">
//             Archi<span className="text-blue-500">Studio</span>
//           </h2>
//           <p className="text-gray-300">
//             We bring architecture to life by creating spaces that speak purpose
//             and style.
//           </p>
//         </div>

//         {/* Navigation */}
//         <div>
//           <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
//           <ul className="space-y-2">
//             <li>
//               <Link to="/" className="hover:text-blue-400 text-gray-300">
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link to="/projects" className="hover:text-blue-400 text-gray-300">
//                 Projects
//               </Link>
//             </li>
//             <li>
//               <Link to="/contact" className="hover:text-blue-400 text-gray-300">
//                 Contact
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Contact Info */}
//         <div>
//           <h3 className="text-lg font-semibold mb-4">Contact</h3>
//           <p className="text-gray-300">123 Architecture Lane</p>
//           <p className="text-gray-300">Lagos, Nigeria</p>
//           <p className="text-gray-300 mt-2">Email: info@archistudio.com</p>
//         </div>
//       </div>

//       <div className="mt-10 text-center text-gray-500 text-sm">
//         &copy; {new Date().getFullYear()} ArchiStudio. All rights reserved.
//       </div>
//     </footer>
//   );
// }




// src/components/Footer.jsx
// import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

// export default function Footer() {
//   return (
//     <footer className="bg-[#1a1a1a] text-gray-300 py-12">
//       <div className="container mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-4 gap-10">
//         {/* Logo */}
//         <div>
//           <h2 className="text-2xl font-bold text-white mb-4">
//             DIGITAL PROJECT
//           </h2>
//         </div>

//         {/* Information Links */}
//         <div>
//           <h3 className="text-sm font-semibold text-white mb-4">Information</h3>
//           <ul className="space-y-2 text-sm">
//             <li><a href="#" className="hover:text-white">Main</a></li>
//             <li><a href="#" className="hover:text-white">Gallery</a></li>
//             <li><a href="#" className="hover:text-white">Projects</a></li>
//             <li><a href="#" className="hover:text-white">Constructions</a></li>
//             <li><a href="#" className="hover:text-white">Contacts</a></li>
//           </ul>
//         </div>

//         {/* Contact Info */}
//         <div>
//           <h3 className="text-sm font-semibold text-white mb-4">Contacts</h3>
//           <p className="text-sm">1234 Sample Street</p>
//           <p className="text-sm mb-2">Austin, Texas 78704</p>
//           <p className="text-sm">📞 123.333.2322</p>
//           <p className="text-sm">📧 superemail@gmail.com</p>
//         </div>

//         {/* Social Media */}
//         <div>
//           <h3 className="text-sm font-semibold text-white mb-4">Social Media</h3>
//           <div className="flex space-x-4 text-white">
//             <a href="#" className="hover:text-blue-400"><FaFacebookF /></a>
//             <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
//             <a href="#" className="hover:text-blue-400"><FaLinkedinIn /></a>
//             <a href="#" className="hover:text-blue-400"><FaPinterestP /></a>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Copyright */}
//       <div className="mt-12 text-center text-gray-500 text-xs">
//         © 2024 All Rights Reserved
//       </div>
//     </footer>
//   );
// }






// src/components/Footer.jsx
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        {/* Logo */}
        <div className="md:col-span-1">
          <h2 className="text-white text-2xl font-bold mb-4 tracking-widest">
            DIGITAL PROJECT
          </h2>
        </div>

        {/* Information Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Information</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Main</a></li>
            <li><a href="#" className="hover:text-white transition">Gallery</a></li>
            <li><a href="#" className="hover:text-white transition">Projects</a></li>
            <li><a href="#" className="hover:text-white transition">Constructions</a></li>
            <li><a href="#" className="hover:text-white transition">Contacts</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contacts</h3>
          <p className="mb-1">1234 Sample Street</p>
          <p className="mb-2">Austin, Texas 78704</p>
          <p className="mb-1">📞 123.333.2322</p>
          <p>📧 superemail@gmail.com</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white font-semibold mb-4">Social Media</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white text-lg"><FaFacebookF /></a>
            <a href="#" className="hover:text-white text-lg"><FaTwitter /></a>
            <a href="#" className="hover:text-white text-lg"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-white text-lg"><FaPinterestP /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 text-center text-gray-500 text-xs border-t border-gray-700 pt-4">
        © 2024 All Rights Reserved
      </div>
    </footer>
  );
}
