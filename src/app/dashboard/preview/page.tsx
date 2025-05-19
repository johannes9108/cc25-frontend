"use client";

import React, { useRef, useState } from "react";
import {
  PreviewContainer,
  HandleSubmit,
} from "@/components/preview/PreviewContainer";

export default function FinishedAPIpreviewContainer() {
  const [apiString, setApiString] = useState("");
  const previewRef = useRef<HandleSubmit>(null);

  const handleShowPreview = () => {
    if (previewRef.current) {
      previewRef.current.showPreview();
    }
  };

  return (
    <>
      <PreviewContainer API={apiString} ref={previewRef} />
    </>
  );
}
