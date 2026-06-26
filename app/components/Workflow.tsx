import { WORKFLOW_STEPS } from '@/app/constants/data';
import { CubeIcon, LinkIcon, ArrowPathIcon, ArrowTrendingUpIcon } from '@/app/components/icons';

const STEP_ICONS = [LinkIcon, ArrowPathIcon, CubeIcon, ArrowTrendingUpIcon];

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="py-24 sm:py-32 bg-mint/20"
      aria-labelledby="workflow-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="font-body text-xs font-medium text-forsythia uppercase tracking-[0.2em] mb-4">
            How It Works
          </p>
          <h2
            id="workflow-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-noir tracking-tight"
          >
            From data to decisions{' '}
            <span className="text-expedition">in minutes</span>
          </h2>
          <p className="mt-5 font-body text-base text-expedition/70 leading-relaxed">
            Our AI-powered pipeline automates the entire journey — connect, configure, train, and deploy.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection line — desktop only */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-expedition/10" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {WORKFLOW_STEPS.map((step, index) => {
              const IconComponent = STEP_ICONS[index];
              return (
                <div key={step.id} className="relative">
                  {/* Step card */}
                  <div className="relative flex flex-col items-center text-center">
                    {/* Step number + icon */}
                    <div className="relative mb-8">
                      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-expedition/[0.06] shadow-sm relative z-10">
                        <IconComponent size={20} className="text-expedition" />
                      </div>
                      {/* Step number badge */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-forsythia flex items-center justify-center z-20">
                        <span className="font-heading text-[10px] font-bold text-noir">
                          {step.step}
                        </span>
                      </div>
                    </div>

                    {/* Mobile/Tablet connector */}
                    {index < WORKFLOW_STEPS.length - 1 && (
                      <div className="lg:hidden absolute left-1/2 bottom-0 translate-y-full w-px h-8 bg-expedition/10 sm:hidden" aria-hidden="true" />
                    )}

                    {/* Content */}
                    <h3 className="font-heading text-base font-bold text-noir mb-3 tracking-tight">
                      {step.title}
                    </h3>
                    <p className="font-body text-sm text-expedition/70 leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
