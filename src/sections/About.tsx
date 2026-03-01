import { useEffect, useRef, useState } from 'react';
import { Target, Eye, Heart, Award, Users, Building2 } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Target,
      title: '企业价值观',
      content: '爱国 敬业 奋斗 创新 永续',
    },
    {
      icon: Eye,
      title: '行动价值观',
      content: '周密计划 立即行动 确保结果',
    },
    {
      icon: Heart,
      title: '沟通价值观',
      content: '用心听重点 用脑说要点',
    },
    {
      icon: Award,
      title: '伦理价值观',
      content: '上敬天地 下孝父母',
    },
  ];

  const highlights = [
    { icon: Building2, title: '20000㎡', desc: '独立生产厂房' },
    { icon: Award, title: '省级', desc: '专精特新企业' },
    { icon: Users, title: '国家', desc: '高新技术企业' },
    { icon: Target, title: '行业', desc: 'TOP2地位' },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F5A623]/5 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block px-4 py-1 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-sm font-medium mb-4">
            关于壳子
          </span>
          <h2 className="heading-2 text-[#1E3A5F] mb-4">
            创造幸福而有价值的企业
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            深圳壳子起步于深圳，立足于粤港澳大湾区，着眼于全球，
            致力于成为高精密模塑行业全球引领者
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left: Image */}
          <div
            className={`relative transition-all duration-700 delay-100
                       ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/factory-exterior.jpg"
                alt="壳子工厂"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/40 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="text-4xl font-bold text-[#F5A623] mb-1">2014</div>
              <div className="text-gray-600">年成立至今</div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            className={`transition-all duration-700 delay-200
                       ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <h3 className="heading-3 text-[#1E3A5F] mb-6">
              专注精密模塑，服务百强企业
            </h3>
            <p className="body-regular mb-6">
              深圳市壳子塑胶制品有限公司成立于2014年，专注于精密模具研发制造与精密注塑生产。
              公司拥有约20000平方米独立生产厂房，是省级"专精特新"企业和国家高新技术企业。
            </p>
            <p className="body-regular mb-8">
              我们通过了GBT9001C国军标体系、TS22163轨道交通体系、ISO9001质量体系、
              ISO14001环境体系、IATF16949汽车体系等多项权威认证，确保产品质量达到国际一流水平。
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-[#F8F9FA] rounded-lg hover:bg-[#F5A623]/10 transition-colors"
                >
                  <item.icon className="w-8 h-8 text-[#F5A623]" />
                  <div>
                    <div className="font-bold text-[#1E3A5F]">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div
          className={`grid md:grid-cols-2 gap-8 mb-16 transition-all duration-700 delay-300
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2A4A6F] rounded-2xl p-8 text-white">
            <Target className="w-12 h-12 text-[#F5A623] mb-4" />
            <h4 className="text-2xl font-bold mb-3">壳子使命</h4>
            <p className="text-white/80 text-lg">创造幸福而有价值的企业</p>
          </div>
          <div className="bg-gradient-to-br from-[#F5A623] to-[#E09513] rounded-2xl p-8 text-white">
            <Eye className="w-12 h-12 text-white mb-4" />
            <h4 className="text-2xl font-bold mb-3">壳子愿景</h4>
            <p className="text-white/90 text-lg">成为高精密模塑行业全球引领者</p>
          </div>
        </div>

        {/* Values */}
        <div
          className={`transition-all duration-700 delay-400
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <h4 className="text-center text-xl font-bold text-[#1E3A5F] mb-8">
            壳子价值观
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <value.icon className="w-10 h-10 text-[#F5A623] mb-4" />
                <h5 className="font-bold text-[#1E3A5F] mb-2">{value.title}</h5>
                <p className="text-gray-600 text-sm">{value.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
