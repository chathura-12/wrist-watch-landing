import "../styles/Surface.css"
import { Slices } from "../contants"
import { useState } from "react"

const Selection = () => {
    const[activeIndex, setActiveIndex] = useState(0)
    const[hoveredIndex, setHoveredIndex] = useState(null)

    const strokeColor = "#8B8B8B";
    const fillColor = "transparent";
    const activeColor = "#afafafd0";

  return (
    <section id='selection' className="layout-wrapper">
        <div className="pie-selector">
            <svg id="pie" width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="49.95"
                fill={fillColor}
                strokeWidth="0.1"
                stroke={strokeColor}/>
            </svg>
            {Slices.map((slice, index) =>{
            const isHovered = index === hoveredIndex;
            const isActive = index === activeIndex;
            return(
                <div key={index}
                    className="pie-slice"
                    style={{...slice.style}}>
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_362_70)">
                            <path d="M50 0C36.7392 -1.58134e-07 24.0215 5.26784 14.6447 14.6447L50 50V0Z"
                            style={{
                                fill : isActive || isHovered ? activeColor : fillColor,
                                cursor: "pointer",
                                transition: 'fill 0.6s ease'}}
                            onClick={() => setActiveIndex(index)}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}/>
                            <mask id="stroke0_362_70" fill="white">
                                <path d="M50 0C36.7392 -1.58134e-07 24.0215 5.26784 14.6447 14.6447L50 50V0Z"/>
                            </mask>
                            <path d="M50 0C36.7392 -1.58134e-07 24.0215 5.26784 14.6447 14.6447L50 50L50 0Z" strokeWidth="0.2" stroke={strokeColor} mask="url(#stroke0_362_70)"/>
                            <path d="M50 0C36.7392 -1.58134e-07 24.0215 5.26784 14.6447 14.6447L14.9572 14.9572C24.2511 5.66323 36.8564 0.441952 50 0.441952V0Z"
                            fill={slice.color}/>
                        </g>
                        <defs>
                            <clipPath id="clip0_362_70">
                                <rect width="50" height="50" fill="white"/>
                            </clipPath>
                            </defs>
                        </svg>
                </div>)}
            )}
        </div>
    </section>
  )
}

export default Selection