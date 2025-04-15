"use client"
import React, {useRef, useState} from 'react'
import {FinishedAPIpreviewSidebar as Sidebar} from './finishedAPIpreviewSidebar'
import { YourPreviewContainer, YourPreviewHandle } from '../yourpreviewContainer/yourpreviewContainer'
import { Button } from '../yourpreviewComponents/yourpreviewButton'
import './finishedAPIpreviewContainer.css'

export const FinishedAPIpreviewContainer = () => {
    const [apiString, setApiString] = useState('');
    const previewRef = useRef<YourPreviewHandle>(null);

    const handleShowPreview = () => {
        if(previewRef.current) {
            previewRef.current.showPreview();
        }
    }
    
  return (
    <>
    <Sidebar />
    <div className='this-main'>
        <input type='text' className='api-input' onChange={(e) => setApiString(e.target.value)} />
        <Button name='Show preview' function={handleShowPreview}/>
        <div className='preview-container'>
        <YourPreviewContainer API={apiString} ref={previewRef}/>
        </div>
    </div>
    </>
  )
}


