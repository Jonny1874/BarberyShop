// 📦 Dependencias
import React, { useState } from "react";
import logoImage from "./../assets/icons/iconNav1.png";

const Home = () => {
  //🎯 Estado del Componente
  //true: Menú desplegado
  //false: Menú oculto
  const [isMenuOpen, setIsMenuOpen] = useState(false);
//🔄 Funciones
//Responsabilidad: Alternar el estado del menú móvil
//Trigger: Clic en el botón hamburguesa
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    //🔤 Navbar Principal
   // Background: Blanco en modo claro, gris oscuro en modo oscuro
   //Borde: Línea sutil gris claro
    <nav className= "text-white bg-black border-gray-200 dark:bg-gray-900">
      
    {/*🏢 Contenedor Principal
       Ancho máximo: max-w-screen-xl (1280px)
Layout: Flexbox con elementos centrados
Espaciado: Padding de 1rem (p-4)
Alineación: Centrado horizontal (mx-auto)
    */} 

      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a
          href="#"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img
            src={logoImage}
            className="h-8"
            alt="Sorry"
          />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            WELCOME
          </span>
        </a>
        {/*📱 Botón Hamburguesa (Mobile)
        Visibilidad: Solo en móvil (md:hidden)

        */}
        <button 
          onClick={toggleMenu} 
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
        
        {/* ✅ LÍNEA CORREGIDA - Agrega la clase condicional */}
        <div 
          className={`${isMenuOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`} 
          id="navbar-default"
        >
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-transparent dark:border-gray-700">
  <li>
    <a
      href="#"
      className="block py-2 px-3 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-white md:p-0 dark:text-white md:dark:text-white"
      aria-current="page"
    >
      Home
    </a>
  </li>
  <li>
    <a
      href="#"
      className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:text-white md:hover:text-white md:p-0 dark:text-white md:dark:text-white md:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
    >
      About
    </a>
  </li>
  <li>
    <a
      href="#"
      className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:text-white md:hover:text-white md:p-0 dark:text-white md:dark:text-white md:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
    >
      Services
    </a>
  </li>
  <li>
    <a
      href="#"
      className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:text-white md:hover:text-white md:p-0 dark:text-white md:dark:text-white md:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
    >
      Pricing
    </a>
  </li>
  <li>
    <a
      href="#"
      className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:text-white md:hover:text-white md:p-0 dark:text-white md:dark:text-white md:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
    >
      Contact
    </a>
  </li>
</ul>
        </div>
      </div>
    </nav>
  );
};

export default Home;