import React, { useEffect, useState } from "react";

const slides = [
  {
    img: "https://images.unsplash.com/photo-1580281657521-6a3c8b6f3e7c",
    text: "Connecting patients with trusted doctors"
  },
  {
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5",
    text: "Healthcare made simple"
  },
  {
    img: "https://images.unsplash.com/photo-1600959907703-125ba1374a12",
    text: "Your health, our priority"
  },
  {
    img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136",
    text: "Find doctors in one platform"
  },
  {
    img: "https://images.unsplash.com/photo-1576765607924-b2f1b3b1b64d",
    text: "Modern healthcare solutions"
  }
];

export default function Welcome() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.wrapper}>
      <img
        src={slides[index].img}
        alt="slide"
        style={styles.image}
      />
      <h1 style={styles.text}>{slides[index].text}</h1>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    width: "100%",
    position: "relative",
    overflow: "hidden"
  },
  image: {
    height: "100%",
    width: "100%",
    objectFit: "cover"
  },
  text: {
    position: "absolute",
    bottom: "20%",
    left: "50%",
    transform: "translateX(-50%)",
    color: "white",
    fontSize: "2.5rem",
    background: "rgba(0,0,0,0.5)",
    padding: "20px",
    borderRadius: "10px"
  }
};
