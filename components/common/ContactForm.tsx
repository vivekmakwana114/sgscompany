"use client";
import React, { useState } from "react";
import Image from "next/image";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  industry: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  industry?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    industry: "",
    message: "",
  });

  const [submitStatus, setSubmitStatus] = useState<{
    message: string;
    type: "default" | "success" | "submitting" | "error";
  }>({ message: "", type: "default" });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitStatus({ message: "", type: "submitting" });

    const newErrors: Partial<FormErrors> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.industry.trim()) {
      newErrors.industry = "Industry is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
      setSubmitStatus({ message: "", type: "default" });
      return;
    }

    setErrors({
      fullName: "",
      email: "",
      phone: "",
      industry: "",
      message: "",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          message: "Your message has been sent successfully!",
          type: "success",
        });
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          industry: "",
          message: "",
        });
        //  if (onClose) {
        //    setTimeout(onClose, 2000);
        //  }
      } else {
        setSubmitStatus({ message: "error: " + result.error, type: "error" });
      }
    } catch (error) {
      console.log(error);
      setSubmitStatus({ message: "Failed to send message", type: "error" });
    }

    setTimeout(() => {
      setSubmitStatus({ message: "", type: "default" });
    }, 2000);
  };

  return (
    <section className="bg-art-board py-6 md:py-16 lg:py-8">
      <div className="px-4 md:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <p className="text-sm text-primary font-medium tracking-wide">
              <span className="flex items-end mt-2">
                Get In Touch With Us
                <Image
                  src="/assets/icon/horizontal_black.svg"
                  alt="line"
                  width={40}
                  height={40}
                  className="ml-1 pb-1"
                />
              </span>
            </p>
            <h2 className="text-2xl pt-3 md:text-3xl lg:text-4xl font-bold text-black mb-4">
              We&apos;re here to help You
            </h2>
            <p className="text-sm md:text-base text-secondary mb-8 ">
              Please include your company name, contact number, required chemicals, quantities, and delivery location to ensure a faster response.
            </p>

            <div className="space-y-6 mb-8 mt-10 md:mt-48">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-lg shrink-0">
                  <Image
                    width={10}
                    height={10}
                    src="/assets/icon/call.svg"
                    alt="Location"
                    className="w-8 h-8 object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-secondary mb-1">Call on</p>
                  <p className="text-lg font-semibold text-black">
                    +91 9727710583
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-lg shrink-0">
                  <Image
                    width={10}
                    height={10}
                    src="/assets/icon/email.svg"
                    alt="Location"
                    className="w-8 h-6 object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-secondary mb-1">Email on</p>
                  <p className="text-lg font-semibold text-black">
                    sales@sgscompany.in
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-lg shrink-0">
                  <Image
                    width={10}
                    height={10}
                    src="/assets/icon/location.svg"
                    alt="Location"
                    className="w-8 h-8 object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-secondary mb-1">
                    Our Site Location
                  </p>
                  <p className="text-base font-semibold text-black">
                    212, K10 GRAND, B/H Atlantis K10, Sarabhai Campus, Alkapuri
                    Road, Vadodara, Gujarat - 390007, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark-sec p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-secondary hover:text-black mb-2"
                >
                  Full Name*
                </label>
                <input
                  type="text"
                  id="fullName"
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`text-secondary w-full px-4 py-3 border bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.fullName ? "border-red-500" : "border-border"
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium  text-secondary  mb-2"
                  >
                    Email*
                  </label>
                  <input
                    type="email"
                    required
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`text-secondary w-full px-4 py-3 border bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.email ? "border-red-500" : "border-border"
                    }`}
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-secondary hover:text-black mb-2"
                  >
                    Phone Number*
                  </label>
                  <input
                    type="tel"
                    required
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onInput={(e) => {
                      e.currentTarget.value = e.currentTarget.value.replace(
                        /[^+\d]/g,
                        ""
                      );
                    }}
                    className={`text-secondary w-full px-4 py-3 border bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.phone ? "border-red-500" : "border-border"
                    }`}
                    placeholder="+91 XXX XXX XXXX"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="industry"
                  className="block text-sm font-medium text-secondary hover:text-black mb-2"
                >
                  Select Industry*
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className={`text-secondary w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white ${
                    errors.industry ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select Your Industry</option>
                  <option value="textile">Textile</option>
                  <option value="pharmaceutical">Pharmaceutical</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="chemical">Chemical</option>
                  <option value="food">Food & Beverage</option>
                  <option value="agriculture">Agriculture</option>
                  <option value="other">Other</option>
                </select>
                {errors.industry && (
                  <p className="text-red-500 text-sm mt-1">{errors.industry}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-secondary hover:text-black mb-2"
                >
                  Message*
                </label>
                <textarea
                  id="message"
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={`text-secondary w-full px-4 py-3 border bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none ${
                    errors.message ? "border-red-500" : "border-border"
                  }`}
                  placeholder="Enter Your Message / Requirement"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitStatus.type === "submitting"}
                className="w-full bg-primary hover:bg-primary/70 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus.type === "submitting"
                  ? "Submitting..."
                  : "Submit"}
              </button>
              {submitStatus.message && (
                <p
                  className={`text-center text-sm mt-2 ${
                    submitStatus.type === "success"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {submitStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
