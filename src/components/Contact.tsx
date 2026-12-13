'use client'

import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import {
  ArrowUpRight,
  CheckCircle,
  EnvelopeSimple,
  GithubLogo,
  MapPin,
  MessengerLogo,
  PaperPlaneRight,
  Phone,
  TelegramLogo,
} from "@phosphor-icons/react";

import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion";
import { contactSchema } from "@/lib/validations";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const contactMethods = [
    {
      icon: EnvelopeSimple,
      title: "Email",
      value: "vitlaicodedao@gmail.com",
      link: "mailto:vitlaicodedao@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "0935169835",
      link: "tel:0935169835",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Ho Chi Minh, Vietnam",
      link: "#",
    },
  ];

  const socialLinks = [
    {
      icon: TelegramLogo,
      name: "Telegram",
      link: "https://t.me/vietdev0710",
    },
    {
      icon: MessengerLogo,
      name: "Facebook",
      link: "https://facebook.com/programDever",
    },
    {
      icon: GithubLogo,
      name: "GitHub",
      link: "https://github.com/tranviet0710",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSuccess(false);

    try {
      const validatedData = contactSchema.parse(formData);
      setIsSubmitting(true);

      const { data, error } = await supabase
        .from("support_requests")
        .insert({
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone || null,
          message: validatedData.message,
          status: "pending",
        })
        .select(); // Add .select() to return the inserted data

      if (error) throw error;

      // After successful insertion, invoke the notification function
      const { error: functionError } = await supabase.functions.invoke(
        "support-request-notify",
        {
          body: {
            supportRequest: {
              ...validatedData,
              id: data[0].id, // Pass the actual ID from the inserted data
            },
          },
        }
      );

      setIsSuccess(true);
      toast({
        title: t("contact.successTitle"),
        description: t("contact.successMessage"),
      });

      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        console.error("Error submitting form:", error);
        toast({
          title: t("contact.errorTitle"),
          description: t("contact.errorMessage"),
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (field: string) =>
    cn(errors[field] && "border-destructive focus-visible:border-destructive");

  return (
    <section id="contact" className="border-t border-border py-24 md:py-32">
      <div className="container mx-auto max-w-5xl px-4">
        <SectionHeader
          eyebrow={t("nav.contact")}
          title={
            <>
              {t("contact.title")}{" "}
              <span className="italic">{t("contact.titleHighlight")}</span>
            </>
          }
          description={t("contact.description")}
        />

        <motion.div
          {...revealOnScroll}
          variants={stagger}
          className="grid grid-cols-1 gap-4 lg:grid-cols-5"
        >
          {/* Left column: booking CTA, direct channels */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4 lg:col-span-2">
            <div className="card-minimal bg-muted p-6 md:p-8">
              <h3 className="text-2xl text-foreground">
                {t("section.haveProject")} {t("section.haveProjectHighlight")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t("section.haveProjectDesc")}
              </p>
              <a
                href="https://cal.com/vietdev"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block"
              >
                <Button>
                  {t("hero.contactMe")}
                  <ArrowUpRight weight="bold" />
                </Button>
              </a>
            </div>

            <div className="card-minimal p-6 md:p-8">
              <p className="eyebrow mb-4">{t("contact.infoTitle")}</p>
              <ul className="divide-y divide-border">
                {contactMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <li key={method.title}>
                      <a
                        href={method.link}
                        className="group flex items-center gap-4 py-3 first:pt-0"
                      >
                        <Icon size={18} weight="bold" className="text-muted-foreground" />
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">{method.title}</p>
                          <p className="truncate text-sm text-foreground group-hover:underline group-hover:underline-offset-4">
                            {method.value}
                          </p>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <p className="eyebrow mb-3 mt-6">{t("contact.socialTitle")}</p>
              <div className="flex gap-1">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      aria-label={social.name}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      <Icon size={18} weight="bold" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right column: request form */}
          <motion.div variants={fadeUp} className="card-minimal p-6 md:p-10 lg:col-span-3">
            <h3 className="mb-6 text-2xl text-foreground">{t("contact.formTitle")}</h3>

            {isSuccess && (
              <div className="mb-6 flex items-center gap-3 rounded-md bg-pastel-green p-4 text-pastel-green-foreground">
                <CheckCircle size={18} weight="bold" />
                <p className="text-sm">{t("contact.successMessage")}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={fieldClass("name")}
                    placeholder={t("contact.name")}
                    aria-label={t("contact.name")}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={fieldClass("email")}
                    placeholder={t("contact.email")}
                    aria-label={t("contact.email")}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                </div>
              </div>
              <div>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t("contact.phone")}
                  aria-label={t("contact.phone")}
                />
              </div>
              <div>
                <Textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={cn("resize-none", fieldClass("message"))}
                  placeholder={t("contact.message")}
                  aria-label={t("contact.message")}
                />
                {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                {isSubmitting ? t("contact.sending") : t("contact.send")}
                <PaperPlaneRight weight="bold" />
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
