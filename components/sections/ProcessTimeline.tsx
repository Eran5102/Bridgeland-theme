import {
  Handshake,
  FileSignature,
  Database,
  Search,
  Calculator,
  BarChart3,
  FileText,
  Award,
  Clock,
  ShieldCheck,
  BadgeCheck,
} from 'lucide-react';

const steps = [
  {
    num: 1,
    icon: <Handshake className="w-7 h-7 text-maroon" />,
    title: 'Initial Consultation',
    description: 'Understanding business objectives and valuation requirements',
    days: 'Day 1',
  },
  {
    num: 2,
    icon: <FileSignature className="w-7 h-7 text-maroon" />,
    title: 'Engagement Letter',
    description: 'Formal agreement outlining scope, timeline, and deliverables',
    days: 'Day 1-2',
  },
  {
    num: 3,
    icon: <Database className="w-7 h-7 text-maroon" />,
    title: 'Data Collection',
    description: 'Gathering financial statements, cap tables, and business documents',
    days: 'Day 2-3',
  },
  {
    num: 4,
    icon: <Search className="w-7 h-7 text-maroon" />,
    title: 'Market Research',
    description: 'Industry analysis and comparable company research',
    days: 'Day 3-5',
  },
  {
    num: 5,
    icon: <Calculator className="w-7 h-7 text-maroon" />,
    title: 'Financial Modeling',
    description: 'DCF analysis and valuation model development using AICPA guidelines',
    days: 'Day 6-9',
  },
  {
    num: 6,
    icon: <BarChart3 className="w-7 h-7 text-maroon" />,
    title: 'Valuation Analysis',
    description: 'Multiple methodology analysis and discount calculations',
    days: 'Day 10-11',
  },
  {
    num: 7,
    icon: <FileText className="w-7 h-7 text-maroon" />,
    title: 'Draft Report',
    description: 'Comprehensive draft report preparation and internal review',
    days: 'Day 12-13',
  },
  {
    num: 8,
    icon: <Award className="w-7 h-7 text-maroon" />,
    title: 'Final Delivery',
    description: 'Client review, final report, and certificate delivery',
    days: 'Day 14',
  },
];

const guarantees = [
  {
    icon: <Clock className="w-8 h-8 text-maroon mb-3" />,
    title: '14 Days',
    subtitle: 'Guaranteed Turnaround',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-maroon mb-3" />,
    title: 'Audit Defense',
    subtitle: 'Included Support',
  },
  {
    icon: <BadgeCheck className="w-8 h-8 text-maroon mb-3" />,
    title: 'IRS Compliant',
    subtitle: 'Certified Methodology',
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Proven Process
          </h2>
          <p className="text-lg text-gray-500">
            A comprehensive 8-step approach ensuring accuracy, transparency, and 14-day turnaround guarantee.
          </p>
        </div>

        {/* Steps - 2 rows of 4 */}
        <div className="mb-12">
          {/* Row 1 - Steps 1-4 */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-6">
            {steps.slice(0, 4).map((step) => (
              <div key={step.num} className="group text-center">
                {/* Step Number */}
                <div className="mb-3 flex justify-center">
                  <div className="bg-maroon rounded-full w-[50px] h-[50px] flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-maroon/30">
                    {step.num}
                  </div>
                </div>
                {/* Icon */}
                <div className="flex justify-center mb-3">{step.icon}</div>
                {/* Title */}
                <h4 className="font-bold text-gray-900 text-sm mb-2">{step.title}</h4>
                {/* Description */}
                <p className="text-gray-500 text-sm mb-2">{step.description}</p>
                {/* Day range */}
                <div className="text-maroon text-sm font-semibold">{step.days}</div>
              </div>
            ))}
          </div>

          {/* Row 2 - Steps 5-8 */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
            {steps.slice(4).map((step) => (
              <div key={step.num} className="group text-center">
                <div className="mb-3 flex justify-center">
                  <div className="bg-maroon rounded-full w-[50px] h-[50px] flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-maroon/30">
                    {step.num}
                  </div>
                </div>
                <div className="flex justify-center mb-3">{step.icon}</div>
                <h4 className="font-bold text-gray-900 text-sm mb-2">{step.title}</h4>
                <p className="text-gray-500 text-sm mb-2">{step.description}</p>
                <div className="text-maroon text-sm font-semibold">{step.days}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Cards */}
        <div className="flex justify-center">
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl w-full">
            {guarantees.map((g) => (
              <div
                key={g.title}
                className="bg-white rounded-2xl p-6 shadow-sm text-center h-full flex flex-col items-center"
              >
                {g.icon}
                <div className="text-xl font-bold text-gray-900 mb-1">{g.title}</div>
                <span className="text-sm text-gray-500">{g.subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
