# Build a Complete Social Media Video Downloader Website

Act as a senior full-stack developer, UI/UX designer, and software architect. Build a complete, modern, production-minded social media video downloader website with a premium **Green + White design system**.

## 1. Project Goal

Create an easy-to-use video downloader website where users can visit the website, paste a video URL, select their preferred download quality when available, and download the video.

Supported platforms:
- Facebook
- TikTok
- Instagram

**Core user flow: Open website → Paste URL → Click Download → Preview available video information → Download.**

No login, signup, account creation, or unnecessary steps.

## 2. Design System

Create a polished, professional, modern UI with a consistent green-and-white theme.

Suggested colors:
- Primary Green: `#16A34A`
- Dark Green: `#166534`
- Light Green: `#F0FDF4`
- White: `#FFFFFF`
- Main Text: `#17211B`
- Secondary Text: `#647067`
- Border: `#E5EDE7`
- Error: `#DC2626`

Design requirements:
- Clean, premium SaaS-style visual design.
- Beautiful typography and consistent spacing.
- Rounded cards and subtle shadows.
- Attractive green gradient accents used sparingly.
- Smooth hover effects and micro-interactions.
- Clear visual hierarchy and readable text.
- Responsive layouts for mobile, tablet, and desktop.
- Accessible color contrast and keyboard navigation.
- Light theme by default.
- Use real platform logos or suitable icons where permitted.
- No excessive animations, unnecessary decorations, or clutter.

Do not make the design look like a generic AI-generated template. Every page should look professionally designed and visually consistent.

## 3. Website Pages and Routing

Create separate, fully designed pages for each platform.

### Page 1: Home — `/`

Include:
- Professional navigation bar with logo and platform links.
- Hero heading: "Download Videos. Simply."
- Supporting text explaining the service.
- Large URL input field.
- Prominent green "Download" button.
- Facebook, TikTok, and Instagram platform shortcuts.
- A clean result area that appears after URL submission.
- Three feature cards highlighting simplicity, speed, and ease of use.
- A short "How It Works" section with three steps.
- FAQ section covering supported URLs, download quality, and troubleshooting.
- Professional footer with navigation, contact, privacy policy, and terms links.

Keep the homepage focused on the downloader. Do not overload it with unnecessary sections.

### Page 2: Facebook Downloader — `/facebook-downloader`

Create a dedicated Facebook downloader page with:
- Facebook-specific heading and description.
- Large URL input field.
- Green Download button.
- Instructions showing how to copy and paste a Facebook video URL.
- Video preview and available download options after successful processing.
- Loading, error, unsupported URL, and success states.
- FAQ section specific to Facebook.

### Page 3: TikTok Downloader — `/tiktok-downloader`

Create a dedicated TikTok downloader page with:
- TikTok-specific heading and description.
- URL input field and Download button.
- Instructions for copying a TikTok video link.
- Video preview when available.
- Available quality options.
- Watermark-free download option only when the authorized source explicitly provides it.
- Loading, error, unsupported URL, and success states.
- TikTok-specific FAQs.

### Page 4: Instagram Downloader — `/instagram-downloader`

Create a dedicated Instagram downloader page with:
- Instagram-specific heading and description.
- URL input field and Download button.
- Support for eligible public Reels and video URLs.
- Instructions for copying a supported Instagram link.
- Video preview and available download options.
- Clear errors for private or unsupported content.
- Loading, error, and success states.
- Instagram-specific FAQs.

### Page 5: Privacy Policy — `/privacy`

Explain:
- What information the service processes.
- How submitted video URLs are handled.
- Whether temporary processing data is stored.
- Analytics or advertising data practices, if implemented.
- How users can contact the operator.

Only describe practices actually implemented. Do not claim the website collects no data if hosting, analytics, logs, or third-party services collect it.

### Page 6: Terms of Service — `/terms`

Explain acceptable use, copyright responsibility, platform restrictions, service availability, and prohibited misuse. Do not claim affiliation with Facebook, TikTok, or Instagram.

## 4. Shared Downloader Component

Build a reusable downloader component with a consistent interface across all four downloader pages.

Requirements:
1. Accept a video URL.
2. Validate the URL format.
3. Identify the supported platform.
4. Show a loading indicator while processing.
5. Send the URL to the backend.
6. Display the returned video title, thumbnail, and available quality options when provided.
7. Allow the user to choose an available quality.
8. Start the download through a valid, authorized download URL or backend streaming endpoint.
9. Show clear and useful errors.
10. Disable repeated submissions while a request is in progress.
11. Work properly on mobile devices.

On the homepage, automatically identify the platform from supported URL formats and provide a link to its dedicated downloader page when appropriate.

Never fabricate video information, download links, or success messages.

## 5. Backend and Real Download Functionality

Use:
- Frontend: React + Vite.
- Styling: Tailwind CSS.
- Routing: React Router.
- Backend: Node.js + Express.js.
- HTTP client: Axios or native fetch.

Create a maintainable backend with routes such as:

- `POST /api/download/info`
- `POST /api/download/file`

The information endpoint should validate the submitted URL, identify the supported platform, and return real video metadata and available formats from an authorized, functional provider or integration.

The file endpoint should stream or redirect to a valid download source when permitted.

Important:
- Do not use fake APIs, dummy video results, placeholder download URLs, or hardcoded success responses.
- Do not assume that a platform's public video page URL is a direct media file URL.
- Do not bypass authentication, private-content restrictions, DRM, or access controls.
- Do not ask users for their social media passwords or session cookies.
- Clearly report when a platform does not permit or support a requested download.
- Keep API keys and provider credentials in backend environment variables.
- Validate URLs against approved platform hosts to prevent SSRF and access to internal network resources.
- Add request timeouts, file-size limits, rate limiting, safe redirects, and appropriate error handling.
- Never fetch arbitrary URLs or expose internal server addresses.
- Use temporary files only if needed, and clean them up reliably.
- Follow applicable platform terms and copyright laws.

If a reliable, authorized integration is unavailable for a platform, build the complete interface and provider adapter with a clear integration boundary. Explain what configuration or provider access is required. Do not pretend the integration is functional when it is not.

## 6. Recommended Project Structure

Organize the code clearly:

frontend/
- src/components/
- src/pages/
- src/layouts/
- src/hooks/
- src/services/
- src/utils/
- src/assets/

backend/
- src/routes/
- src/controllers/
- src/services/
- src/middleware/
- src/utils/
- src/config/

Keep components reusable and avoid unnecessary abstraction. Use environment variables for configuration.

## 7. UX Requirements

Implement:
- Loading skeletons or a clear loading spinner.
- URL validation messages.
- Toast notifications when useful.
- Empty, loading, success, and failure states.
- Copy/paste-friendly input.
- A clear button to reset the input and result.
- Accessible form labels.
- Responsive navigation.
- Useful empty states.
- Download button states that accurately reflect the actual result.
- A consistent green primary button design.

Do not add authentication, a dashboard, user profiles, subscription plans, wallet systems, or unnecessary user-facing features.

## 8. SEO and Performance

Implement:
- Unique page titles and meta descriptions for each route.
- Semantic HTML.
- Proper heading hierarchy.
- Open Graph metadata where appropriate.
- A sitemap and robots.txt.
- Lazy loading for nonessential images.
- Optimized bundles and reusable CSS.
- Canonical URLs when a production domain is configured.
- Basic security headers and production-safe configuration.

Do not promise search rankings or guaranteed SEO results.

## 9. Quality Assurance

Before finishing:
- Verify that every route works.
- Test valid and invalid URLs.
- Test each platform's URL validation separately.
- Verify loading, error, and success states.
- Test responsive layouts at mobile, tablet, and desktop sizes.
- Check accessibility and keyboard navigation.
- Verify API errors are handled properly.
- Confirm that downloads use real, authorized sources.
- Remove all dummy data and fake integrations.
- Ensure no login or signup appears anywhere.
- Fix build errors and console errors.

## 10. Final Deliverables

Produce the complete working project, not just a visual mockup.

Provide:
1. All frontend pages and reusable components.
2. Backend routes, controllers, and provider integration structure.
3. Tailwind configuration and global design styles.
4. A complete `.env.example` with placeholders only.
5. Installation and local development instructions.
6. Build and deployment instructions.
7. A README documenting setup, supported functionality, limitations, and any required provider credentials.

**Final acceptance criteria:** A polished Green + White website, separate Facebook/TikTok/Instagram downloader pages, a working URL submission flow, no login/signup, no dummy results, and real download functionality wherever an authorized source supports it.

Start by inspecting the existing project if one exists. Preserve working code where practical. Then implement the application, run the available checks, fix errors, and summarize what works and what requires external provider configuration.