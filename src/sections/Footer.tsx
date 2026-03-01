import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: '关于壳子', href: '#about' },
    { name: '核心业务', href: '#business' },
    { name: '设备实力', href: '#equipment' },
    { name: '荣誉资质', href: '#honors' },
    { name: '联系我们', href: '#contact' },
  ];

  const businessAreas = [
    '精密模具',
    '精密注塑',
    '新能源部件',
    '电容外壳',
    '继电器外壳',
  ];

  return (
    <footer className="bg-[#1E3A5F] text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-[#F5A623]">深圳壳子</h3>
              <p className="text-white/60 text-sm mt-1">SHENZHEN KEZI</p>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              专注于精密模具研发制造与精密注塑生产，
              致力于成为高精密模塑行业全球引领者。
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span>0755-XXXXXXXX</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <Mail className="w-4 h-4 text-[#F5A623]" />
                <span>info@szkezi.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 text-[#F5A623]" />
                <span>深圳市宝安区</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">快速链接</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#F5A623] transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Areas */}
          <div>
            <h4 className="text-lg font-bold mb-6">业务领域</h4>
            <ul className="space-y-3">
              {businessAreas.map((area, index) => (
                <li key={index} className="text-white/70">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-lg font-bold mb-6">资质认证</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-white/80">国家高新</span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-white/80">专精特新</span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-white/80">ISO9001</span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-white/80">ISO14001</span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-white/80">IATF16949</span>
              <span className="px-3 py-1 bg-white/10 rounded text-xs text-white/80">国军标</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © 2024 深圳市壳子塑胶制品有限公司 版权所有
            </p>
            <p className="text-white/50 text-sm">
              小壳子 · 大梦想 | 精密模塑行业引领者
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
