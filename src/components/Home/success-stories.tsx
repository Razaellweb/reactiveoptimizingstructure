"use client";

import Slider from "react-slick";
import { Star } from "lucide-react";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const testimonials = [
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Chinedu Okeke",
    role: "Freelancer, Lagos",
    quote: "savewise has transformed how I manage my finances. The automated savings and easy investments helped me reach my goals faster than I thought possible!",
    rating: 5,
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Aisha Bello",
    role: "Student, Abuja",
    quote: "As a student, the group savings feature feels just like traditional Esusu but modern and secure. I've saved more this year thanks to savewise.",
    rating: 5,
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    name: "Tunde Adebayo",
    role: "Small Business Owner, Ibadan",
    quote: "When I needed capital for my shop, savewise approved my loan instantly. No paperwork, no delays – just growth.",
    rating: 5,
  },
];

export default function SuccessStories() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4 text-foreground">What Our Users Say</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">Hear from young Nigerians who are building wealth with savewise.</p>
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="px-2">
              <div className="bg-card p-8 rounded-lg border shadow-sm text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-current mx-0.5" />
                  ))}
                </div>
                <blockquote className="text-lg italic mb-6 text-muted-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="flex flex-col items-center">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full object-cover mb-4 shadow-md" 
                  />
                  <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
