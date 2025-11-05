"use client";
import {
  IconBrain,
  IconDashboard,
  IconFileAnalytics,
  IconSend,
  IconShieldCheck,
  IconShieldLock,
  IconTarget,
} from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

const features = [
  {
    icon: <IconBrain size={48} />,
    title: "AI-Powered Detection",
    description:
      "Advanced machine learning algorithms analyze emails and links in real-time to identify sophisticated phishing attempts.",
  },
  {
    icon: <IconFileAnalytics size={48} />,
    title: "Explainable Results",
    description:
      "Unlike black-box solutions, we show you exactly why a message was flagged, helping you learn and stay vigilant.",
  },
  {
    icon: <IconShieldLock size={48} />,
    title: "Secure Analysis",
    description:
      "Your data is encrypted end-to-end and never stored. We analyze threats without compromising your privacy.",
  },
  {
    icon: <IconDashboard size={48} />,
    title: "User Dashboard",
    description:
      "Track threats, review analysis history, and monitor your security posture through an intuitive dashboard.",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };
  return (
    <>
      <section className="hero h-screen bg-linear-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="hero-content text-center">
          <div className="max-w-4xl">
            <div className="flex justify-center mb-6">
              <IconShieldCheck size={80} className="text-primary" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-linear-to-r from-primary to-secondary text-transparent bg-clip-text">
                AI-Powered Phishing Protection
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-base-content/80">
              Detect and understand phishing attempts with Explainable AI. Stay
              safe with intelligent threat detection that shows you why.
            </p>
            <Link href="/signup" className="btn btn-primary btn-lg gap-2">
              Get Started
              <IconShieldCheck size={24} />
            </Link>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="py-20 bg-base-200 px-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About PhishGuard</h2>
              <p className="text-lg mb-4 text-base-content/80">
                PhishGuard is a cutting-edge cybersecurity solution that
                leverages advanced artificial intelligence to detect and explain
                phishing attempts in real-time.
              </p>
              <p className="text-lg mb-6 text-base-content/80">
                Our mission is to make the internet safer by providing
                transparent, explainable AI that not only protects you but helps
                you understand the threats you face.
              </p>
              <div className="flex gap-4">
                <div className="stat bg-base-100 rounded-box shadow">
                  <div className="stat-value text-primary">99.9%</div>
                  <div className="stat-desc">Detection Rate</div>
                </div>
                <div className="stat bg-base-100 rounded-box shadow">
                  <div className="stat-value text-secondary">24/7</div>
                  <div className="stat-desc">Protection</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="card bg-base-100 shadow-xl p-8">
                <div className="flex flex-col items-center gap-6">
                  <IconBrain size={120} className="text-primary" />
                  <IconTarget size={120} className="text-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section id="features" className="py-20 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-base-content/70">
              Everything you need to stay protected from phishing attacks
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card bg-base-200 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="card-body items-center text-center">
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="card-title text-xl mb-2">{feature.title}</h3>
                  <p className="text-base-content/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
              <p className="text-xl text-base-content/70">
                Have questions? We'd love to hear from you.
              </p>
            </div>
            <div className="max-w-5xl bg-base-100 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-4 px-10 py-8">
                <fieldset className="fieldset">
                  <legend className="legend">
                    Name <span className="text-error">*</span>
                  </legend>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="input input-bordered input-primary w-full"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="legend">
                    Email <span className="text-error">*</span>
                  </legend>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="input input-bordered input-primary w-full"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </fieldset>
                <fieldset className="fieldset">
                  <legend className="legend">
                    Message <span className="text-error">*</span>
                  </legend>
                  <textarea
                    className="textarea textarea-bordered h-32 textarea-primary w-full"
                    placeholder="Your message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  ></textarea>
                </fieldset>
                <button type="submit" className="btn btn-primary w-full gap-2">
                  Send Message
                  <IconSend size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
