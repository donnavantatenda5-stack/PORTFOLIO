import './globals.css';

export const metadata = {
  title: 'Donnavan Tatenda Chivishe - Aspiring Software Engineer',
  description: 'Portfolio of Donnavan Tatenda Chivishe, an aspiring software engineer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
