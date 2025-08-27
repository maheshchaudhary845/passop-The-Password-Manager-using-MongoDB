import { useState, useRef, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const handleImage = () => {
        if (ref.current.src.includes("/eye_off.png")) {
            ref.current.src = "/eye_on.png"
            passwordRef.current.type = "text"
        }
        else {
            ref.current.src = "/eye_off.png"
            passwordRef.current.type = "password"
        }
    }

    const [form, setForm] = useState({ url: "", username: "", password: "" })
    const handleForm = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const [passwordArray, setPasswordArray] = useState([])
    const handleAdd = async () => {
        if (!form.url.trim() || !form.username.trim() || !form.password.trim()) {
            toast.error('Please fill in all fields!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
            return;
        }
        else if (form.url.length <= 3 && form.username.length <= 3 && form.password.length <= 3) {
            toast.error('Length of input fields should be greater than 3!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
            return;
        }
        if(form.tempid === 0){
            await fetch("http://localhost:3000", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({id: form.id})
            })
        }
        let updatedArray = [...passwordArray, { ...form, id: uuidv4() }]
        setPasswordArray(updatedArray)
        // localStorage.setItem("passwords", JSON.stringify(updatedArray))
        console.log(form)
        await fetch("http://localhost:3000/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ...form, id: uuidv4()})
        })
        setForm({ url: "", username: "", password: "" })
        toast.success('Password Added Successfully!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const getPasswords = async() => {
        let req = await fetch("http://localhost:3000", { method: "GET" })
        let passwords = await req.json()
        setPasswordArray(passwords)
    }

    useEffect(() => {
        // let passwords = localStorage.getItem("passwords")
        getPasswords()
    }, [])

    const copyItem = (item) => {
        navigator.clipboard.writeText(item)
        toast.success('Copied to Clipboard!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const editPassword = (id) => {
        let formContent = passwordArray.filter(item => item.id === id)[0]
        setForm({...formContent, tempid: 0})
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }
    const deletePassword = async(id) => {
        let verify = confirm("Are you sure you want to delete this password?")
        if (verify) {
            let modifiedPassword = passwordArray.filter(item => item.id !== id)
            setPasswordArray(modifiedPassword)
            // localStorage.setItem("passwords", JSON.stringify(modifiedPassword))
            await fetch("http://localhost:3000", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({id})
            })
            toast.success('Password Deleted Successfully!', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div className="pb-8 absolute top-0 z-[-2] min-h-screen  h-fit w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
                <div className="main flex flex-col mt-12">
                    <div className="heading flex flex-col w-full">
                        <div className="logo text-2xl font-bold rounded-full p-1 m-auto">
                            <span className="text-cyan-400">&lt;</span>pass
                            <span className="text-cyan-400">OP&gt;</span></div>
                        <div className="m-auto text-gray-400"><i>The Password Manager</i></div>
                    </div>
                    <div className="flex flex-col form-cont self-center w-[95%] sm:w-[70%] md:w-1/2 gap-3 bg-sky-100  border-3 border-orange-500 min-h-fit text-black p-5 rounded-2xl mt-5">
                        <div className='self-center w-full'>
                            <input value={form.url} onChange={handleForm} className='border-2 pl-3 rounded-full p-1 w-full' placeholder='Enter Website URL' type="text" name="url" onKeyDown={(e) => { if (e.key === 'Enter') { handleAdd() } }} />
                        </div>
                        <div className='flex sm:flex-row flex-col gap-3'>
                            <input value={form.username} onChange={handleForm} className='border-2 pl-3 rounded-full p-1 w-full' placeholder='Enter Username' type="text" name="username" onKeyDown={(e) => { if (e.key === 'Enter') { handleAdd() } }} />
                            <div className='relative w-full'>
                                <input ref={passwordRef} value={form.password} onChange={handleForm} className='border-2 pl-3 rounded-full p-1 w-full' placeholder='Enter Password' type="password" name="password" onKeyDown={(e) => { if (e.key === 'Enter') { handleAdd() } }} />
                                <img onClick={() => handleImage()} ref={ref} className='absolute right-2 bottom-[7px] cursor-pointer' width={20} src="/eye_off.png" alt="" />
                            </div>
                        </div>
                        <div className="button self-center">
                            <button onClick={() => { handleAdd() }} className="flex justify-center items-center bg-cyan-700 hover:bg-cyan-800 p-1 px-2 rounded-full text-white cursor-pointer border-2 border-cyan-900">
                                <lord-icon
                                    src="https://cdn.lordicon.com/sbnjyzil.json"
                                    trigger="hover"
                                    stroke="bold"
                                    colors="primary:#ffffff,secondary:#ffffff"
                                    name="icon">
                                </lord-icon>Add Password</button>
                        </div>
                    </div>
                    <div className="passwords">
                        <div className="text-center font-bold text-lg mt-8">Passwords</div>
                        {passwordArray.length === 0 ? <div className='text-center text-gray-500'>No Passwords to show</div> : <table className='w-[95%] sm:w-[70%] md:w-1/2 max-[364px]:text-xs m-auto rounded-lg overflow-hidden '>
                            <thead>
                                <tr className='bg-orange-600'>
                                    <th className='py-2'>Website</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='text-center sm:w-[40%] bg-orange-100 p-1 border border-white text-blue-800'>
                                            <div className="flex justify-center items-center gap-2">
                                                <a href={item.url} target='_blank'>
                                                    <span className="truncate max-w-[80px] min-[775px]:max-w-fit block"
                                                        style={{direction: "rtl"}} title={item.url}>{item.url}</span>
                                                </a>
                                                <span onClick={() => { copyItem(item.url) }} className='cursor-pointer' title="copy">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                                        <path d="M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.092 3.46243C15.9258 3.25989 15.7401 3.07418 15.5376 2.90796C14.4312 2 12.7875 2 9.5 2C6.21252 2 4.56878 2 3.46243 2.90796C3.25989 3.07417 3.07418 3.25989 2.90796 3.46243C2 4.56878 2 6.21252 2 9.5C2 12.7875 2 14.4312 2.90796 15.5376C3.07417 15.7401 3.25989 15.9258 3.46243 16.092C4.51121 16.9528 6.04291 16.9975 9 16.9999" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </span>
                                            </div>
                                        </td>
                                        <td className='text-center sm:w-[30%] bg-orange-100 text-black p-1 border border-white'>
                                            <div className="flex justify-center items-center gap-2">
                                                <span className="overflow-hidden text-ellipsis whitespace-nowrap block max-w-[50px] sm:max-w-fit" title={item.username}>{item.username}</span>
                                                <span onClick={() => { copyItem(item.username) }} className='cursor-pointer' title="copy">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                                        <path d="M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.092 3.46243C15.9258 3.25989 15.7401 3.07418 15.5376 2.90796C14.4312 2 12.7875 2 9.5 2C6.21252 2 4.56878 2 3.46243 2.90796C3.25989 3.07417 3.07418 3.25989 2.90796 3.46243C2 4.56878 2 6.21252 2 9.5C2 12.7875 2 14.4312 2.90796 15.5376C3.07417 15.7401 3.25989 15.9258 3.46243 16.092C4.51121 16.9528 6.04291 16.9975 9 16.9999" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </span>
                                            </div>
                                        </td>
                                        <td className='text-center sm:w-[30%] bg-orange-100 text-black p-1 border border-white'><div className="flex justify-center items-center gap-2">
                                            <span className="overflow-hidden text-ellipsis whitespace-nowrap max-w-[30px] sm:max-w-fit" title={item.password}>{"*".repeat(item.password.length)}</span>
                                            <span onClick={() => { copyItem(item.password) }} className='cursor-pointer' title="copy">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                                                    <path d="M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.092 3.46243C15.9258 3.25989 15.7401 3.07418 15.5376 2.90796C14.4312 2 12.7875 2 9.5 2C6.21252 2 4.56878 2 3.46243 2.90796C3.25989 3.07417 3.07418 3.25989 2.90796 3.46243C2 4.56878 2 6.21252 2 9.5C2 12.7875 2 14.4312 2.90796 15.5376C3.07417 15.7401 3.25989 15.9258 3.46243 16.092C4.51121 16.9528 6.04291 16.9975 9 16.9999" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                        </div>
                                        </td>
                                        <td className='text-center w-fit bg-orange-100 text-black p-1 border border-white'>
                                            <div className="flex gap-1 mx-1">
                                                <span onClick={() => { editPassword(item.id) }} title="Edit">
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/exymduqj.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "cursor": "pointer" }}>
                                                    </lord-icon>
                                                </span>
                                                <span onClick={() => { deletePassword(item.id) }} title="Delete">
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/jzinekkv.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "cursor": "pointer" }}>
                                                    </lord-icon>
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Manager