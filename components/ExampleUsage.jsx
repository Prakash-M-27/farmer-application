import BackgroundCarousel from '@/components/BackgroundCarousel';
import FeatureCarousel from '@/components/FeatureCarousel';

export default function ExamplePage() {
  // Background images - replace with your actual image paths
  const backgroundImages = [
    '/images/farm-field.jpg',
    '/images/crops.jpg',
    '/images/farmer.jpg',
    '/images/tractor.jpg',
  ];

  // Feature carousel images
  const featureImages = [
    '/images/feature-1.jpg',
    '/images/feature-2.jpg',
    '/images/feature-3.jpg',
  ];

  return (
    <>
      {/* Full-screen background carousel */}
      <BackgroundCarousel images={backgroundImages} interval={4500} />

      {/* Your app content */}
      <div className="relative min-h-screen p-8">
        <h1 className="text-4xl font-bold text-white mb-8">
          Tamil Voice Farming Assistant
        </h1>

        {/* Feature section with carousel */}
        <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Featured Farming Solutions
          </h2>
          <FeatureCarousel images={featureImages} />
        </div>
      </div>
    </>
  );
}
