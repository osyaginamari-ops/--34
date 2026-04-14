import { Phone, Mail, MapPin, Instagram, Send, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#2D3748] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#E85D4E] rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Нулевая миля</h3>
                <p className="text-xs text-white/60">Туристическая фирма</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed mb-6 max-w-md">
              Официальная точка отсчёта всех дорог Волгоградской области. 
              Здесь мы начинаем каждое настоящее путешествие.
            </p>
            <p className="text-sm text-white/50">
              Авторские иммерсивные туры по Волгоградской области. 
              История, природа, гастрономия и культура региона.
            </p>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-semibold text-lg mb-5">Контакты</h4>
            <div className="space-y-4">
              <a
                href="tel:+78442555000"
                className="flex items-center gap-3 text-white/70 hover:text-[#E85D4E] transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+7 (8442) 555-000</span>
              </a>
              <a
                href="mailto:info@nulevayamila.ru"
                className="flex items-center gap-3 text-white/70 hover:text-[#E85D4E] transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>info@nulevayamila.ru</span>
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>г. Волгоград, ул. Мира, 1<br />«Нулевая миля»</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-lg mb-5">Мы в соцсетях</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#E85D4E] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#E85D4E] transition-colors"
              >
                <Send className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#E85D4E] transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            
            <div className="mt-6">
              <h5 className="text-sm font-medium mb-3">Режим работы</h5>
              <p className="text-sm text-white/60">
                Пн–Пт: 9:00 – 19:00<br />
                Сб: 10:00 – 16:00<br />
                Вс: выходной
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/50">
              © 2026 «Нулевая миля». Все права защищены.
            </p>
            <div className="flex gap-6 text-sm text-white/50">
              <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
              <a href="#" className="hover:text-white transition-colors">Договор оферты</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
