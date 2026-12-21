"use client";

import type { ReactElement } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { HeritageButton } from "@/components/ui/HeritageButton";
import { useSubscribeNewsletter } from "@/hooks/use-submit-enquiry";
import {
  newsletterSubscribeSchema,
  type NewsletterSubscribeData,
} from "@/schemas/newsletter-schema";
import { extractUserFriendlyError } from "@/utils/error-utils";

export const NewsletterSubscribeForm = (): ReactElement => {
  const mutation = useSubscribeNewsletter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterSubscribeData>({
    resolver: zodResolver(newsletterSubscribeSchema),
    defaultValues: { email: "" },
  });

  const onValidSubmit = async (data: NewsletterSubscribeData): Promise<void> => {
    try {
      await mutation.mutateAsync(data);
      reset({ email: "" });
    } catch (error: unknown) {
      console.warn("Newsletter subscription handled error:", extractUserFriendlyError(error));
    }
  };

  return (
    <form onSubmit={handleSubmit(onValidSubmit)} noValidate>
      <label htmlFor="newsletter-email" className="mb-2 block text-[14px] font-bold leading-5 text-white">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby="newsletter-feedback"
          className={`field flex-1 !rounded-full ${errors.email ? "field-error" : ""}`}
          {...register("email")}
        />
        <HeritageButton type="submit" variant="gold" disabled={mutation.isPending}>
          {mutation.isPending ? "Sending..." : "Subscribe"}
        </HeritageButton>
      </div>
      <div id="newsletter-feedback" aria-live="polite" className="mt-3 min-h-5 text-[14px] leading-5">
        {errors.email ? (
          <p role="alert" className="inline-block rounded bg-white px-2 py-0.5 font-semibold text-danger">
            {errors.email.message}
          </p>
        ) : null}
        {mutation.isError ? (
          <p role="alert" className="inline-block rounded bg-white px-2 py-0.5 font-semibold text-danger">
            {extractUserFriendlyError(mutation.error)}
          </p>
        ) : null}
        {mutation.isSuccess && mutation.data ? (
          <p className="text-white">{mutation.data.message}</p>
        ) : null}
      </div>
    </form>
  );
};
