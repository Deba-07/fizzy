import AlternatingText from "@/components/sections/alternating-text/AlternatingText";
import Carousel from "@/components/sections/carousel/Carousel";
import Hero from "@/components/sections/hero/Hero";
import SkyDive from "@/components/sections/sky-dive/SkyDive";

export default function Home() {
  return (
    <>
      <Hero
        heading="Live Gutsy"
        subheading="Soda Prefered"
        body="3-5g sugar. 9g fiber. 5 delicious flavors."
        buttonText="Shop Now"
        buttonLink="/shop"
        secondHeading="Try all five flavors"
        secondBody="Our soda is made with real fruit juice and a touch of cane sugar. We never use artificial sweeteners or high fructose corn syrup. Try all five flavors and find your favorite!"
        cansImage="/thumbnails/hero.png"
      />

      <SkyDive
        flavor="grape"
        sentence="Experience the thrill of freshness."
      />

      <Carousel
        heading="Choose Your Flavor"
        priceCopy="$2.99 per can • Free shipping on orders over $20"
      />

      <AlternatingText
        textGroup={[
          {
            heading: "Gut-Friendly Goodness",
            body: "Our soda is packed with prebiotics and 1 billion probiotics, giving your gut the love it deserves. Say goodbye to bloating and hello to a happy, healthy digestive system with every sip.",
          },
          {
            heading: "Light Calories, Bold Flavors",
            body: "Indulge in bold, refreshing taste without the guilt. With only 3-5g of sugar and 9g of fiber per can, you can enjoy a delicious treat that's good for you too.",
          },
          {
            heading: "Naturally Refreshing",
            body: "Made with only the best natural ingredients, our soda is free from artificial sweeteners and flavors. It's a crisp, clean taste that feels as good as it tastes giving you the freedom to live gutsy.",
          },
        ]}
      />
    </>
  );
}
