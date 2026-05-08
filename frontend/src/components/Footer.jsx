import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  CreditCard,
  Truck,
  Shield,
  Headphones
} from 'lucide-react'

const Footer = () => {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    company: [
      { label: t('common.about'), path: '/about' },
      { label: t('common.contact'), path: '/contact' },
      { label: t('common.careers'), path: '/careers' },
      { label: t('common.press'), path: '/press' },
    ],
    support: [
      { label: t('common.helpCenter'), path: '/help' },
      { label: t('common.shipping'), path: '/shipping' },
      { label: t('common.returns'), path: '/returns' },
      { label: t('common.faq'), path: '/faq' },
    ],
    legal: [
      { label: t('common.privacyPolicy'), path: '/privacy' },
      { label: t('common.termsOfService'), path: '/terms' },
      { label: t('common.cookiePolicy'), path: '/cookies' },
    ],
  }

  const features = [
    { 
      icon: Truck, 
      title: t('common.freeShipping'), 
      description: t('common.freeShippingDesc') || 'Free shipping on orders over $200' 
    },
    { 
      icon: Shield, 
      title: t('common.securePayment'), 
      description: t('common.securePaymentDesc') || '100% secure payment' 
    },
    { 
      icon: Headphones, 
      title: t('common.support'), 
      description: t('common.supportDesc') || '24/7 customer support' 
    },
    { 
      icon: CreditCard, 
      title: t('common.easyReturns'), 
      description: t('common.easyReturnsDesc') || '30 days easy returns' 
    },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Features Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs sm:text-sm">{feature.title}</h4>
                  <p className="text-[10px] sm:text-xs text-gray-400 hidden sm:block">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-2 sm:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold mb-4">{t('common.appName') || 'E-Commerce'}</h3>
            <p className="text-gray-400 mb-6 text-xs sm:text-sm">
              {t('common.footerDescription') || 'Your one-stop destination for quality products at unbeatable prices. Shop with confidence and enjoy a seamless shopping experience.'}
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-xs sm:text-sm">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
                <span className="text-gray-300">{t('common.contactAddress') || '123 Commerce Street, Business City, BC 12345'}</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-xs sm:text-sm">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
                <span className="text-gray-300">{t('common.phoneNumber') || '+1 (555) 123-4567'}</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse text-xs sm:text-sm">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
                <span className="text-gray-300">{t('common.contactEmail') || 'support@ecommerce.com'}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('common.company') || 'Company'}</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('common.support') || 'Support'}</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t('common.legal') || 'Legal'}</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-xs sm:text-sm text-gray-400 text-center md:text-left">
              © {currentYear} {t('common.appName') || 'E-Commerce'}. {t('common.allRightsReserved') || 'All rights reserved.'}
            </p>
            <div className="flex items-center space-x-3 sm:space-x-4 rtl:space-x-reverse">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
