import { LandingContent } from '@/components/LandingContent';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dream Lane Properties LLC — Live the Dream. Own Dubai.',
  description:
    'Luxury homes, smart investments, and lifestyle living in Dubai.',
};

// Accept any slug so this template can be reused for other premium real estate leads
export function generateStaticParams() {
  return [];
}

export default function LandingPage({ params }: { params: { slug: string } }) {
  return <LandingContent />;
}
