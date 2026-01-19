'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FileText, CheckCircle, Zap, Users, BarChart3, Share2, Sparkles, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-purple-50 dark:from-background dark:via-blue-950 dark:to-purple-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl gradient-text">ResumeForge</span>
          </div>
          <div className="flex gap-3">
            <Link href="/login">
              <Button variant="outline" className="rounded-lg bg-transparent">Sign In</Button>
            </Link>
            <Link href="/login">
              <button className="gradient-btn">Get Started</button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/30 rounded-full px-4 py-2 mb-6 border border-blue-200 dark:border-blue-800">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Powered by AI Intelligence</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
              <span className="gradient-text">Build Your Perfect Resume</span>
              <span className="block">in Minutes</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-xl text-balance leading-relaxed">
              Get real-time ATS scoring, job-matched keywords, and professional templates. Make your resume 10x better in minutes—free forever.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/login" className="w-fit">
                <button className="gradient-btn flex items-center gap-2 text-lg px-6 py-3">
                  Start Building Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="rounded-lg w-full sm:w-auto bg-transparent">
                  See Features
                </Button>
              </Link>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-2xl font-bold text-primary">100%</div>
                <p className="text-xs text-muted-foreground">Free Forever</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">6+</div>
                <p className="text-xs text-muted-foreground">Templates</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">∞</div>
                <p className="text-xs text-muted-foreground">Resumes</p>
              </div>
            </div>
          </div>
          
          {/* Right: Animated Resume Preview */}
          <div className="relative h-[500px] hidden lg:flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-3xl"></div>
            <div className="relative w-full max-w-sm">
              {/* Animated Resume Card */}
              <div className="glass-card p-8 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                    <div>
                      <div className="font-semibold text-foreground">Alex Johnson</div>
                      <div className="text-sm text-muted-foreground">Product Designer</div>
                    </div>
                  </div>
                  
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-secondary w-[85%] rounded-full"></div>
                  </div>
                  <div className="text-center text-sm font-semibold">
                    <span className="text-primary">ATS Score: 85/100</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-border">
                    <div className="text-xs">
                      <span className="text-muted-foreground">Skills:</span>
                      <div className="font-semibold text-primary">12/15</div>
                    </div>
                    <div className="text-xs">
                      <span className="text-muted-foreground">Keywords:</span>
                      <div className="font-semibold text-secondary">9/10</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-secondary/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Everything you need to create a resume that actually gets noticed</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Zap, title: 'Real-Time ATS Score', desc: 'Get instant feedback on resume quality with 0-100 scoring', color: 'from-primary to-blue-600' },
              { icon: BarChart3, title: 'Job Description Matcher', desc: 'Paste any job posting and see exactly what keywords you\'re missing', color: 'from-secondary to-purple-600' },
              { icon: FileText, title: '6+ Professional Templates', desc: 'Beautiful, ATS-optimized templates you can switch between instantly', color: 'from-accent to-green-600' },
              { icon: CheckCircle, title: 'Cover Letter Builder', desc: 'Create matching cover letters with smart formatting templates', color: 'from-highlight to-amber-600' },
              { icon: Share2, title: 'Shareable Portfolio', desc: 'Generate professional links to showcase your resume to recruiters', color: 'from-pink-500 to-red-500' },
              { icon: Users, title: 'AI-Powered Tips', desc: 'Get smart recommendations to improve your chances of getting hired', color: 'from-cyan-500 to-blue-500' },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="group relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-all duration-300`}></div>
                  <Card className="p-8 h-full relative border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-4 text-white`}>
                      <Icon className="w-full h-full" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It Works in 4 Steps</h2>
            <p className="text-lg text-muted-foreground">From blank page to perfect resume in minutes</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 relative">
            {/* Connecting Line */}
            <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent hidden md:block -z-10"></div>
            
            {[
              { step: 1, title: 'Create Resume', desc: 'Choose a template and fill in your information' },
              { step: 2, title: 'Optimize', desc: 'Check ATS score and match job descriptions' },
              { step: 3, title: 'Build Letter', desc: 'Create matching cover letters instantly' },
              { step: 4, title: 'Share & Apply', desc: 'Export PDF and share with recruiters' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-bold text-3xl mb-6 relative z-10 shadow-xl">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Ready to Land Your Dream Job?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of freshers who've successfully landed interviews with better resumes. Start for free.
          </p>
          <Link href="/login">
            <button className="gradient-btn text-lg px-8 py-4 inline-flex items-center gap-2">
              Start Building Your Resume
              <Sparkles className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary"></div>
                <span className="font-bold">ResumeForge</span>
              </div>
              <p className="text-sm text-muted-foreground">Free ATS Resume Builder for freshers</p>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-sm">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-foreground transition">Features</Link></li>
                <li><Link href="#features" className="hover:text-foreground transition">Templates</Link></li>
                <li><Link href="/login" className="hover:text-foreground transition">Get Started</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-sm">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">About</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-sm">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 ResumeForge. Making resumes better, for free.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
