import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: '公司地址',
      content: '深圳市宝安区',
      detail: '具体地址请联系获取',
    },
    {
      icon: Phone,
      title: '联系电话',
      content: '0755-XXXXXXXX',
      detail: '工作日 8:30-18:00',
    },
    {
      icon: Mail,
      title: '电子邮箱',
      content: 'info@szkezi.com',
      detail: '24小时内回复',
    },
    {
      icon: Clock,
      title: '工作时间',
      content: '周一至周六',
      detail: '8:30 - 18:00',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#F8F9FA] to-transparent" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block px-4 py-1 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-sm font-medium mb-4">
            联系我们
          </span>
          <h2 className="heading-2 text-[#1E3A5F] mb-4">
            期待与您的合作
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            无论您有任何模塑需求，我们随时为您提供专业解决方案
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            className={`transition-all duration-700 delay-100
                       ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <h3 className="text-2xl font-bold text-[#1E3A5F] mb-8">
              联系方式
            </h3>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#F8F9FA] rounded-xl p-6 hover:bg-[#F5A623]/10 transition-colors"
                >
                  <div className="w-12 h-12 bg-[#F5A623] rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-[#1E3A5F] mb-1">{item.title}</h4>
                  <p className="text-[#F5A623] font-medium">{item.content}</p>
                  <p className="text-gray-500 text-sm">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-[#F8F9FA] rounded-2xl overflow-hidden h-64 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#F5A623] mx-auto mb-2" />
                  <p className="text-gray-600">深圳市宝安区</p>
                  <p className="text-gray-500 text-sm">欢迎莅临参观</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-700 delay-200
                       ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="bg-[#F8F9FA] rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-[#1E3A5F] mb-2">
                在线咨询
              </h3>
              <p className="text-gray-600 mb-6">
                填写以下信息，我们将尽快与您联系
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-[#1E3A5F] mb-2">
                    提交成功
                  </h4>
                  <p className="text-gray-600">
                    我们已收到您的信息，将尽快与您联系
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        您的姓名 *
                      </label>
                      <Input
                        placeholder="请输入姓名"
                        required
                        className="bg-white border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        联系电话 *
                      </label>
                      <Input
                        placeholder="请输入电话"
                        required
                        className="bg-white border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      电子邮箱
                    </label>
                    <Input
                      type="email"
                      placeholder="请输入邮箱"
                      className="bg-white border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      公司名称
                    </label>
                    <Input
                      placeholder="请输入公司名称"
                      className="bg-white border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      咨询内容 *
                    </label>
                    <Textarea
                      placeholder="请描述您的需求..."
                      required
                      rows={4}
                      className="bg-white border-gray-200 focus:border-[#F5A623] focus:ring-[#F5A623]/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#F5A623] hover:bg-[#E09513] text-white py-6 text-lg font-semibold"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    提交咨询
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
