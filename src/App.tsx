import { ArrowRight, Database, Brain, Zap, Bell, MessageSquare, CheckCircle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">Sailo</div>
          <div className="flex items-center gap-8">
            <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors">How it Works</a>
            <a href="#use-cases" className="text-gray-400 hover:text-white transition-colors">Use Cases</a>
            <button className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition-colors font-medium">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
              🧠 Autonomous Growth Workflows
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Stop answering the same data question twice.
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed">
              Let the agent monitor, alert, and act. Turn repetitive data requests into autonomous workflows that run while you sleep.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button className="bg-white text-black px-8 py-4 rounded-full hover:bg-gray-200 transition-all font-medium text-lg flex items-center gap-2 hover:scale-105 transform">
                Start Building <ArrowRight size={20} />
              </button>
              <button className="bg-white/5 border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition-all font-medium text-lg">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Terminal Preview */}
          <div className="mt-20 max-w-4xl mx-auto">
            <div className="bg-[#151520] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-[#1a1a28] px-4 py-3 border-b border-white/10 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="ml-4 text-sm text-gray-500">sailo.ai/chat</div>
              </div>
              <div className="p-6 space-y-4 font-mono text-sm">
                <div className="flex gap-3">
                  <div className="text-blue-400">You:</div>
                  <div className="text-gray-300">Alert me if activation drops 10% this week.</div>
                </div>
                <div className="flex gap-3">
                  <div className="text-green-400">Sailo:</div>
                  <div className="text-gray-300">
                    ✓ Connected to your Supabase database<br/>
                    ✓ Found users table with signup_date field<br/>
                    ✓ Created activation monitor with 10% threshold<br/>
                    ✓ Scheduled daily checks at 9:00 AM<br/>
                    ✓ Will notify you via Slack if threshold exceeded
                  </div>
                </div>
                <div className="animate-pulse">
                  <span className="text-gray-500">▋</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Before Sailo</h2>
            <div className="space-y-4 text-xl text-gray-400">
              <p>• Wake up to 3 Slack questions from PMs and growth teams</p>
              <p>• Write manual SQL for retention, funnels, and billing usage</p>
              <p>• Manage orphaned tables and schema drift</p>
              <p>• Spend half the week firefighting instead of optimizing</p>
            </div>
          </div>
          <div className="mt-12 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">After Sailo</h2>
            <div className="space-y-4 text-xl text-gray-400">
              <p>• Agent answers common queries directly in Slack</p>
              <p>• Repeated questions become monitors automatically</p>
              <p>• Schema changes trigger auto-drift detection and cleanup</p>
              <p>• Usage, retention, and billing pipelines run autonomously</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">Core Capabilities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Database />}
              title="Data Connector"
              description="OAuth or key-based connection to Supabase, PostHog, and BigQuery. Secure schema introspection out of the box."
            />
            <FeatureCard
              icon={<Brain />}
              title="Schema Interpreter"
              description="LLM agent identifies key entities and metrics. Converts your database structure into semantic understanding."
            />
            <FeatureCard
              icon={<Zap />}
              title="Monitor Builder"
              description="From natural language to autonomous monitoring. 'Alert me if churn >5%' becomes a scheduled job."
            />
            <FeatureCard
              icon={<Bell />}
              title="Action Executor"
              description="Executes triggers to Slack, email, HubSpot, or billing APIs. Detection becomes action instantly."
            />
            <FeatureCard
              icon={<MessageSquare />}
              title="Chat Interface"
              description="Unified conversation in web UI or Slack. Human and agent collaboration in one place."
            />
            <FeatureCard
              icon={<CheckCircle />}
              title="Always Learning"
              description="Acknowledges feedback and prevents duplicate alerts. Gets smarter with every interaction."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">How It Works</h2>
          <div className="max-w-4xl mx-auto space-y-12">
            <WorkflowStep
              number="1"
              title="Understand"
              description="Schema Interpreter identifies analytics_buckets, usage_events, and key metrics."
            />
            <WorkflowStep
              number="2"
              title="Generate"
              description="Builds SQL query for per-bucket usage aggregation tailored to your schema."
            />
            <WorkflowStep
              number="3"
              title="Schedule"
              description="Modal job runs daily at 9 AM or based on your preferred cadence."
            />
            <WorkflowStep
              number="4"
              title="Act"
              description="If quota exceeded, sends Slack alert plus optional webhook to billing provider."
            />
            <WorkflowStep
              number="5"
              title="Learn"
              description="When you acknowledge the alert, system classifies it as resolved to prevent duplicates."
            />
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">Built for Real Workflows</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <UseCaseCard
              prompt="Show top social login providers."
              result="Agent answers immediately and offers 'Create daily report?'"
            />
            <UseCaseCard
              prompt="List orphaned tables not queried in 30 days."
              result="Auto-query with cleanup suggestions delivered to your inbox."
            />
            <UseCaseCard
              prompt="Alert me if activation < 25%."
              result="Daily Modal job with Slack alert when threshold is breached."
            />
            <UseCaseCard
              prompt="If usage exceeds quota, email finance."
              result="Triggered workflow via SendGrid with usage breakdown."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard value=">70%" label="Time saved per data question" />
            <StatCard value="<2%" label="Query error rate" />
            <StatCard value="<10s" label="Alert response time" />
            <StatCard value="10+" label="Automated workflows per org" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Turn data requests into autonomous workflows
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Connect to Supabase, interpret schemas, monitor metrics, and trigger actions — all from one chat interface.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-white text-black px-8 py-4 rounded-full hover:bg-gray-200 transition-all font-medium text-lg flex items-center gap-2 hover:scale-105 transform">
              Get Started <ArrowRight size={20} />
            </button>
            <button className="bg-white/5 border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 transition-all font-medium text-lg">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">Sailo</div>
            <div className="flex gap-8 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">Docs</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500 text-sm">
            © 2025 Sailo. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all hover:scale-105 transform">
      <div className="mb-4 text-blue-400">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

function WorkflowStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex gap-6">
      <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 border border-blue-400/50 rounded-full flex items-center justify-center text-blue-400 font-bold text-lg">
        {number}
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400 text-lg leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function UseCaseCard({ prompt, result }: { prompt: string; result: string }) {
  return (
    <div className="bg-[#151520] border border-white/10 rounded-2xl p-6 hover:border-blue-400/50 transition-all">
      <div className="mb-4">
        <div className="text-sm text-gray-500 mb-2">User Prompt</div>
        <div className="text-lg font-medium">"{prompt}"</div>
      </div>
      <div className="border-t border-white/10 pt-4">
        <div className="text-sm text-gray-500 mb-2">Result</div>
        <div className="text-gray-300">{result}</div>
      </div>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-5xl font-bold mb-2 text-blue-400">{value}</div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
}

export default App;
