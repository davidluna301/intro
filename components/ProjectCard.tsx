import { FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard() {
  return (
    <div
      className="
        w-[90%] sm:w-[80%] md:w-[60%] lg:w-[40%]
        h-auto
        
        grid grid-rows-[auto_1fr_auto]
        gap-4
        
        p-6
        
        bg-white
        md:bg-purple-100
        lg:bg-gray-800
        
        rounded-2xl
        shadow-xl
        transition-all duration-300
      "
    >
      {/* Imagen */}
      <div className="w-full h-[200px] overflow-hidden rounded-xl">
        <img
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Proyecto"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Contenido */}
      <div className="flex flex-col justify-between">
        <h2 className="text-xl font-bold text-center lg:text-left">
          Proyecto Landscape
        </h2>

        <p className="text-sm mt-2 hidden md:block">
          Este proyecto muestra una arquitectura limpia en Next.js utilizando
          TailwindCSS con diseño responsivo y adaptación por breakpoints.
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-4">
        {/* Visible solo en lg */}
        <span className="hidden lg:block text-sm opacity-70">
          Versión Desktop
        </span>

        {/* URL */}
        <a
          href="#"
          className="
            flex items-center gap-2
            text-blue-500
            hover:scale-105 transition-transform
          "
        >
          Ver Proyecto
          <FaExternalLinkAlt />
        </a>
      </div>
    </div>
  );
}
