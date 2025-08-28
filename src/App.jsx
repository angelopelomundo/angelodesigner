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
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '48px',
      padding: '32px',
      background: 'linear-gradient(to bottom, #f0f0f0, #e0e0e0)',
      borderRadius: '24px',
    }}>
      {/* Container de Posicionamento para Vídeo e Título Flutuante */}
      <div style={{ position: 'relative', width: '100%' }}>
        {/* Container do vídeo */}
        <div className="w-full aspect-video rounded-xl shadow-lg overflow-hidden">
          <VideoContainer />
        </div>

        {/* Título Flutuante */}
        <div style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          zIndex: 10,
          background: 'linear-gradient(to right, #1a202c, #a0aec0)',
          width: '650px',
          height: '63px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          borderRadius: '9999px',
        }}>
          <h1 style={{
            fontFamily: "'Lexend Zetta', sans-serif",
            fontSize: '40px',
            color: '#ebc909',
            fontWeight: 'normal',
          }}>
            Angelo Designer
          </h1>
        </div>
      </div>

      {/* Retângulo de subtítulo */}
      <div style={{
        height: '64px',
        padding: '0 2rem',
        background: 'linear-gradient(to right, #8D9193, #EEF7F9)',
        borderRadius: '9999px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }}>
        <p style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: '32px',
          color: '#1a202c',
        }}>
          alguns de nossos apps exclusivos
        </p>
      </div>

      {/* Grid snapshots: 5 colunas x 3 linhas, com espaçamento e cantos arredondados */}
      <ImageGrid images={snapshots} />

      {/* Heading panes: 6 blocos separados com sombras, margens e cantos arredondados */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '40px',
        maxWidth: '1407px',
        width: '100%',
        marginTop: '48px',
      }}>
        {panesData.map((pane, idx) => (
          <div key={idx} style={{
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            borderRadius: '12px',
            backgroundColor: 'white',
            padding: '16px',
          }}>
            <ContentPane {...pane} />
          </div>
        ))}
      </div>

      {/* Bloco de contato - Rodapé */}
      <div style={{
        width: '100%',
        maxWidth: '600px', // Limit width for better presentation
        marginTop: '48px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        backgroundColor: 'white',
      }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0', fontFamily: "'Lato', sans-serif" }}>Entre em contato por email</h2>
        <a
          href="mailto:angelofel@hotmail.com"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: 'linear-gradient(to right, #8D9193, #EEF7F9)',
            borderRadius: '9999px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            textDecoration: 'none',
            color: '#1a202c',
            fontWeight: 'bold',
            fontSize: '1rem',
            fontFamily: "'Lato', sans-serif",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#1a202c">
            <path d="M0 0h24v24H0V0z" fill="none"/>
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          angelofel@hotmail.com
        </a>
      </div>
    </div>
  );
}
