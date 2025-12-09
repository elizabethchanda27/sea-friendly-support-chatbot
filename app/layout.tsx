import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MyChart Support - Southeast Asian Community',
  description: 'Healthcare support chatbot designed for the Southeast Asian community',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
