// About Us page content (T071), verbatim from research/page-dumps/about-us.txt (trackier.com, 2026-12-19/20).
// Counter final values from the inventory (§3.5) — the static HTML renders 0 until the counter animates.
import faizan from '../../assets/about/about-faizan01.png?format=avif';
import udit from '../../assets/about/about-udit.png?format=avif';
import mukul from '../../assets/about/about-mukul.png?format=avif';
import abhay from '../../assets/about/about-abhay.avif';
import joinArt from '../../assets/about/about-cta1.png';
import y2016 from '../../assets/about/2016-icon.svg';
import y2017 from '../../assets/about/2017-icon.svg';
import y2018 from '../../assets/about/2018-icon.svg';
import y2019 from '../../assets/about/2019-icon.svg';
import y2021 from '../../assets/about/2021-icon.svg';
import y2022 from '../../assets/about/2022-icon.svg';
import y2023 from '../../assets/about/2023-icon.svg';
import y2024 from '../../assets/about/2024-icon.svg';
import y2025 from '../../assets/about/2025-icon.svg';
import why1 from '../../assets/icons/about-why-1.svg?raw';
import why2 from '../../assets/icons/about-why-2.svg?raw';
import why3 from '../../assets/icons/about-why-3.svg?raw';
import why4 from '../../assets/icons/about-why-4.svg?raw';
import why5 from '../../assets/icons/about-why-5.svg?raw';
import arrowRight from '../../assets/icons/about-arrow-right.svg?raw';

export const ABOUT_TITLE = 'About Trackier | Our Story, Commitment, Journey & Innovation';

export const HERO = {
  lead: 'Shaping the Future of',
  accent: 'Partner Marketing',
  intro: [
    { text: 'Trackier', href: 'https://trackier.com/' },
    ' empowers marketers worldwide with advanced technology and a customer-first approach. We help businesses build impactful campaigns, create exceptional user experiences, and ensure data privacy. Our smart solutions are designed to optimize marketing strategies, enhance efficiency, and foster long-term customer relationships based on trust.',
  ],
};

export const STORY = {
  heading: 'Our Story',
  subheading: 'Bridging the Gap Between Marketers and Customers',
  body: 'Trackier was founded to solve a critical challenge—enabling marketers to accurately measure success and build meaningful customer connections. We believe data is not an obstacle but a powerful tool that helps teams become smarter and more effective.',
  leaders: [
    { name: 'Faizan Ayubi, Co-Founder & CEO', quote: 'At Trackier, data ethics and privacy are at the core of our DNA. We are committed to ensuring that our technology upholds the highest security and compliance standards.', photo: { src: faizan, alt: 'Faizan Ayubi', width: 380, height: 248 } },
    { name: 'Udit Verma, Co-Founder & CMO', quote: 'Understanding the customer is our priority. We focus on their needs rather than competitors’ moves, ensuring we build an AdTech platform that truly delivers.', photo: { src: udit, alt: 'Udit Verma', width: 381, height: 237 } },
    { name: 'Mukul Kaushik, Chief Revenue Officer', quote: 'Trackier is not just about selling software—we are dedicated to enabling affiliate marketing success. Our mission has always been to simplify complex processes for our customers.', photo: { src: mukul, alt: 'Mukul Kaushik', width: 381, height: 239 } },
    { name: 'Abhay Chauhan, Chief Technology Officer', quote: 'At Trackier, technology is built with purpose. We focus on creating systems that are secure, stable, and easy to use, so our customers can scale with confidence.', photo: { src: abhay, alt: 'Abhay Chauhan', width: 374, height: 255 } },
  ],
};

export const NUMBERS = {
  heading: 'Trackier By the Numbers',
  stats: [
    { value: 100, suffix: '+', label: 'Employees' },
    { value: 500, suffix: '+', label: 'Partners' },
    { value: 1500, suffix: '+', label: 'Customers' },
    { value: 10, suffix: ' Billion Clicks', label: 'Processed Daily' },
    { value: 300, suffix: '+', label: 'API Integrations' },
    { value: 20, suffix: '+', label: 'Countries' },
  ],
};

export const CULTURE = {
  heading: 'Growing Better Together',
  subheading: 'We believe in continuous improvement—for our customers, employees, and communities.',
  slides: [
    { title: 'Careers at Trackier', body: 'We foster a culture of innovation and collaboration, where every team member has the opportunity to grow, take on new challenges, and contribute to meaningful projects. We encourage learning and professional development, ensuring that each individual thrives in an environment that values expertise and dedication.' },
    { title: 'Social Responsibility', body: 'We actively engage in initiatives that have a positive impact on the communities around us. Our focus extends beyond business success—we contribute to causes that align with our values, supporting education, sustainability, and social welfare programs.' },
    { title: 'Leadership Summit', body: 'Each year, our leadership team gathers to strategize and strengthen collaboration. The Summit acts as a platform to enhance leadership skills, foster a culture of continuous learning, and reinforce our commitment to teamwork and excellence.' },
  ],
};

export const INNOVATION = {
  heading: 'Our Commitment to Innovation',
  paragraphs: [
    'Trackier is built on the foundation of constant evolution. We anticipate industry shifts and proactively develop solutions that keep our customers ahead of the curve.',
    'We invest in research and development to refine our technology, ensuring it meets the evolving needs of marketers. Our platform is built with adaptability in mind, enabling businesses to customize and scale effortlessly. Our commitment to security, compliance, and performance ensures that our clients can rely on Trackier for consistent results.',
  ],
};

const icon = (src, height = 229) => ({ src, alt: '', width: 229, height });
export const TIMELINE = {
  heading: 'Our Journey: Key Milestones',
  intro: ['From our first customer to becoming a global marketing technology leader,', 'here’s how we’ve evolved over the years.'],
  milestones: [
    { year: '2016', tone: 'pink', title: '2016: The Vision – Trackier is Born', body: 'Three college friends founded Trackier to bridge the gap between marketers and data-driven decision-making, setting the foundation for a cutting-edge partner marketing solution.', icon: icon(y2016) },
    { year: '2017', tone: 'green', title: '2017: The Beginning – Our First Customer', body: 'Trackier’s journey began with our first customer, validating our vision and driving our mission to create solutions that empower marketers with precision and efficiency.', icon: icon(y2017) },
    { year: '2018', tone: 'blue', title: '2018: Taking the Stage – Entering Global Markets', body: 'We participated in AdTech, our first international industry event, expanding our network and establishing Trackier as a trusted name in performance marketing technology.', icon: icon(y2018, 230) },
    { year: '2019', tone: 'pink', title: '2019: The $1M ARR Breakthrough', body: 'Reaching $1M ARR proved our platform’s value, reinforcing our commitment to innovation, growth, and delivering impactful solutions to marketers worldwide.', icon: icon(y2019) },
    { year: '2020-21', tone: 'green', title: '2020-21: Strengthening Our Core – Product Innovation', body: 'We enhanced our platform with new features, automation tools, and smarter tracking, empowering marketers with better insights and improved campaign performance.', icon: icon(y2021, 230) },
    { year: '2022', tone: 'blue', title: '2022: Going Global – Expanding to the US & Singapore', body: 'To support our growing international customer base, we made our first global hire and established entities in the United States and Singapore.', icon: icon(y2022) },
    { year: '2023', tone: 'pink', title: '2023: Building for the Future – Dubai Expansion & Apptrove Launch', body: 'We launched an entity in Dubai and introduced Apptrove, a mobile marketing platform designed to streamline app performance tracking.', icon: icon(y2023, 230) },
    { year: '2024', tone: 'green', title: '2024: Innovation & Growth – Launching Affnook & Scaling to $5.5M ARR', body: 'We launched Affnook, our iGaming platform, and surpassed $5.5M ARR, strengthening our leadership in performance marketing technology.', icon: icon(y2024) },
    { year: '2025', tone: 'blue', title: '2025: Aiming Higher – The Road to $9M ARR', body: 'With a projected $9M ARR, we continue innovating and developing smart solutions that empower marketers worldwide.', icon: icon(y2025, 118) },
  ],
};

export const WHY = {
  heading: 'Why Choose Trackier?',
  points: [
    { text: 'A customer-first approach to innovation and success', icon: why1 },
    { text: 'End-to-end attribution tracking with real-time insights', icon: why2 },
    { text: 'Secure and privacy-compliant infrastructure', icon: why3 },
    { text: 'Seamless API integrations for a connected ecosystem', icon: why4 },
    { text: 'Smart marketing solutions designed for performance', icon: why5 },
  ],
};

export const JOIN = {
  heading: 'Join Us',
  body: 'Be a part of a company that values innovation, customer success, and ethical marketing. Whether you’re looking to grow your career, collaborate with industry leaders, or leverage cutting-edge technology, Trackier is the place for you.',
  cta: { label: 'View Open Roles', href: '/career' },
  arrow: arrowRight,
  art: { src: joinArt, alt: '', width: 473, height: 331 },
};
