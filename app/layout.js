import "./globals.css";

export const metadata = {
  title: "Listya Widyasari | QA Automation Engineer",
  description:
    "Professional portfolio for Listya Widyasari, a QA Automation Engineer specializing in Playwright, CI/CD, and API testing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body data-testid="root-body">{children}</body>
    </html>
  );
}
