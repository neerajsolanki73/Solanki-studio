import PageHeader from '@/components/common/PageHeader'
import { site } from '@/data/site'
import { useSeo } from '@/hooks/useSeo'

const sendsForms = Boolean(import.meta.env.VITE_FORM_ENDPOINT)

function LegalPage({ title, accent, description, sections }) {
  useSeo({ title: `${title} ${accent}`, description })
  return (
    <>
      <PageHeader compact title={title} accent={accent} />
      <div className="shell py-16 md:py-24">
        <div className="max-w-[46rem]">
          <p className="rounded-lg border border-bronze/50 bg-sand px-5 py-4">This website is for demo purposes only. The projects, people, reviews and text on it are samples.</p>
          {sections.map(([heading, text]) => (
            <section key={heading} className="mt-10">
              <h2 className="display-md">{heading}</h2>
              <p className="mt-3 text-ash">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

export const Privacy = () => (
  <LegalPage
    title="Privacy"
    accent="Policy"
    description="How this demonstration website handles the information you enter."
    sections={[
      ['What you enter', 'The booking, contact, newsletter and account forms ask for details such as your name, email address, phone number and project information.'],
      ['Where it is kept', `In this demonstration, everything you enter is stored in the browser you are using. ${sendsForms ? 'Bookings and inquiries are also sent to the studio.' : 'It is not sent to a server.'} Clearing your browser data removes the copy in your browser.`],
      ['Cookies and tracking', 'The site sets no advertising or analytics cookies. It remembers your theme, your demo login and the data above in local storage.'],
      ['Links to other services', 'WhatsApp, Google Maps and social media links open those services, which follow their own privacy rules.'],
      ['Questions', `Write to ${site.email}.`],
    ]}
  />
)

export const Terms = () => (
  <LegalPage
    title="Terms of"
    accent="Service"
    description="Terms for using this demonstration website."
    sections={[
      ['About this site', 'SOLANKI Studio is a demonstration brand. The projects, people, reviews and figures shown are samples.'],
      ['Estimates', 'The budget calculator gives an approximate range. It is not an offer or a quotation.'],
      ['Consultation requests', 'A request is not an appointment until the studio confirms it. You can follow its status in the client portal when you are logged in.'],
      ['Accounts', 'Demo accounts exist only in your browser. Do not use a password that you use elsewhere.'],
      ['Photography', 'Photos come from Unsplash and are used under the Unsplash License.'],
    ]}
  />
)
