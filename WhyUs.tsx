import { useEffect, useRef } from 'react';
import { Shield, Mountain, UtensilsCrossed, Music, CheckCircle2 } from 'lucide-react';

const WhyUs = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const pillars = [
    {
      icon: Shield,
      title: 'Героическое наследие',
      description: 'Военно-патриотическое наследие Сталинграда',
      color: 'bg-red-50 text-red-600',
    },
    {
      icon: Mountain,
      title: 'Уникальная природа',
      description: 'Волга и заповедники области',
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: UtensilsCrossed,
      title: 'Богатая гастрономия',
      description: 'Арбузы, сыры, рыба, казачья кухня',
      color: 'bg-orange-50 text-orange-600',
    },
    {
      icon: Music,
      title: 'Живая культура',
      description: 'Казачья и многонациональная культура',
      color: 'bg-blue-50 text-blue-600',
    },
  ];

  const advantages = [
    'Полностью готовые пакеты «всё включено» (транспорт, проживание, питание, экскурсии, мастер-классы)',
    'Доступ в закрытые и малоизвестные объекты',
    'Авторские программы, разработанные местными экспертами',
    'Индивидуальный подход к каждой группе',
    'Специальная сезонная программа для путешествий в любое время года',
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#FDF8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Text */}
          <div>
            <h2 className="reveal text-3xl sm:text-4xl font-bold text-[#2D3748] mb-6 leading-tight">
              Волгоград — это гораздо больше, чем Мамаев курган и музей-панорама
            </h2>
            
            <div className="reveal stagger-1 space-y-4 text-[#4A5568] leading-relaxed">
              <p>
                Каждый год Волгоградскую область посещают более <span className="font-semibold text-[#2D3748]">2 миллионов туристов</span>. Большинство проводят здесь всего 1–2 дня и уезжают с ощущением, что увидели только военную историю.
              </p>
              <p className="font-medium text-[#2D3748]">
                Мы меняем этот подход.
              </p>
              <p>
                <span className="font-semibold text-[#E85D4E]">«Нулевая миля»</span> — первый в регионе туроператор, который создаёт авторские многодневные туры, объединяющие четыре важнейших пласта Волгоградской области:
              </p>
            </div>

            {/* Four Pillars */}
            <div className="reveal stagger-2 grid grid-cols-2 gap-4 mt-8">
              {pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-1 group"
                >
                  <div className={`w-12 h-12 rounded-lg ${pillar.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-[#2D3748] text-sm mb-1">{pillar.title}</h4>
                  <p className="text-xs text-[#718096] leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Advantages */}
          <div className="reveal stagger-3">
            <div className="bg-white rounded-2xl p-8 card-shadow">
              <h3 className="text-xl font-bold text-[#2D3748] mb-6">
                Преимущества <span className="text-[#E85D4E]">«Нулевой мили»</span>
              </h3>
              
              <div className="space-y-4">
                {advantages.map((advantage, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5 text-[#E85D4E]" />
                    </div>
                    <p className="text-[#4A5568] text-sm leading-relaxed">{advantage}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-[#2C5F7C] rounded-xl p-4 text-center text-white">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-xs text-white/80 mt-1">Авторских туров</div>
              </div>
              <div className="bg-[#E85D4E] rounded-xl p-4 text-center text-white">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-xs text-white/80 mt-1">Довольных гостей</div>
              </div>
              <div className="bg-[#F4A261] rounded-xl p-4 text-center text-white">
                <div className="text-2xl font-bold">4.9</div>
                <div className="text-xs text-white/80 mt-1">Рейтинг</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
