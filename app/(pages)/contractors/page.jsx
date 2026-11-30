/* /contractors: "Contractor Lead Responder" service page for US remodeling contractors.
   Layout + content: ./ContractorsPage.jsx (edit links in its CONFIG object) · Styles: ./contractors.css
   Uses the shared v3 frame (nav, ⌘K menu, footer) from app/(components)/imtiazz/ui.jsx. */

import ContractorsPage from "./ContractorsPage";

const TITLE = "Lead Response System for Remodeling Contractors | Imtiaz";
const DESCRIPTION =
  "Every lead from your Facebook and Instagram ads gets a reply in under 60 seconds and a link to book your estimate, even while you're on a job. $499 setup + $150/month, set up by Imtiaz.";
const URL = "https://www.imtiazz.me/contractors";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Imtiaz Nayeem Shawon",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  return <ContractorsPage />;
}
