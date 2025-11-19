import React, { useRef, useState } from 'react'
import Card from './Card'

const Foreground = () => {

    const ref = useRef(null);

    const data = [
        { desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit, voluptates!", filesize: ".4mb", close: false, tag: { isopen: true, tagtitle: "Download Now", tagColor: "green" } },
        { desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit, voluptates!", filesize: ".4mb", close: false, tag: { isopen: true, tagtitle: "Download Now", tagColor: "blue" } },
        { desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit, voluptates!", filesize: ".4mb", close: false, tag: { isopen: true, tagtitle: "Download Now", tagColor: "green" } },
    ];

    return (
        <>
            <div ref={ref} className='fixed top-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5'>
                {data.map((item, index) => (
                    <Card data={item} refrence={ref} />
                ))}
            </div>
        </>
    )
}

export default Foreground