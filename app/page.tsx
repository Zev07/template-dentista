import Clinic from "@/components/Clinic";
import Contact from "@/components/Contact";
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Footer from '@/components/Footer';
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";

async function getReviews() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.PLACE_ID;

  if (!apiKey || !placeId) return [];

  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&key=${apiKey}&language=pt-BR`;

  try {
    const res = await fetch(url, { next: { revalidate: 86400 } });
    const data = await res.json();
    
    if (data.result && data.result.reviews) {
      return data.result.reviews.map((review: any) => ({
        name: review.author_name,
        photo: review.profile_photo_url || "",
        text: review.text,
        rating: review.rating,
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }
}

export default async function Home() {
  const reviews = await getReviews();

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Clinic />
      <Reviews initialReviews={reviews} />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}