<template>
  <footer class="bg-white border-t border-gray-200 mt-auto">
    <div class="container-responsive py-12">
      <!-- Main Footer Content -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <!-- Organization Info -->
        <div class="lg:col-span-2">
          <div class="flex items-center space-x-3 mb-4">
            <img src="/logo.png" alt="Hand of Giving" class="h-8 w-8" />
            <h3 class="text-xl font-bold text-charity-green-700">Hand of Giving</h3>
          </div>
          <p class="text-gray-600 mb-4 leading-relaxed">
            Dedicated to providing relief and support to those in need. Together, we can make a 
            meaningful difference in people's lives and build stronger, more compassionate communities.
          </p>
          <p class="text-sm text-gray-500">
            <strong>Registered Charity • Tax ID:</strong> 12-3456789
          </p>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-lg font-semibold text-gray-800 mb-4">Contact Us</h4>
          <div class="space-y-3">
            <a 
              href="mailto:info@handofgiving.org" 
              class="flex items-center space-x-2 text-gray-600 hover:text-charity-green-600 transition-colors"
            >
              <div class="w-5 h-5">📧</div>
              <span>info@handofgiving.org</span>
            </a>
            <a 
              href="tel:+15551234567" 
              class="flex items-center space-x-2 text-gray-600 hover:text-charity-green-600 transition-colors"
            >
              <div class="w-5 h-5">📞</div>
              <span>+1 (555) 123-4567</span>
            </a>
            <div class="flex items-center space-x-2 text-gray-600">
              <div class="w-5 h-5">📍</div>
              <span>123 Charity Street, Hope City</span>
            </div>
          </div>

          <!-- Office Hours -->
          <div class="mt-6">
            <h5 class="font-semibold text-gray-700 mb-2">Office Hours</h5>
            <div class="text-sm text-gray-600 space-y-1">
              <div class="flex justify-between">
                <span>Monday - Friday:</span>
                <span>9:00 AM - 5:00 PM</span>
              </div>
              <div class="flex justify-between">
                <span>Saturday:</span>
                <span>10:00 AM - 2:00 PM</span>
              </div>
              <div class="flex justify-between">
                <span>Sunday:</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-lg font-semibold text-gray-800 mb-4">Quick Links</h4>
          <div class="space-y-2">
            <a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors">
              About Our Mission
            </a>
            <a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors">
              How We Help
            </a>
            <a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors">
              Volunteer Opportunities
            </a>
            <a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors">
              Donate Now
            </a>
            <a href="#" class="block text-gray-600 hover:text-charity-green-600 transition-colors">
              Contact Support
            </a>
          </div>
        </div>
      </div>

      <!-- Social Media -->
      <div class="border-t border-gray-200 pt-8 mb-8">
        <div class="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div>
            <h4 class="text-lg font-semibold text-gray-800 mb-2">Connect With Us</h4>
            <div class="flex space-x-4">
              <a 
                href="#" 
                class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <div class="text-sm">f</div>
              </a>
              <a 
                href="#" 
                class="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors"
                aria-label="Follow us on Twitter"
              >
                <div class="text-sm">t</div>
              </a>
              <a 
                href="#" 
                class="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors"
                aria-label="Follow us on Instagram"
              >
                <div class="text-sm">📷</div>
              </a>
            </div>
          </div>

          <!-- Newsletter Signup -->
          <div class="text-center sm:text-right">
            <h5 class="font-semibold text-gray-700 mb-2">Stay Updated</h5>
            <p class="text-sm text-gray-600 mb-3">Subscribe to our newsletter for updates on relief programs and community initiatives.</p>
            <div class="flex space-x-2">
              <UInput 
                placeholder="Your email address"
                class="flex-1"
              />
              <UButton class="btn-charity-primary">
                Subscribe
              </UButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Footer -->
      <div class="border-t border-gray-200 pt-6">
        <div class="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div class="text-sm text-gray-600">
            © 2025 Hand of Giving. All rights reserved.
            <span class="mx-2">•</span>
            <span class="text-charity-green-600 font-medium">Making a difference 🤝 together</span>
          </div>
          <div class="flex space-x-6 text-sm">
            <a href="#" class="text-gray-600 hover:text-charity-green-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" class="text-gray-600 hover:text-charity-green-600 transition-colors">
              Terms of Service
            </a>
            <a href="#" class="text-gray-600 hover:text-charity-green-600 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
        
        <!-- Verification Badge -->
        <div class="text-center mt-6">
          <div class="inline-flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm">
            <div class="w-4 h-4">✓</div>
            <span class="font-medium">Verified Charity Organization</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Footer component for Nuxt.js charity application
</script>
