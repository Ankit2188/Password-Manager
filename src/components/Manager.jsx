import React, { useState } from 'react'
import { useRef, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords")
        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }
    }, [])


    const showpassword = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("images/hide.svg")) {
            ref.current.src = "images/eye.svg"
            passwordRef.current.type = "password"
        }
        else {
            ref.current.src = "images/hide.svg"
            passwordRef.current.type = "text"
        }
    }
    const savePassword = () => {
        setpasswordArray([...passwordArray, {...form, id: uuidv4()}])
        localStorage.setItem("password", JSON.stringify([...passwordArray, {...form, id:uuidv4()}]))
        console.log([...passwordArray, form])
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text)=>{
navigator.clipboard.writeText(text)
    }

    const deletepassword = (id)=>{
        console.log(id)
        let c = confirm("Do you want to delete this password")
        if(c){
            
            setpasswordArray(passwordArray.filter(item=>item.id !==id))
            localStorage.setItem("password", JSON.stringify(passwordArray.filter(item=>item.id !==0)))
        }
    }
    const editpassword = (id)=>{
        console.log(id)
        setform(passwordArray.filter(i=>i.id===id)[0])
        setpasswordArray(passwordArray.filter(item=>item.id !==id))
    }
    return (
        <>
            <div className="mycontainer">
                <h1 className='text-4xl font-bold text text-center'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-bold text-center text'>Your own Password Manager</p>

                <div className="text-white flex flex-col p-4 gap-3">
                    <input value={form.site} onChange={handleChange} placeholder='Enter the URL' className='rounded-full border border-green-700 p-4 py-1 text-black' type="text" name="site" id='' />
                    <div className='flex w-full gap-3 '>
                        <input value={form.username} onChange={handleChange} placeholder='Username' className='rounded-full p-4 py-1 border border-green-700 w-full text-black' type="text" name="username" />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Password' className='rounded-full border p-4 py-1 border-green-700 w-full text-black' type="password" name="password" />
                            <span className='right-0 top-1 text-black absolute cursor-pointer' onClick={showpassword}>
                                <img ref={ref} className='px-2' src="images/eye.svg" alt="" />
                            </span>
                        </div>
                    </div>


                    <button onClick={savePassword} className='border-black bg-green-500 text-black border-1 mx-auto flex items-center rounded-full p-2 hover:bg-green-300'>
                        <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json" trigger="hover"> </lord-icon>
                        Add Password </button>
                </div>

                <div className="password">
                    <h2 className=' text-center font-bold text-2xl py-4' >Your Passwords</h2>
                    {passwordArray.length === 0 && <div>no passwords more</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden">
                        <thead className='bg-green-800 text-white max-w-34'>
                            <tr>
                                <th>Site</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody className='text-center w-32 bg-green-200 py-4'>
                            {passwordArray.map((item) => {
                                return <tr>
                                    <td  className='item-center justify-center flex gap-4'><a href={item.site}>
                                      <span>  {item.site}</span>
                                        </a>
                                    <div> <img className='cursor-pointer' onClick={()=>{copyText(item.site)}} src="images/copy.svg" alt="" /></div> </td>
                                    <td>{item.username}</td>
                                    <td>{item.password}</td>
                                    <td className='items-center flex gap-3 justify-center cursor-pointer'>
                                        <img onClick={()=>{editpassword(item.id)}} src="images/edit.svg" alt="" />
                                        <img onClick={()=>{deletepassword(item.id)}} src="images/delete.svg" alt="" /></td>
                                </tr>
                            })}


                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager