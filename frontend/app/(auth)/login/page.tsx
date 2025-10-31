"use client"

import Button from "../../../components/Button";
import Input from "../../../components/Input";

export default function LoginPage() {
  const handleLogin = async (e : React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });
    const data = await res.json();

    console.log(data);
  }

  return (
    <>
      <h1 className="w-full text-center py-5 text-[3em]">Welcome to <span className="heading">Scaffold </span>.</h1>
      <div className="w-full h-full flex justify-center mt-5">
        <form action='#' className="container">
            <Input labelName="E-mail" type="email" name="email" placeholder="Enter your email" required={true} />
            <Input labelName="Password" type="password" name="password" placeholder="Enter your password" required={true} />

            <Button btnText="Login" handleClick={handleLogin} />
        </form>
      </div>
    </>
  )
}