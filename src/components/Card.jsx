import React from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { motion, scale } from 'framer-motion';

function Card ({ data, refrence }) {
  return (
    <motion.div drag dragConstraints={refrence} whileDrag={{scale: 1.2}} dragElastic={0.2} dragTransition={{bounceStiffness : 100, bounceDamping: 10}} className='relative flex-shrink-0 w-60 h-80 rounded-[40px] bg-zinc-900/40 text-amber-50 px-5 py-10 overflow-hidden'>
        <FaRegFileAlt />
        <p className='text-sm mt-5 font-semibold leading-tight'>{data.desc}</p>
        <div className="footer absolute bottom-0 w-full  left-0">
            <div className='flex items-center justify-between px-8 py-4 mb-3'>
                <h5>{data.filesize}</h5>
                <span className='w-7 h-6 rounded-full flex items-center justify-center bg-zinc-600'>
                    {data.close ? <IoClose /> :  <MdOutlineFileDownload size=".9em" color="#fff" />}
                   
                </span>
            </div>
            {
                data.tag.isopen && (
                    <div className={`tag w-full py-4 ${data.tag.tagColor === "blue" ? "bg-blue-600" : "bg-green-600"} flex items-center justify-center`}>
                <h3 className='text-sm font-semibold'>{data.tag.tagtitle}</h3>
            </div>
                ) 
            }
        </div>
    </motion.div>
  )
}

export default Card