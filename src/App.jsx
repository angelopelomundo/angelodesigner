import React from "react";
import { VideoContainer } from "./components/VideoContainer";
import { ImageGrid } from "./components/ImageGrid";
import { ContentPane } from "./components/ContentPane";

// Imagens heading e snapshots importadas conforme definido antes
import headingImg01 from "./assets/heading-img-01.jpg";
import headingImg02 from "./assets/heading-img-02.jpg";
import headingImg03 from "./assets/heading-img-03.jpg";
import headingImg04 from "./assets/heading-img-04.jpg";
import headingImg05 from "./assets/heading-img-05.jpg";
import headingImg06 from "./assets/heading-img-06.jpg";

import snapshot01 from "./assets/snapshot-01.png";
import snapshot02 from "./assets/snapshot-02.png";
import snapshot03 from "./assets/snapshot-03.png";
import snapshot04 from "./assets/snapshot-04.png";
import snapshot05 from "./assets/snapshot-05.png";
import snapshot06 from "./assets/snapshot-06.png";
import snapshot07 from "./assets/snapshot-07.png";
import snapshot08 from "./assets/snapshot-08.png";
import snapshot09 from "./assets/snapshot-09.png";
import snapshot10 from "./assets/snapshot-10.png";
import snapshot11 from "./assets/snapshot-11.png";
import snapshot12 from "./assets/snapshot-12.png";
import snapshot13 from "./assets/snapshot-13.png";
import snapshot14 from "./assets/snapshot-14.png";
import snapshot15 from "./assets/snapshot-15.png";

export default function App() {
  const snapshots = [
    snapshot01, snapshot02, snapshot03, snapshot04, snapshot05,
    snapshot06, snapshot07, snapshot08, snapshot09, snapshot10,
    snapshot11, snapshot12, snapshot13, snapshot14, snapshot15,
  ];

  const panesData = [
    {
      imageSrc: headingImg01,
      heading: "Heading 1",
      subheading: "Subheading 1",
      text: "Texto do primeiro painel.",
    },
    {
      imageSrc: headingImg02,
      heading: "Heading 2",
      subheading: "Subheading 2",
      text: "Texto do segundo painel.",
    },
    {
      imageSrc: headingImg03,
      heading: "Heading 3",
      subheading: "Subheading 3",
      text: "Texto do terceiro painel.",
    },
    {
      imageSrc: headingImg04,
      heading: "Heading 4",
      subheading: "Subheading 4",
      text: "Texto do quarto painel.",
    },
    {
      imageSrc: headingImg05,
      heading: "Heading 5",
      subheading: "Subheading 5",
      text: "Texto do quinto painel.",
    },
    {
      imageSrc: headingImg06,
      heading: "Heading 6",
      subheading: "Subheading 6",
      text: "Texto do sexto painel.",
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center gap-12 p-8">
      {/* Top black banner com título */}
      <div className="bg-black rounded-lg px-8 py-4 w-[320px] text-center shadow-lg">
        <h1
          className="text-3xl font-extrabold text-yellow-500 tracking-wide font-sans"
          style={{ fontFamily: "'Montserrat', sans-serif, 'Ubuntu', sans-serif" }}
        >
          Angelo Designer
        </h1>
      </div>

      {/* Container do vídeo quadrado com cantos arredondados */}
      <div className="rounded-3xl shadow-lg overflow-hidden w-[720px] h-[720px]">
        <VideoContainer />
      </div>

      {/* Retângulo texto abaixo do vídeo com background degradê e texto black */}
      <div
        className="w-[720px] rounded-lg p-8 shadow-md"
        style={{ background: "linear-gradient(to bottom, #f7f7f7, #ffffff)" }}
      >
        <p className="text-black text-center text-2xl font-semibold">
          Alguns de nossos apps exclusivos
        </p>
      </div>

      {/* Grid snapshots: 5 colunas x 3 linhas, com espaçamento e cantos arredondados */}
      <ImageGrid images={snapshots} />

      {/* Heading panes: 6 blocos separados com sombras, margens e cantos arredondados */}
      <div className="flex flex-wrap justify-center gap-10 max-w-[1407px] mt-12">
        {panesData.map((pane, idx) => (
          <div key={idx} className="shadow-lg rounded-xl bg-white p-4">
            <ContentPane {...pane} />
          </div>
        ))}
      </div>

      {/* Bloco de contato abaixo com sombra, cantos arredondados e padding */}
      <div className="w-[720px] rounded-lg shadow-lg p-6 mt-12 bg-white flex flex-col items-center">
        <h2 className="text-xl font-semibold mb-4">Contato</h2>
        <p className="text-center">Email: contato@angelodesigner.com</p>
      </div>
    </div>
  );
}
