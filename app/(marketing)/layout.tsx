import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CalendlyPopup from '@/components/features/CalendlyPopup';
import WhatsAppButton from '@/components/features/WhatsAppButton';
import BackToTopButton from '@/components/features/BackToTopButton';
import ContactModalProvider from '@/components/features/ContactModalProvider';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ContactModalProvider>
      <Navbar />
      {/* Offset for fixed navbar */}
      <main id="main" className="flex-1 pt-[72px]">
        {children}
      </main>
      <Footer />
      <CalendlyPopup />
      <WhatsAppButton />
      <BackToTopButton />
    </ContactModalProvider>
  );
}
