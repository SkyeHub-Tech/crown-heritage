import type { ReactElement } from "react";
import type { Metadata } from "next";

import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";
import { RevealSection } from "@/components/motion/RevealSection";
import { PageHero } from "@/components/sections/PageHero";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { CONTACT_PLACEHOLDERS, ENQUIRY_SUBJECT_OPTIONS } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import type { EnquirySubjectValue } from "@/types/enquiry";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Crowned Heritage. For general enquiries from commissioners, professional partners, job seekers and media. We are not yet accepting referrals or placements.",
};

interface ContactPageProps {
  readonly searchParams: Promise<{ subject?: string }>;
}

const resolveDefaultSubject = (rawSubject?: string): EnquirySubjectValue => {
  const matched = ENQUIRY_SUBJECT_OPTIONS.find((item) => item.value === rawSubject);
  return matched ? matched.value : "local-authority";
};

const ContactPage = async ({ searchParams }: ContactPageProps): Promise<ReactElement> => {
  const resolvedParams = await searchParams;
  const defaultSubject = resolveDefaultSubject(resolvedParams.subject);

  return (
    <SectionErrorBoundary>
      <PageHero
        title="Get in touch"
        description="Whether you are a commissioner, a professional partner or thinking of joining our team, we would be glad to talk."
        breadcrumbs={[{ label: "Home", href: ROUTES.HOME }, { label: "Contact" }]}
      />

      <section className="bg-ivory py-12 lg:py-[60px]">
        <div className="container-ch grid items-start gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.5fr)]">
          <RevealSection direction="left" className="space-y-5">
            <div className="rounded-card bg-royal p-7 text-white">
              <dl className="space-y-6">
                <div>
                  <dt className="t-eyebrow !text-gold-light !text-[12px]">Phone</dt>
                  <dd className="mt-2 text-[20px] leading-7">[01234 567890]</dd>
                  <dd className="text-[13px] leading-5">Monday to Friday, 9am to 5pm</dd>
                </div>
                <div>
                  <dt className="t-eyebrow !text-gold-light !text-[12px]">Email</dt>
                  <dd className="mt-2 text-[20px] leading-7 break-words">
                    <a href={`mailto:${CONTACT_PLACEHOLDERS.GENERAL_EMAIL}`} className="hover:underline">
                      {CONTACT_PLACEHOLDERS.GENERAL_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="t-eyebrow !text-gold-light !text-[12px]">Office</dt>
                  <dd className="mt-2 text-[20px] leading-7">
                    [Office or registered address]
                    <br />
                    [Town, Postcode]
                  </dd>
                  <dd className="mt-2 text-[13px] leading-5">This is our office, not a children&apos;s home.</dd>
                </div>
              </dl>
              <div className="mt-6 border-t border-white/20 pt-5">
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Crowned Heritage on LinkedIn (opens in a new tab)"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold text-[13px] font-bold text-white transition-colors hover:bg-white/10"
                >
                  in
                </a>
              </div>
            </div>

            <aside
              aria-labelledby="worried-heading"
              className="rounded-card border border-gold bg-white p-6"
            >
              <h2 id="worried-heading" className="font-serif text-[24px] font-semibold leading-7">
                Worried about a child?
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-charcoal">
                If a child is in immediate danger, call 999. To report a concern, contact the local
                authority children&apos;s services where the child lives, or the NSPCC on 0808 800
                5000.
              </p>
            </aside>
          </RevealSection>

          <RevealSection direction="right">
            <ContactEnquiryForm defaultSubject={defaultSubject} />
          </RevealSection>
        </div>
      </section>

      <section className="border-t border-lavender-border bg-white py-10 lg:py-12">
        <div className="container-ch grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="font-serif text-[22px] font-semibold leading-7">Complaints and compliments</h2>
            <p className="mt-2 text-[14px] leading-6 text-charcoal">
              We welcome feedback. Read our{" "}
              <TransitionLink href={ROUTES.COMPLAINTS} className="text-royal underline underline-offset-2">
                complaints process
              </TransitionLink>{" "}
              to see how we respond.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-[22px] font-semibold leading-7">Media enquiries</h2>
            <p className="mt-2 text-[14px] leading-6 text-charcoal">
              Email {CONTACT_PLACEHOLDERS.PRESS_EMAIL}. We never share information about young people.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-[22px] font-semibold leading-7">Ofsted</h2>
            <p className="mt-2 text-[14px] leading-6 text-charcoal">
              Our registration is in progress. Once registered, our URN and reports will be linked here.
            </p>
          </div>
        </div>
      </section>
    </SectionErrorBoundary>
  );
};

export default ContactPage;
