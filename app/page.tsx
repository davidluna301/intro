import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <div
      className="
        w-full h-screen
        flex items-center justify-center
        
        /* SM - Modo Claro */
        bg-white text-gray-800
        
        /* MD - Pastel */
        md:bg-rose-100 md:text-gray-700
        
        /* LG - Modo Oscuro */
        lg:bg-gray-900 lg:text-gray-100
      "
    >
      <ProjectCard />
    </div>
  );
}
