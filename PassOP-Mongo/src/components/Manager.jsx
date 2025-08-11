import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()

    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([]);

    const getPasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json();
        console.log(passwords)
        setPasswordArray(passwords);
    }

    useEffect(() => {
        getPasswords();
    }, [])


    const showPassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("Icons/Eye_Close.jpg")) {
            ref.current.src = "Icons/Eye.png"
            passwordRef.current.type = "password"
        }
        else {
            ref.current.src = "Icons/Eye_Close.jpg"
        }
    }

    const savePassword = async () => {
        // If any such id exist in the database delete it

        if (form.id) {
            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ id: form.id })
            })
        }

        setPasswordArray([...passwordArray, { ...form, id: uuidv4() }]);
        await fetch("http://localhost:3000/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ...form, id: uuidv4() })
        })

        // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))

        setForm({ site: "", username: "", password: "" })
        toast('Password Saved!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
    }

    const deletePassword = async (id) => {
        setPasswordArray(passwordArray.filter((item) => item.id !== id));
        // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter((item) => item.id !== id)))

        await fetch("http://localhost:3000/", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: id })
        })

        toast('Password Deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
    }

    const editPassword = (id) => {
        setForm({ ...passwordArray.filter((item) => item.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter((item) => item.id !== id));
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        toast('Copied to Clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text)
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-300 opacity-20 blur-[100px]"></div>
            </div>

            <div className="md:mycontainer md:w-[62vw] md:p-[30px] p-[10px] mx-auto">
                <h1 className='text-4xl font-bold text-center'>
                    <span className="text-green-700">&lt;</span>
                    Pass
                    <span className="text-green-700">OP&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Your Own Password Manager</p>

                <div className="text-black flex flex-col p-4 gap-5 items-center">
                    <input value={form.site} type="text" name="site" id="site" onChange={handleChange} placeholder='Enter Website URL' className='placeholder:text-[13px] rounded-full border bg-white border-green-500 w-full h-[26px] p-4 py-0.5 ' />
                    <div className="flex flex-col md:flex-row w-full gap-8">
                        <input value={form.username} type="text" name="username" id="username" onChange={handleChange} placeholder='Enter Username' className='placeholder:text-[13px]  rounded-full bg-white border border-green-500 md:w-1/2 w-full h-[26px]  p-4 py-0.5 ' />
                        <div className="relative md:w-1/2">
                            <input ref={passwordRef} value={form.password} type="password" name="password" id="password" onChange={handleChange} placeholder='Enter Password' className='placeholder:text-[13px] rounded-full bg-white border border-green-500 w-full h-[26px]  p-4 py-0.5 ' />
                            <span className='absolute right-2 top-1 cursor-pointer' onClick={showPassword}>
                                <img ref={ref} width={20} src="Icons/Eye.png" alt="Eye" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex justify-center w-fit items-center bg-green-500 hover:bg-green-600 cursor-pointer rounded-full px-1 py-1 border-2 border-green-800'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover" >
                        </lord-icon>
                        Save Password
                    </button>
                </div>

                <div className="passwords scroll-auto">
                    <h2 className='font-bold text-2xl py-4'>Passwords</h2>

                    {passwordArray.length == 0 && <div>No Passwords to show</div>}

                    {passwordArray.length != 0 &&
                        <div className="max-h-64 overflow-y-auto"> {/* ✅ scroll container */}
                            <table className="table-auto w-full rounded-xl overflow-hidden">

                                <thead className='bg-green-800 text-white'>
                                    <tr>
                                        <th>Website</th>
                                        <th>Username</th>
                                        <th>Password</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className='bg-green-100'>
                                    {passwordArray.map((item, index) => {
                                        return <tr key={index}>
                                            <td className='py-2 border-2 border-white text-center'>
                                                <div className="flex justify-center items-center">
                                                    <a href={item.site} target="_blank">
                                                        <span>{item.site}</span></a>
                                                    <div className="lordiconcopy cursor-pointer size-7" onClick={() => { copyText(item.site) }}>
                                                        <lord-icon
                                                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-2 border-2 border-white text-center'>
                                                <div className="flex justify-center items-center">
                                                    <span>{item.username}</span>
                                                    <div className="lordiconcopy cursor-pointer size-7" onClick={() => { copyText(item.username) }}>
                                                        <lord-icon
                                                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-2 border-2 border-white text-center'>
                                                <div className="flex justify-center items-center">
                                                    <span>{"*".repeat(item.password.length)}</span>
                                                    <div className="lordiconcopy cursor-pointer size-7" onClick={() => { copyText(item.password) }}>
                                                        <lord-icon
                                                            style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover" >
                                                        </lord-icon>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className='py-2 border-2 border-white text-center'>
                                                <span className='editicon cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/gwlusjdu.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px" }}>
                                                    </lord-icon>
                                                </span>
                                                <span className='deleteicon cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/skkahier.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px" }}>
                                                    </lord-icon>
                                                </span>
                                            </td>
                                        </tr>
                                    })}

                                </tbody>
                            </table>
                        </div>
                    }
                </div>
            </div >
        </>
    )
}

export default Manager
