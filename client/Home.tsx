import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Wand2, FileText, Download, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-lg">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-foreground">
                Free AI <span className="text-primary">Resume Builder</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/builder">
                <Button variant="default" className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
                  Build Resume
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-transparent to-transparent opacity-50" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-slate-900 leading-[1.1]">
                Build Your Perfect Resume for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Free with AI</span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Create professional, ATS-friendly resumes in minutes. Our AI technology helps you write compelling summaries and descriptions that get you hired.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/builder">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300">
                  Create My Resume
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Why choose ResumeFlow AI?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine professional design with cutting-edge AI to give you the competitive edge.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Wand2,
                title: "AI-Powered Writing",
                desc: "Struggling with words? Our AI rewrites your experience to sound professional and impactful."
              },
              {
                icon: CheckCircle2,
                title: "ATS Friendly",
                desc: "Templates designed to pass Applicant Tracking Systems so your resume actually reaches recruiters."
              },
              {
                icon: Download,
                title: "Instant PDF Export",
                desc: "Download your polished resume in high-quality PDF format, ready for application."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-muted-foreground">Choose the plan that fits your career goals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="rounded-3xl p-8 border border-slate-200 bg-white">
              <h3 className="text-lg font-semibold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-6">₹0<span className="text-base font-normal text-muted-foreground">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Basic Resume Template
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  PDF Download
                </li>
              </ul>
              <Link href="/builder">
                <Button variant="outline" className="w-full rounded-xl">Get Started</Button>
              </Link>
            </div>

            {/* Pro Tier - Now Free */}
            <div className="rounded-3xl p-8 border-2 border-primary bg-slate-900 text-white relative shadow-2xl shadow-primary/20 transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">FREE ACCESS</div>
              <h3 className="text-lg font-semibold mb-2">Unlimited</h3>
              <div className="text-4xl font-bold mb-6">₹0<span className="text-base font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  All Premium Templates
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Unlimited AI Generations
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Cover Letter Builder
                </li>
              </ul>
              <Link href="/builder">
                <Button className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white border-0">Start Building</Button>
              </Link>
            </div>

            {/* Enterprise Tier */}
            <div className="rounded-3xl p-8 border border-slate-200 bg-white">
              <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
              <div className="text-4xl font-bold mb-6">Custom</div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Bulk License Management
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Custom Branding
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  API Access
                </li>
              </ul>
              <Button variant="outline" className="w-full rounded-xl">Contact Sales</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white border border-slate-200 p-2 rounded-lg">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <span className="text-xl font-bold font-display">Free AI Resume Builder</span>
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-sm mb-6">
                Free AI Resume Builder is an AI-powered platform designed to help job seekers create professional, ATS-friendly resumes in minutes. Our mission is to simplify the job application process using cutting-edge technology.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                  <p className="text-xs text-slate-400 mt-1">We value your privacy. Your data is used only to generate your resume and is not shared with third parties.</p>
                </li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="mailto:a18702687@gmail.com" className="hover:text-primary transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Free AI Resume Builder. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Secure & Private</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
