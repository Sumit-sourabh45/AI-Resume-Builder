"use client";

import { useResumeStore } from "@/store/useResumeStore";
import { useRef, useEffect, useState } from "react";
import ClassicTemplate from "@/components/templates/ClassicTemplate";
import ModernTemplate from "@/components/templates/ModernTemplate";
import MinimalTemplate from "@/components/templates/MinimalTemplate";

export default function LivePreview() {
  const { resume } = useResumeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const containerHeight = containerRef.current.offsetHeight;
        // A4 dimensions in pixels at 96 DPI
        const a4Width = 794;
        const a4Height = 1123;
        const scaleX = (containerWidth - 48) / a4Width;
        const scaleY = (containerHeight - 48) / a4Height;
        const newScale = Math.min(scaleX, scaleY, 0.75);
        setScale(Math.max(newScale, 0.3));
      }
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const TemplateComponent = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    minimal: MinimalTemplate,
  }[resume.templateId];

  return (
    <div
      ref={containerRef}
      style={{
        height: "100%",
        overflow: "auto",
        padding: "24px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          width: "210mm",
          minHeight: "297mm",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.05)",
          borderRadius: "4px",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <TemplateComponent resume={resume} />
      </div>
    </div>
  );
}
