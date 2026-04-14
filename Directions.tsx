import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const Directions = () => {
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

  const directions = [
    {
      title: 'Историко-патриотические туры',
      description: 'Глубокое погружение в историю Сталинградской битвы. Доступ в закрытые бункеры, мельницу Гергардта изнутри, встречи с потомками защитников Сталинграда, ночные экскурсии и иммерсивные квесты.',
      tours: ['«Сталинград. Детали»', '«Сталинград. Кодовое слово — Победа»', '«Семь чудес Волгограда»'],
      image: '/direction-history.jpg',
      color: 'from-red-900/80 to-red-700/60',
    },
    {
      title: 'Природный и активный туризм',
      description: 'Сплавы по реке Ахтуба, джиппинг по солончакам озера Эльтон, глэмпинг, путешествия по заповедникам («Волго-Ахтубинская пойма», «Щербаковский», «Донской» и др.), яхтинг и SUP-сёрфинг на Волге.',
      tours: ['«Волжский простор»', '«Эльтон. Солёное чудо»', '«Пойма на байдарках»'],
      image: '/direction-nature.jpg',
      color: 'from-green-900/80 to-green-700/60',
    },
    {
      title: 'Казачьи традиции',
      description: 'Поездки в настоящие казачьи станицы, верховая езда, стрельба из лука, мастер-классы по казачьей кухне, фольклорные вечера, знакомство с традициями и бытом.',
      tours: ['«Казачья душа»', '«Усть-Медведицкая станица»', '«Левыкинский городок»'],
      image: '/direction-cossack.jpg',
      color: 'from-amber-900/80 to-amber-700/60',
    },
    {
      title: 'Гастрономия Волгоградской области',
      description: 'Дегустации волгоградских арбузов, крафтовых сыров, рыбы, местных вин, мастер-классы по приготовлению ухи на костре, курника и резьбе по арбузу. Посещение лучших сыроварен региона.',
      tours: ['«Арбузный рай»', '«Сырное кольцо Волгоградщины»', '«Вкусы Царицына»'],
      image: '/direction-gastro.jpg',
      color: 'from-orange-900/80 to-orange-700/60',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="reveal text-3xl sm:text-4xl font-bold text-[#2D3748] mb-4">
            Наши направления
          </h2>
          <p className="reveal stagger-1 text-[#718096] max-w-2xl mx-auto">
            Выберите свой путь погружения в Волгоградскую область
          </p>
        </div>

        {/* Directions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {directions.map((direction, index) => (
            <div
              key={index}
              className="reveal group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer"
              style={{ animationDelay: `${(index + 2) * 0.1}s` }}
            >
              {/* Background Image */}
              <img
                src={direction.image}
                alt={direction.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${direction.color} opacity-90 transition-opacity duration-300 group-hover:opacity-95`} />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <h3 className="text-lg font-bold mb-2 leading-tight">
                  {direction.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-4 line-clamp-3">
                  {direction.description}
                </p>
                
                {/* Popular Tours */}
                <div className="mb-4">
                  <p className="text-xs text-white/60 mb-2">Популярные туры:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {direction.tours.map((tour, tourIndex) => (
                      <span
                        key={tourIndex}
                        className="text-xs bg-white/20 backdrop-blur-sm px-2 py-1 rounded"
                      >
                        {tour}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* CTA */}
                <div className="flex items-center gap-2 text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                  <span>Подробнее</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Directions;
