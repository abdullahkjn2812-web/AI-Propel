


const ErrorCard=({message})=>{
    return(
        <div className="w-full relative bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">     
            <span className="block sm:inline">{message}</span>
        </div>
    )
}


export default ErrorCard;