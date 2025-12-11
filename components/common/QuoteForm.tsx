"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function QuoteForm({ onClose }: { onClose?: () => void }) {
  const fallBackImage = "/assets/icon/circleUser.svg";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    industry: "",
    message: "",
  });

  type ErrorState = {
    fullName: string;
    email: string;
    phone: string;
    industry: string;
    message: string;
  };

  const [errors, setErrors] = useState<ErrorState>({
    fullName: "",
    email: "",
    phone: "",
    industry: "",
    message: "",
  });

  const [submitStatus, setSubmitStatus] = useState<{
    message: string;
    type: "default" |"success" | "submitting" | "error" | null;
  }>({ message: "", type: "default" });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSubmitStatus({ message: "", type: "submitting" });

    const newErrors: Partial<ErrorState> = {};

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
        if (onClose) {
          setTimeout(onClose, 2000);
        }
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

  const testimonials = [
    {
      quote:
        "SGS & Company has been our trusted supplier for years. Their product quality and timely support help us keep our operations running smoothly.",
      name: "Chetan Bhagat",
      designation: "Procurement Head, Pharma Industry",
      image: "/assets/icon/profileImage.svg",
    },
    {
      quote:
        "The consistency in quality and supply chain reliability provided by SGS is unmatched. Highly recommended partner.",
      name: "Rohan Sharma",
      designation: "Operations Manager, Chemical Corp",
      image: "/assets/icon/profileImage2.svg",
    },
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const { quote, name, designation, image } = testimonials[currentTestimonial];

  return (
    <section className="w-full min-h-screen lg:min-h-0 lg:h-auto max-w-7xl mx-auto bg-white lg:rounded-xl overflow-hidden shadow-lg flex flex-col lg:flex-row">
      {/* Left Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary text-white p-10 flex-col relative overflow-hidden">
        <Image
          src="/assets/icon/quoteFormBack.svg"
          alt="decor shape"
          width={700}
          height={900}
          className="absolute left-0 top-40 pb-5 pt-9 px-5 opacity-10 mix-blend-screen  pointer-events-none select-none"
        />

        <div className="relative z-10">
          <h2 className="font-heading text-xl font-medium mb-4">
            Trusted by Industry Leaders
          </h2>

          <p className="font-desc text-sm  mb-6 max-w-md">
            From pharmaceuticals to food processing — discover why leading
            brands count on us for consistent quality, timely delivery, and
            unmatched support.
          </p>

          <Image
            src="/assets/icon/quotemarks-left.svg"
            alt="quote mark"
            width={80}
            height={80}
            className="opacity-80 ml-0 m-8 pointer-events-none select-none"
          />

          <h3 className="font-testimonial text-2xl italic font-medium mb-2 pb-5">
            Reliable long-term partner
          </h3>

          <blockquote className="font-testimonial italic text-lg  font-medium leading-relaxed max-w-md pb-6 min-h-[120px]">
            &quot;{quote}&quot;
          </blockquote>

          <div className="mt-10 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Image
                src={image}
                alt={name}
                width={50}
                height={50}
                className="rounded-full border border-border"
                onError={(e) => {
                  // @ts-expect-ignore
                  e.currentTarget.src = fallBackImage;
                }}
              />
              <div>
                <h4 className="font-bold font-desc">{name}</h4>
                <p className="text-xs opacity-100 font-light font-desc">
                  {designation}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={prevTestimonial}
                className="w-8 h-8 px-2 py-2 rounded-sm bg-white flex items-center justify-center hover:bg-white/80"
              >
                <span className="hidden md:flex">
                  <Image
                    src="/assets/icon/leftArrow.svg"
                    width={20}
                    height={20}
                    alt="Move BackWard"
                  />
                </span>
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                className="w-8 h-8 px-2 py-2 rounded-sm bg-white flex items-center justify-center hover:bg-white/80"
              >
                <span className="hidden md:flex">
                  <Image
                    src="/assets/icon/rightArrow.svg"
                    width={20}
                    height={20}
                    alt="Move Forward"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 bg-black h-full p-10">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white text-md opacity-70 hover:opacity-100"
        >
          ✕
        </button>

        <h2 className="font-heading text-xl text-white font-medium mb-4 whitespace-wrap md:whitespace-nowrap">
          Get a Quote for Your Chemical Requirements
        </h2>
        <p className="text-sm font-desc text-white mb-6">
          Tell us what you&apos;re looking for, and our team will get back to
          you with the best solution — fast, reliable, and tailored to your
          needs.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-white mb-1 text-sm">Full Name*</label>
            <input
              type="text"
              className="text-black w-full rounded-md bg-white border placeholder:text-secondary border-white/20 px-3 py-2 text-sm"
              placeholder="Enter your full name"
              name="fullName"
              required
              value={formData?.fullName}
              onChange={handleChange}
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm">{errors.fullName}</p>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block mb-1 text-white text-sm">Email*</label>
              <input
                type="email"
                className="text-black w-full rounded-md bg-white placeholder:text-secondary border border-white/20 px-3 py-2 text-sm"
                placeholder="e.g. example@gmail.com"
                name="email"
                required
                value={formData?.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            <div className="flex-1">
              <label className="block mb-1 text-white text-sm">
                Phone Number*
              </label>
              <input
                type="tel"
                className="text-black w-full rounded-md bg-white placeholder:text-secondary border border-white/20 px-3 py-2 text-sm"
                placeholder="+91 98765 43210"
                name="phone"
                required
                value={formData?.phone}
                onChange={handleChange}
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(
                    /[^+\d]/g,
                    ""
                  );
                }}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block mb-1 text-white text-sm">
              Select Industry*
            </label>
            <select
              className="w-full rounded-md bg-white text-secondary border border-white/20 px-3 py-2 text-sm"
              name="industry"
              required
              value={formData.industry}
              onChange={handleChange}
            >
              <option value="">Select Your Industry</option>
              <option value="pharma">Pharmaceutical</option>
              <option value="food">Food Processing</option>
              <option value="chemical">Chemical Manufacturing</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 text-white text-sm">Message</label>
            <textarea
              className="text-black w-full rounded-md bg-white border placeholder:text-secondary border-white/20 px-3 py-2 text-sm h-24"
              placeholder="Enter your message / requirement"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message}</p>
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
    </section>
  );
}
