// achievements data
const achievements = [
  { id: 1, end: 100, text: "Top Recruiters" },
  { id: 2, end: 7000, text: "Alumni" },
  { id: 3, end: 100, text: "Faculties" },
  { id: 4, end: 50, text: "Wide Range Courses" },
  { id: 5, end: 3000, text: "Students" },
];

// images data
const slider = [
  {
    id: 1,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750775642/dbp_arndki.png",
    alt: "Slide 1",
  },
  {
    id: 2,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750772883/slid3_duj3iv.jpg",
    alt: "Slide 2",
  },
  {
    id: 3,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750775629/dnt_tyfgem.jpg",
    alt: "Slide 3",
  },
  {
    id: 4,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750772880/slid4_hnfytg.jpg",
    alt: "Slide 4",
  },
  {
    id: 5,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750772880/slid5_zqhlwz.jpg",
    alt: "Slide 5",
  },
  {
    id: 6,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750772874/slid2_ebvrqw.jpg",
    alt: "Slide 6",
  },
  {
    id: 7,
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750772870/slid1_ifcegc.jpg",
    alt: "Slide 7",
  },
];

// keyfeature
const keyFeature = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780791/10008_xrlo7n.png",
    name: "APPLY ONLINE",
    desc: "Admission are open for all Courses, and also you can download the admission form and view information about eligibility and how to apply.",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780791/10006_ex5wkl.png",
    name: "FLEXIBLE LEARNING",
    desc: "Visit anytime within working hours to know more about us, Courses available, admission, how to apply or any other query about anything.",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780791/10008_xrlo7n.png",
    name: "COURSES",
    desc: "The main aim of undergraduate education at Sikkim Professional University is to enable students to face the challenge taking place in.",
  },
];
// recognition data
const recognitions = [
  {
    id: 1,
    text: "Skill India",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750778537/skill_india_qf87of.jpg",
    alt: "SI",
  },
  {
    id: 2,
    text: "International Accreditation Forum",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750778528/IAF_ofpoqn.jpg",
    alt: "IAF",
  },
  {
    id: 3,
    text: "Micro, Small & Medium Enterprises",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750778526/msme_qg9ng0.png",
    alt: "MSME",
  },
  {
    id: 4,
    text: "National Skill Development Corporation",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750778526/NSDC_xvdjth.jpg",
    alt: "NSDC",
  },
  {
    id: 5,
    text: "International Organization for Standardization",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750778524/iso_y9eigu.jpg",
    alt: "ISO",
  },
];
// reasons data
const reasons = [
  {
    id: 1,
    title: "Focus on Graduate Employability",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780115/10035_wkypdc.png",
    alt: "Focus on Graduate Employability",
    description:
      "At RISE, fire and safety education is integral to our mission of fostering professional excellence. Our programs equip students with essential skills in fire prevention emergency response, and safety management",
  },
  {
    id: 2,
    title: "Quality Education",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780113/10034_phdj9r.png",
    alt: "Quality Education",
    description:
      "RISE’s faculty, composed of seasoned professionals, guides students in mastering fire and safety techniques. Hands-on training, including fire drills and simulations, ensures practical readiness.Students gain expertise in fire risk assessment, ",
  },
  {
    id: 3,
    title: "Running Historical Sites",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780110/10032_dvypzi.png",
    alt: "Running Historical Sites",
    description:
      "On campus, RISE prioritizes safety through rigorous protocols, including regular fire drills, modern fire detection systems, and awareness campaigns. This commitment ensures a secure learning environment for all.",
  },
  {
    id: 4,
    title: "Empowering Every Learner",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780112/10033_e5uwzb.png",
    alt: "Empowering Every Learner",

    description:
      "At RISE, we go beyond technical training—we provide a chance to experience a diverse, inclusive learning community where individuals from all walks of life come together to grow, collaborate, and thrive.Our programs are thoughtfully designed to align with our vision of shaping leaders who can excel in high-stakes,",
  },
  {
    id: 5,
    title: "Programs and Extracurricular Activities",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780109/10031_bti3ws.png",
    alt: "Programs and Extracurricular Activities",
    description:
      "RISE's evolving curriculum and global outlook prepare students to innovate and lead in the field of fire and safety, OBD (on board diagnostics), Automobile engine technician and jewelry designing, making a lasting impact in their careers. RISE's  programs align with our vision to shape leaders who excel in environments",
  },
  {
    id: 6,
    title: "Multidisciplinary Study",
    src: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750780109/10030_ngwze7.png",
    alt: "Multidisciplinary Study",
    description:
      "contributing to safer workplaces and communities. By blending academic rigor with practical application, RISE empowers students to become confident safety professionals ready to meet global demands.From foundational courses to specialized, industry-ready training, RISE is committed to uplifting students of every background,",
  },
];
// testimonials data
const testimonials = [
  {
    id: 1,
    text: "The Safety Academy has been instrumental in shaping my professional journey. The HSE training I received was not just theoretical but rooted in real-world applications, thanks to the faculty comprising seasoned industry experts. Their emphasis on practical scenarios prepared me to respond confidently on the job. I'm now placed in a reputed company, and I credit this transformation entirely to the Academy.",
    name: "Md. Abrar",
    post: "Safety Officer",
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750776712/t4_mxcrhj.jpg",
    alt: "tm1",
  },
  {
    id: 2,
    text: "When I enrolled at The Safety Academy, I expected a typical classroom experience. What I got was a deep, engaging dive into safety management from professionals who’ve actually worked in the field. The content was structured, insightful, and aligned with current industrial practices. Their placement support was genuine, and I am now working in a dynamic industrial environment that matches my aspirations.",
    name: "Md. Shadab Ansari ",
    post: "Safety Officer",
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750776712/t3_o7855a.jpg",
    alt: "tm2",
  },
  {
    id: 3,
    text: "Learning at The Safety Academy was a game-changer. The way industrial experts explained complex HSE concepts made everything feel achievable. What stood out most was their commitment to our career growth—right from equipping us with relevant knowledge to helping us step into our first safety roles. I'm proud to say I found my placement through their robust network.",
    name: "Tausif Ahmad",
    post: "Safety Officer",
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750776711/t6_sw1ank.jpg",
    alt: "tm3",
  },
  {
    id: 4,
    text: "The Safety Academy delivered far beyond my expectations. The course content was detailed, up-to-date, and taught with clarity by industry professionals who brought real-life challenges into every discussion. The placement cell was equally effective—they ensured my resume reached the right places, and I now serve as a Safety Officer in a reputed industrial setup.",
    name: "Md. Dilshad",
    post: "Safety Officer",
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750776709/t1_qb6z1w.jpg",
    alt: "tm5",
  },
  {
    id: 5,
    text: "From the first day, it was evident that The Safety Academy is driven by a mission to create industry-ready professionals. Every module we studied was crafted with care, reflecting deep industry insights and best practices. The expert trainers helped bridge the gap between classroom learning and fieldwork. With their support, I secured a position in the industry and feel confident in my role.",
    name: "Md. Nadeem ",
    post: "Safety Officer",
    img: "https://res.cloudinary.com/dm9fynfdh/image/upload/v1750776708/t2_xqkkkj.jpg",
    alt: "tm6",
  },
];

export {
  testimonials,
  achievements,
  slider,
  recognitions,
  reasons,
  keyFeature,
};
