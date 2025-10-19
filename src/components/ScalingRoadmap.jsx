import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, Users, Building, Rocket, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react'

const ScalingRoadmap = () => {
  const [selectedStage, setSelectedStage] = useState(0)

  const stages = [
    {
      id: 0,
      name: "THE FOUNDATION",
      subtitle: "Grove Park (Home #1)",
      icon: Building,
      color: "from-gray-600 to-gray-800",
      borderColor: "border-gray-600",
      bgColor: "bg-gray-50",
      revenue: "Living Laboratory",
      homes: "1 Home",
      team: "Founder + Contractors",
      timeline: "Months 1-12",
      keyPoints: [
        "Living laboratory and prototype",
        "Design language established",
        "FlowLight system tested",
        "Community model proven",
        "Data collection and learning"
      ],
      financials: {
        investment: "£78K-£140K",
        revenue: "£45K-£100K/year",
        breakeven: "18-30 months"
      }
    },
    {
      id: 1,
      name: "STAGE ONE",
      subtitle: "The Proof (1-5 Homes)",
      icon: CheckCircle,
      color: "from-blue-600 to-blue-800",
      borderColor: "border-blue-600",
      bgColor: "bg-blue-50",
      revenue: "£300K-£500K Annual",
      homes: "1-5 Homes",
      team: "Founder + Part-Time Support",
      timeline: "Months 12-24",
      keyPoints: [
        "Tight geographic clustering (SE London)",
        "Replication playbook development",
        "Lean team (founder + part-time support)",
        "Validation of product-market fit",
        "Proof of concept established"
      ],
      financials: {
        investment: "£390K-£700K total",
        revenue: "£300K-£500K/year",
        teamCost: "£3K-£5K/month"
      }
    },
    {
      id: 2,
      name: "STAGE TWO",
      subtitle: "The Network (5-20 Homes)",
      icon: Users,
      color: "from-purple-600 to-purple-800",
      borderColor: "border-purple-600",
      bgColor: "bg-purple-50",
      revenue: "£1.4M Annual",
      homes: "5-20 Homes",
      team: "Full Operations Team (8-12 people)",
      timeline: "Months 24-48",
      keyPoints: [
        "Borough dominance strategy",
        "Operational systems and tech platform",
        "Full-time property and community management",
        "Brand recognition and partnerships",
        "Network effects activated"
      ],
      financials: {
        investment: "£1.5M-£2.8M total",
        revenue: "£1.4M/year",
        teamCost: "£19K-£33K/month",
        overhead: "£228K-£396K/year"
      }
    },
    {
      id: 3,
      name: "STAGE THREE",
      subtitle: "The Movement (20-100 Homes)",
      icon: Rocket,
      color: "from-green-600 to-green-800",
      borderColor: "border-green-600",
      bgColor: "bg-green-50",
      revenue: "£7M Annual",
      homes: "20-100 Homes",
      team: "Full Organization (35-50 people)",
      timeline: "Months 48-96",
      keyPoints: [
        "Multi-borough expansion across London",
        "Regional hub model with decentralized operations",
        "Full team build-out (35-50 people)",
        "Hybrid Collective platform launch",
        "Culture at scale"
      ],
      financials: {
        investment: "£7.8M-£14M total",
        revenue: "£7M/year",
        teamCost: "£80K-£150K/month",
        overhead: "£960K-£1.8M/year"
      }
    }
  ]

  const currentStage = stages[selectedStage]

  return (
    <div className="w-full">
      {/* Stage Navigation */}
      <div className="mb-16">
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-gray-300 via-blue-300 via-purple-300 to-green-300 transform -translate-y-1/2 hidden md:block" />
          
          {/* Stage Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {stages.map((stage, index) => {
              const Icon = stage.icon
              const isActive = selectedStage === index
              
              return (
                <motion.button
                  key={stage.id}
                  onClick={() => setSelectedStage(index)}
                  className={`
                    relative p-6 rounded-xl border-2 transition-all duration-300
                    ${isActive 
                      ? `${stage.bgColor} ${stage.borderColor} shadow-lg scale-105` 
                      : 'bg-white border-gray-200 hover:border-gray-400 hover:shadow-md'
                    }
                  `}
                  whileHover={{ scale: isActive ? 1.05 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      className={`
                        w-16 h-16 rounded-full flex items-center justify-center mb-3
                        bg-gradient-to-br ${stage.color} text-white
                      `}
                      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Icon className="w-8 h-8" />
                    </motion.div>
                    
                    <h3 className="font-bold text-sm mb-1">{stage.name}</h3>
                    <p className="text-xs text-gray-600 mb-2">{stage.subtitle}</p>
                    <div className="text-xs font-semibold text-gray-800">{stage.homes}</div>
                  </div>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 rounded-xl border-4 border-blue-500"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Stage Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedStage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className={`rounded-2xl border-2 ${currentStage.borderColor} ${currentStage.bgColor} p-8 md:p-12`}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${currentStage.color} text-white mb-4`}
            >
              <currentStage.icon className="w-10 h-10" />
            </motion.div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-2">{currentStage.name}</h2>
            <p className="text-xl text-gray-600 mb-4">{currentStage.subtitle}</p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-white px-4 py-2 rounded-full border border-gray-300">
                <span className="font-semibold">Revenue:</span> {currentStage.revenue}
              </div>
              <div className="bg-white px-4 py-2 rounded-full border border-gray-300">
                <span className="font-semibold">Team:</span> {currentStage.team}
              </div>
              <div className="bg-white px-4 py-2 rounded-full border border-gray-300">
                <span className="font-semibold">Timeline:</span> {currentStage.timeline}
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Key Points */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                Key Focus Areas
              </h3>
              <ul className="space-y-3">
                {currentStage.keyPoints.map((point, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start"
                  >
                    <ChevronRight className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Financials */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                Financial Overview
              </h3>
              <div className="space-y-4">
                {Object.entries(currentStage.financials).map(([key, value], index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="text-gray-700 font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-lg font-bold text-gray-900">{value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-2 text-sm text-gray-600">
              <span>Stage {selectedStage + 1} of {stages.length}</span>
              {selectedStage < stages.length - 1 && (
                <button
                  onClick={() => setSelectedStage(selectedStage + 1)}
                  className="ml-4 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                >
                  Next Stage
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Revenue Progression Chart */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
      >
        <h3 className="text-2xl font-bold mb-8 text-center">Revenue Progression to £7M</h3>
        
        <div className="relative h-64">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-sm text-gray-600">
            <span>£7M</span>
            <span>£5M</span>
            <span>£3M</span>
            <span>£1M</span>
            <span>£0</span>
          </div>
          
          {/* Chart bars */}
          <div className="ml-12 h-full flex items-end justify-around gap-4">
            {[
              { label: "Foundation", value: 5, color: "from-gray-600 to-gray-800" },
              { label: "Stage 1", value: 20, color: "from-blue-600 to-blue-800" },
              { label: "Stage 2", value: 40, color: "from-purple-600 to-purple-800" },
              { label: "Stage 3", value: 100, color: "from-green-600 to-green-800" }
            ].map((bar, index) => (
              <motion.div
                key={index}
                className="flex-1 flex flex-col items-center"
                initial={{ height: 0 }}
                whileInView={{ height: `${bar.value}%` }}
                transition={{ duration: 1, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className={`w-full bg-gradient-to-t ${bar.color} rounded-t-lg relative group cursor-pointer`}
                  style={{ height: '100%' }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    {bar.label}
                  </div>
                </motion.div>
                <span className="text-xs mt-2 text-gray-600 text-center">{bar.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ScalingRoadmap

