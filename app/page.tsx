"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Eye,
  Smile,
  Brain,
  Shield,
  Zap,
  Users,
  Mail,
  ArrowRight,
  ChevronDown,
  Github,
} from "lucide-react";

export default function NeuroNavHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const faqs = [
    {
      q: "What is NeuroNav?",
      a: "NeuroNav is a cutting-edge platform that enables hands-free web navigation using eye tracking and facial expression recognition. Perfect for users with motor disabilities and hands-free multitaskers.",
    },
    {
      q: "How does eye tracking work?",
      a: "We use WebGazer.js and MediaPipe FaceMesh to analyze eye movements through your webcam and map them to interactions on the webpage in real-time.",
    },
    {
      q: "Which browsers are supported?",
      a: "Chrome and Edge provide the best performance and compatibility with our webcam-based tracking technologies.",
    },
    {
      q: "Is my data safe?",
      a: "Yes. All processing happens locally in your browser. We never store or transmit any webcam data to external servers.",
    },
  ];

  const team = [
    {
      name: "Anand Raj Pandey",
      role: "Full Stack Developer & Gaze logic Development",
    },
    { name: "Adithya K", role: "Gesture logic development" },
    { name: "Ananya Raju Shetty", role: "UI/App Developer" },
    { name: "Bhoomika", role: "Bug Fixes and Troubleshooting" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              NeuroNav
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: "Features", id: "features" },
                { label: "Demo", id: "demo" },
                { label: "Team", id: "team" },
                { label: "FAQ", id: "faq" },
                { label: "Contact", id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-300 hover:text-white transition-colors text-sm font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <button className="hidden md:block px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
              Try Demo
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              {[
                { label: "Features", id: "features" },
                { label: "Demo", id: "demo" },
                { label: "Team", id: "team" },
                { label: "FAQ", id: "faq" },
                { label: "Contact", id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Navigate with Your{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Eyes
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                Experience hands-free web navigation powered by advanced
                AI-driven eye tracking and facial expression recognition.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection("demo")}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 group"
              >
                Try Demo{" "}
                <ArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="px-8 py-3 rounded-full border-2 border-slate-600 text-white font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all"
              >
                Learn More
              </button>
            </div>

            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-cyan-400 font-bold">50+</span>{" "}
                <span className="text-slate-400">Tests</span>
              </div>
              <div>
                <span className="text-cyan-400 font-bold">99.8%</span>{" "}
                <span className="text-slate-400">Accuracy</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-96 rounded-2xl overflow-hidden border border-slate-700">
            <img
              src="/images/neurpic.webp"
              alt="NeuroNav - AI Facial Recognition"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-slate-300">
              Everything you need for hands-free web interaction
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Eye,
                title: "Real-Time Eye Tracking",
                desc: "Precise gaze detection using WebGazer.js with no extra hardware needed",
              },
              {
                icon: Smile,
                title: "Facial Expression Control",
                desc: "Smile to click, raise eyebrows to scroll - natural, intuitive commands",
              },
              {
                icon: Brain,
                title: "AI-Powered Intelligence",
                desc: "MediaPipe + ML models for seamless, intelligent interaction",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                desc: "Optimized performance for smooth, responsive user experience",
              },
              {
                icon: Shield,
                title: "Privacy First",
                desc: "All processing happens locally - your data never leaves your device",
              },
              {
                icon: Users,
                title: "Inclusive Design",
                desc: "Empowering users with motor disabilities and hands-free multitaskers",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800 transition-all group"
              >
                <feature.icon className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section
        id="demo"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-800/50 to-slate-950"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              See It In Action
            </h2>
            <p className="text-xl text-slate-300">
              Get Started in 5 Simple Steps
            </p>
          </div>

          <div className="space-y-4">
            {[
              "Launch NeuroNav in a supported browser (Chrome or Edge)",
              "Grant permission to access your webcam for facial tracking",
              "Follow calibration by focusing on the dots displayed",
              "Use facial gestures like smiling or eyebrow raises to control",
              "Enjoy hands-free web navigation!",
            ].map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <p className="text-slate-300 text-lg pt-1">{step}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
              🎯 Start Eye Tracking
            </button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-slate-300">Innovators behind NeuroNav</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-slate-800/50 border border-slate-700 text-center hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-4xl font-bold text-white">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-slate-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-800/50 to-slate-950"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-300">
              Find answers to common questions
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-slate-700 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setActiveTab(activeTab === idx ? -1 : idx)}
                  className="w-full p-6 flex justify-between items-center bg-slate-800/50 hover:bg-slate-800 transition-all"
                >
                  <h3 className="text-lg font-semibold text-white text-left">
                    {faq.q}
                  </h3>
                  <ChevronDown
                    size={20}
                    className={`text-cyan-400 transition-transform ${
                      activeTab === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {activeTab === idx && (
                  <div className="p-6 bg-slate-900/50 border-t border-slate-700">
                    <p className="text-slate-300 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-slate-300">We'd love to hear from you</p>
          </div>

          <div className="space-y-4 mb-12">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-6 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-6 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-colors"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full px-6 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-colors resize-none"
            />
            <button className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
              Send Message
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <Mail className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <p className="text-slate-300">anandrajpandey75@gmail.com</p>
            </div>
            <div>
              <Users className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <p className="text-slate-300">Bangalore, India</p>
            </div>
            <div>
              <Github className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <p className="text-slate-300">
                https://github.com/anandrajpandey/NeuroNav
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 NeuroNav. Built by Ananya Raju Shetty & Team.</p>
        </div>
      </footer>
    </div>
  );
}
