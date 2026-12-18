import React, { useEffect, useMemo } from "react";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";
import HeroSection from "../component/home/HeroSection";
import FeatureStrip from "../component/home/FeatureStrip";
import ProductSection from "../component/home/ProductSection";
import CategorySection from "../component/home/CategorySection";
import PromoBanner from "../component/home/PromoBanner";
import WhyChooseUs from "../component/home/WhyChooseUs";
import Testimonials from "../component/home/Testimonials";
import NewsletterCTA from "../component/home/NewsletterCTA";
import ScrollReveal from "../component/home/ScrollReveal";
import HomeProductSkeleton from "../component/home/HomeProductSkeleton";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../features/products/productSlice.js";
import { toast } from "react-toastify";
import { removeErrors } from "../features/products/productSlice.js";
import PageTitle from "../component/PageTitle.jsx";

const Home = () => {
  const dispatch = useDispatch();

  const { loading, products, error } = useSelector((state) => state.Products);

  useEffect(() => {
    dispatch(fetchProducts({ keyword: "" }));
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error, { autoClose: 3000 });
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  const { featuredProducts, newArrivals, heroImage, promoImage } = useMemo(() => {
    const list = products ?? [];
    const featured = list.slice(0, 8);
    const arrivals = [...list]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 8);
    const fallbackImg = "/images/img1.jpg";
    const firstImg = list[0]?.image?.[0]?.url || fallbackImg;
    const secondImg = list[1]?.image?.[0]?.url || "/images/img2.jpg";

    return {
      featuredProducts: featured.length ? featured : list,
      newArrivals: arrivals.length ? arrivals : list.slice(0, 8),
      heroImage: firstImg,
      promoImage: secondImg,
    };
  }, [products]);

  return (
    <>
      <PageTitle title="Home — ShopEasy" />
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />

        <HeroSection heroImage={heroImage} />

        <ScrollReveal>
          <FeatureStrip />
        </ScrollReveal>

        <ScrollReveal delay={50}>
          {loading ? (
            <section className="bg-white py-12 sm:py-16">
              <div className="page-container">
                <SectionHeaderPlaceholder />
                <HomeProductSkeleton count={8} />
              </div>
            </section>
          ) : (
            <ProductSection
              eyebrow="Featured"
              title="Featured Products"
              description="Hand-picked items our customers love — quality you can trust at prices you'll appreciate."
              products={featuredProducts}
            />
          )}
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <CategorySection products={products ?? []} />
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <PromoBanner image={promoImage} />
        </ScrollReveal>

        <ScrollReveal delay={120}>
          {loading ? (
            <section className="bg-surface-muted py-12 sm:py-16">
              <div className="page-container">
                <SectionHeaderPlaceholder />
                <HomeProductSkeleton count={4} />
              </div>
            </section>
          ) : (
            <ProductSection
              eyebrow="Just In"
              title="New Arrivals"
              description="Fresh additions to our catalog — explore the latest products before they're gone."
              products={newArrivals}
              variant="compact"
            />
          )}
        </ScrollReveal>

        <ScrollReveal delay={140}>
          <WhyChooseUs />
        </ScrollReveal>

        <ScrollReveal delay={160}>
          <Testimonials />
        </ScrollReveal>

        <ScrollReveal delay={180}>
          <NewsletterCTA />
        </ScrollReveal>

        <Footer />
      </div>
    </>
  );
};

const SectionHeaderPlaceholder = () => (
  <div className="mb-8 animate-pulse space-y-3 sm:mb-10">
    <div className="h-3 w-24 rounded bg-surface-subtle" />
    <div className="h-8 w-64 max-w-full rounded bg-surface-subtle" />
    <div className="h-4 w-96 max-w-full rounded bg-surface-subtle" />
  </div>
);

export default Home;