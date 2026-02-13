# **App Name**: Meesho Optimizer

## Core Features:

- Image Upload and Processing: Allows users to upload images and process them according to the specified dimensions (2250x3000 pixels) and constraints (aspect-fit scaling, centering, white background).
- Variant Generation: Generates multiple image variants based on configurations for borders (thickness and color) and optional stickers.
- Real-time Preview: Provides a preview grid of the generated variants, each with a download button.
- Metadata Stripping & JPEG Encoding: Removes all metadata (EXIF, ICC, DPI) and encodes the final image as JPEG with configurable quality (0.78-0.82).
- Offline Availability: Ensures the app functions entirely offline, including image processing, after the initial load using PWA technologies.
- Download Functionality: Enables individual and bulk downloads of generated image variants, with filenames reflecting the variant type.

## Style Guidelines:

- Primary color: Light blue (#ADD8E6) to provide a calm and trustworthy feel.
- Background color: Very light blue (#F0F8FF), almost white, creating a clean backdrop for image previews.
- Accent color: Pale violet red (#D87093) to highlight key interactive elements.
- Body and headline font: 'Inter', a sans-serif font known for its clean, modern appearance, making it perfect for both headlines and body text. Note: currently only Google Fonts are supported.
- Use Ant Design icons for a consistent and professional look across the app.
- Implement a grid-based layout for the variant previews to ensure a clean, organized display, inspired by Supplier's Den.
- Add subtle animations (e.g., fade-in effects, smooth transitions) to enhance the user experience when generating variants or downloading images.