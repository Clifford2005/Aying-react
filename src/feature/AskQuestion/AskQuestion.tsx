import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useLocation } from "react-router";

import { Button } from "../../components/ui/button";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formSubmitUrl = "https://formsubmit.co/ajax/fordskie16@gmail.com";

export function AskQuestionPage() {
  const location = useLocation();
  const draftQuestion = (location.state as { question?: string } | null)?.question ?? "";

  const [formData, setFormData] = useState<FormValues>({
    name: "",
    email: "",
    message: draftQuestion,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (draftQuestion) {
      setFormData((previous) => ({
        ...previous,
        message: draftQuestion,
      }));
    }
  }, [draftQuestion]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));
  };

  const validateForm = () => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!emailPattern.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please enter your question.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Please add a little more detail to your question.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      setStatus("error");
      setStatusMessage("Please complete the form correctly and try again.");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setStatusMessage("");

    try {
      const emailBody = [
        "New Question From Portfolio",
        "",
        `Name: ${formData.name.trim()}`,
        `Email: ${formData.email.trim()}`,
        "",
        "Question:",
        formData.message.trim(),
      ].join("\n");

      const response = await fetch(formSubmitUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: emailBody,
          _subject: "New Question from My Portfolio",
          _captcha: "false",
          _template: "table",
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setStatusMessage("✓ Message sent successfully! Thanks for reaching out. I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setStatusMessage("Something went wrong while sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-12 text-neutral-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl rounded-4xl border border-neutral-800 bg-neutral-900/60 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.65)] backdrop-blur-sm sm:p-8 lg:p-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-400">
            Do you want to clarify something?
          </p>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Ask Me a Question
          </h1>
          <p className="mt-3 text-sm leading-7 text-neutral-300">
            Have a question? Send me a message and I'll get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-neutral-200">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              aria-invalid={Boolean(errors.name)}
              className="w-full rounded-2xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-neutral-200">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              aria-invalid={Boolean(errors.email)}
              className="w-full rounded-2xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-neutral-200">
              Question / Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Ask me anything..."
              rows={6}
              aria-invalid={Boolean(errors.message)}
              className="w-full resize-none rounded-2xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            {errors.message && <p className="mt-2 text-sm text-red-400">{errors.message}</p>}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-blue-800 disabled:text-blue-100"
          >
            {isSubmitting ? "Sending..." : "Send Question"}
          </Button>

          {statusMessage && (
            <div
              className={`rounded-2xl border px-4 py-3 text-sm ${
                status === "success"
                  ? "border-emerald-700/50 bg-emerald-950/40 text-emerald-300"
                  : "border-red-700/50 bg-red-950/30 text-red-300"
              }`}
              role="status"
              aria-live="polite"
            >
              {statusMessage}
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
