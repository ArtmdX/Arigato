export default function Products() {
  const products = [
    {
      name: "Salmão Fresco",
      description: "Premium, de alta qualidade e procedência garantida",
      icon: "🐟"
    },
    {
      name: "Camarão",
      description: "Diversas variedades e tamanhos para todas as receitas",
      icon: "🦐"
    },
    {
      name: "Polvo",
      description: "Selecionado e preparado com os melhores padrões",
      icon: "🐙"
    },
    {
      name: "Lula",
      description: "Fresca e versátil para diversas preparações",
      icon: "🦑"
    },
    {
      name: "Pescados Variados",
      description: "Ampla variedade de peixes frescos do dia",
      icon: "🐠"
    },
    {
      name: "Mariscos",
      description: "Seleção premium de frutos do mar nobres",
      icon: "🦪"
    }
  ];

  return (
    <section id="products" className="py-16 md:py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Título da Seção */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Produtos
          </h2>
          <div className="w-24 h-1 bg-coral-red mx-auto rounded-full"></div>
          <p className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma seleção exclusiva de frutos do mar frescos, cuidadosamente escolhidos para garantir qualidade e sabor.
          </p>
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white p-6 md:p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 group"
            >
              {/* Ícone do Produto */}
              <div className="text-6xl md:text-7xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {product.icon}
              </div>

              {/* Nome do Produto */}
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">
                {product.name}
              </h3>

              {/* Descrição */}
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* Barra decorativa */}
              <div className="mt-4 w-12 h-1 bg-ocean-blue rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
