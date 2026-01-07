'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { motion } from 'framer-motion'
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle,
  Star,
  Award,
  Truck,
  Clock,
  Shield,
  Palette,
  ArrowRight,
  ChevronRight,
  Package,
  FileText,
  BarChart3,
  Image as ImageIcon,
  Users,
  Zap,
  Heart,
  Sparkles
} from 'lucide-react'

export default function ChocolatePackagingWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  })

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // API call will be added after frontend is complete
    alert('Thank you for your inquiry! We will contact you within 24 hours.')
    setFormData({ name: '', email: '', phone: '', company: '', message: '' })
  }

  const whatsappNumber = '918418814406'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-amber-600" />
              <span className="text-xl font-bold text-amber-900">ChocoWrap</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('home')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('products')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                Products
              </button>
              <button onClick={() => scrollToSection('design-services')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                Design Services
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                How It Works
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                Gallery
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-amber-600 transition-colors">
                Contact
              </button>
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              <Button
                variant="outline"
                className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                onClick={() => window.open(`https://wa.me/${whatsappNumber}`, '_blank')}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                Home
              </button>
              <button onClick={() => scrollToSection('products')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                Products
              </button>
              <button onClick={() => scrollToSection('design-services')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                Design Services
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                How It Works
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                Pricing
              </button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                Gallery
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 font-medium hover:text-amber-600">
                Contact
              </button>
              <Button
                variant="outline"
                className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                onClick={() => window.open(`https://wa.me/${whatsappNumber}`, '_blank')}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                WhatsApp Now
              </Button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative py-20 md:py-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                  Premium Packaging Solutions
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 mb-6 leading-tight">
                  Custom Chocolate Wrappers & Packaging Solutions
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  India's leading manufacturer of premium chocolate packaging. Bulk supply, custom design, and fast delivery across the country.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button
                    size="lg"
                    className="bg-amber-600 hover:bg-amber-700 text-white"
                    onClick={() => scrollToSection('contact')}
                  >
                    <FileText className="h-5 w-5 mr-2" />
                    Get Free Sample Design
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}`, '_blank')}
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    WhatsApp Now
                  </Button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Bulk Orders</span>
                      </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Custom Design</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Premium Quality</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Pan-India Delivery</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img
                  src="/chocolate-wrapper-hero.png"
                  alt="Premium Chocolate Wrappers"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </motion.div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-20 left-0 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-30 -z-10" />
          <div className="absolute bottom-20 right-0 w-96 h-96 bg-amber-200 rounded-full blur-3xl opacity-30 -z-10" />
        </section>

        {/* Trust Badges Section */}
        <section className="py-12 bg-amber-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Award className="h-12 w-12 text-amber-600" />
                </div>
                <h3 className="font-semibold text-amber-900">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">ISO certified printing</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Clock className="h-12 w-12 text-amber-600" />
                </div>
                <h3 className="font-semibold text-amber-900">On-Time Delivery</h3>
                <p className="text-sm text-muted-foreground">Reliable logistics</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Palette className="h-12 w-12 text-amber-600" />
                </div>
                <h3 className="font-semibold text-amber-900">Custom Design</h3>
                <p className="text-sm text-muted-foreground">Free sample designs</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  <Shield className="h-12 w-12 text-amber-600" />
                </div>
                <h3 className="font-semibold text-amber-900">Trusted by 500+</h3>
                <p className="text-sm text-muted-foreground">Happy customers</p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                Our Products
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                Premium Chocolate Packaging Solutions
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose from our wide range of chocolate wrappers designed for every business need
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Chocolate Wrappers */}
              <Card className="border-amber-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <Package className="h-6 w-6 text-amber-600" />
                  </div>
                  <CardTitle className="text-amber-900">Chocolate Wrappers</CardTitle>
                  <CardDescription>Standard paper wrappers for chocolate bars</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      Multiple sizes available
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      MOQ: 1000 pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      Full color printing
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Chocolate Wrappers`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>

              {/* Foil Wrappers */}
              <Card className="border-amber-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <Sparkles className="h-6 w-6 text-amber-600" />
                  </div>
                  <CardTitle className="text-amber-900">Foil Wrappers</CardTitle>
                  <CardDescription>Premium foil wrappers for luxury chocolates</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      Gold & silver options
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      MOQ: 500 pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      Hot stamping available
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Foil Wrappers`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>

              {/* Laminated Wrappers */}
              <Card className="border-amber-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-amber-600" />
                  </div>
                  <CardTitle className="text-amber-900">Laminated Wrappers</CardTitle>
                  <CardDescription>Durable laminated wrappers with premium finish</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      Matte & glossy finish
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      MOQ: 1000 pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                      Moisture resistant
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Laminated Wrappers`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>

              {/* Eco-Friendly Wrappers */}
              <Card className="border-amber-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-amber-900">Eco-Friendly Wrappers</CardTitle>
                  <CardDescription>Sustainable packaging for conscious brands</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-green-600 mr-2" />
                      Biodegradable materials
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-green-600 mr-2" />
                      MOQ: 1000 pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <ChevronRight className="h-4 w-4 text-green-600 mr-2" />
                      100% recyclable
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Eco-Friendly Wrappers`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>

              {/* Event Wrappers */}
              <Card className="border-amber-200 hover:shadow-lg transition-shadow md:col-span-2">
                <CardHeader>
                  <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <Star className="h-6 w-6 text-amber-600" />
                  </div>
                  <CardTitle className="text-amber-900">Custom Event Wrappers</CardTitle>
                  <CardDescription>Specialized wrappers for birthdays, weddings, festivals</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-center text-sm">
                          <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                          Birthday & anniversary designs
                        </li>
                        <li className="flex items-center text-sm">
                          <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                          Wedding & celebration themes
                        </li>
                        <li className="flex items-center text-sm">
                          <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                          Festival special collections
                        </li>
                      </ul>
                    </div>
                    <div>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-center text-sm">
                          <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                          Corporate gifting options
                        </li>
                        <li className="flex items-center text-sm">
                          <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                          MOQ: 500 pieces
                        </li>
                        <li className="flex items-center text-sm">
                          <ChevronRight className="h-4 w-4 text-amber-600 mr-2" />
                          Rush delivery available
                        </li>
                      </ul>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Event Wrappers`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Design Services Section */}
        <section id="design-services" className="py-20 bg-amber-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/chocolate-design-process.png"
                  alt="Design Process"
                  className="rounded-2xl shadow-lg w-full"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                  Design Services
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">
                  Free Sample Design Process
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Our professional designers create custom packaging that perfectly represents your brand. We offer unlimited revisions until you're completely satisfied.
                </p>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Palette className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-amber-900 mb-2">Custom Branding</h3>
                      <p className="text-sm text-muted-foreground">
                        Logo placement, flavor labels, weight specifications, and ingredient information integrated seamlessly
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-amber-900 mb-2">Professional Designers</h3>
                      <p className="text-sm text-muted-foreground">
                        Experienced designers who understand chocolate packaging industry standards
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-amber-900 mb-2">Approval Workflow</h3>
                      <p className="text-sm text-muted-foreground">
                        Review digital proofs, request unlimited revisions, and approve before production
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    size="lg"
                    className="bg-amber-600 hover:bg-amber-700 text-white"
                    onClick={() => scrollToSection('contact')}
                  >
                    <FileText className="h-5 w-5 mr-2" />
                    Request Free Sample Design
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                Simple Process
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get your custom chocolate packaging in 5 simple steps
              </p>
            </motion.div>

            <div className="grid md:grid-cols-5 gap-6">
              {[
                {
                  icon: <MessageCircle className="h-8 w-8 text-amber-600" />,
                  title: "Requirement Discussion",
                  description: "Share your packaging needs and brand requirements"
                },
                {
                  icon: <Palette className="h-8 w-8 text-amber-600" />,
                  title: "Free Sample Design",
                  description: "Our designers create custom mockups for your approval"
                },
                {
                  icon: <CheckCircle className="h-8 w-8 text-amber-600" />,
                  title: "Client Approval",
                  description: "Review and approve the design before production"
                },
                {
                  icon: <Package className="h-8 w-8 text-amber-600" />,
                  title: "Printing & Quality Check",
                  description: "High-quality printing with strict quality control"
                },
                {
                  icon: <Truck className="h-8 w-8 text-amber-600" />,
                  title: "Delivery",
                  description: "Fast and reliable pan-India delivery"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="relative">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="font-semibold text-amber-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 bg-amber-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                Transparent Pricing
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                Pricing & Minimum Order Quantity
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Competitive pricing with bulk discounts. Contact us for exact quotes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Starter */}
              <Card className="border-amber-200">
                <CardHeader>
                  <CardTitle className="text-amber-900">Starter</CardTitle>
                  <CardDescription>For small businesses & startups</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-amber-900">₹0.50</span>
                    <span className="text-muted-foreground">/piece</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      MOQ: 1000 pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Standard paper wrappers
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Full color printing
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      1 design revision
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Starter plan`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>

              {/* Professional */}
              <Card className="border-amber-600 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-amber-600 text-white">Most Popular</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-amber-900">Professional</CardTitle>
                  <CardDescription>For growing brands</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-amber-900">₹0.35</span>
                    <span className="text-muted-foreground">/piece</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      MOQ: 5000 pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Laminated wrappers
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Premium finish options
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      3 design revisions
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Professional plan`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>

              {/* Enterprise */}
              <Card className="border-amber-200">
                <CardHeader>
                  <CardTitle className="text-amber-900">Enterprise</CardTitle>
                  <CardDescription>For large manufacturers</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-amber-900">₹0.25</span>
                    <span className="text-muted-foreground">/piece</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      MOQ: 10000+ pieces
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Custom materials & finishes
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Priority production
                    </li>
                    <li className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      Unlimited revisions
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=I'm interested in Enterprise plan`, '_blank')}
                  >
                    Get Quote
                  </Button>
                </CardContent>
              </Card>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-8">
              *Exact pricing depends on design complexity, materials, and quantity. Contact us via WhatsApp or call for detailed quotes.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                Our Portfolio
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                Gallery & Portfolio
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our collection of premium chocolate wrapper designs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src="/chocolate-wrapper-products.png"
                  alt="Product Collection"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-white font-semibold">Product Collection</h3>
                    <p className="text-white/80 text-sm">Premium wrapper designs</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src="/chocolate-wrapper-events.png"
                  alt="Event Wrappers"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-white font-semibold">Event Wrappers</h3>
                    <p className="text-white/80 text-sm">Wedding & birthday designs</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <img
                  src="/chocolate-gallery-1.png"
                  alt="Luxury Collection"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-white font-semibold">Luxury Collection</h3>
                    <p className="text-white/80 text-sm">Premium gold accents</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-amber-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <Badge className="mb-4 bg-amber-100 text-amber-700 hover:bg-amber-100">
                Get In Touch
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                Contact Us
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ready to elevate your chocolate packaging? Get in touch today!
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="border-amber-200">
                <CardHeader>
                  <CardTitle className="text-amber-900">Send Us a Message</CardTitle>
                  <CardDescription>Fill out the form and we'll get back to you within 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name *</label>
                        <Input
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email *</label>
                        <Input
                          required
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Phone Number *</label>
                        <Input
                          required
                          type="tel"
                          placeholder="+91 84188 14406"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Company Name</label>
                        <Input
                          placeholder="Your Company"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Message *</label>
                      <Textarea
                        required
                        placeholder="Tell us about your requirements..."
                        className="min-h-[120px]"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Send Inquiry
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-amber-200">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                          <Phone className="h-6 w-6 text-amber-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-amber-900">Phone</h3>
                          <a href="tel:+919876543210" className="text-sm text-muted-foreground hover:text-amber-600">
                            +91 84188 14406
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <MessageCircle className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-amber-900">WhatsApp</h3>
                          <a
                            href={`https://wa.me/${whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-muted-foreground hover:text-green-600"
                          >
                            Chat Now
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                          <Mail className="h-6 w-6 text-amber-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-amber-900">Email</h3>
                          <a href="mailto:info@chocowrap.in" className="text-sm text-muted-foreground hover:text-amber-600">
                            info@chocowrap.in
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-amber-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-amber-900">Location</h3>
                          <p className="text-sm text-muted-foreground">
                            Lucknow, India
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-amber-200 bg-gradient-to-br from-amber-100 to-amber-50">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-amber-900 mb-4 flex items-center">
                      <Zap className="h-5 w-5 text-amber-600 mr-2" />
                      Quick Response
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get instant responses on WhatsApp. Our team is available Monday to Saturday, 9 AM to 7 PM.
                    </p>
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => window.open(`https://wa.me/${whatsappNumber}`, '_blank')}
                    >
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Chat on WhatsApp
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-amber-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Package className="h-8 w-8" />
                <span className="text-xl font-bold">ChocoWrap</span>
              </div>
              <p className="text-amber-100 text-sm">
                India's leading manufacturer of premium chocolate packaging solutions. Quality, reliability, and customer satisfaction.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="border-amber-600 text-amber-100 hover:bg-amber-800">
                  <MessageCircle className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => scrollToSection('home')} className="text-amber-100 hover:text-white text-sm">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('products')} className="text-amber-100 hover:text-white text-sm">
                    Products
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('design-services')} className="text-amber-100 hover:text-white text-sm">
                    Design Services
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('pricing')} className="text-amber-100 hover:text-white text-sm">
                    Pricing
                  </button>
                </li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-semibold mb-4">Our Products</h3>
              <ul className="space-y-2">
                <li>
                  <span className="text-amber-100 text-sm">Chocolate Wrappers</span>
                </li>
                <li>
                  <span className="text-amber-100 text-sm">Foil Wrappers</span>
                </li>
                <li>
                  <span className="text-amber-100 text-sm">Laminated Wrappers</span>
                </li>
                <li>
                  <span className="text-amber-100 text-sm">Eco-Friendly Wrappers</span>
                </li>
                <li>
                  <span className="text-amber-100 text-sm">Event Wrappers</span>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-amber-100">
                  <Phone className="h-4 w-4 mr-2" />
                  +91 84188 14406
                </li>
                <li className="flex items-center text-sm text-amber-100">
                  <Mail className="h-4 w-4 mr-2" />
                  info@chocowrap.in
                </li>
                <li className="flex items-center text-sm text-amber-100">
                  <MapPin className="h-4 w-4 mr-2" />
                  Lucknow, India
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-amber-800" />

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-amber-100">
            <p>© 2024 ChocoWrap. All rights reserved.</p>
            <p>Made with ❤️ in India</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  )
}

function Send({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}
