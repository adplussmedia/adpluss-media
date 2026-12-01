import InquiryForm from '../components/InquiryForm';
import usePageTitle from '../hooks/usePageTitle';

export default function Contact() {
  usePageTitle(
    'Contact',
    'Start a project with AdPluss Media — Google Ads, Meta Ads, SEO, Social Media Marketing, Creative & Reels, and Web Development.'
  );

  return (
    <div className="pt-[77px] bg-[#050505] text-white min-h-screen">
      <InquiryForm sectionId="contact-form" />
    </div>
  );
}
