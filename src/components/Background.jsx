import React from 'react'

const Background = () => {
    return (
        <>
            <div className='fixed z-[2] w-full h-screen'>
                <div className='absolute top-[3%] w-full py-10 flex justify-center text-zinc-400 font-semibold text-xl'>Documents.</div>
                <h1 className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[10vw] leading-none tracking-tighter font-semibold text-zinc-900'>DOCS</h1>
            </div>
        </>
    )
}

export default Background