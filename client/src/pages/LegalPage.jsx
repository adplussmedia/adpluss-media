import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';
  usePageTitle(title, `${title} for AdPluss Media.`);

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 min-h-screen bg-[#050505]">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-[#B9B2C2] hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="eyebrow mb-4">Legal</div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-white mb-8">
          {title}
        </h1>

        <div className="space-y-6 text-[#B9B2C2] text-sm sm:text-base leading-relaxed bg-[#111116] border border-[#302A37] rounded-2xl p-8">
          {isPrivacy ? (
            <>
              <p>
                At <strong className="text-white">AdPluss Media</strong>, we respect your privacy and protect the personal information you share with us when submitting project enquiries or contacting our team.
              </p>
              <h2 className="font-display text-xl font-bold text-white pt-2">Information We Collect</h2>
              <p>
                We collect contact details you voluntarily provide—such as your name, business email, phone/WhatsApp number, company name, website URL, marketing budget, and project requirements—solely to respond to your enquiry and craft relevant proposals.
              </p>
              <h2 className="font-display text-xl font-bold text-white pt-2">How We Use Your Data</h2>
              <p>
                Your information is never sold or rented to third parties. We use it strictly for project communication, strategy consultations, and improving our digital marketing services.
              </p>
              <h2 className="font-display text-xl font-bold text-white pt-2">Contact</h2>
              <p>
                For privacy questions or data removal requests, email us at{' '}
                <a href="mailto:mohitsalvi227@gmail.com" className="text-[#C026FF] hover:underline">
                  mohitsalvi227@gmail.com
                </a>.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to <strong className="text-white">AdPluss Media</strong>. By accessing our website or engaging our digital marketing, creative, or web development services, you agree to the terms outlined below.
              </p>
              <h2 className="font-display text-xl font-bold text-white pt-2">Services &amp; Ad Spend</h2>
              <p>
                Monthly retainer fees cover strategy, campaign setup, creative production, and ongoing optimization. Platform advertising spend (Google Ads, Meta Ads, etc.) is billed directly by the respective ad platforms to the client&apos;s own ad account.
              </p>
              <h2 className="font-display text-xl font-bold text-white pt-2">Intellectual Property</h2>
              <p>
                All approved campaign creatives, websites, and assets delivered under paid engagements belong to the client upon settlement, while AdPluss Media retains the right to showcase completed work in our portfolio unless covered by an NDA.
              </p>
              <h2 className="font-display text-xl font-bold text-white pt-2">Contact</h2>
              <p>
                Questions regarding these terms can be directed to{' '}
                <a href="mailto:mohitsalvi227@gmail.com" className="text-[#C026FF] hover:underline">
                  mohitsalvi227@gmail.com
                </a>.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
