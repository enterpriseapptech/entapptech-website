/**
 * ============================================================================
 *  ENTAPP TECH — WEBSITE CONTENT FILE
 * ============================================================================
 *  This is the ONLY file you need to edit to change the text, links, contact
 *  details, images, services, products and team members on the website.
 *
 *  HOW TO EDIT
 *  -----------
 *  - Change the text that is inside the "quotes".
 *  - To add a new item, copy a whole { ... } block, paste it below the last
 *    one, and change the values. Keep the comma between items.
 *  - To remove an item, delete its whole { ... } block (including the comma).
 *  - Images/logo are written as a path, e.g. "/images/feature-1.png".
 *
 *  WHAT NOT TO TOUCH
 *  -----------------
 *  - Do not remove the curly braces { } or the commas between items.
 *  - Do not remove the "export const" names.
 *  - Text must stay inside "double quotes" (or `back ticks` for long text).
 *
 *  (This file is a temporary stand-in while the Sanity CMS is being fixed.)
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// 1. BRAND / GENERAL
// ---------------------------------------------------------------------------
export const siteInfo = {
  name: "ENTAPP TECH",
  // Short sentence shown under the main headline and in search results.
  tagline: "Transforming businesses through tailored software solutions.",
  logo: "/icons/Logo.svg",
  copyright: "Copyright © 2025 All Rights Reserved",
};

// ---------------------------------------------------------------------------
// 2. TOP BAR (the thin strip above the menu)
// ---------------------------------------------------------------------------
export const headerBannerContent = {
  hours: "Mon - Sat 9:00 - 18:00",
  phone: "+1 (615) 282-1515",
  appointmentButtonText: "Fix an appointment",
  // Supported platforms: "twitter", "facebook", "linkedin"
  socialLinks: [
    { platform: "twitter", url: "https://twitter.com" },
    {
      platform: "facebook",
      url: "https://www.facebook.com/people/Enterprise-App-Technology-LLC/61573028886140/",
    },
    {
      platform: "linkedin",
      url: "https://linkedin.com/company/enterprise-app-technology-inc",
    },
  ],
};

// ---------------------------------------------------------------------------
// 3. NAVIGATION MENU
// ---------------------------------------------------------------------------
export const menuItems = [
  { name: "About Us", href: "/about-us" },
  { name: "Company", href: "/company" },
  { name: "Product", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

// Button shown at the bottom of the mobile menu.
export const mobileMenuButtonText = "DISCOVER MORE";

// ---------------------------------------------------------------------------
// 4. CONTACT DETAILS (shown in the footer and used for the map/phone/email)
// ---------------------------------------------------------------------------
export const contactDetails = {
  addressLine: "2805 Foster Avenue, Suite 204",
  city: "Nashville",
  state: "TN",
  zipCode: "37210",
  googleMapsUrl:
    "https://maps.google.com/?q=2805+Foster+Avenue+Suite+204+Nashville+TN+37210",
  phone: "+1 (615) 282-1515",
  email: "support@entapptech.com",
  // Supported platforms: "linkedin", "twitter", "facebook", "instagram", "github", "youtube"
  socialLinks: [
    {
      platform: "linkedin",
      url: "https://linkedin.com/company/enterprise-app-technology-inc",
    },
    {
      platform: "facebook",
      url: "https://www.facebook.com/people/Enterprise-App-Technology-LLC/61573028886140/",
    },
    { platform: "twitter", url: "https://twitter.com" },
  ],
};

// ---------------------------------------------------------------------------
// 5. CALL-TO-ACTION BANNER (blue strip repeated on most pages)
// ---------------------------------------------------------------------------
export const ctaBanner = {
  heading: "Empowering Businesses with Custom Software Solutions for Success",
  buttonText: "get in touch",
};

// ---------------------------------------------------------------------------
// 6. PAGE TITLES (browser tab / search engine titles)
// ---------------------------------------------------------------------------
export const seoContent = {
  home: {
    title: "ENTAPP TECH",
    description: "Transforming businesses through tailored software solutions.",
    shareImage: "https://i.ibb.co/FDKV2gG/Hero-Section-2.png",
  },
  about: { title: "ENTAPP TECH | About" },
  company: { title: "ENTAPP TECH | Company" },
  products: { title: "ENTAPP TECH | Product" },
  contact: { title: "ENTAPP TECH | Contact" },
};

// ---------------------------------------------------------------------------
// 7. HOME PAGE — HERO (very top banner)
// ---------------------------------------------------------------------------
export const heroContent = {
  headlineDesktop: "Innovating Business, Simplifying Complexity.",
  headlineMobile: "Business, Simplifying Complexity.",
  subheadline: "Transforming businesses through tailored software solutions.",
  primaryButton: { label: "learn more", href: "#" },
  secondaryButton: { label: "contact us", href: "/contact" },
};

// ---------------------------------------------------------------------------
// 8. SHARED PARAGRAPH — "About our company" text
//    (Used in the About section on the home page AND on the About page.)
// ---------------------------------------------------------------------------
export const aboutIntroText =
  "At EntApp, we are dedicated to transforming businesses through innovative, custom software solutions. We specialize in simplifying the complexities of event management by providing seamless, user-friendly platforms for event hall bookings. Our mission is to streamline the event planning process and enhance customer experiences, helping businesses succeed with tailored solutions that fit their unique needs.";

// ---------------------------------------------------------------------------
// 9. HOME PAGE — "About us" SECTION
// ---------------------------------------------------------------------------
export const homeAboutSection = {
  sectionTitle: "About us",
  headingMobile: "Discover Our Passion for Innovation",
  headingDesktop: "Driving Tomorrow's Solutions, Today",
  description: aboutIntroText,
  linkText: "Learn more about us",
  image: "/images/vision-1.png",
};

// ---------------------------------------------------------------------------
// 10. STATS (the numbers strip)
// ---------------------------------------------------------------------------
export const statsData = [
  { value: "5+", label: "Years Experience" },
  { value: "12", label: "Certifications" },
  { value: "324", label: "Happy Customers" },
];

// ---------------------------------------------------------------------------
// 11. "WHAT WE DO" SECTION (services) — home page + company page
// ---------------------------------------------------------------------------
export const whatWeDoSection = {
  sectionTitle: "What We Do",
  heading: "Solutions That Drive Success",
  description:
    "We specialize in workflow automation, data management systems, cloud platforms, and mobile apps. Our solutions simplify complexity and empower your business to thrive in a competitive landscape.",
  services: [
    {
      icon: "/icons/carbon_load-balancer-application.svg",
      title: "Workflow Automation",
      description: "Streamline operations with tailored automation solutions.",
    },
    {
      icon: "/icons/icon-park-outline_data-display.svg",
      title: "Data Management Systems",
      description: "Design robust platforms for efficient data handling.",
    },
    {
      icon: "/icons/lucide_monitor-dot.svg",
      title: "User Interfaces",
      description:
        "Create intuitive and user-friendly application interfaces.",
    },
    {
      icon: "/icons/mdi_cloud-sync-outline.svg",
      title: "Cloud-Based Platforms",
      description: "Develop scalable cloud solutions for modern businesses.",
    },
    {
      icon: "/icons/carbon_application-mobile.svg",
      title: "Mobile Applications",
      description: "Build custom mobile apps to meet on-the-go needs.",
    },
    {
      icon: "/icons/mdi_application-brackets-outline.svg",
      title: "Integrated Software Systems",
      description:
        "Deliver seamless software integration for enhanced productivity.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 12. HOME PAGE — "WHY CHOOSE US?" SECTION
// ---------------------------------------------------------------------------
export const whyChooseUsSection = {
  sectionTitle: "WHY CHOOSE US?",
  heading: "Why We’re Your Perfect Partner",
  description:
    "Our dedication to innovation, personalized solutions, and agile development sets us apart. We deliver transformative results tailored to your business needs, ensuring seamless success and growth.",
  features: [
    {
      id: 1,
      title: "Innovation",
      description:
        "We craft transformative solutions that redefine enterprise technology, enabling businesses to stay ahead in a competitive world by harnessing the latest advancements and trends.",
      image: "/images/feature-1.png",
      icon: "/icons/Innovation.svg",
    },
    {
      id: 2,
      title: "Client-Centric Approach",
      description:
        "Our priority is understanding your unique challenges and delivering tailored solutions that align with your goals, ensuring your satisfaction and success.",
      image: "/images/feature-2.png",
      icon: "/icons/solar_user-hands-outline.svg",
    },
    {
      id: 3,
      title: "Agile Development",
      description:
        "We adopt adaptive methodologies that emphasize collaboration, flexibility, and rapid delivery to ensure high-quality results that meet evolving needs effectively.",
      image: "/images/feature-3.png",
      icon: "/icons/Agile.svg",
    },
  ],
};

// ---------------------------------------------------------------------------
// 13. HOME PAGE — "Trusted for Cutting-Edge ICT Solutions" BAND
// ---------------------------------------------------------------------------
export const ictSolutionsSection = {
  heading: "Trusted for Cutting-Edge ICT Solutions",
  description:
    "From enterprise IT infrastructure to seamless event hall booking systems, our solutions are designed to drive innovation and efficiency. Empower your business with technology that works for you.",
  buttonText: "Discover Our ICT Solutions",
  imageDesktop: "/images/Frame-image.png",
  imageMobile: "/images/a-man.png",
};

// ---------------------------------------------------------------------------
// 14. "OUR PRODUCTS" SECTION — home page + products page
// ---------------------------------------------------------------------------
export const productsSection = {
  sectionTitle: "Our Products",
  heading: "Our Innovative Product Solutions",
  description:
    "Explore a range of tailored enterprise solutions designed to optimize workflows, manage data efficiently, and enhance productivity. From mobile applications to robust cloud platforms, our products drive modern businesses toward success.",
  products: [
    {
      id: 1,
      title: "Workflow Automation",
      description:
        "Simplify and enhance your business operations with custom automation solutions tailored to your workflow.",
      image: "/images/ai.png",
    },
    {
      id: 2,
      title: "Data Management Systems",
      description:
        "Empower your organization with secure, efficient platforms for managing and leveraging data effectively.",
      image: "/images/data-m.png",
    },
    {
      id: 3,
      title: "Integrated Software Systems",
      description:
        "Achieve seamless connectivity across tools with innovative software integration for optimal productivity.",
      image: "/images/Integrated-image-1.png",
    },
    {
      id: 4,
      title: "Advanced Analytics Solutions",
      description:
        "Gain actionable insights and drive smarter decisions with our tailored analytics and reporting tools.",
      image: "/images/advanced-solution.png",
    },
  ],
};

// ---------------------------------------------------------------------------
// 15. HOME PAGE — "OUR TEAM" SECTION
//    `image` is optional. If you leave it out, a placeholder image is used.
// ---------------------------------------------------------------------------
export const teamSection = {
  sectionTitle: "Our Team",
  heading: "Our Team Members",
  members: [
    {
      id: 1,
      name: "Isaac Adejo Onekutu",
      role: "DevOps, Cloud & AI Engineer",
      image: "/images/team-images/dev-ops.jpg",
      description:
        "Isaac A. Onekutu is a skilled DevOps Engineer with a strong background in automating CI/CD pipelines, containerization, and Infrastructure as Code (IaC) across cloud environments. He is proficient in scripting, Linux administration, and using monitoring tools to enhance system reliability.\nIsaac has held key roles at Enterprise Application Tech LLC, Harmonia Holdings Group LLC (IRS project), and Dominion System Inc., where he led critical infrastructure projects, including cloud migrations and AWS automation that significantly reduced deployment failures.\nHe holds a Master of Science in Applied Artificial Intelligence from Lipscomb University, a Graduate Certificate in DevOps & Cloud Engineering from Purdue University, Master of Science in Human Resources Leadership from Middle Tennessee State University, and an MBA from the University of Calabar—combining technical expertise with strong leadership and strategic insight.",
    },
    {
      id: 2,
      name: "Mrs. Grace Unekwu Onekutu",
      role: "Vice President Operations",
      description:
        "Grace Unekwu Onekutu brings extensive operational excellence and strategic leadership to her role as Vice President of Operations. With a background in business administration and process optimization, she oversees the company's day-to-day operations, ensuring seamless project delivery and client satisfaction.\nHer expertise includes resource management, operational efficiency, and quality assurance processes. Grace plays a pivotal role in scaling operations while maintaining the high standards of service delivery that Enterprise Application Tech LLC is known for.\nShe holds advanced degrees in Business Administration and has over a decade of experience in operational leadership across various industries, making her instrumental in driving the company's growth and maintaining operational excellence.",
    },
    {
      id: 3,
      name: "Barrister Maji",
      role: "Legal Adviser",
      description:
        "Barrister Maji serves as the primary legal counsel for Enterprise Application Tech LLC, providing comprehensive legal guidance on corporate matters, intellectual property, contracts, and regulatory compliance. With extensive experience in technology law and corporate governance, he ensures the company operates within legal frameworks while protecting its intellectual assets.\nHis expertise spans software licensing agreements, data protection regulations, corporate structuring, and compliance standards across multiple jurisdictions. Barrister Maji's strategic legal counsel has been instrumental in navigating complex contractual agreements and mitigating legal risks.\nHe holds a Law degree from a prestigious Nigerian university and is called to the Nigerian Bar, with additional certifications in Intellectual Property Law and Technology Contracts.",
    },
    {
      id: 4,
      name: "Joshua Obaje",
      role: "Sr. Full Stack Developer - (Remote)",
      image: "/images/team-images/joshua-obaje.jpg",
      description:
        "Joshua Obaje is a seasoned Full Stack Developer with expertise in building scalable web applications using modern technologies. His proficiency spans both frontend and backend development, with strong skills in React, Node.js, Python, and cloud platforms.\nJoshua has contributed to numerous enterprise-level projects, developing robust APIs, implementing responsive user interfaces, and optimizing database performance. His remote work expertise demonstrates exceptional communication skills and self-discipline, making him a valuable asset to distributed teams.\nHe holds a Bachelor's degree in Computer Science and has completed multiple certifications in cloud technologies and full-stack development. Joshua's ability to understand client requirements and translate them into technical solutions makes him an integral part of our development team.",
    },
    {
      id: 5,
      name: "Emmanuel Kachikwu",
      role: "UX Engineer",
      description:
        "Emmanuel Kachikwu specializes in creating intuitive and engaging user experiences that bridge the gap between design and development. As a UX Engineer, he combines user research, interaction design, and frontend development skills to build products that are both beautiful and functional.\nHis expertise includes user interface design, prototyping, usability testing, and implementing design systems. Emmanuel has worked on various projects ranging from enterprise applications to consumer-facing mobile apps, always focusing on user-centered design principles.\nHe holds a degree in Human-Computer Interaction and has completed professional certifications in UX Design and Frontend Development. Emmanuel's unique ability to understand user needs and translate them into seamless digital experiences significantly enhances our product quality.",
    },
    {
      id: 6,
      name: "Virtue",
      role: "Backend Developer",
      description:
        "Virtue is a dedicated Backend Developer with strong expertise in server-side development, database design, and API architecture. Specializing in building scalable and secure backend systems, he ensures our applications perform reliably under various load conditions.\nHis technical skills include proficiency in Node.js, Python, SQL and NoSQL databases, RESTful API design, and cloud infrastructure. Virtue has experience implementing authentication systems, optimizing database queries, and integrating third-party services.\nWith a Bachelor's degree in Software Engineering and multiple backend development certifications, Virtue brings robust problem-solving skills and attention to detail to every project. His commitment to writing clean, maintainable code makes him an essential member of our technical team.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 16. PAGE HERO TITLES (the big title at the top of inner pages)
// ---------------------------------------------------------------------------
export const pageHeroContent = {
  about: "ABOUT US",
  company: "Company",
  products: "OUR Products",
  contact: "CONTACT US",
};

// ---------------------------------------------------------------------------
// 17. ABOUT PAGE — intro, mission and vision
// ---------------------------------------------------------------------------
export const aboutPageContent = {
  intro: {
    heading: "Where Innovation Meets Simplicity",
    description: aboutIntroText,
    highlight: "Building Tomorrow’s Businesses with Custom Software Solutions",
    image: "/images/vision-1.png",
  },
  image: "/images/team-about.png",
  mission: {
    heading: "Mission",
    description:
      "Our mission is to design and deliver innovative software solutions that empower business to thrive. We are committed to combining expertise, creativity and collaboration to transform challenges, opportunities, ensuring technology is not just accessible but impactful.",
  },
  vision: {
    heading: "Vision",
    description:
      "We aspire to create a world where businesses of all sizes can harness technology effortlessly. By delivering custom, user-focused software. We simplified complexity, fuel innovation and unlock sustainable growth.",
  },
};

// ---------------------------------------------------------------------------
// 18. COMPANY PAGE — "WHO WE ARE" SECTION
// ---------------------------------------------------------------------------
export const companyPageContent = {
  whoWeAre: {
    sectionTitle: "WHO WE ARE",
    heading: "Meet the Team Behind the Innovation",
    description:
      "At the heart of Enterprise Application Tech LLC is a dedicated team of experts committed to crafting innovative solutions. With diverse skills and a shared vision, we collaborate to transform complex challenges into impactful software solutions that drive growth and success.",
  },
};

// ---------------------------------------------------------------------------
// 19. "GET IN TOUCH" SECTION (home page + contact page) and the form
// ---------------------------------------------------------------------------
export const getInTouchContent = {
  heading: "Stay Connected with us",
  description:
    "At Enterprise Application Tech LLC, our strength lies in a passionate team of experts dedicated to innovation. Bringing together divers skills and a unified vision, we turn complex challenges into powerful software solutions that fuel growth and lasting success.",
  image: "/images/contact.png",
  formKicker: "Still have questions?",
  formHeading: "Get in touch",
  form: {
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    emailLabel: "Email",
    emailPlaceholder: "Enter your email",
    phoneLabel: "Phone Number",
    phonePlaceholder: "Enter your phone number",
    messageLabel: "Your Message",
    messagePlaceholder: "Enter a message...",
    submitButtonText: "Message Us",
    successMessage:
      "Your details have been submitted. We will get back to you shortly.",
    errorMessage:
      "An error occurred while submitting your details. Please try again.",
  },
};
