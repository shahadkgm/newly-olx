const Card = ({ items }) => {
  return (
    <div className="p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen">
      <h1 style={{ color: '#002f34' }} className="text-2xl">
        Fresh recommendations
      </h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5">
        {items.map((item) => (
          <div
            key={item.id}
            style={{ borderWidth: '1px', borderColor: 'lightgray' }}
            className="relative w-full rounded-md border-solid bg-gray-50 overflow-hidden cursor-pointer"
          >
            {/* Image */}
            <div className="w-full h-48 flex justify-center items-center bg-white overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={item.imageUrl || 'https://via.placeholder.com/150'}
                alt={item.title}
              />
            </div>

            {/* details */}
            <div className="p-4">
              <h1 style={{ color: '#002f34' }} className="font-bold text-xl">
                <span className="font-bold">Price:</span> ₹ {item.price}
              </h1>
              <p className="text-sm pt-2">
                <span className="font-bold">Category:</span> {item.category}
              </p>
              <p className="pt-2">
                <span className="font-bold">Title:</span> {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
