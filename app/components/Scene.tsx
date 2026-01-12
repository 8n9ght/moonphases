import type { MoonData } from "../lib/Moon";


const Scene = ({data}: {data: MoonData}) => {

    const altAzToVector3 = (altDeg: number, azDeg: number) => {
        const alt = (altDeg * Math.PI) / 180;
        const az = (azDeg * Math.PI) / 180;

        const cosAlt = Math.cos(alt);

        return {
            x: cosAlt * Math.sin(az),
            y: Math.sin(alt),
            z: cosAlt * Math.cos(az),
        };
    };

    return (
        <p>Futur 3D</p>
    )


}

export default Scene;