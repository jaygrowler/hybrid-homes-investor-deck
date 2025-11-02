import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import AnimatedCTAButton from './components/AnimatedCTAButton.jsx'
import ScalingRoadmap from './components/ScalingRoadmap.jsx'
import InvestorForm from './components/InvestorForm.jsx'
import WaitlistForm from './components/WaitlistForm.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { ChevronLeft, ChevronRight, X, ExternalLink, Linkedin, Home, Briefcase, Users, ChevronDown, Heart, Mail, CheckCircle, TrendingUp, Building, Rocket, Smartphone, Wifi, Clock, AlertCircle, Minus, BarChart3, RefreshCw, Download } from 'lucide-react'


import './App.css'

// Import videos
import sleekInteriorsLoop from './assets/sleek_interiors_loop.mp4'

// Enhanced Hybrid Popup Component with Video Background
const HybridPopup = ({ setShowWaitlistForm }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isEasterEgg, setIsEasterEgg] = useState(false)
  const [keyBuffer, setKeyBuffer] = useState('')
  const [videoLoaded, setVideoLoaded] = useState(false)

  // Show popup after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 10000)

    return () => clearTimeout(timer)
  }, [])

  // Easter egg keyboard listener
  useEffect(() => {
    const handleKeyPress = (e) => {
      const newBuffer = (keyBuffer + e.key.toLowerCase()).slice(-10)
      setKeyBuffer(newBuffer)
      
      if (newBuffer.includes('vishen') || newBuffer.includes('mindvalley')) {
        setIsEasterEgg(true)
        if (!isVisible) {
          setIsVisible(true)
        }
      }
    }

    window.addEventListener('keypress', handleKeyPress)
    return () => window.removeEventListener('keypress', handleKeyPress)
  }, [keyBuffer, isVisible])

  const handleVideoLoad = () => {
    setVideoLoaded(true)
  }

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed bottom-6 right-6 w-80 h-48 rounded-xl overflow-hidden shadow-2xl z-50 ${
          isEasterEgg ? 'ring-2 ring-purple-500' : ''
        }`}
      >
        {/* Enhanced Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={handleVideoLoad}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={sleekInteriorsLoop} type="video/mp4" />
        </video>
        
        {/* Video Loading Fallback */}
        {!videoLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="animate-pulse text-white/70">Loading...</div>
          </div>
        )}

        {/* Enhanced Overlay with Better Video Integration */}
        <div className={`absolute inset-0 backdrop-blur-[1px] ${
          isEasterEgg 
            ? 'bg-gradient-to-br from-purple-900/75 via-black/50 to-purple-800/75' 
            : 'bg-gradient-to-br from-black/60 via-black/40 to-black/60'
        }`} />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-between p-6 text-white">
          {/* Close Button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Text Content */}
          <div className="mt-4">
            <h3 className={`text-lg font-semibold mb-2 ${
              isEasterEgg ? 'text-purple-200' : 'text-white'
            }`}>
              {isEasterEgg ? 'For visionary minds like yours...' : 'Experience Hybrid Living'}
            </h3>
            <p className="text-sm opacity-90">
              {isEasterEgg 
                ? 'Discover spaces that evolve with consciousness' 
                : 'See how our spaces transform with your lifestyle'
              }
            </p>
          </div>

          {/* CTA Button with Frosted Glass Effect */}
          <button 
            onClick={() => {
              setShowWaitlistForm(true);
              setIsVisible(false);
            }}
            className={`w-full py-2.5 px-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 backdrop-blur-md border border-white/30 ${
            isEasterEgg
              ? 'bg-purple-600/70 hover:bg-purple-700/80 text-white shadow-lg hover:shadow-purple-500/25'
              : 'bg-blue-600/70 hover:bg-blue-700/80 text-white shadow-lg hover:shadow-xl'
          }`}>
            <div className="flex items-center justify-center gap-2">
              <Heart className="w-4 h-4" />
              <span className="text-sm">Join the Waitlist</span>
            </div>
          </button>
        </div>

        {/* Easter Egg Sparkles */}
        {isEasterEgg && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  x: Math.random() * 300,
                  y: Math.random() * 180
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.3,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
                className="absolute w-2 h-2 bg-purple-400 rounded-full"
              />
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

// Import images - using correct file paths from assets
import heroImage from './assets/ChatGPTImageAug6,2025,04_30_49PM.png'
import hybridHomesLogo from './assets/HybridHomesFinalLogo(Plain).png'
import jayHeadshot from './assets/JayHeadshot.jpg'
import ultimateVisionStatement from './assets/UltimateVisionStatement.png'

// Gallery images - Enhanced with all 12 images from Public Deck
import render1 from './assets/ChatGPTImageAug6,2025,04_25_51PM.png'
import render2 from './assets/ChatGPTImageAug6,2025,04_26_07PM.png'
import render3 from './assets/ModernExtensionwithTraditionalCharm.png'
import render4 from './assets/ChatGPTImageAug6,2025,04_25_06PM.png'
import render5 from './assets/ChatGPTImageAug6,2025,04_26_16PM.png'
import render6 from './assets/GoldenSunsetOverGardenOffice.png'
import render7 from './assets/Hallwayv1.png'
import render8 from './assets/ChatGPTImageAug4,2025,08_05_06PM.png'
import render9 from './assets/ModernSuburbanHousewithArchedGateway.png'
import render10 from './assets/ChatGPTImageAug5,2025,03_29_29PM.png'
import render11 from './assets/ChatGPTImageAug15,2025,05_37_37PM.png'
import render12 from './assets/ChatGPTImageAug1,2025,11_17_23PM.png'

// Transformation images
import kitchenBefore from './assets/KitchenCasualSeatingBar.jpg'
import kitchenAfter from './assets/ChatGPTImageAug6,2025,04_30_49PM.png'
import bedroomBefore from './assets/PianoRoom-Bedroom.png'
import bedroomAfter from './assets/MinimalistNature-InspiredBedroomDesign.png'

// Room configuration images - using correct file paths
import goldTierBed1 from './assets/Bed1-LivingLounge.png'
import goldTierBed2 from './assets/Bed1-WFHSpace.png'
import goldTierFloorPlan from './assets/Gold Tier Ground Floor.png'
import silverTierBed2_1 from './assets/ChatGPTImageAug6,2025,04_25_06PM.png'
import silverTierBed2_2 from './assets/ChatGPTImageAug6,2025,04_26_16PM.png'
import silverTierBed2FloorPlan from './assets/Bed2SilverTeirPlan.png'
import silverTierBed3_1 from './assets/ChatGPTImageAug6,2025,04_25_51PM.png'
import silverTierBed3_2 from './assets/GoldenSunsetOverGardenOffice.png'
import silverTierBed3FloorPlan from './assets/Bed3SilverTierPlan.png'

// Future concepts images - Enhanced with all 12 images
import futureConcept1 from './assets/ChatGPTImageAug6,2025,04_25_51PM.png' // First image matches Public Deck
import futureConcept2 from './assets/ChatGPTImageAug6,2025,04_26_07PM.png'
import futureConcept3 from './assets/ModernExtensionwithTraditionalCharm.png'
import futureConcept4 from './assets/ChatGPTImageAug6,2025,04_25_06PM.png'
import futureConcept5 from './assets/ChatGPTImageAug6,2025,04_26_16PM.png'
import futureConcept6 from './assets/GoldenSunsetOverGardenOffice.png'
import futureConcept7 from './assets/Hallwayv1.png'
import futureConcept8 from './assets/ChatGPTImageAug4,2025,08_05_06PM.png'
import futureConcept9 from './assets/ModernSuburbanHousewithArchedGateway.png'
import futureConcept10 from './assets/ChatGPTImageAug5,2025,03_29_29PM.png'
import futureConcept11 from './assets/ChatGPTImageAug15,2025,05_37_37PM.png'
import futureConcept12 from './assets/ChatGPTImageAug1,2025,11_17_23PM.png'

// 3D model video
import modelVideo from './assets/hybrid_prototype_model_loop.mp4'

// Splash page videos - Updated with new anime/DBZ style loops
import landscapeSanctuaryVideo from '/dbz_landscape_sanctuary_loop.mp4'
import officeSpaceVideo from '/dbz_office_space_loop.mp4'
import hybridGymVideo from '/anime_gym_loop.mp4'

// FAQ Item Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div 
      className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <span className="text-lg font-medium text-gray-900 pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// Enhanced Particle Field Component with More Twinkles (from Public Deck)
const ParticleField = () => {
  const [particles, setParticles] = useState([])
  const [stars, setStars] = useState([])

  useEffect(() => {
    // Generate floating particles
    const generateParticles = () => {
      const newParticles = []
      for (let i = 0; i < 50; i++) { // Increased from 30 to 50
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1, // Slightly larger particles
          opacity: Math.random() * 0.7 + 0.3, // Higher opacity
          duration: Math.random() * 25 + 15 // Longer duration
        })
      }
      setParticles(newParticles)
    }

    // Generate more twinkling stars
    const generateStars = () => {
      const newStars = []
      for (let i = 0; i < 120; i++) { // Increased from 80 to 120
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 0.5, // Slightly larger stars
          twinkleDuration: Math.random() * 4 + 1,
          delay: Math.random() * 6
        })
      }
      setStars(newStars)
    }

    generateParticles()
    generateStars()
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Enhanced Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className="absolute bg-blue-400 rounded-full shadow-lg"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            boxShadow: `0 0 ${particle.size * 2}px rgba(59, 130, 246, 0.5)`
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(particle.id) * 10, 0],
            opacity: [particle.opacity, particle.opacity * 0.3, particle.opacity],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Enhanced Twinkling Stars */}
      {stars.map((star) => (
        <motion.div
          key={`star-${star.id}`}
          className="absolute bg-white rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            boxShadow: `0 0 ${star.size * 3}px rgba(255, 255, 255, 0.8)`
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.4, 0.8],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: star.twinkleDuration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: star.delay
          }}
        />
      ))}
      
      {/* Additional cosmic dust effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-indigo-900/20"
        animate={{
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  )
}



// FlowLight Section Component
const FlowLightSection = () => {
  const [spaces, setSpaces] = useState({
    kitchen: { status: 'green', user: null, lastUpdated: '2 mins ago' },
    gym: { status: 'amber', user: 'Alex', lastUpdated: '5 mins ago' },
    meditation: { status: 'red', user: 'Sarah', lastUpdated: '10 mins ago' }
  })

  const [notifications, setNotifications] = useState([])

  const spaceConfig = {
    kitchen: {
      name: 'Kitchen',
      icon: '🍳',
      description: 'Shared cooking and dining space'
    },
    gym: {
      name: 'Gym',
      icon: '💪',
      description: 'Fitness and workout area'
    },
    meditation: {
      name: 'Meditation Room',
      icon: '🧘',
      description: 'Quiet space for mindfulness'
    }
  }

  const statusConfig = {
    red: {
      label: 'Occupied - Prefer Privacy',
      color: 'bg-red-500',
      textColor: 'text-red-700',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      icon: AlertCircle
    },
    amber: {
      label: 'Soft Use - Open',
      color: 'bg-amber-500',
      textColor: 'text-amber-700',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      icon: Minus
    },
    green: {
      label: 'Free',
      color: 'bg-green-500',
      textColor: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      icon: CheckCircle
    }
  }

  const updateSpaceStatus = (spaceId, newStatus) => {
    const space = spaceConfig[spaceId]
    const statusLabel = statusConfig[newStatus].label
    
    setSpaces(prev => ({
      ...prev,
      [spaceId]: {
        ...prev[spaceId],
        status: newStatus,
        lastUpdated: 'Just now'
      }
    }))

    // Add notification
    const notification = {
      id: Date.now(),
      message: `${space.name} updated to "${statusLabel}"`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setNotifications(prev => [notification, ...prev.slice(0, 2)])

    // Remove notification after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id))
    }, 3000)
  }

  return (
    <motion.section 
      className="py-20 px-6 max-w-6xl mx-auto snap-start"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
          <Wifi className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
          FlowLight System
        </h2>
        <p className="text-lg opacity-90 max-w-3xl mx-auto leading-relaxed">
          Experience our smart space management system. Click the buttons below to see how tenants can communicate space availability in real-time.
        </p>
      </motion.div>

      {/* Interactive Demo */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {Object.entries(spaces).map(([spaceId, space]) => {
              const config = spaceConfig[spaceId]
              const status = statusConfig[space.status]
              const StatusIcon = status.icon

              return (
                <motion.div
                  key={spaceId}
                  className={`p-6 rounded-xl border-2 ${status.bgColor} ${status.borderColor}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">{config.icon}</div>
                    <h3 className="font-semibold text-gray-900">{config.name}</h3>
                    <p className="text-sm text-gray-600">{config.description}</p>
                  </div>

                  <div className={`flex items-center justify-center mb-4 p-2 rounded-lg ${status.bgColor}`}>
                    <StatusIcon className={`w-4 h-4 mr-2 ${status.textColor}`} />
                    <span className={`text-sm font-medium ${status.textColor}`}>
                      {status.label}
                    </span>
                  </div>

                  <div className="flex gap-1 justify-center">
                    {['green', 'amber', 'red'].map((statusType) => (
                      <button
                        key={statusType}
                        onClick={() => updateSpaceStatus(spaceId, statusType)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          space.status === statusType
                            ? `${statusConfig[statusType].color} border-gray-400 scale-110`
                            : `${statusConfig[statusType].color} opacity-50 border-gray-300 hover:opacity-75`
                        }`}
                        title={statusConfig[statusType].label}
                      />
                    ))}
                  </div>

                  <div className="text-xs text-gray-500 text-center mt-3">
                    Updated {space.lastUpdated}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Notifications */}
          <AnimatePresence>
            {notifications.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-blue-50 border border-blue-200 rounded-lg p-4"
              >
                <h4 className="font-semibold text-blue-900 mb-2">Recent Updates</h4>
                {notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="text-sm text-blue-700 flex justify-between items-center py-1"
                  >
                    <span>{notification.message}</span>
                    <span className="text-xs text-blue-500">{notification.timestamp}</span>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="text-center">
            <Smartphone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Mobile Integration</h4>
            <p className="text-sm text-gray-600">Control via smartphone app or physical Flowport device</p>
          </div>
          <div className="text-center">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Auto Reset</h4>
            <p className="text-sm text-gray-600">Spaces automatically return to 'available' after set time</p>
          </div>
          <div className="text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold mb-2">Community Harmony</h4>
            <p className="text-sm text-gray-600">Reduces conflicts and improves shared space experience</p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

// Investor Insights Section Component
const InvestorInsightsSection = () => {
  const [selectedOption, setSelectedOption] = useState('')
  const [hasVoted, setHasVoted] = useState(false)
  const [statistics, setStatistics] = useState({
    total_votes: 127,
    options: [
      { option: 'Strong ROI potential (8-12% returns)', percentage: 45, votes: 57 },
      { option: 'Market differentiation through design', percentage: 28, votes: 36 },
      { option: 'Scalable business model', percentage: 18, votes: 23 },
      { option: 'Technology integration (FlowLight)', percentage: 9, votes: 11 }
    ]
  })

  const question = "What aspect of Hybrid Homes excites you most as an investor?"

  const handleVote = (option) => {
    if (hasVoted) return
    
    setSelectedOption(option)
    setHasVoted(true)
    
    // Simulate vote update
    setStatistics(prev => ({
      ...prev,
      total_votes: prev.total_votes + 1,
      options: prev.options.map(opt => 
        opt.option === option 
          ? { ...opt, votes: opt.votes + 1, percentage: Math.round(((opt.votes + 1) / (prev.total_votes + 1)) * 100) }
          : { ...opt, percentage: Math.round((opt.votes / (prev.total_votes + 1)) * 100) }
      )
    }))
  }

  return (
    <motion.section
      className="py-20 px-6 bg-gray-50 snap-start"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
            <BarChart3 className="w-8 h-8 text-purple-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Investor Insights
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Help us understand what resonates most with investors like you. Your input shapes our pitch and strategy.
          </p>
        </div>

        {/* Live Statistics */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-8 border border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="w-6 h-6 text-purple-600" />
              <span className="font-semibold text-purple-900">
                {statistics.total_votes} investors have shared their insights
              </span>
            </div>
          </div>
          
          {statistics.total_votes > 0 && (
            <div className="text-sm text-purple-700">
              <strong>Top choice:</strong> {statistics.options[0]?.option} ({statistics.options[0]?.percentage}%)
            </div>
          )}
        </div>

        {/* Poll Question */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            {question}
          </h3>

          <div className="space-y-4">
            {statistics.options.map((option, index) => (
              <motion.button
                key={index}
                onClick={() => handleVote(option.option)}
                disabled={hasVoted}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                  hasVoted
                    ? selectedOption === option.option
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 bg-gray-50'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                } ${hasVoted ? 'cursor-default' : 'cursor-pointer'}`}
                whileHover={!hasVoted ? { scale: 1.02 } : {}}
                whileTap={!hasVoted ? { scale: 0.98 } : {}}
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">{option.option}</span>
                  {hasVoted && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{option.votes} votes</span>
                      <span className="font-bold text-purple-600">{option.percentage}%</span>
                    </div>
                  )}
                </div>
                {hasVoted && (
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-purple-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${option.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </div>
                )}
              </motion.button>
            ))}
          </div>

          {hasVoted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-center"
            >
              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-green-800 font-medium">Thank you for your insight!</p>
              <p className="text-green-600 text-sm">Your feedback helps us refine our investor approach.</p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  )
}

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentComparison, setCurrentComparison] = useState(0)
  const [currentFutureConcept, setCurrentFutureConcept] = useState(0)
  const [selectedFloorPlan, setSelectedFloorPlan] = useState(null)
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showInvestorForm, setShowInvestorForm] = useState(false)
  const [showWaitlistForm, setShowWaitlistForm] = useState(false)
  const [formType, setFormType] = useState('investor')
  


  // Enhanced gallery with all 12 images
  const galleryImages = [
    { src: render1, title: "Modern Kitchen & Workspace", description: "Integrated work-from-home space with premium finishes" },
    { src: render2, title: "Living Area Design", description: "Sophisticated living spaces with natural materials" },
    { src: render3, title: "Exterior Architecture", description: "Modern extension with traditional charm" },
    { src: render4, title: "Bedroom Sanctuary", description: "Peaceful retreat with integrated storage" },
    { src: render5, title: "Workspace Integration", description: "Seamless blend of work and living areas" },
    { src: render6, title: "Garden Office", description: "Dedicated outdoor workspace with natural light" },
    { src: render7, title: "Entrance Hallway", description: "Welcoming entrance with thoughtful design" },
    { src: render8, title: "Interior Details", description: "Carefully curated interior elements" },
    { src: render9, title: "Suburban Integration", description: "Modern design in traditional neighborhood" },
    { src: render10, title: "Architectural Vision", description: "Contemporary living redefined" },
    { src: render11, title: "Smart Home Technology", description: "Integrated technology for modern living" },
    { src: render12, title: "Future Living Concepts", description: "Innovative approaches to residential design" }
  ]

  const comparisons = [
    {
      before: kitchenBefore,
      after: kitchenAfter,
      title: "Kitchen Transformation",
      description: "From basic shell to sophisticated workspace"
    },
    {
      before: bedroomBefore,
      after: bedroomAfter,
      title: "Bedroom Transformation",
      description: "Creating a serene, nature-inspired retreat"
    }
  ]

  // Enhanced Future Concepts with all 12 images (first image matches Public Deck)
  const futureConceptsImages = [
    { src: futureConcept1, title: "Modern Kitchen & Workspace", description: "Integrated work-from-home space with premium finishes" },
    { src: futureConcept2, title: "Living Area Design", description: "Sophisticated living spaces with natural materials" },
    { src: futureConcept3, title: "Exterior Architecture", description: "Modern extension with traditional charm" },
    { src: futureConcept4, title: "Bedroom Sanctuary", description: "Peaceful retreat with integrated storage" },
    { src: futureConcept5, title: "Workspace Integration", description: "Seamless blend of work and living areas" },
    { src: futureConcept6, title: "Garden Office", description: "Dedicated outdoor workspace with natural light" },
    { src: futureConcept7, title: "Entrance Hallway", description: "Welcoming entrance with thoughtful design" },
    { src: futureConcept8, title: "Interior Details", description: "Carefully curated interior elements" },
    { src: futureConcept9, title: "Suburban Integration", description: "Modern design in traditional neighborhood" },
    { src: futureConcept10, title: "Architectural Vision", description: "Contemporary living redefined" },
    { src: futureConcept11, title: "Smart Home Technology", description: "Integrated technology for modern living" },
    { src: futureConcept12, title: "Rooftop Innovation", description: "Elevated living with panoramic views" }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const nextComparison = () => {
    setCurrentComparison((prev) => (prev + 1) % comparisons.length)
  }

  const prevComparison = () => {
    setCurrentComparison((prev) => (prev - 1 + comparisons.length) % comparisons.length)
  }

  const nextFutureConcept = () => {
    setCurrentFutureConcept((prev) => (prev + 1) % futureConceptsImages.length)
  }

  const prevFutureConcept = () => {
    setCurrentFutureConcept((prev) => (prev - 1 + futureConceptsImages.length) % futureConceptsImages.length)
  }

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  // Email submission handler
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true)
      setIsSubmitting(false)
      setEmail('')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 snap-y snap-mandatory overflow-y-scroll">
      {/* Enhanced Hero/Splash Section with Both CTAs */}
      <motion.section 
        className="relative h-screen flex items-center justify-center overflow-hidden snap-start"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Enhanced Particle Field Background with Proper Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
          <ParticleField />
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white max-w-6xl mx-auto px-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Logo - Larger Size */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-8"
          >
            <img 
              src={hybridHomesLogo} 
              alt="Hybrid Homes Logo" 
              className="w-80 h-80 mx-auto object-contain"
            />
          </motion.div>

          {/* Main Slogan */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl font-light mb-4 tracking-wide">
              Future Living, Redefined
            </h1>
            <div className="text-xl md:text-2xl font-light mb-6">
              <p className="mb-2">Co-Living. Evolved.</p>
              <p className="text-lg md:text-xl opacity-90">
                High-spec studios. Curated shared spaces. Inspired living.
              </p>
            </div>
          </motion.div>

          {/* Video Showcase */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-12"
          >
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {/* Landscape Sanctuary Video */}
              <div className="relative rounded-lg overflow-hidden h-32 border border-white/20 shadow-lg">
                <video 
                  className="w-full h-full object-cover"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                >
                  <source src={landscapeSanctuaryVideo} type="video/mp4" />
                </video>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-xs text-white font-medium">Landscape Sanctuary</p>
                </div>
              </div>

              {/* Office Space Video */}
              <div className="relative rounded-lg overflow-hidden h-32 border border-white/20 shadow-lg">
                <video 
                  className="w-full h-full object-cover"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                >
                  <source src={officeSpaceVideo} type="video/mp4" />
                </video>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-xs text-white font-medium">Office Space</p>
                </div>
              </div>

              {/* Hybrid Home Gym Video */}
              <div className="relative rounded-lg overflow-hidden h-32 border border-white/20 shadow-lg">
                <video 
                  className="w-full h-full object-cover"
                  autoPlay 
                  loop 
                  muted
                  playsInline
                >
                  <source src={hybridGymVideo} type="video/mp4" />
                </video>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-xs text-white font-medium">Hybrid Home Gym</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced CTA Buttons - Side by Side and Centered */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
          >
            <Button 
              size="lg" 
              className="glass-button text-white px-8 py-4 text-lg font-medium rounded-2xl border border-white/20 apple-transition"
              style={{
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.6) 0%, rgba(139, 92, 246, 0.6) 100%)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
              }}
              onClick={() => {
                setFormType('investor');
                setShowInvestorForm(true);
              }}
            >
              <TrendingUp className="mr-2 h-5 w-5" />
              Invest in Hybrid Homes
            </Button>
            
            <Button 
              size="md" 
              className="glass-button text-white px-6 py-3 text-base font-medium rounded-2xl border border-white/20 apple-transition"
              style={{
                background: 'rgba(168, 85, 247, 0.5)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 8px 32px rgba(168, 85, 247, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
              }}
              onClick={() => setShowWaitlistForm(true)}
            >
              <Heart className="mr-2 h-4 w-4" />
              Join the Waitlist
            </Button>
            
            <Button 
              size="lg" 
              className="glass-button text-white px-8 py-4 text-lg font-medium rounded-2xl border border-white/20 apple-transition"
              style={{
                background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.6) 0%, rgba(20, 184, 166, 0.6) 100%)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 8px 32px rgba(20, 184, 166, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
              }}
              onClick={() => {
                // Create a mock PDF download
                const link = document.createElement('a');
                link.href = '#';
                link.download = 'Hybrid-Homes-Investment-Blueprint.pdf';
                link.click();
              }}
            >
              <Download className="mr-2 h-5 w-5" />
              Download HH Blueprint
            </Button>
          </motion.div>

          {/* Featured badges */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm opacity-80"
          >
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">⭐</span>
              <span>Featured on Reddit</span>
            </div>
            <div className="hidden sm:block">•</div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>London-based concept</span>
            </div>
          </motion.div>
        </motion.div>


      </motion.section>

      {/* About Section */}
      <motion.section 
        id="about-section"
        className="py-20 px-6 max-w-6xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Designed for Modern Living
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our hybrid homes concept transforms traditional rental spaces into sophisticated environments 
            that seamlessly blend living and working. Each space is thoughtfully designed with natural materials, 
            integrated storage, and dedicated work areas for today's remote professionals.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="glass-card border border-white/20 shadow-xl apple-transition apple-hover">
            <CardContent className="p-8 text-center">
              <Home className="w-12 h-12 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Natural Materials</h3>
              <p className="text-gray-600">Warm wood tones, natural stone, and organic textures create calming, sophisticated environments.</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card border border-white/20 shadow-xl apple-transition apple-hover">
            <CardContent className="p-8 text-center">
              <Briefcase className="w-12 h-12 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Work-Life Integration</h3>
              <p className="text-gray-600">Dedicated workspaces seamlessly integrated into living areas for optimal productivity and comfort.</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card border border-white/20 shadow-xl apple-transition apple-hover">
            <CardContent className="p-8 text-center">
              <Users className="w-12 h-12 text-gray-700 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-900 mb-3">Functional Storage</h3>
              <p className="text-gray-600">Intelligent storage solutions maintain clean, uncluttered spaces while maximizing functionality.</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.section>

      {/* Design Gallery */}
      <motion.section 
        className="py-20 px-6 bg-gray-50 snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Design Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our thoughtfully designed spaces that blend functionality with aesthetic appeal.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <img 
                src={galleryImages[currentSlide].src} 
                alt={galleryImages[currentSlide].title}
                className="w-full h-[600px] object-cover rounded-lg shadow-lg border border-gray-200"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-6 rounded-b-lg">
                <h3 className="text-xl font-semibold mb-2">{galleryImages[currentSlide].title}</h3>
                <p className="text-gray-300">{galleryImages[currentSlide].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-gray-900' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Before/After Comparison */}
      <motion.section 
        className="py-20 px-6 max-w-6xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Transformation Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See how we transform basic spaces into sophisticated hybrid homes that inspire productivity and comfort.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentComparison}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-8"
            >
              <div className="relative">
                <img 
                  src={comparisons[currentComparison].before} 
                  alt="Before transformation"
                  className="w-full h-[400px] object-cover rounded-lg shadow-lg border border-gray-200"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Before
                </div>
              </div>
              <div className="relative">
                <img 
                  src={comparisons[currentComparison].after} 
                  alt="After transformation"
                  className="w-full h-[400px] object-cover rounded-lg shadow-lg border border-gray-200"
                />
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  After
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-8">
            <h3 className="text-2xl font-semibold mb-2">{comparisons[currentComparison].title}</h3>
            <p className="text-gray-600">{comparisons[currentComparison].description}</p>
          </div>

          <button 
            onClick={prevComparison}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextComparison}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {comparisons.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentComparison(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentComparison ? 'bg-gray-900' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Experience the Vision Section (renamed from Visualizing Space) */}
      <motion.section 
        className="py-20 px-6 bg-gray-50 snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Experience the Vision
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Immerse yourself in our 3D visualization of the hybrid living concept.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-lg overflow-hidden shadow-2xl"
          >
            <video 
              src={modelVideo}
              autoPlay 
              loop 
              muted 
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >


              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* FlowLight Section */}
      <FlowLightSection />

      {/* Subscription Tiers */}
      <motion.section 
        className="py-20 px-6 max-w-6xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Subscription Tiers
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect hybrid living experience for your lifestyle and budget.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card border-2 border-yellow-400/30 shadow-xl apple-transition apple-hover" style={{
              background: 'linear-gradient(135deg, rgba(254, 249, 195, 0.4) 0%, rgba(254, 240, 138, 0.4) 100%)',
              backdropFilter: 'blur(16px) saturate(180%)',
              WebkitBackdropFilter: 'blur(16px) saturate(180%)'
            }}>
              <CardHeader className="text-center pb-4">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-4 py-2 rounded-full inline-block mb-4">
                  <CardTitle className="text-3xl font-light">Gold Tier</CardTitle>
                </div>
                <div className="text-lg opacity-90 mb-4 text-gray-700">Premium Experience</div>
                <div className="bg-white/50 rounded-lg p-3 inline-block">
                  <div className="text-3xl font-bold text-gray-900">£1,850</div>
                  <div className="text-sm text-gray-600">per month</div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Master bedroom with en-suite
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Private living area
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Dedicated home office
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Premium kitchen access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Private balcony/terrace
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Smart home integration
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card border-2 border-gray-400/30 shadow-xl apple-transition apple-hover" style={{
              background: 'linear-gradient(135deg, rgba(249, 250, 251, 0.4) 0%, rgba(229, 231, 235, 0.4) 100%)',
              backdropFilter: 'blur(16px) saturate(180%)',
              WebkitBackdropFilter: 'blur(16px) saturate(180%)'
            }}>
              <CardHeader className="text-center pb-4">
                <div className="bg-gradient-to-r from-gray-400 to-gray-500 text-white px-4 py-2 rounded-full inline-block mb-4">
                  <CardTitle className="text-3xl font-light">Silver Tier</CardTitle>
                </div>
                <div className="text-lg opacity-90 mb-4 text-gray-700">Essential Experience</div>
                <div className="bg-white/50 rounded-lg p-3 inline-block">
                  <div className="text-3xl font-bold text-gray-900">£1,600</div>
                  <div className="text-sm text-gray-600">per month</div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Double bedroom
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Shared living space
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Shared workspace
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Modern kitchen access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Built-in storage
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    High-speed internet
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Detailed Room Configuration */}
      <motion.section 
        className="py-20 px-6 bg-gray-50 snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Detailed Room Configuration
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our thoughtfully designed spaces with interactive floor plans.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-16">
          {/* Gold Tier Configuration */}
          <div>
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-6 rounded-t-lg">
              <h3 className="text-2xl font-bold">Gold Tier - Premium Suite</h3>
            </div>
            <div className="bg-white p-6 rounded-b-lg shadow-lg">
              <div className="grid md:grid-cols-3 gap-6 items-start">
                <div className="space-y-4">
                  <img 
                    src={goldTierBed1} 
                    alt="Gold Tier Living Space" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <img 
                    src={goldTierBed2} 
                    alt="Gold Tier Work Space" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div 
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedFloorPlan({ src: goldTierFloorPlan, title: "Gold Tier Floor Plan" })}
                >
                  <img 
                    src={goldTierFloorPlan} 
                    alt="Gold Tier Floor Plan" 
                    className="w-full h-64 object-contain bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 hover:border-yellow-400 transition-colors"
                  />
                  <p className="text-center text-sm text-gray-500 mt-2">Click to enlarge floor plan</p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4">Room Features:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Master bedroom with en-suite</li>
                    <li>• Private living area</li>
                    <li>• Dedicated home office</li>
                    <li>• Premium kitchen access</li>
                    <li>• Private balcony/terrace</li>
                    <li>• Walk-in wardrobe</li>
                    <li>• Smart home integration</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Silver Tier Bed 2 Configuration */}
          <div>
            <div className="bg-gradient-to-r from-gray-400 to-gray-500 text-white p-6 rounded-t-lg">
              <h3 className="text-2xl font-bold">Silver Tier - Bed 2</h3>
            </div>
            <div className="bg-white p-6 rounded-b-lg shadow-lg">
              <div className="grid md:grid-cols-3 gap-6 items-start">
                <div className="space-y-4">
                  <img 
                    src={silverTierBed2_1} 
                    alt="Silver Tier Bed 2 Bedroom" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <img 
                    src={silverTierBed2_2} 
                    alt="Silver Tier Bed 2 Living" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div 
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedFloorPlan({ src: silverTierBed2FloorPlan, title: "Silver Tier Bed 2 Floor Plan" })}
                >
                  <img 
                    src={silverTierBed2FloorPlan} 
                    alt="Silver Tier Bed 2 Floor Plan" 
                    className="w-full h-64 object-contain bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors"
                  />
                  <p className="text-center text-sm text-gray-500 mt-2">Click to enlarge floor plan</p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4">Room Features:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Double bedroom</li>
                    <li>• Shared living space</li>
                    <li>• Shared workspace</li>
                    <li>• Modern kitchen access</li>
                    <li>• Built-in storage</li>
                    <li>• High-speed internet</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Silver Tier Bed 3 Configuration */}
          <div>
            <div className="bg-gradient-to-r from-gray-400 to-gray-500 text-white p-6 rounded-t-lg">
              <h3 className="text-2xl font-bold">Silver Tier - Bed 3</h3>
            </div>
            <div className="bg-white p-6 rounded-b-lg shadow-lg">
              <div className="grid md:grid-cols-3 gap-6 items-start">
                <div className="space-y-4">
                  <img 
                    src={silverTierBed3_1} 
                    alt="Silver Tier Bed 3 Bedroom" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <img 
                    src={silverTierBed3_2} 
                    alt="Silver Tier Bed 3 External Office" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div 
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedFloorPlan({ src: silverTierBed3FloorPlan, title: "Silver Tier Bed 3 Floor Plan" })}
                >
                  <img 
                    src={silverTierBed3FloorPlan} 
                    alt="Silver Tier Bed 3 Floor Plan" 
                    className="w-full h-64 object-contain bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors"
                  />
                  <p className="text-center text-sm text-gray-500 mt-2">Click to enlarge floor plan</p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-4">Room Features:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Double bedroom</li>
                    <li>• External garden office</li>
                    <li>• Shared living space</li>
                    <li>• Modern kitchen access</li>
                    <li>• Private outdoor access</li>
                    <li>• Built-in storage</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Diamond Tier - Ultra Premium Section */}
      <motion.section 
        className="py-20 px-6 max-w-6xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              💎
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              Diamond Tier
            </h2>
            <motion.div
              animate={{ 
                rotate: [360, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5
              }}
            >
              💎
            </motion.div>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ultra-premium tier for discerning clients who demand the absolute pinnacle of luxury living.
          </p>
        </motion.div>

        {/* Diamond Tier Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative overflow-hidden">
            {/* Animated Diamond Background */}
            <div className="absolute inset-0 opacity-5">
              <motion.div
                className="absolute inset-0"
                animate={{
                  background: [
                    "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%)",
                    "radial-gradient(circle at 80% 50%, #8b5cf6 0%, transparent 50%)",
                    "radial-gradient(circle at 50% 20%, #06b6d4 0%, transparent 50%)",
                    "radial-gradient(circle at 50% 80%, #3b82f6 0%, transparent 50%)",
                    "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%)"
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white p-8 rounded-t-lg">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-bold">Diamond Tier - Ultra Premium Suite</h3>
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-4xl"
                >
                  💎
                </motion.div>
              </div>
              <p className="text-blue-100 mt-2 text-lg">The pinnacle of hybrid living excellence</p>
            </div>
            
            <div className="relative bg-white p-8 rounded-b-lg shadow-2xl border-l-4 border-r-4 border-b-4 border-gradient-to-r from-blue-500 to-purple-500">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Premium Features */}
                <div>
                  <h4 className="text-2xl font-semibold mb-6 text-gray-900 flex items-center gap-2">
                    <span className="text-2xl">✨</span>
                    Ultra-Luxury Features
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">🏠</span>
                      <div>
                        <p className="font-semibold text-gray-900">Master Suite with Private Ensuite</p>
                        <p className="text-gray-600 text-sm">25-30% larger than Gold tier, premium location</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-purple-600 font-bold">🛏️</span>
                      <div>
                        <p className="font-semibold text-gray-900">Smart Sleep Technology</p>
                        <p className="text-gray-600 text-sm">Sleep Number bed with tracking, Egyptian cotton linens</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-cyan-600 font-bold">🤖</span>
                      <div>
                        <p className="font-semibold text-gray-900">Personal AI Assistant</p>
                        <p className="text-gray-600 text-sm">Voice control for entire room ecosystem</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-green-600 font-bold">📺</span>
                      <div>
                        <p className="font-semibold text-gray-900">Premium Entertainment Suite</p>
                        <p className="text-gray-600 text-sm">55"+ OLED TV, premium streaming, fiber internet</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Concierge Services */}
                <div>
                  <h4 className="text-2xl font-semibold mb-6 text-gray-900 flex items-center gap-2">
                    <span className="text-2xl">🎩</span>
                    Concierge Services
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-yellow-600 font-bold">🧹</span>
                      <div>
                        <p className="font-semibold text-gray-900">Daily Housekeeping</p>
                        <p className="text-gray-600 text-sm">Professional cleaning 6 days/week</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-red-600 font-bold">🍽️</span>
                      <div>
                        <p className="font-semibold text-gray-900">Premium Meal Service</p>
                        <p className="text-gray-600 text-sm">3 gourmet meals/week + grocery delivery</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-indigo-600 font-bold">🎭</span>
                      <div>
                        <p className="font-semibold text-gray-900">Exclusive Experiences</p>
                        <p className="text-gray-600 text-sm">Theater tickets, gallery openings, networking events</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-pink-600 font-bold">💼</span>
                      <div>
                        <p className="font-semibold text-gray-900">Personal Account Manager</p>
                        <p className="text-gray-600 text-sm">Dedicated support + professional services access</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing & Revenue Impact */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="grid md:grid-cols-3 gap-6">
                  <motion.div 
                    className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-3xl font-bold text-blue-600 mb-2">£3,750</div>
                    <div className="text-gray-600 font-medium">Monthly Revenue</div>
                    <div className="text-sm text-gray-500 mt-1">Ultra-premium positioning</div>
                  </motion.div>
                  <motion.div 
                    className="text-center p-6 bg-gradient-to-br from-purple-50 to-cyan-50 rounded-lg border border-purple-200"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-3xl font-bold text-purple-600 mb-2">2x</div>
                    <div className="text-gray-600 font-medium">Gold Tier Premium</div>
                    <div className="text-sm text-gray-500 mt-1">Exceptional value proposition</div>
                  </motion.div>
                  <motion.div 
                    className="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-lg border border-cyan-200"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-3xl font-bold text-cyan-600 mb-2">Zone 1-2</div>
                    <div className="text-gray-600 font-medium">Prime Locations</div>
                    <div className="text-sm text-gray-500 mt-1">London's most desirable areas</div>
                  </motion.div>
                </div>
              </div>

              {/* Investor Appeal */}
              <div className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border-l-4 border-blue-500">
                <h5 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="text-xl">📈</span>
                  Investor Impact
                </h5>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-700"><strong>Higher Margins:</strong> Premium pricing with scalable service delivery</p>
                    <p className="text-gray-700 mt-2"><strong>Brand Elevation:</strong> Positions entire portfolio as luxury lifestyle choice</p>
                  </div>
                  <div>
                    <p className="text-gray-700"><strong>Lower Turnover:</strong> Luxury customers stay longer, reducing vacancy</p>
                    <p className="text-gray-700 mt-2"><strong>Market Differentiation:</strong> Unique positioning in premium co-living space</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Investor FAQ Section */}
      <motion.section 
        className="py-20 px-6 max-w-4xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl"
            >
              ?
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              Investor Questions
            </h2>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get answers to key questions about investing in Hybrid Homes and our vision for the future of premium co-living.
          </p>
        </motion.div>

        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.1 }}
          viewport={{ once: true }}
        >
          {[
            {
              question: "What are the expected returns for Hybrid Homes investors?",
              answer: "Our investment model targets 8-12% annual returns through premium rental yields. With Gold Tier at £1,850/month and Diamond Tier at £3,750/month, properties generate £5,050+ monthly revenue. After management costs and 5% void allowance, investors see strong net returns significantly above traditional rental properties."
            },
            {
              question: "How does the three-tier pricing model maximize revenue?",
              answer: "Our tiered approach captures different market segments: Silver Tier (£1,600) for value-conscious renters, Gold Tier (£1,850) for premium seekers, and Diamond Tier (£3,750) for luxury clients. This diversification reduces vacancy risk while maximizing revenue per property through strategic positioning across price points."
            },
            {
              question: "What makes Hybrid Homes a lower-risk investment than traditional rentals?",
              answer: "Multiple revenue streams per property reduce vacancy impact, premium positioning attracts stable long-term tenants, and our FlowLight system creates community engagement that increases retention. The luxury tiers particularly show lower turnover, with Diamond Tier clients typically staying 18+ months."
            },
            {
              question: "When will the first properties be available for investment?",
              answer: "Q1 2026 launch with initial portfolio of 5-10 properties in London Zones 2-4. We're currently securing prime locations and finalizing partnerships with property developers. Early investors get first access to property selection and preferred investment terms."
            },
            {
              question: "How scalable is the Hybrid Homes investment model?",
              answer: "Highly scalable through standardized systems: FlowLight technology, tier configurations, and management processes can be replicated across properties. Target 50+ properties by 2027, with expansion into other UK cities. Each property follows proven revenue optimization model."
            },
            {
              question: "What ongoing management is required from investors?",
              answer: "Minimal hands-on involvement required. Hybrid Homes handles all tenant management, maintenance, FlowLight system operation, and tier transitions. Investors receive monthly reports and quarterly reviews. Our professional management team ensures consistent service delivery and revenue optimization."
            },
            {
              question: "How does the Diamond Tier justify its premium pricing?",
              answer: "Diamond Tier delivers concierge-level services: daily housekeeping, premium meal delivery, exclusive experiences, and personal account management. Located in Zone 1-2 with luxury furnishings and smart technology. Target market includes investment bankers, consultants, and international executives who value convenience over cost."
            },
            {
              question: "What's the minimum investment and expected commitment period?",
              answer: "Minimum investment varies by property size and location, typically £150,000-£250,000 for deposit and refurbishment. Recommended 3-5 year commitment to maximize returns through market appreciation and rental optimization. Early exit options available with 6-month notice period."
            }
          ].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <FAQItem question={faq.question} answer={faq.answer} />
            </motion.div>
          ))}
        </motion.div>

        {/* Still Have Questions CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-200">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Ready to Invest?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join our exclusive investor network and get first access to premium Hybrid Homes investment opportunities.
            </p>
            <motion.button
              onClick={() => scrollToSection('waitlist-section')}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <TrendingUp className="w-5 h-5" />
              Join Investor Network
            </motion.button>
          </div>
        </motion.div>
      </motion.section>

      {/* Investor Information */}
      <motion.section 
        id="investor-section"
        className="py-20 px-6 max-w-6xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Investor Information
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Strong returns through innovative rental models and premium positioning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="glass-card border border-white/20 apple-transition apple-hover">
            <CardHeader>
              <CardTitle>Property Investment Model</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Property Value:</span>
                  <span className="font-semibold">£400,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Mortgage:</span>
                  <span className="font-semibold">£1,800</span>
                </div>
                <div className="flex justify-between">
                  <span>Management & Maintenance:</span>
                  <span className="font-semibold">£475</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Monthly Costs:</span>
                  <span className="font-semibold">£2,275</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border border-white/20 apple-transition apple-hover">
            <CardHeader>
              <CardTitle>Revenue Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Gold Tier (1 room):</span>
                  <span className="font-semibold">£1,850</span>
                </div>
                <div className="flex justify-between">
                  <span>Silver Tier (2 rooms):</span>
                  <span className="font-semibold">£3,200</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Monthly Income:</span>
                  <span className="font-semibold">£5,050</span>
                </div>
                <div className="flex justify-between">
                  <span>Adjusted for Voids (5%):</span>
                  <span className="font-semibold">£4,797</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-card border border-white/20 apple-transition apple-hover mb-8">
          <CardHeader>
            <CardTitle>Annual Returns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">£23,064</div>
                <div className="text-gray-600">Annual Surplus</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">6.2%</div>
                <div className="text-gray-600">Net Yield</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">£1,922</div>
                <div className="text-gray-600">Monthly Surplus</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button 
            size="lg" 
            className="glass-button text-white apple-transition"
            style={{
              background: 'rgba(17, 24, 39, 0.7)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            }}
            onClick={() => {
              setFormType('investor');
              setShowInvestorForm(true);
            }}
          >
            <div className="flex items-center">
              Discuss Investment Opportunity
              <ExternalLink className="ml-2" size={16} />
            </div>
          </Button>
        </div>
      </motion.section>

      {/* Scaling Roadmap Section - THE FIRE! */}
      <motion.section 
        className="py-20 px-6 max-w-7xl mx-auto snap-start bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg"
            >
              <Rocket className="w-8 h-8" />
            </motion.div>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
            The Climb: From One Home to One Hundred
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-4">
            A bold, scalable model that blends high-quality co-living with strong financial fundamentals.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            This is how we turn £5 million into a design-led, cashflow-positive portfolio.
          </p>
        </motion.div>

        <ScalingRoadmap />

        {/* Key Decision Frameworks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-blue-200">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
              Strategic Decision Points
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">When to Build Tech Platform?</h4>
                <p className="text-sm text-gray-700">Sweet spot: 10-20 homes. Enough scale to justify investment, early enough to integrate smoothly.</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">When to Take Investors?</h4>
                <p className="text-sm text-gray-700">Bootstrap 1-10 homes, seed funding 10-30 homes. Take investment to unlock the next stage, not just to grow faster.</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">When to Expand Cities?</h4>
                <p className="text-sm text-gray-700">Sweet spot: 50-100 homes. Operational systems proven, brand established, capital available.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-orange-200">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <AlertCircle className="w-6 h-6 mr-3 text-orange-600" />
              Risk Mitigation
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-lg">
                <h4 className="font-semibold text-red-900 mb-2">Scaling Too Fast</h4>
                <p className="text-sm text-gray-700">Solution: Pause growth, fix operations, return to core values before expanding further.</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-900 mb-2">Losing the Vibe</h4>
                <p className="text-sm text-gray-700">Solution: Reinforce Hybrid DNA framework, invest heavily in community management.</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">Cash Flow Crunch</h4>
                <p className="text-sm text-gray-700">Solution: Tighten financial controls, delay expansion, seek bridge funding if needed.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Scale Hybrid Homes?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join us in revolutionizing the rental market with design-led, profitable properties.
          </p>
          <Button 
            size="lg" 
            className="glass-button text-white px-8 py-4 text-lg font-semibold apple-transition"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              boxShadow: '0 8px 32px rgba(255, 255, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
            }}
            onClick={() => {
              setFormType('investor');
              setShowInvestorForm(true);
            }}
          >
            <div className="flex items-center">
              Discuss Investment Opportunity
              <ExternalLink className="ml-2" size={20} />
            </div>
          </Button>
        </motion.div>
      </motion.section>

      {/* Enhanced Future Concepts with all 12 images */}
      <motion.section 
        className="py-20 px-6 bg-gray-50 snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Future Concepts
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our vision for the future of hybrid living spaces with our enhanced gallery.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFutureConcept}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <img 
                src={futureConceptsImages[currentFutureConcept].src} 
                alt={futureConceptsImages[currentFutureConcept].title}
                className="w-full h-[500px] object-cover rounded-lg shadow-lg border border-gray-200"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-6 rounded-b-lg">
                <h3 className="text-xl font-semibold mb-2">{futureConceptsImages[currentFutureConcept].title}</h3>
                <p className="text-gray-300">{futureConceptsImages[currentFutureConcept].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        
          <button 
            onClick={prevFutureConcept}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextFutureConcept}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center mt-6 space-x-2">
            {futureConceptsImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentFutureConcept(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentFutureConcept ? 'bg-gray-900' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Ultimate Visio</motion.section>

      {/* Investor Deck Proposal */}
      <motion.section 
        className="py-20 px-6 bg-white snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Hybrid Homes – Investor Summary</h2>
          <p className="text-lg text-gray-600 mb-10">
            A bold, scalable model that blends high-quality co-living with strong financial fundamentals.
            This is how we turn £5 million into a design-led, cashflow-positive portfolio.
          </p>

          <div className="bg-gray-50 shadow-lg rounded-xl p-8 text-left space-y-8">
            {/* The Model */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-2 text-gray-900">The Model</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Acquire 10 London homes and convert each into a premium co-living space</li>
                <li>Each home = 1 Gold Suite (£1,850) + 2 Silver Suites (£1,600)</li>
                <li>Private bedroom, private office, all bills included, hotel-spec finish</li>
                <li>Designed to outperform traditional HMOs in yield and tenant quality</li>
              </ul>
            </motion.div>

            {/* The Numbers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-2 text-gray-900">The Numbers</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-gray-700">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 font-medium">Average property cost:</td>
                      <td className="py-2">£400k (London zones 3-4)</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 font-medium">Monthly income per property:</td>
                      <td className="py-2">£5,050 (£1,850 + £1,600 + £1,600)</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 font-medium">Monthly costs per property:</td>
                      <td className="py-2">£2,128 (mortgage + management + voids)</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 font-medium">Monthly profit per property:</td>
                      <td className="py-2">£1,922</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 font-medium">Portfolio total profit:</td>
                      <td className="py-2">~£19,220/month (£230,640/year)</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 font-medium">Capex per property:</td>
                      <td className="py-2">£30k–£35k (high spec DIY)</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Mortgage strategy:</td>
                      <td className="py-2">Interest-only (maximise cash flow)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              className="text-center pt-6 border-t border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-semibold mb-4 text-gray-900">Ready to Scale Hybrid Homes?</h4>
              <p className="text-gray-600 mb-6">
                Join us in revolutionizing the rental market with design-led, profitable properties.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="glass-button text-white px-8 py-4 text-lg font-medium rounded-2xl apple-transition"
                  style={{
                    background: 'rgba(17, 24, 39, 0.7)',
                    backdropFilter: 'blur(20px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                  onClick={() => {
                    setFormType('investor');
                    setShowInvestorForm(true);
                  }}
                >
                  Discuss Investment Opportunity
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-gray-900 text-gray-900 hover:bg-gray-50 px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => {
                    // Create a mock PDF download
                    const link = document.createElement('a');
                    link.href = '#';
                    link.download = 'Hybrid-Homes-Investment-Blueprint.pdf';
                    link.click();
                  }}
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Blueprint
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Reddit Feedback Section */}
      <motion.section 
        className="py-16 px-6 bg-gray-50 border-t border-gray-200 snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900">Real Feedback. Honest Conversation.</h2>
          <p className="text-lg text-gray-600 mb-6">
            We brought the Hybrid Homes concept to the public Reddit forum. Here's what real people had to say — unfiltered.
          </p>

          {/* Reddit Verified Badge */}
          <motion.div 
            className="mb-8 flex justify-center items-center gap-2 text-sm text-gray-500"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">R</span>
            </div>
            <span>Verified Reddit Feedback</span>
          </motion.div>

          {/* Quote Slider */}
          <motion.div
            className="bg-gray-100 rounded-xl p-6 shadow mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-lg italic text-gray-800">
              "I'm sure there's a market for this kind of thing. There are plenty of people renting that have 3/2 wfh and office weeks."
            </blockquote>
            <p className="text-sm mt-4 text-gray-500">— WinkyNurdo</p>
          </motion.div>

          <motion.div
            className="bg-gray-100 rounded-xl p-6 shadow mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-lg italic text-gray-800">
              "This actually makes a lot of sense for London's rental market. The dedicated workspace is exactly what remote workers need."
            </blockquote>
            <p className="text-sm mt-4 text-gray-500">— Community Member</p>
          </motion.div>

          <div className="text-center">
            <Button 
              variant="outline" 
              size="lg"
              className="border-orange-500 text-orange-600 hover:bg-orange-50"
            >
              <a href="https://www.reddit.com/r/london/comments/1mkxcb3/room_separate_private_office_does_this_coliving/?utm_source=share&utm_medium=web3x&utm_name=web3xcss&utm_term=1&utm_content=share_button" target="_blank" rel="noopener noreferrer">
                View Reddit Discussion
              </a>
            </Button>
          </div>
        </motion.div>
      </motion.section>

      {/* Investor Insights Section */}
      <InvestorInsightsSection />

      {/* Enhanced Be Part of Future Section (from Public Deck) */}
      <motion.section
        id="waitlist-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white"
      >
        {/* Enhanced Background pattern with more twinkles */}
        <div className="absolute inset-0">
          <ParticleField />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-purple-900/50 to-indigo-900/50" />
        </div>

        <div className="relative z-10 py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Rocket className="w-16 h-16 mx-auto mb-6 text-blue-400" />
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Be Part of the Future
                </h2>
                <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed">
                  Join the revolution in rental living. Hybrid Homes isn't just accommodation—it's a lifestyle platform that commands premium pricing through genuine innovation.
                </p>
              </motion.div>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8 mb-16"
            >
              {[
                {
                  icon: TrendingUp,
                  title: "High-Yield Investment",
                  description: "8-12% annual returns through premium rental yields in an underserved market segment"
                },
                {
                  icon: Building,
                  title: "Scalable Model",
                  description: "Proven concept ready for portfolio expansion across multiple properties and locations"
                },
                {
                  icon: Users,
                  title: "Market Validated",
                  description: "Strong community interest and demand validation from target demographic"
                }
              ].map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
                  >
                    <Icon className="w-12 h-12 text-blue-400 mb-4" />
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="opacity-90 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Email Capture Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto mb-16"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-4 text-center">Get Exclusive Access</h3>
                <p className="text-center opacity-90 mb-6">
                  Be the first to know about investment opportunities and new property launches.
                </p>
                
                {!isSubmitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Joining...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-2" />
                          Join Now
                        </div>
                      )}
                    </Button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                  >
                    <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold mb-2">Welcome to the Future!</h4>
                    <p className="opacity-90">You'll be the first to know about our latest developments.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Bottom Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            >
              {[
                { value: "8-12%", label: "Annual Returns" },
                { value: "Q1 2026", label: "Launch" },
                { value: "£1,850", label: "Monthly Revenue" },
                { value: "100%", label: "Market Validated" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                >
                  <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-2">{stat.value}</div>
                  <div className="text-sm opacity-90">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* About Me Section */}
      <motion.section 
        className="py-20 bg-gray-100 snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light mb-6">About Me</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <img
                src={jayHeadshot}
                alt="Jay - Founder of Hybrid Homes"
                className="w-64 h-64 rounded-full mx-auto md:mx-0 mb-6 object-cover shadow-lg"
              />
              <div className="text-center md:text-left">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  <a 
                    href="https://www.linkedin.com/in/ajai-chohan-0a104593/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <Linkedin className="mr-2" size={16} />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-4">Jay Chohan</h3>
                <p className="text-lg text-gray-600 mb-6">
                  London-based architectural designer and technologist with a passion for creating spaces that adapt to real life.
                </p>
              </div>

              <div className="space-y-4 text-gray-700">
                <p>
                  This project was born from a personal turning point — navigating a change in personal circumstance, while living in a house that suddenly didn't fit my life anymore. It forced me to ask a bigger question: What should a home be when life changes?
                </p>
                
                <p>
                  Traditional rentals assume static lives, but reality is fluid. We change jobs, relationships evolve, work patterns shift. Yet our homes remain rigid, forcing us to adapt to them rather than the other way around.
                </p>
                
                <p>
                  Hybrid Homes isn't just a business concept — it's a philosophy born from lived experience. Having worked across architecture, construction, and property investment, I've seen firsthand how the built environment can either support or constrain how we live.
                </p>
                
                <p>
                  My vision is simple: homes that bend with life's changes, not against them. Spaces that understand that today's remote worker might be tomorrow's entrepreneur, that relationships evolve, that careers pivot.
                </p>
                
                <p>
                  This isn't just about furniture and floor plans. It's about creating a new model for how we think about home itself.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section 
        className="py-20 px-6 bg-white text-center snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
            Ready to Experience Hybrid Living?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Contact us to learn more about our available spaces and investment opportunities.
          </p>
          <Button 
            size="lg" 
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-lg font-medium"
          >
            <a href="mailto:build@archextension.co.uk">Get In Touch</a>
          </Button>
        </motion.div>
      </motion.section>

      {/* Ultimate Vision Statement Section - Final Section */}
      <motion.section 
        className="py-20 px-6 max-w-6xl mx-auto snap-start"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img 
            src={ultimateVisionStatement} 
            alt="Ultimate Vision Statement" 
            className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
          />
        </motion.div>
      </motion.section>

      {/* Floor Plan Modal */}
      <AnimatePresence>
        {selectedFloorPlan && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFloorPlan(null)}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-lg overflow-hidden shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
                onClick={() => setSelectedFloorPlan(null)}
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={selectedFloorPlan.src}
                alt={selectedFloorPlan.title}
                className="w-full h-full object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-white text-xl font-semibold">{selectedFloorPlan.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Hybrid Popup with Easter Egg */}
      <HybridPopup setShowWaitlistForm={setShowWaitlistForm} />
      
      {/* Form Popups */}
      <InvestorForm 
        isOpen={showInvestorForm} 
        onClose={() => setShowInvestorForm(false)} 
        type={formType}
      />
      <WaitlistForm 
        isOpen={showWaitlistForm} 
        onClose={() => setShowWaitlistForm(false)} 
      />
    </div>
  )
}

export default App
