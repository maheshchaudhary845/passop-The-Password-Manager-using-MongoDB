import React from 'react'

const Footer = () => {
    return (
        <>
            <div className='flex justify-center items-center w-full bottom-0 fixed text-sm tracking-widest'>
                <span>Made with &nbsp;</span>
                <lord-icon
                    src="https://cdn.lordicon.com/bgtwmaiu.json"
                    trigger="hover">
                </lord-icon>
                <span className='text-orange-300'>&nbsp; by <i>Mahesh Chaudhary</i></span>
            </div>
        </>
    )
}

export default Footer