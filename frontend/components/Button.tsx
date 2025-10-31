"use client";

const Button = ({
  btnText,
  handleClick,
} : {
  btnText: string,
  handleClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => Promise<void>,
}) => {

  return (
    <button 
      onClick={handleClick}
      className="bg-[#f5cb5c] text-[#7b6500] w-30 h-11 rounded-lg hover:bg-[#f9bb5b] transition background duration-200 ease-in-out"
    >
      {btnText}
    </button>
  )
}

export default Button