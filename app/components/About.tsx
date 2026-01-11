export default function About() {
  const values = [
    {
      icon: "✨",
      title: "Qualidade",
      description: "Produtos frescos e cuidadosamente selecionados das melhores fontes"
    },
    {
      icon: "🏆",
      title: "Tradição",
      description: "Anos de experiência no mercado de frutos do mar com excelência"
    },
    {
      icon: "🌊",
      title: "Sustentabilidade",
      description: "Compromisso firme com práticas responsáveis e sustentáveis"
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Título da Seção */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossa História
          </h2>
          <div className="w-24 h-1 bg-ocean-blue mx-auto rounded-full"></div>
        </div>

        {/* Conteúdo */}
        <div className="max-w-4xl mx-auto space-y-6 text-center mb-16">
          <p className="text-base md:text-lg leading-relaxed text-gray-700">
            A Arigatô é uma distribuidora especializada em frutos do mar de alta qualidade.
            Com anos de experiência no mercado, oferecemos produtos frescos e selecionados
            diretamente das melhores fontes.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-gray-700">
            Nossa missão é levar o sabor autêntico do mar para sua mesa, mantendo os mais
            altos padrões de qualidade e frescor.
          </p>
        </div>

        {/* Grid de Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-6 md:p-8 rounded-lg bg-gray-50 hover:bg-ocean-50 transition-all duration-300 hover:scale-105"
            >
              <div className="text-5xl md:text-6xl mb-4">{value.icon}</div>
              <h3 className="text-xl md:text-2xl font-semibold text-ocean-blue-dark mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
