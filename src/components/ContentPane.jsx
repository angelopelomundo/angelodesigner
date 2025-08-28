import React from "react";
import { TextContentHeading } from "./TextContentHeading";
import { Text } from "./Text";

export const ContentPane = ({ imageSrc, heading, subheading, text }) => {
  return (
    <div className="flex w-[var(--responsive-device-width)] h-[261px] items-center gap-[var(--size-space-1200)] p-[var(--size-space-1600)] relative shadow-[0px_4px_8px_rgba(0,0,0,0.25)] rounded-[var(--shape-corner-extra-large)] bg-white opacity-60">
      <div className="flex flex-col w-[182px] h-[248px] items-center justify-center bg-gray-200 rounded-[var(--shape-corner-extra-large)] overflow-hidden">
        {/* Exibe a imagem em proporção retrato */}
        <img src={imageSrc} alt={heading} className="object-cover w-full h-full" />
      </div>
      <div className="w-[385px] h-[264px] flex flex-col items-start gap-[var(--size-space-600)]">
        {/* Títulos e texto */}
        <TextContentHeading align="start" heading={heading} subheading={subheading} />
        <Text text={text} />
      </div>
    </div>
  );
};
