import Image from "next/image";
import data from "./data.json";
import Milestone from "@/components/milestone";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-screen min-h-screen p-8">
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-4xl font-bold mb-6">Nikita Nakropin</h1>
        <Image
          src="/CV_Nikita_Nakropin.jpeg"
          alt="Portrait of Nikita Nakropin"
          width={300}
          height={400}
          className="rounded-lg shadow-lg mb-6"
        />
      </div>
      <h2 className="text-2xl mb-4 text-center">
        Geboren am 13.02.1998 in Moskau
      </h2>
      <h3 className="text-xl text-center">
        Sesshaft in der Erich-Köhn-Straße 106, 04177 Leipzig
      </h3>
      <h3 className="text-xl text-center">
        Email: nikita@nakropin.com <br />
        Telefon: +4915510247407
      </h3>
      <br />
      <p className="w-3/4">
        Interdisziplinärer Brückenbauer zwischen Technologie und Gestaltung. Mit
        strategischem Weitblick und kreativer Problemlösungskompetenz meistere
        ich komplexe Herausforderungen in dynamischen und innovationsgetriebe-
        nen Umgebungen. In der Rolle des Kommunikationsdesigners beherrsche ich
        die Kunst, Fläche, Raum und Zeit in Einklang zu bringen und dabei nie-
        mals den Blick fürs Detail oder das große Ganze aus den Augen zu
        verlieren.
      </p>
      <br />
      <h2 className="text-xl font-bold">Beruflicher Werdegang</h2>
      {data.beruflichePraxis.map((i) => (
        <Milestone
          key={i.start}
          organisation={i.organisation}
          titel={i.titel}
          start={i.start}
          end={i.end}
          beschreibung={i.beschreibung}
        />
      ))}
      <h2 className="text-xl font-bold">Akademischer Werdegang</h2>
      {data.bildung.map((i) => (
        <Milestone
          key={i.start}
          organisation={i.organisation}
          titel={i.titel}
          start={i.start}
          end={i.end}
          beschreibung={i.beschreibung}
        />
      ))}
    </div>
  );
}
