"use client";

import React from "react";
import Image from "next/image";
import { FaRegLightbulb, FaSearch, FaHandsHelping } from "react-icons/fa";

const valuesData = [
  {
    title: "الاهتمام بالطالب",
    description:
      "نضع الطالب في قلب كل شيء، ونقدم له المحتوى الذي يناسب مستواه واهتماماته.",
  },
  {
    title: "تبسيط المعلومة",
    description:
      "نشرح المناهج بطريقة سهلة وشيقة تساعد على الفهم السريع والعميق.",
  },
  {
    title: "الاحترافية",
    description:
      "نضع الطالب في قلب كل شيء، ونقدم له المحتوى الذي يناسب مستواه واهتماماته.",
  },
  {
    title: "دعم المستمر",
    description:
      "نوفر منصة داعمة للطالب من خلال محتوى تفاعلي ومتابعة لما بعد الكورس.",
  },
  {
    title: "التطور المستمر",
    description:
      "نطور محتوى منصتنا باستمرار لتناسب أحدث التوجهات والمتطلبات الطلاب.",
  },
  {
    title: "العدالة في التعليم",
    description:
      "نؤمن أن لكل طالب الحق في الحصول على تعليم مميز مهما كانت ظروفه.",
  },
];

const beliefsData = [
  {
    icon: <FaRegLightbulb />,
    title: "مهمتنا",
    description:
      "نسعى لتقديم تجربة تعليمية مميزة وملهمة تهدف إلى بناء جيل من المفكرين والمبدعين، وتزويدهم بالمهارات اللازمة للنجاح في المستقبل.",
  },
  {
    icon: <FaSearch />,
    title: "رؤيتنا",
    description:
      "أن نكون المنصة التعليمية الرائدة التي تساهم في تغيير مستقبل التعليم في الوطن العربي، وتلهم الطلاب لتحقيق كامل إمكاناتهم.",
  },
  {
    icon: <FaHandsHelping />,
    title: "أعمالنا",
    description:
      "نقدم دورات تفاعلية، وكتبًا مبسطة، ومحتوى تعليميًا مبتكرًا يغطي مختلف المجالات، مع التركيز على الجودة والتفاعل المباشر.",
  },
];

const statsData = [
  { value: "+1500", label: "عدد الطلاب" },
  { value: "+230", label: "عدد الدورات التدريبية" },
  { value: "+120", label: "عدد المعلمين" },
];

const HeroSection = () => (
  <section
    className="relative h-[60vh] flex items-center justify-center text-center text-white"
    style={{
      backgroundImage: "url('/imgs/bgabout.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
    }}
  >
    <div className="absolute inset-0 bg-black/50 z-0"></div>
    <div className="relative z-10 px-4">
      <h1 className="text-5xl md:text-7xl font-extrabold">من نحن</h1>
      <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
        منصتك لتعلم أفضل، واكتساب مهارات المستقبل!
      </p>
    </div>
  </section>
);

const IntroSection = () => (
  <section className="py-16 px-4 bg-white">
    <div className="w-full md:w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="text-center lg:text-right">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600">
          رحلتك للنجاح تبدأ من هنا!
        </h2>
        <p className="mt-4 text-gray-600 leading-relaxed text-justify ">
          نحن منصة تعليمية مبتكرة تهدف إلى تقديم محتوى تعليمي متميز يناسب جميع
          المراحل الدراسية، مع التركيز على تبسيط المعلومات وتوفير بيئة تفاعلية
          تساعد الطلاب على الفهم والتفوق. نؤمن بأن التعليم هو المفتاح لبناء
          مستقبل أفضل، ولذلك نوفر كورسات ومسارات تعليمية بإشراف نخبة من المعلمين
          والخبراء، لضمان تجربة تعليمية فعالة وممتعة.
        </p>
      </div>
      <div className="w-full h-64 relative rounded-lg overflow-hidden shadow-xl">
        <Image
          src="/imgs/about1.jpg"
          alt="طلاب يدرسون"
          layout="fill"
          objectFit="cover"
        />
      </div>
    </div>
  </section>
);

const ValueCard = ({ title, description }) => (
  <div className="bg-white rounded-lg border border-red-100 shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden">
    {/* العنوان بخلفية حمرا */}
    <div className="bg-red-600 p-3">
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>

    {/* الوصف بخلفية بيضا */}
    <div className="p-6">
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);

const ValuesSection = () => (
  <section className="py-10 px-4 bg-red-50/50 relative overflow-hidden">
    <div className="absolute top-10 -left-10 w-24 h-24 bg-yellow-300 rounded-full opacity-50 blur-xl"></div>
    <div className="absolute top-20 right-10 w-16 h-16 bg-red-300 rounded-full opacity-50 blur-xl"></div>
    <div className="absolute bottom-10 left-1/4 w-20 h-20 bg-green-300 rounded-full opacity-50 blur-xl"></div>
    <div className="absolute bottom-20 -right-10 w-28 h-28 bg-red-300 rounded-full opacity-50 blur-2xl"></div>

    <div className="w-full md:w-[90%] mx-auto text-center relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
        قيمنا
      </h2>
      <div className="inline-block w-24 h-1 bg-red-500 rounded-full mb-10"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {valuesData.map((value, index) => (
          <ValueCard
            key={index}
            title={value.title}
            description={value.description}
          />
        ))}
      </div>
    </div>
  </section>
);

const BeliefsSection = () => (
  <section className="py-16 px-4 bg-white">
    <div className="w-full md:w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="w-full h-96 relative rounded-lg overflow-hidden shadow-xl lg:order-last">
        <Image
          src="/imgs/about3.jpg"
          alt="مساحة عمل"
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="space-y-8 text-center lg:text-right">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600">
          ما نؤمن به ويقودنا للأمام
        </h2>
        {beliefsData.map((belief, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-right gap-4"
          >
            <div className="flex-shrink-0 w-16 h-16 bg-red-100 text-red-600 rounded-lg flex items-center justify-center text-3xl">
              {belief.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {belief.title}
              </h3>
              <p className="mt-1 text-gray-600">{belief.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const StatCard = ({ value, label }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg text-center">
    <h3 className="text-3xl font-bold text-red-600">{value}</h3>
    <p className="mt-2 text-gray-600">{label}</p>
  </div>
);

const StatsSection = () => (
  <section className="py-16">
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 px-4">
      {statsData.map((stat, index) => (
        <StatCard key={index} value={stat.value} label={stat.label} />
      ))}
    </div>
  </section>
);

const VideoSection = () => (
  <section className="py-16 px-4 ">
    <div className="max-w-4xl mx-auto">
      {/* استخدام aspect-video للمحافظة على النسبة */}
      <div className="relative w-full overflow-hidden rounded-lg shadow-2xl aspect-video">
        <iframe
          className="absolute inset-0 w-full h-full"
          src="https://www.youtube.com/embed/DPqa-AIk2wA?rel=0&modestbranding=1"
          title="فيديو تعريفي للمنصة"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
        />
      </div>
    </div>
  </section>
);

export default function About() {
  return (
    <div dir="rtl">
      <HeroSection />
      <IntroSection />
      <ValuesSection />
      <BeliefsSection />
      <StatsSection />
      <VideoSection />
    </div>
  );
}
