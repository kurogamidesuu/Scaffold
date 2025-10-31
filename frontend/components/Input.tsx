const Input = ({
  labelName, type, name, placeholder, required
} : {
  labelName: string, type: string, name: string, placeholder: string, required: boolean
}) => {
  return (
    <div className="flex flex-row gap-5 px-5 items-center">
      <label htmlFor={name} className="w-20 text-slate-600 font-semibold">{labelName}:</label>
      <input
        type={type}
        name={name} 
        placeholder={placeholder}
        required={required}
        className="bg-slate-100 w-100 h-11 rounded-lg px-3 text-zinc-500 focus:outline-none focus:bg-slate-200" />
    </div>
  )
}

export default Input