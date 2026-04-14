import { useEffect, useRef } from 'react';
import { Search, ClipboardList, CreditCard, MapPin, Heart } from 'lucide-react';

const HowItWorks = () => {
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

  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Выбираете тур',
      description: 'или описываете свои пожелания',
      color: 'bg-[#E85D4E]',
    },
    {
      number: '02',
      icon: ClipboardList,
      title: 'Подбираем программу',
      description: 'и рассчитываем стоимость',
      color: 'bg-[#F4A261]',
    },
    {
      number: '03',
      icon: CreditCard,
      title: 'Бронируете тур',
      description: 'и вносите предоплату (30–50%)',
      color: 'bg-[#2C5F7C]',
    },
    {
      number: '04',
      icon: MapPin,
      title: 'Едете в путешествие',
      description: '— всё уже организовано',
      color: 'bg-green-500',
    },
    {
      number: '05',
      icon: Heart,
      title: 'Возвращаетесь домой',
      description: 'с яркими эмоциями и новыми друзьями',
      color: 'bg-purple-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="reveal text-3xl sm:text-4xl font-bold text-[#2D3748] mb-4">
            Путешествовать с нами — легко и комфортно
          </h2>
          <p className="reveal stagger-1 text-[#718096] max-w-2xl mx-auto">
            Всего 5 простых шагов от мечты к незабываемому путешествию
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#E85D4E] via-[#F4A261] to-[#2C5F7C]" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="reveal relative flex flex-col items-center text-center"
                style={{ animationDelay: `${(index + 2) * 0.1}s` }}
              >
                {/* Icon Circle */}
                <div className={`relative z-10 w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg transform transition-transform duration-300 hover:scale-110`}>
                  <step.icon className="w-7 h-7 text-white" />
                  
                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                    <span className="text-xs font-bold text-[#2D3748]">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-bold text-[#2D3748] mb-1">{step.title}</h3>
                <p className="text-sm text-[#718096] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="reveal stagger-4 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-[#FDF8F3] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[#2C5F7C] mb-1">100%</div>
            <div className="text-xs text-[#718096]">Гарантия качества</div>
          </div>
          <div className="bg-[#FDF8F3] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[#E85D4E] mb-1">24/7</div>
            <div className="text-xs text-[#718096]">Поддержка в пути</div>
          </div>
          <div className="bg-[#FDF8F3] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-[#F4A261] mb-1">0 ₽</div>
            <div className="text-xs text-[#718096]">Скрытых платежей</div>
          </div>
          <div className="bg-[#FDF8F3] rounded-xl p-5 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">∞</div>
            <div className="text-xs text-[#718096]">Воспоминаний</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
