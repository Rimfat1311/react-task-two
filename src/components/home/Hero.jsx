



// import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// export default function HeroSection() {
//   return (
//     <section className="bg-white  py-3 md:py-">
//       <div className=" ml-24 px-6 md:px-9 flex flex-col md:flex-row items-center justify-between gap-12">
//         {/* Left Content */}
//         <div className="md:w-1/2 w-full space-y-20">
//           {/* Title */}
//           <div>
//             <p className="text-gray-400 text-xl md:text-5xl tracking-wide mb-2">PROJECT</p>
//             <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">Lorum</h1>
//           </div>

//           {/* Arrows + Counter */}
//           <div className="flex items-start gap-6 space-y-24 flex-col">
//             {/* Arrows */}
//             <div className="flex items-center gap-2">
//               <button className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 transition">
//                 <FaArrowLeft size={16} />
//               </button>
//               <button className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100 transition">
//                 <FaArrowRight size={16} />
//               </button>
//             </div>
//             {/* Counter */}
//             <div className="text-base text-gray-400 tracking-widest">
//               <span className="text-black font-semibold">01</span> / 02
//             </div>
//           </div>
//         </div>

//         {/* Right Content: Image */}
//         <div className="md:w-1/2 w-full flex justify-center relative">
//           <img
//             src="/assets/images/hero-image.jpg"
//             alt="Project"
//             width={200}
//             className="w-full max-w-md object-cover  shadow-lg"
//           />
//           {/* <div className="absolute -bottom-10 left-0 text-sm uppercase text-gray-700 tracking-widest">
//             View Project &rarr;
//           </div> */}
//         </div>
//       </div>
//     </section>
//   );
// }




// Landing Page Component
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const LandingPage = () => {
  const projects = [
    {
      title: "Sample Project",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
      description: "Lorem ipsum is simply dummy text of the printing and typesetting industry."
    },
    {
      title: "Modern Architecture",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop",
      description: "Contemporary design solutions for modern living spaces."
    },
    {
      title: "Urban Development",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
      description: "Sustainable urban planning and development projects."
    },
    {
      title: "Residential Complex",
      image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=600&h=400&fit=crop",
      description: "Innovative residential architecture and community spaces."
    },
    {
      title: "Commercial Space",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      description: "Modern commercial buildings and office complexes."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-7xl font-light text-gray-400 mb-4">
                PROJECT
              </h1>
              <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Lorum
              </h2>
              <div className="flex items-center space-x-4 mb-8">
                <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50">
                  <ChevronLeft size={20} />
                </button>
                <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50">
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="text-gray-600 mb-8">
                <span className="text-2xl font-light">01</span>
                <span className="mx-4">/</span>
                <span className="text-gray-400">05</span>
              </div>
              <button className="bg-gray-900 text-white px-8 py-3 hover:bg-gray-800 transition-colors">
                VIEW PROJECT →
              </button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=800&fit=crop"
                alt="Modern Architecture"
                className="w-full h-96 lg:h-[600px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <img
                src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop"
                alt="Architecture Detail"
                className="w-full h-64 object-cover rounded-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop"
                alt="Building Design"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-4xl font-light text-gray-400 mb-2">About</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Lorem ipsum is simply dummy text of the printing and typesetting industry. 
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
                It has survived not only five centuries, but also the leap into electronic typesetting, 
                remaining essentially unchanged.
              </p>
              <button className="text-gray-900 font-medium hover:underline">
                READ MORE →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-light text-gray-400 mb-12 text-center">
            Main Focus/Mission Statement
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="text-6xl font-light text-gray-300 mb-4">1</div>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>
            <div>
              <div className="text-6xl font-light text-gray-300 mb-4">2</div>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-light text-gray-400 mb-12">Our Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {index === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <div className="text-white text-center">
                        <h3 className="text-2xl font-bold mb-2">Sample Project</h3>
                        <p className="text-sm">CITY HALL</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-gray-900 text-white px-8 py-3 hover:bg-gray-800 transition-colors">
              ALL PROJECTS →
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-light text-gray-400 mb-8">Contact Us</h2>
              <div className="space-y-6">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <input
                  type="text"
                  placeholder="Phone Number*"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <input
                  type="email"
                  placeholder="E-mail*"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <input
                  type="text"
                  placeholder="Interested In"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <textarea
                  placeholder="Message*"
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                ></textarea>
                <button
                  type="button"
                  className="bg-gray-900 text-white px-8 py-3 hover:bg-gray-800 transition-colors"
                >
                  SEND EMAIL →
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop"
                alt="Contact"
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;