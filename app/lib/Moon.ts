import * as Astronomy from "astronomy-engine";

export type MoonData = {
  dateISO: string;
  phaseName: string;
  phaseAngleDeg: number;
  ageDays: number;
  illumination: number;
  altitudeDeg: number;
  azimuthDeg: number;

};

export type NextMoonPhase = {
  phaseName: string;
  dateISO: string | null;
};

export const phaseNameFromAngle = (deg: number) => {
  const a = (deg % 360 + 360) % 360;
  if (a < 22.5 || a >= 337.5) return "New Moon";
  if (a < 67.5) return "Waxing Crescent";
  if (a < 112.5) return "First Quarter";
  if (a < 157.5) return "Waxing Gibbous";
  if (a < 202.5) return "Full Moon";
  if (a < 247.5) return "Waning Gibbous";
  if (a < 292.5) return "Last Quarter";
  return "Waning Crescent";
};

export const getMoonData = (date: Date, lat: number, lon: number): MoonData => {
  const observer = new Astronomy.Observer(lat, lon, 0);

  const phaseAngleDeg = Astronomy.MoonPhase(date);
  const phaseName = phaseNameFromAngle(phaseAngleDeg);
  const ageDays = (phaseAngleDeg / 360) * 29.530588;

  const illum = Astronomy.Illumination(Astronomy.Body.Moon, date);

  const eq = Astronomy.Equator(Astronomy.Body.Moon, date, observer, true, true);
  const horiz = Astronomy.Horizon(date, observer, eq.ra, eq.dec, "normal");

  return {
    dateISO: date.toISOString(),
    phaseName,
    phaseAngleDeg,
    ageDays,
    illumination: illum.phase_fraction,
    altitudeDeg: horiz.altitude,
    azimuthDeg: horiz.azimuth,
  };
};


export const getNextMoonPhases = (
  fromDate = new Date(),
  limitDays = 45
): NextMoonPhase[] => {
  const phases = [
    { name: "New Moon", angle: 0 },
    { name: "First Quarter", angle: 90 },
    { name: "Full Moon", angle: 180 },
    { name: "Last Quarter", angle: 270 },
  ];

  return phases.map(({ name, angle }) => {
    const time = Astronomy.SearchMoonPhase(angle, fromDate, limitDays);

    return {
      phaseName: name,
      dateISO: time ? time.date.toISOString() : null,
    };
  });
};
