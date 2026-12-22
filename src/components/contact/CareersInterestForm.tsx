"use client";

import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { FormField } from "@/components/ui/FormField";
import { HeritageButton } from "@/components/ui/HeritageButton";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { useSubmitEnquiry } from "@/hooks/use-submit-enquiry";
import { ROUTES } from "@/lib/routes";
import type { CareerRoleItem } from "@/types/content";
import { extractUserFriendlyError } from "@/utils/error-utils";

const interestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  roleId: z.string().min(1, "Please choose a role."),
  experience: z.string().trim().max(1500, "Please keep this to 1,500 characters.").optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please tick the box so we can store your details." }),
  }),
});

type InterestFormData = z.infer<typeof interestSchema>;

interface CareersInterestFormProps {
  readonly roles: readonly CareerRoleItem[];
}

export const CareersInterestForm = ({
  roles,
}: CareersInterestFormProps): ReactElement => {
  const mutation = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);
  const initialRole = roles[0].id;

  const emptyValues = {
    fullName: "",
    email: "",
    phone: "",
    roleId: initialRole,
    experience: "",
    consent: undefined,
  } as unknown as InterestFormData;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InterestFormData>({
    resolver: zodResolver(interestSchema),
    defaultValues: emptyValues,
  });

  // Static export: read ?role= on the client instead of server searchParams.
  useEffect(() => {
    const roleParam = new URLSearchParams(window.location.search).get("role");
    if (roleParam && roles.some((role) => role.id === roleParam)) {
      setValue("roleId", roleParam);
    }
  }, [roles, setValue]);

  const onValidSubmit = async (data: InterestFormData): Promise<void> => {
    const roleTitle = roles.find((role) => role.id === data.roleId)?.title ?? data.roleId;
    const experience = data.experience ? ` Experience: ${data.experience}` : "";
    try {
      await mutation.mutateAsync({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        organisation: "",
        subject: "job-seeker",
        message: `Role of interest: ${roleTitle}.${experience}`,
        consent: true,
      });
      setSubmitted(true);
      reset(emptyValues);
    } catch (error: unknown) {
      console.warn("Careers interest submission handled error:", extractUserFriendlyError(error));
    }
  };

  const invalid = (name: keyof InterestFormData): string => (errors[name] ? "field-error" : "");

  return (
    <section id="register-interest" className="scroll-mt-28 bg-ivory pb-16 lg:pb-[88px]">
      <div className="container-ch">
        <div className="grid gap-8 rounded-band border border-lavender-border bg-white p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-14 lg:p-10">
          <div>
            <h2 className="font-serif text-[36px] font-semibold leading-[40px]">
              Register your interest
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-charcoal">
              Tell us a little about yourself and we will be in touch when roles open. No CV needed yet.
            </p>
            <p className="mt-4 text-[13px] leading-5 text-royal">
              We only use these details to contact you about roles. See our{" "}
              <TransitionLink href={ROUTES.PRIVACY_POLICY} className="underline underline-offset-2">
                privacy policy
              </TransitionLink>
              .
            </p>
          </div>

          <div>
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 flex items-start gap-3 rounded-[10px] border border-royal bg-lavender-soft p-4 text-plum"
              >
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                <p className="text-[15px] leading-6">
                  <strong>Thank you.</strong> We have your details and will be in touch when roles open.
                </p>
              </div>
            ) : null}
            {mutation.isError ? (
              <div role="alert" className="mb-5 flex items-start gap-3 rounded-[10px] border border-danger p-4 text-danger">
                <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                <p className="text-[15px] leading-6">{extractUserFriendlyError(mutation.error)}</p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit(onValidSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
              <FormField id="careers-fullName" label="Full name" error={errors.fullName?.message}>
                <input id="careers-fullName" type="text" autoComplete="name" aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "careers-fullName-error" : undefined} className={`field ${invalid("fullName")}`} {...register("fullName")} />
              </FormField>
              <FormField id="careers-email" label="Email" error={errors.email?.message}>
                <input id="careers-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "careers-email-error" : undefined} className={`field ${invalid("email")}`} {...register("email")} />
              </FormField>
              <FormField id="careers-phone" label="Phone" optional>
                <input id="careers-phone" type="tel" autoComplete="tel" className="field" {...register("phone")} />
              </FormField>
              <FormField id="careers-role" label="Role of interest" error={errors.roleId?.message}>
                <select id="careers-role" className="field appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10 [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%234B2A6B%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22M6 9l6 6 6-6%22/></svg>')]" {...register("roleId")}>
                  {roles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.title}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField id="careers-experience" label="Your experience in a few lines" optional error={errors.experience?.message} className="sm:col-span-2">
                <textarea id="careers-experience" rows={4} className={`field !h-auto min-h-[110px] py-3 ${invalid("experience")}`} {...register("experience")} />
              </FormField>

              <div className="sm:col-span-2">
                <label htmlFor="careers-consent" className="flex cursor-pointer items-start gap-3 text-[14px] leading-5 text-charcoal">
                  <input
                    id="careers-consent"
                    type="checkbox"
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "careers-consent-error" : undefined}
                    className={`mt-0.5 h-5 w-5 shrink-0 rounded border-lavender-grey accent-royal ${errors.consent ? "outline outline-2 outline-danger" : ""}`}
                    {...register("consent")}
                  />
                  <span>I agree to Crowned Heritage storing my details to contact me about roles.</span>
                </label>
                {errors.consent ? (
                  <p id="careers-consent-error" role="alert" className="mt-1.5 text-[13px] font-semibold text-danger">
                    {errors.consent.message}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <HeritageButton type="submit" variant="purple" disabled={mutation.isPending}>
                  {mutation.isPending ? "Sending..." : "Send my details"}
                </HeritageButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
