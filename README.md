# Hand of Giving - Relief Program Application

A modern charity relief program application built with **Nuxt.js 4** and **Supabase**, designed to help organizations efficiently manage relief applications with advanced features like IP-based submission tracking, admin controls, and responsive design.

![Hand of Giving Logo](./public/logo.png)

## 🌟 Features

### 📝 **Application Management**
- **Comprehensive Form**: Multi-section form with personal information, location details, and document uploads
- **Real-time Validation**: Client-side validation with user-friendly error messages
- **Document Upload**: Support for PDF, PNG, JPG files up to 5MB each (maximum 5 files)
- **Progress Tracking**: Visual feedback during form submission process

### 🔒 **Security & Control**
- **IP-Based Tracking**: Prevents duplicate submissions from the same device/IP address
- **Browser Fingerprinting**: Additional layer of duplicate prevention
- **Capacity Management**: Configurable limits on total applications
- **Admin Override**: Allow multiple submissions when needed

### 👨‍💼 **Admin Dashboard**
- **Real-time Statistics**: Application counts, capacity usage, and device tracking
- **Settings Management**: Configure submission limits and permissions
- **Data Export**: Export applications to CSV format
- **Application Monitoring**: View recent submissions with detailed information

### 🎨 **Design & UX**
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Professional Branding**: Clean green and white color scheme with charity logo
- **Accessibility**: WCAG compliant with proper contrast ratios and keyboard navigation
- **Modern UI**: Smooth animations, hover effects, and professional styling

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 8+
- Supabase account and project
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/charity-relief-nuxt.git
   cd charity-relief-nuxt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your Supabase credentials:
   ```env
   NUXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NUXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **Set up the database**
   - Log in to your Supabase dashboard
   - Go to SQL Editor
   - Run the SQL commands from `database-schema.sql`

5. **Start development server**
   ```bash
   npm run dev
   ```
   
   Visit `http://localhost:3000` to see the application.

## 🗄️ Database Setup

The application uses three main tables in Supabase:

### `relief_applications`
Stores all relief program applications with personal information and documents.

### `ip_submissions` 
Tracks IP addresses and submission attempts to prevent duplicates.

### `admin_settings`
Configuration settings for the admin dashboard and application limits.

Run the complete schema from `database-schema.sql` to set up all tables, indexes, and security policies.

## 📱 Usage

### For Applicants
1. **Fill out the form** with personal information, location details, and current situation
2. **Upload supporting documents** (ID, proof of displacement, etc.)
3. **Submit application** and receive immediate confirmation
4. **Track status** through the system (if implemented)

### For Administrators
1. **Access admin dashboard** via the header button
2. **Monitor statistics** including total applications and capacity usage
3. **Configure settings** such as maximum applications and submission rules
4. **Export data** for analysis and reporting
5. **Manage applications** and review submissions

## 🛠️ Development

### Project Structure
```
charity-relief-nuxt/
├── assets/css/           # Global styles and Tailwind CSS
├── components/           # Vue components
│   ├── AppHeader.vue     # Header with navigation
│   ├── AppFooter.vue     # Footer with contact info
│   ├── ReliefApplicationForm.vue  # Main application form
│   └── AdminDashboard.vue         # Admin control panel
├── composables/          # Vue composables
│   ├── useSupabase.js    # Supabase client and services
│   └── useValidation.js  # Form validation utilities
├── pages/                # Nuxt pages
│   └── index.vue         # Main application page
├── public/               # Static assets
│   └── logo.png          # Charity logo
├── database-schema.sql   # Complete database schema
├── nuxt.config.ts        # Nuxt configuration
└── README.md             # This file
```

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run generate     # Generate static site
```

### Environment Variables
| Variable | Description | Required |
|----------|-------------|----------|
| `NUXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NUXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |
| `NUXT_PUBLIC_APP_NAME` | Application name | No |
| `NUXT_PUBLIC_CONTACT_EMAIL` | Contact email for footer | No |

## 🔧 Configuration

### Admin Settings
Configure the application through the admin dashboard or directly in the database:

- **max_applications**: Maximum number of applications allowed (default: 1000)
- **allow_multiple_submissions**: Allow multiple submissions from same IP (default: false)

### Customization
- **Branding**: Replace `public/logo.png` with your organization's logo
- **Colors**: Modify CSS custom properties in `assets/css/main.css`
- **Contact Info**: Update footer links and contact information
- **Form Fields**: Customize form fields in `ReliefApplicationForm.vue`

## 📊 Features in Detail

### IP-Based Submission Control
The application uses a sophisticated system to prevent duplicate submissions:

1. **IP Address Tracking**: Records the user's IP address with each submission
2. **Browser Fingerprinting**: Creates a unique identifier based on browser characteristics
3. **Duplicate Prevention**: Checks against existing submissions before allowing new ones
4. **Admin Override**: Administrators can disable duplicate prevention when needed

### Form Validation
Comprehensive validation ensures data quality:

- **Required Fields**: First name, last name, ID number, displaced place, situation
- **Format Validation**: ID number format, email addresses, phone numbers
- **File Validation**: Document type, size limits, and quantity restrictions
- **Real-time Feedback**: Immediate validation as users type

### Responsive Design
The application works seamlessly across all devices:

- **Mobile First**: Optimized for mobile devices with touch-friendly interfaces
- **Tablet Support**: Adapted layouts for tablet screens
- **Desktop Experience**: Full-featured interface for desktop users
- **Cross-browser**: Compatible with all modern web browsers

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options

1. **Vercel** (Recommended for Nuxt.js)
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   - Connect your GitHub repository
   - Set build command: `npm run generate`
   - Set publish directory: `dist`

3. **Traditional Hosting**
   ```bash
   npm run generate
   # Upload dist/ folder to your web server
   ```

4. **Node.js Server**
   ```bash
   npm run build
   node .output/server/index.mjs
   ```

### Environment Variables for Production
Ensure all environment variables are set in your deployment platform:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables
- Other platforms: Follow their specific documentation

## 🔐 Security Considerations

- **Row Level Security**: Enabled on all Supabase tables
- **Input Sanitization**: All form inputs are sanitized before database storage
- **File Upload Security**: Restricted file types and size limits
- **Rate Limiting**: IP-based submission tracking prevents abuse
- **HTTPS**: Always use HTTPS in production environments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- **Email**: info@handofgiving.org
- **Phone**: +1 (555) 123-4567
- **Issues**: [GitHub Issues](https://github.com/your-username/charity-relief-nuxt/issues)

## 🙏 Acknowledgments

- **Nuxt.js Team** for the amazing framework
- **Supabase** for the backend infrastructure
- **Tailwind CSS** for the utility-first CSS framework
- **Vue.js Community** for the excellent ecosystem

---

**Hand of Giving** - Making a difference together 🤝

Built with ❤️ using Nuxt.js and Supabase
