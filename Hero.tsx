import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Users, MapPin, Utensils } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: Calendar, text: 'Готовые пакетные туры «всё включено»' },
    { icon: MapPin, text: 'Продолжительность от 2 до 7 дней' },
    { icon: Users, text: 'Индивидуальные и групповые программы' },
    { icon: Utensils, text: 'Работаем с 2026 года' },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Волга на закате"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge */}
        <div className="reveal mb-6">
          <Badge 
            variant="secondary" 
            className="bg-white/20 text-white backdrop-blur-sm border-white/30 px-4 py-2 text-sm font-medium"
          >
            Работаем с 2026 года
          </Badge>
        </div>

        {/* Main Heading */}
        <h1 className="reveal stagger-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
          От Нулевой мили — в настоящее путешествие по Волгоградской области
        </h1>

        {/* Subtitle */}
        <p className="reveal stagger-2 text-lg sm:text-xl text-white/90 max-w-3xl mx-auto mb-4 leading-relaxed">
          Мы создаём авторские иммерсивные туры, которые показывают Волгоград и область такими, какими их мало кто видел.
        </p>
        <p className="reveal stagger-3 text-base sm:text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Без шаблонных «галопом по Европе» и очередей у Мамаева кургана. Только глубокое погружение в историю, природу, гастрономию и культуру региона.
        </p>

        {/* Feature Pills */}
        <div className="reveal stagger-4 flex flex-wrap justify-center gap-3 mb-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-4 py-2.5 rounded-full border border-white/20"
            >
              <feature.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="reveal stagger-5 flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="bg-[#E85D4E] hover:bg-[#D44A3C] text-white px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#E85D4E]/30"
          >
            Выбрать тур
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/40 hover:bg-white/20 hover:border-white/60 px-8 py-6 text-base font-semibold rounded-xl transition-all duration-300"
          >
            Забронировать консультацию
          </Button>
        </div>

        {/* Footer Text */}
        <div className="reveal stagger-5 max-w-xl mx-auto">
          <p className="text-white/70 text-sm leading-relaxed">
            <span className="font-semibold text-white/90">Нулевая миля</span> — официальная точка отсчёта всех дорог Волгоградской области.
            Здесь мы начинаем каждое настоящее путешествие.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
