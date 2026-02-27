'use client'
import LeftPanel from '@/components/profile/Dashboard/left-panel'
import RightPanel from '@/components/profile/Dashboard/right-panel'
import React, { useState } from 'react'

export default function Dashboard() {
    const [step, setStep] = useState(0)

    return (
        <div className='flex gap-[30px]'>
            <div className="">
                <LeftPanel step={step} setStep={setStep} />
            </div>
            <div className="overflow-auto">
                <RightPanel setStep={setStep} step={step} />
            </div>
        </div>
    )
}
