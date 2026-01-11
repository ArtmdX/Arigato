'use client';

import { useState } from 'react';

export default function Catalog() {
  const catalogs = [
    { id: 1, title: "Catálogo Geral", file: "/catalogs/catalog-1.pdf", description: "Todos nossos produtos" },
    { id: 2, title: "Catálogo Premium", file: "/catalogs/catalog-2.pdf", description: "Linha premium" },
    { id: 3, title: "Catálogo Especial", file: "/catalogs/catalog-3.pdf", description: "Produtos sazonais" },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(catalogs.length / itemsPerPage);

  const getCurrentCatalogs = () => {
    const start = currentPage * itemsPerPage;
    const end = start + itemsPerPage;
    return catalogs.slice(start, end);
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleCatalogClick = (file: string) => {
    window.open(file, '_blank');
  };

  return (
    <section id="catalog" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Título da Seção */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Catálogos
          </h2>
          <div className="w-24 h-1 bg-ocean-blue mx-auto rounded-full"></div>
          <p className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Confira nossos catálogos completos com todos os produtos e informações detalhadas.
          </p>
        </div>

        {/* Grid de Catálogos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 mb-12">
          {getCurrentCatalogs().map((catalog) => (
            <div
              key={catalog.id}
              className="bg-gradient-to-br from-ocean-50 to-ocean-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => handleCatalogClick(catalog.file)}
            >
              {/* Ícone de PDF */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-white rounded-lg shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-16 h-16 text-coral-red"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>

              {/* Título do Catálogo */}
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 text-center">
                {catalog.title}
              </h3>

              {/* Descrição */}
              <p className="text-gray-700 text-center mb-4">
                {catalog.description}
              </p>

              {/* Botão */}
              <div className="flex justify-center">
                <span className="inline-block px-6 py-2 bg-coral-red text-white font-semibold rounded-full group-hover:bg-coral-red-dark transition-colors duration-300">
                  Ver Catálogo
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Controles de Navegação (apenas se houver mais de 3 catálogos) */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="px-6 py-3 bg-ocean-blue text-white font-semibold rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-ocean-blue-dark transition-all duration-300 hover:scale-105"
            >
              ← Anterior
            </button>

            <span className="text-gray-600 font-medium">
              Página {currentPage + 1} de {totalPages}
            </span>

            <button
              onClick={nextPage}
              disabled={currentPage === totalPages - 1}
              className="px-6 py-3 bg-ocean-blue text-white font-semibold rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-ocean-blue-dark transition-all duration-300 hover:scale-105"
            >
              Próximo →
            </button>
          </div>
        )}

        {/* Indicadores de Página */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentPage === index
                    ? 'bg-ocean-blue w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir para página ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
