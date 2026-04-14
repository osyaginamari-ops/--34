import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Snowflake, Flower2, Sun, Leaf, Calendar, MessageCircle } from 'lucide-react';

const SeasonMap = () => {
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

  const seasons = [
    {
      months: 'Январь — Март',
      season: 'Зима',
      icon: Snowflake,
      theme: 'Новогодний Царицын и зимний Сталинград',
      tours: '«Новогодний Царицын», «Сталинград. Зимние истории»',
      why: 'Мало туристов, атмосферные новогодние ярмарки, каток, уютные купеческие особняки, низкие цены',
      color: 'bg-blue-500',
    },
    {
      months: 'Апрель — Май',
      season: 'Весна',
      icon: Flower2,
      theme: 'Победа и Патриотизм',
      tours: '«Сталинград. Кодовое слово — Победа», «Семь чудес Волгограда», «9 Мая с нами»',
      why: 'Пик патриотических туров, цветущая Волга, комфортная погода, праздничная атмосфера',
      color: 'bg-pink-500',
    },
    {
      months: 'Июнь — Август',
      season: 'Лето',
      icon: Sun,
      theme: 'Волга, активный отдых и вода',
      tours: '«Волжский простор», «Пойма на байдарках», «Эльтон. Летнее приключение»',
      why: 'Лучшее время для сплавов, глэмпинга, яхтинга и SUP, длинные дни, тёплая Волга',
      color: 'bg-yellow-500',
    },
    {
      months: 'Август — Сентябрь',
      season: 'Позднее лето',
      icon: Sun,
      theme: 'Арбузный рай и гастрономия',
      tours: '«Арбузный рай», «Сырное кольцо Волгоградщины», «Вкусы Царицына»',
      why: 'Пик сезона арбузов и помидоров, обилие дегустаций, мастер-классы, тёплая погода',
      color: 'bg-orange-500',
    },
    {
      months: 'Октябрь',
      season: 'Золотая осень',
      icon: Leaf,
      theme: 'Природа и заповедники',
      tours: '«Золотая пойма», «Щербаковский заповедник», «Эльтон осенью»',
      why: 'Красивейшая осенняя природа, грибные туры, минимум туристов, комфортная температура',
      color: 'bg-amber-600',
    },
    {
      months: 'Ноябрь — Декабрь',
      season: 'Осень / Зима',
      icon: Snowflake,
      theme: 'Подготовка к Новому году и корпоративы',
      tours: 'Корпоративные выезды, «Новогодний Царицын», новогодние туры',
      why: 'Идеально для корпоративных мероприятий, тимбилдингов и новогодних программ',
      color: 'bg-indigo-500',
    },
  ];

  const benefits = [
    'Мы учитываем погоду, сезонные особенности и события региона',
    'В низкий сезон — более комфортные цены и меньше туристов',
    'В высокий сезон — самые насыщенные и яркие программы',
    'Каждому месяцу — свой уникальный характер путешествия',
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#2C5F7C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="reveal text-3xl sm:text-4xl font-bold text-white mb-4">
            Когда лучше ехать? Наша сезонная дорожная карта
          </h2>
          <p className="reveal stagger-1 text-white/80 max-w-2xl mx-auto">
            Мы подготовили специальные программы для каждого месяца, чтобы вы получали максимум впечатлений в любое время года
          </p>
        </div>

        {/* Season Table - Desktop */}
        <div className="reveal stagger-2 hidden lg:block bg-white rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#1E4A63]">
                  <th className="text-left text-white font-semibold py-4 px-6">Месяц</th>
                  <th className="text-left text-white font-semibold py-4 px-6">Сезон</th>
                  <th className="text-left text-white font-semibold py-4 px-6">Главная тема</th>
                  <th className="text-left text-white font-semibold py-4 px-6">Рекомендуемые туры</th>
                  <th className="text-left text-white font-semibold py-4 px-6">Почему стоит поехать</th>
                </tr>
              </thead>
              <tbody>
                {seasons.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-[#E85D4E]/5 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center`}>
                          <item.icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-medium text-[#2D3748]">{item.months}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-[#718096]">{item.season}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-[#2D3748]">{item.theme}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-[#E85D4E] font-medium">{item.tours}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-[#718096] leading-relaxed">{item.why}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Season Cards - Mobile */}
        <div className="reveal stagger-2 lg:hidden grid sm:grid-cols-2 gap-4">
          {seasons.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-[#2D3748]">{item.months}</div>
                  <div className="text-xs text-[#718096]">{item.season}</div>
                </div>
              </div>
              <div className="mb-2">
                <span className="text-sm font-medium text-[#2D3748]">{item.theme}</span>
              </div>
              <div className="mb-2">
                <span className="text-xs text-[#E85D4E]">{item.tours}</span>
              </div>
              <div className="text-xs text-[#718096] leading-relaxed">{item.why}</div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="reveal stagger-3 mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
            >
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#E85D4E] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed">{benefit}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal stagger-4 mt-12 text-center">
          <p className="text-white/80 mb-6">
            Не знаете, когда лучше приехать? Напишите нам — подберём идеальное время именно для вас!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#E85D4E] hover:bg-[#D44A3C] text-white px-8"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Выбрать тур по сезону
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm text-white border-white/40 hover:bg-white/20 hover:border-white/60"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Задать вопрос менеджеру
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonMap;
