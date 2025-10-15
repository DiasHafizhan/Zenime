
const CardLayout = ({ title, children }) => {
  return (
    <div className="my-10">
      <h2 className="text-2xl text-white font-bold mb-4">
        {title}
      </h2>

      <div className="flex items-center justify-between">
        {children}
      </div>
    </div>
  )
}

export default CardLayout
