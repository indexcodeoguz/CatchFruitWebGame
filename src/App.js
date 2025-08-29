import React, { useState, useEffect } from "react";

export default function App() { 
  const [score, setScore] = useState(0);  // oyun puanı baslangıc degeri 0
  const [timeLeft, setTimeLeft] = useState(60);  // oyun süresi başlangıçta 30 saniye
  const [isPlaying, setIsPlaying] = useState(false); // oyun oynandımı oynanmadımı 
  const [fruitPos, setFruitPos] = useState({ top: "50%", left: "50%" }); // meyvenin baslangıctaki pozisyonu
 
  useEffect(() => {  // oyun sayacı 
    let timer;
    if (isPlaying && timeLeft > 0) {  // oyun oynanıyorsa eğer  1 sn aralıkla sayacı 1 azaltıyor
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsPlaying(false);  // aksi takdirde süre 0 olunca oyunu bitir
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  useEffect(() => {
    if (!isPlaying) return;

    const moveFruit = () => {
      setFruitPos({
        top: `${Math.random() * 80 + 10}%`,  // rasgele konum değeri
        left: `${Math.random() * 80 + 10}%`,
      });
    };

    moveFruit();
    const interval = setInterval(moveFruit, 2000);  // oyun baslayıncam meyve konumu hareket ettiren
    return () => clearInterval(interval);
  }, [isPlaying]);

   useEffect(() => {
    if (score >= 100) {
      setIsPlaying(false);
    }
  }, [score]);
  const handleFruitClick = () => {
    if (isPlaying) setScore(score + 10);
     setFruitPos({
      top: `${Math.random() * 80 + 10}%`,
      left: `${Math.random() * 80 + 10}%`, });
            // meyveye tıklandığında puanı 1 artır
  };

  const startGame = () => { 
    setScore(0);  // oyunu başlatırken puanı 0 yap
    setTimeLeft(60); // oyunu başlatırken süreyi 30 saniye yap
    setIsPlaying(true); // oyunu başlat
  };
  

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-pink-100">
      {!isPlaying && timeLeft === 30 && (
        <button onClick={startGame} className="bg-green-500 text-white px-6 py-3 rounded-xl text-xl">
          Başla
        </button>
      )}

      {isPlaying && (
        <>
          <div className="absolute top-4 left-4 text-xl">⏱{timeLeft}s</div>
          <div className="absolute top-4 right-4 text-xl">⭐ {score}</div>
          <div
            onClick={handleFruitClick}
            style={{ top: fruitPos.top, left: fruitPos.left }}
            className="absolute text-4xl cursor-pointer select-none"
          >
            🍓
          </div>
        </>
      )}  

      {!isPlaying && timeLeft !== 30 && (
        <div className="text-center">
          <h1 className="text-3xl font-bold">⏱ Süre Doldu!</h1>
          <p className="text-2xl mt-4">Toplam Puan: {score}</p>
          <button onClick={startGame} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg">
            Yeniden Oyna
          </button>
        </div>
      )}
    </div>
  );
}
