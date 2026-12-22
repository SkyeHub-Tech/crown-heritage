"use client";

import type { ReactElement } from "react";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { FormField } from "@/components/ui/FormField";
import { HeritageButton } from "@/components/ui/HeritageButton";
import { useSubmitEnquiry } from "@/hooks/use-submit-enquiry";
import { ENQUIRY_SUBJECT_OPTIONS } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { enquiryFormSchema } from "@/schemas/enquiry-schema";
import { TransitionLink } from "@/components/ui/TransitionLink";
import type { ContactEnquiryFormProps } from "@/types/components";
import type { EnquiryFormData } from "@/types/enquiry";
import { extractUserFriendlyError } from "@/utils/error-utils";

export const ContactEnquiryForm = ({
  defaultSubject = "local-authority",
}: ContactEnquiryFormProps): ReactElement => {
  const submitEnquiryMutation = useSubmitEnquiry();

  const emptyValues = {
    fullName: "",
    email: "",
    phone: "",
    organisation: "",
    subject: defaultSubject,
    message: "",
    consent: undefined,
  } as unknown as EnquiryFormData;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: emptyValues,
  });

  // Static export: read ?subject= on the client instead of server searchParams.
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("subject");
    const match = ENQUIRY_SUBJECT_OPTIONS.find((item) => item.value === raw);
    if (match) setValue("subject", match.value);
  }, [setValue]);

  const selectedSubject = useWatch({ control, name: "subject" });

  const onValidSubmit = async (data: EnquiryFormData): Promise<void> => {
    try {
      await submitEnquiryMutation.mutateAsync(data);
      reset(emptyValues);
    } catch (submissionError: unknown) {
      console.warn("Enquiry submission handled error:", extractUserFriendlyError(submissionError));
    }
  };

  const fieldState = (name: keyof EnquiryFormData): string =>
    errors[name] ? "field-error" : "";

  return (
    <div id="enquiry-form" className="rounded-band border border-lavender-border bg-white p-6 sm:p-8">
      <h2 className="font-serif text-[34px] font-semibold leading-[40px]">Send us a message</h2>

      <p
        role="note"
        className="mt-5 rounded-[10px] bg-lavender px-4 py-3 text-[14px] leading-5 text-charcoal"
      >
        This form is for general enquiries only. We are not yet able to accept referrals or
        placement requests.
      </p>

      {submitEnquiryMutation.isSuccess && submitEnquiryMutation.data ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-start gap-3 rounded-[10px] border border-royal bg-lavender-soft p-4 text-plum"
        >
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
          <div className="text-[15px] leading-6">
            <p className="font-bold">Thank you. Your message has been sent.</p>
            <p>{submitEnquiryMutation.data.message}</p>
            <p className="mt-1 text-[13px] text-charcoal-subtle">
              Reference: {submitEnquiryMutation.data.referenceId}
            </p>
          </div>
        </div>
      ) : null}

      {submitEnquiryMutation.isError ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-[10px] border border-danger p-4 text-danger"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-[15px] leading-6">{extractUserFriendlyError(submitEnquiryMutation.error)}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onValidSubmit)} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
        <FormField id="enquiry-fullName" label="Full name" error={errors.fullName?.message}>
          <input
            id="enquiry-fullName"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "enquiry-fullName-error" : undefined}
            className={`field ${fieldState("fullName")}`}
            {...register("fullName")}
          />
        </FormField>

        <FormField id="enquiry-email" label="Email" error={errors.email?.message}>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={`field ${fieldState("email")}`}
            {...register("email")}
          />
        </FormField>

        <FormField id="enquiry-phone" label="Phone" optional error={errors.phone?.message}>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            className={`field ${fieldState("phone")}`}
            {...register("phone")}
          />
        </FormField>

        <FormField id="enquiry-organisation" label="Organisation" optional error={errors.organisation?.message}>
          <input
            id="enquiry-organisation"
            type="text"
            autoComplete="organization"
            className={`field ${fieldState("organisation")}`}
            {...register("organisation")}
          />
        </FormField>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-[14px] font-bold leading-5 text-plum">
            I am getting in touch as
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {ENQUIRY_SUBJECT_OPTIONS.map((option) => {
              const isSelected = selectedSubject === option.value;
              return (
                <label
                  key={option.value}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-royal px-5 text-[15px] font-bold transition-colors focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-gold ${
                    isSelected ? "bg-royal text-white" : "bg-white text-royal hover:bg-lavender"
                  }`}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="sr-only"
                    {...register("subject")}
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
          {errors.subject ? (
            <p role="alert" className="mt-1.5 text-[13px] font-semibold text-danger">
              {errors.subject.message}
            </p>
          ) : null}
        </fieldset>

        <FormField
          id="enquiry-message"
          label="Message"
          error={errors.message?.message}
          hint="Please do not include personal details about any child."
          className="sm:col-span-2"
        >
          <textarea
            id="enquiry-message"
            rows={5}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            className={`field !h-auto min-h-[140px] py-3 ${fieldState("message")}`}
            {...register("message")}
          />
        </FormField>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-consent"
            className="flex cursor-pointer items-start gap-3 text-[14px] leading-5 text-charcoal"
          >
            <input
              id="enquiry-consent"
              type="checkbox"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "enquiry-consent-error" : undefined}
              className={`mt-0.5 h-5 w-5 shrink-0 rounded border-lavender-grey accent-royal ${
                errors.consent ? "outline outline-2 outline-danger" : ""
              }`}
              {...register("consent")}
            />
            <span>
              I agree to Crowned Heritage using these details to reply to my enquiry, as set out in
              the{" "}
              <TransitionLink href={ROUTES.PRIVACY_POLICY} className="text-royal underline underline-offset-2">
                privacy policy
              </TransitionLink>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id="enquiry-consent-error" role="alert" className="mt-1.5 text-[13px] font-semibold text-danger">
              {errors.consent.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <HeritageButton type="submit" variant="gold" disabled={submitEnquiryMutation.isPending}>
            {submitEnquiryMutation.isPending ? "Sending..." : "Send message"}
          </HeritageButton>
        </div>
      </form>
    </div>
  );
};
