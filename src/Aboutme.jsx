export default function Aboutme() {
  const productSkills = [
    "UX Design",
    "Wireframing",
    "Prototyping",
    "User Flow",
    "Testing",
  ];

  const uiSkills = [
    "Design System",
    "Typography",
    "Figma",
    "Interaction",
    "Branding",
  ];

  const tools = ["Figma", "VSCode", "Notion", "Photoshop", "Illustrator"];

  const workHistory = [
    {
      title: "Pixel Studio",
      role: "Senior Product Designer • 2021 — Present",
      desc: "Worked on product strategy, user flows, dashboards and modern UI systems for web applications.",
    },
    {
      title: "Creative Agency",
      role: "UI Designer • 2019 — 2021",
      desc: "Designed marketing websites, mobile interfaces, landing pages and branding systems.",
    },
  ];

  const education = [
    {
      title: "International University",
      desc: "Bachelor Degree in Design",
    },
    {
      title: "Google UX Design",
      desc: "Professional Certificate",
    },
  ];

  const portfolio = [
    {
      title: "KASO - VC Platform",
      desc: "Modern venture capital dashboard with clean interface and responsive layout.",
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Finance Mobile App",
      desc: "A minimal fintech mobile app concept focused on smooth user experience.",
      img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <div className="w-full bg-[#f3f3f3] flex justify-center py-8">
      <div className="w-full max-w-[980px] bg-white min-h-screen rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] px-6 py-8 sm:px-10 md:px-12">
        {/* HEADER */}
        <div className="flex flex-col gap-5 md:flex-row md:justify-between md:items-center mb-14">
          <h1 className="text-2xl font-bold tracking-tight text-black">
            Your logo.
          </h1>

          <div className="flex flex-wrap gap-5 text-gray-600 text-sm sm:text-base font-medium">
            <p className="cursor-pointer hover:text-black duration-300">Work</p>
            <p className="cursor-pointer hover:text-black duration-300">
              Education
            </p>
            <p className="cursor-pointer hover:text-black duration-300">
              About Me
            </p>
            <p className="cursor-pointer hover:text-black duration-300">
              Portfolio
            </p>
          </div>

          <button className="border border-black px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-black hover:text-white duration-300">
            Get in Touch
          </button>
        </div>

        {/* HERO */}
        <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#f8f8f8] to-[#ececec] px-6 py-14 sm:px-10 mb-20 text-center">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_top_right,_#dcdcdc,_transparent_40%)]"></div>

          <div className="relative z-10">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80"
              alt="Profile"
              className="w-36 h-36 sm:w-40 sm:h-40 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-xl"
            />

            <p className="text-gray-500 text-sm mb-3">
              Product Designer • New York
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight text-black">
              Your Name Here
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mb-7 leading-7 text-sm sm:text-base">
              Whether you’re looking to discuss a new project, seek advice, or
              collaborate, I’m always excited to connect and explore new
              possibilities through meaningful design and modern digital
              experiences.
            </p>

            <button className="border border-black px-6 py-3 rounded-xl font-medium hover:bg-black hover:text-white duration-300">
              Contact Me
            </button>
          </div>
        </div>

        {/* MY JOURNEY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <h3 className="text-2xl font-semibold text-black">My Journey</h3>

          <p className="md:col-span-2 text-gray-600 leading-8 text-[15px]">
            With over 5 years of experience in digital design, I've had the
            privilege of working with startups and global companies. My
            expertise spans product design, UI/UX strategy and creative
            development.
            <br />
            <br />
            I'm passionate about creating experiences that blend creativity with
            functionality. I enjoy turning complex problems into elegant
            solutions that people love using every day.
          </p>
        </div>

        {/* WORK HISTORY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <h3 className="text-2xl font-semibold text-black">Work History</h3>

          <div className="md:col-span-2 space-y-6">
            {workHistory.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 rounded-2xl hover:shadow-lg duration-300 bg-white"
              >
                <h4 className="font-semibold text-lg mb-2 text-black">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm mb-3">{item.role}</p>
                <p className="text-gray-600 text-sm leading-7">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* EDUCATION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <h3 className="text-2xl font-semibold text-black">
            Education & Courses
          </h3>

          <div className="md:col-span-2 space-y-6">
            {education.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 p-6 rounded-2xl hover:shadow-lg duration-300"
              >
                <h4 className="font-semibold text-lg text-black">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SKILLS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <h3 className="text-2xl font-semibold text-black">Skill Set</h3>

          <div className="md:col-span-2">
            <p className="font-semibold mb-4 text-black">Product</p>
            <div className="flex flex-wrap gap-3 mb-8">
              {productSkills.map((skill, i) => (
                <span
                  key={i}
                  className="border border-gray-300 bg-[#fafafa] px-4 py-2 rounded-xl text-sm hover:bg-black hover:text-white duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            <p className="font-semibold mb-4 text-black">UI Design</p>
            <div className="flex flex-wrap gap-3">
              {uiSkills.map((skill, i) => (
                <span
                  key={i}
                  className="border border-gray-300 bg-[#fafafa] px-4 py-2 rounded-xl text-sm hover:bg-black hover:text-white duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* TOOLBOX */}
        <div className="text-center mb-20">
          <h3 className="text-3xl font-semibold mb-3 text-black">
            Design & Development Toolbox
          </h3>

          <p className="text-gray-500 mb-8 max-w-2xl mx-auto leading-7">
            A curated list of tools that I use to design, prototype, and bring
            ideas to life.
          </p>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
            {tools.map((tool, index) => (
              <span
                key={index}
                className="px-5 py-3 rounded-xl border border-gray-200 bg-[#fafafa] text-gray-700 font-medium hover:bg-black hover:text-white duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* PORTFOLIO */}
        <div className="text-center mb-20">
          <h3 className="text-3xl font-semibold mb-8 text-black">Portfolio</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((item, index) => (
              <div
                key={index}
                className="group border border-gray-200 rounded-[22px] overflow-hidden bg-white hover:shadow-xl duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-[250px] object-cover group-hover:scale-105 duration-500"
                  />
                </div>

                <div className="p-5 text-left">
                  <h4 className="font-semibold text-lg text-black mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-6">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="border border-black px-6 py-3 rounded-xl mt-8 font-medium hover:bg-black hover:text-white duration-300">
            View All
          </button>
        </div>

        {/* FOOTER */}
        <div className="text-center border-t border-gray-200 pt-12">
          <h4 className="font-semibold text-2xl mb-2 text-black">Your logo.</h4>

          <p className="text-gray-500 mb-6">Let's Stay Connected</p>

          <button className="border border-black px-6 py-3 rounded-xl font-medium hover:bg-black hover:text-white duration-300">
            Contact Me
          </button>

          <p className="text-gray-400 text-sm mt-6">
            © 2024 Sardor. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}