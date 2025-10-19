"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Container from "@/components/ui/Container";
import FAQSection from "@/components/landingPage/FAQ";
import { faqs } from "../utils";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "",
    phoneCode: "+234",
    phone: "",
    email: "",
    department: "",
    subject: "",
    message: "",
  });

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
  };

  return (
    <div>
      <section className="min-h-screen bg-white dark:bg-foundation-primary py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="bg-neutral-secondary dark:bg-brand-primary-dark/20 w-full h-full rounded-r-3xl p-8 flex flex-col justify-center space-y-8">
              <div>
                <h1 className="max-w-sm text-4xl sm:text-5xl font-extrabold text-foundation-black dark:text-neutral-secondary leading-tight mb-6">
                  We&apos;d love to{" "}
                  <span className="text-brand-primary">hear</span> from you
                </h1>

                <p className="max-w-sm text-lg text-muted-foreground leading-relaxed">
                  Either you have a question, partnership proposal, technical
                  request or media inquiry, our team is here to help. Reach out
                  and we&apos;ll get back to you as soon as possible.
                </p>
              </div>

              <div className="flex items-center gap-3 text-brand-primary">
                <Mail className="w-6 h-6" />
                <a
                  href="mailto:contact@cngn.co"
                  className="text-lg font-medium underline underline-offset-4 hover:text-brand-primary/80 transition-colors"
                >
                  Email: contact@cngn.co
                </a>
              </div>
            </div>

            <div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm md:text-base font-medium">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="Enter First Name"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className="bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm md:text-base font-medium">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Enter Last Name"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className="bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country" className="text-sm md:text-base font-medium">
                    Country
                  </Label>
                  <Select
                    value={formData.country}
                    onValueChange={(value) =>
                      setFormData({ ...formData, country: value })
                    }
                  >
                    <SelectTrigger className="w-full bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0">
                      <SelectValue placeholder="-Select Country-" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nigeria">Nigeria</SelectItem>
                      <SelectItem value="ghana">Ghana</SelectItem>
                      <SelectItem value="kenya">Kenya</SelectItem>
                      <SelectItem value="south-africa">South Africa</SelectItem>
                      <SelectItem value="usa">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm md:text-base font-medium">
                    Phone Number
                  </Label>
                  <div className="relative">
                    <div className="absolute left-0 top-0 bottom-0 z-10">
                      <Select
                        value={formData.phoneCode}
                        onValueChange={(value) =>
                          setFormData({ ...formData, phoneCode: value })
                        }
                      >
                        <SelectTrigger className="">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="+234">🇳🇬 +234</SelectItem>
                          <SelectItem value="+233">🇬🇭 +233</SelectItem>
                          <SelectItem value="+254">🇰🇪 +254</SelectItem>
                          <SelectItem value="+27">🇿🇦 +27</SelectItem>
                          <SelectItem value="+1">🇺🇸 +1</SelectItem>
                          <SelectItem value="+44">🇬🇧 +44</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter Phone Number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="pl-36 bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm md:text-base font-medium">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter Email Address"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department" className="text-sm md:text-base font-medium">
                    Message for who ?
                  </Label>
                  <Select
                    value={formData.department}
                    onValueChange={(value) =>
                      setFormData({ ...formData, department: value })
                    }
                  >
                    <SelectTrigger className="w-full bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0">
                      <SelectValue placeholder="E.g Compliance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="compliance">Compliance</SelectItem>
                      <SelectItem value="support">Support</SelectItem>
                      <SelectItem value="partnerships">Partnerships</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="media">Media</SelectItem>
                      <SelectItem value="general">General Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm md:text-base font-medium">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="Enter Subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm md:text-base font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="bg-neutral-secondary dark:bg-brand-primary-dark/20 border-0 min-h-[120px] resize-none"
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  size="lg"
                  className="w-full sm:w-auto rounded-full px-12 py-3 h-auto text-base font-semibold bg-brand-primary hover:bg-brand-primary/90 uppercase"
                >
                  Submit
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FAQSection faqs={faqs} />

      <NewsletterSignup />
    </div>
  );
};

export default ContactUsPage;
