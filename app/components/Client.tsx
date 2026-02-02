"use client";

import { useEffect, useState } from "react";
import Scene from "./Scene";
import Card from "./Card";
import type { MoonData, NextMoonPhase } from "../lib/Moon";
import Footer from "./Footer";

type ApiResponse = {
  current: MoonData;
  nextPhases: NextMoonPhase[];
};

const Client = () => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          const res = await fetch(
            `/api?lat=${lat}&lon=${lon}`,
            { cache: "no-store" }
          );

          if (!res.ok) throw new Error("API error");

          const json = (await res.json()) as ApiResponse;
          setData(json);
        } catch (e) {
          setError("Unable to load moon data");
        }
      },
      () => setError("Geolocation denied")
    );
  }, []);

  if (error) return <p>{error}</p>;
  if (!data) return <p>Loading Moon data…</p>;

  const { current, nextPhases } = data;

  const azimuthToCardinal = (deg: number) => {
        const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
        const a = ((deg % 360) + 360) % 360;
        const idx = Math.round(a / 45) % 8;
        return directions[idx];
    };

    const formatAzimuth = (azDeg: number) => {
        const a = ((azDeg % 360) + 360) % 360;
        return `${a.toFixed(1)}° ${azimuthToCardinal(a)}`;
    };

  return (
    <div className="flex flex-col items-center p-3 h-full w-full bg-[hsl(235,73%,4%)] gap-3 relative lg:items-start lg:px-5">
      <h1 className="text-center text-[3rem] lg:text-[5rem] text-white z-2 ">MoonPhases</h1>

      <Scene
        phaseAngleDeg={current.phaseAngleDeg}
        illumination={current.illumination}
      />

      <p className="text-3xl lg:text-5xl text-white z-2 mt-20 lg:mt-0">{current.phaseName}</p>

      <section className="flex flex-col gap-3 items-center text-[#ffffffae] z-2 lg:items-start">
        <p>{Math.round(current.ageDays)} days since the last New Moon</p>
        <p>{Math.round(current.illumination * 100)}% of the moon is illuminated</p>
        <p>
          The moon is {Math.abs(current.altitudeDeg).toFixed(1)}°{" "}
          {current.altitudeDeg >= 0 ? "above" : "below"} the horizon
        </p>
        <p>You can see the moon at {formatAzimuth(current.azimuthDeg)}</p>
      </section>

      <section className="flex flex-col gap-4 items-center z-2 lg:items-start lg:mt-10">
        <h3 className="text-2xl text-white lg:text-4xl">Next phases</h3>
        <article className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:mt-5">
            {nextPhases.map((p, i) => (
            <Card key={i} phase={p.phaseName} date={p.dateISO} />
            ))}
        </article>
      </section>
      <Footer />
    </div>
  );
};

export default Client;
