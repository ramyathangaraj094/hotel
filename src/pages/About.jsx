function About() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
      }}
    >
      {/* Dark Overlay */}
      <div className="w-full min-h-screen bg-black/60 flex items-center justify-center">
        <div className="max-w-4xl text-center text-white px-8">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to SR Hotel
          </h1>

          <p className="text-lg leading-8">
            SR Hotel is a perfect destination for comfort, luxury, and unforgettable experiences.
            <br /><br />
            We provide Deluxe, Suite, and Standard Rooms designed with modern amenities.
            <br />
            Our friendly staff is available 24/7 to ensure every guest enjoys a pleasant stay.
            <br />
            We offer spacious rooms, free Wi-Fi, air conditioning, and premium room service.
            <br />
            Guests can enjoy our multi-cuisine restaurant serving delicious local and international dishes.
            <br />
            Our conference halls and banquet facilities are perfect for business meetings and celebrations.
            <br />
            Safety, cleanliness, and customer satisfaction are our highest priorities.
            <br />
            We are located in a convenient area with easy access to tourist attractions and transportation.
            <br />
            Whether you are traveling for business or leisure, SR Hotel promises exceptional hospitality.
            <br />
            Thank you for choosing SR Hotel—we look forward to making your stay comfortable and memorable.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;