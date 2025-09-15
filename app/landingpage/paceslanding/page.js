import Banner from './sections/Banner';
import Form from './sections/Form';
import PriceTable from './sections/PriceTable';
import Testimonials from './sections/Testimonials';
import Glimpse from './sections/Glimpse';
import Courses from './sections/Courses';
import Offers from './sections/Offers';
import Schedule from './sections/Schedule';
import WhyChoose from './sections/WhyChoose';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Leadform from './sections/Leadform';
import CoursesDetails from './sections/Coursedetails';

export default function PacesLandingPage() {
  return (
    <main className="bg-[#f1faff] text-gray-800">
      <Banner />
      <Form />
      <PriceTable />
      <Glimpse />
      <Courses />
      <Offers />
      <CoursesDetails />
      <Schedule />
      <Leadform />
      <WhyChoose />
      <FAQ />
      <Testimonials />
      <CTA />
    </main>
  );
}
