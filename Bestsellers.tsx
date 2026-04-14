import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';

const Bestsellers = () => {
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

  const tours = [
    {
      title: '«Сталинград. Кодовое слово — Победа»',
      duration: '3 дня / 2 ночи',
      price: 'от 18 900 ₽',
      description: 'Самый глубокий военно-патриотический тур региона. Мельница Гергардта внутри, бункеры, остров Людникова, встреча с потомками ветеранов.',
      image: '/tour-stalingrad.jpg',
      rating: 4.9,
      reviews: 127,
      badge: 'Хит продаж',
      badgeColor: 'bg-[#E85D4E]',
    },
    {
      title: '«Арбузный рай»',
      duration: '2 дня / 1 ночь',
      price: 'от 12 500 ₽',
      description: 'Сезонный хит августа–сентября. Дегустации арбузов, томатов, сыров, рыбалка, уха на костре.',
      image: '/tour-watermelon.jpg',
      rating: 4.8,
      reviews: 89,
      badge: 'Сезонный',
      badgeColor: 'bg-green-500',
    },
    {
      title: '«Волжский простор»',
      duration: '3 дня / 2 ночи',
      price: 'от 16 800 ₽',
      description: 'Природа, сплавы на байдарках, глэмпинг, закаты на Волге.',
      image: '/tour-volga.jpg',
      rating: 4.9,
      reviews: 156,
      badge: 'Популярный',
      badgeColor: 'bg-[#2C5F7C]',
    },
    {
      title: '«Новогодний Царицын»',
      duration: '2 дня / 1 ночь',
      price: 'от 14 900 ₽',
      description: 'Зимняя сказка: купеческие особняки, новогодние ярмарки, каток, дореволюционная атмосфера.',
      image: '/tour-newyear.jpg',
      rating: 4.7,
      reviews: 64,
      badge: 'Зимний',
      badgeColor: 'bg-blue-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#FDF8F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <div>
            <h2 className="reveal text-3xl sm:text-4xl font-bold text-[#2D3748] mb-2">
              Популярные туры прямо сейчас
            </h2>
            <p className="reveal stagger-1 text-[#718096]">
              Выбор наших гостей — проверенные маршруты
            </p>
          </div>
          <Button
            variant="outline"
            className="reveal stagger-1 border-[#2C5F7C] text-[#2C5F7C] hover:bg-[#2C5F7C] hover:text-white w-fit"
          >
            Все туры
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Tours Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour, index) => (
            <div
              key={index}
              className="reveal bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-400 hover:-translate-y-2 group"
              style={{ animationDelay: `${(index + 2) * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className={`absolute top-3 left-3 ${tour.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                  {tour.badge}
                </div>
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  <span className="text-xs font-semibold">{tour.rating}</span>
                  <span className="text-xs text-gray-500">({tour.reviews})</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-[#718096] mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>Групповой</span>
                  </div>
                </div>

                <h3 className="font-bold text-[#2D3748] mb-2 leading-tight group-hover:text-[#E85D4E] transition-colors">
                  {tour.title}
                </h3>

                <p className="text-sm text-[#718096] leading-relaxed mb-4 line-clamp-2">
                  {tour.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-[#718096]">Цена</span>
                    <div className="text-lg font-bold text-[#E85D4E]">{tour.price}</div>
                  </div>
                  <Button
                    size="sm"
                    className="bg-[#2C5F7C] hover:bg-[#1E4A63] text-white"
                  >
                    Подробнее
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
