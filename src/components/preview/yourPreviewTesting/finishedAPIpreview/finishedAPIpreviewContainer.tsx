"use client";
import React, { useRef, useState } from "react";
import {
  YourPreviewContainer,
  YourPreviewHandle,
} from "../yourpreviewContainer/yourpreviewContainer";
import { Button } from "../yourpreviewComponents/yourpreviewButton";
import "./finishedAPIpreviewContainer.css";
import AsideNav from "@/app/components/AsideNav";

export const FinishedAPIpreviewContainer = () => {
  const [apiString, setApiString] = useState("");
  const previewRef = useRef<YourPreviewHandle>(null);

  const handleShowPreview = () => {
    if (previewRef.current) {
      previewRef.current.showPreview();
    }
  };

  return (
    <>
      <AsideNav />
      <div className="this-main">
        <input type="text" className="api-input" onChange={(e) => setApiString(e.target.value)} />
        <button name="Show preview" className="btn btn-soft btn-accent" onClick={handleShowPreview}>
          Knapp
        </button>
        <div className="preview-container">
          <YourPreviewContainer API={apiString} ref={previewRef} />
        </div>
      </div>
    </>
  );
};
